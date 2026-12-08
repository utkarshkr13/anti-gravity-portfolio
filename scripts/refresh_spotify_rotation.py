"""Refresh the public, shared Spotify On Repeat snapshot for the portfolio.

Spotify's public embed is not a stable data API. Fail closed if its format changes:
never replace a working collection with incomplete data.
"""
import concurrent.futures
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import tempfile
import time
import urllib.error
import urllib.request

PLAYLIST_ID = '37i9dQZF1EpjoIbOxkj5fF'
ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / 'assets' / 'music-rotation.json'
PATTERN = re.compile(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', re.S)


def entity(kind, identifier):
    if not re.fullmatch(r'[A-Za-z0-9]{22}', identifier):
        raise ValueError('Invalid Spotify identifier')
    url = f'https://open.spotify.com/embed/{kind}/{identifier}'
    request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 portfolio-rotation/1.0'})
    with urllib.request.urlopen(request, timeout=25) as response:
        html = response.read().decode('utf-8')
    match = PATTERN.search(html)
    if not match:
        raise ValueError(f'Spotify embed data unavailable for {kind}')
    value = json.loads(match.group(1))['props']['pageProps']['state']['data']['entity']
    if value.get('id') != identifier or value.get('type') != kind:
        raise ValueError(f'Unexpected Spotify {kind} response')
    return value


def make_track(track, cached_art):
    uri = track.get('uri', '')
    if not re.fullmatch(r'spotify:track:[A-Za-z0-9]{22}', uri):
        raise ValueError('Playlist contains unsupported item')
    identifier = uri.rsplit(':', 1)[1]
    if not track.get('title') or not track.get('subtitle'):
        raise ValueError(f'Missing metadata for track {identifier}')
    image = None
    for attempt in range(3):
        try:
            details = entity('track', identifier)
            visual = details.get('visualIdentity') or {}
            images = visual.get('image') or []
            images = [item for item in images if item.get('url', '').startswith('https://')]
            if images:
                image = max(images, key=lambda item: item.get('maxWidth') or 0)['url']
                break
        except (urllib.error.URLError, TimeoutError, ValueError, KeyError) as exc:
            print(f'Artwork lookup failed for {identifier}: {type(exc).__name__}')
        if attempt < 2:
            time.sleep(0.5 * (attempt + 1))
    if not image:
        image = cached_art.get(identifier) or 'assets/music-cover-fallback.svg'
        print(f'Artwork unavailable for {identifier}; using existing art or placeholder.')
    return {'title': track['title'], 'artist': track['subtitle'],
            'url': f'https://open.spotify.com/track/{identifier}', 'art': image}


def main():
    playlist = entity('playlist', PLAYLIST_ID)
    if playlist.get('name') != 'On Repeat':
        raise ValueError('Unexpected playlist name; refusing to replace the collection')
    items = playlist.get('trackList', [])
    if not 10 <= len(items) <= 100:
        raise ValueError(f'Unexpected playlist length: {len(items)}')
    cached_art = {}
    if TARGET.exists():
        try:
            previous = json.loads(TARGET.read_text(encoding='utf-8'))
            for item in previous.get('tracks', []):
                match = re.fullmatch(r'https://open\.spotify\.com/track/([A-Za-z0-9]{22})', item.get('url', ''))
                if match and item.get('art', '').startswith('https://'):
                    cached_art[match.group(1)] = item['art']
        except (OSError, ValueError, AttributeError):
            print('Previous artwork cache unavailable; using fresh metadata.')
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        tracks = list(pool.map(lambda item: make_track(item, cached_art), items))
    data = json.dumps({'playlist': f'https://open.spotify.com/playlist/{PLAYLIST_ID}', 'lastSyncedAt': datetime.now(timezone.utc).isoformat(timespec='seconds'), 'tracks': tracks}, ensure_ascii=False, indent=2) + '\n'
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', encoding='utf-8', dir=TARGET.parent, delete=False) as f:
        f.write(data)
        temporary = f.name
    os.replace(temporary, TARGET)
    print(f'Refreshed {len(tracks)} tracks from the shared On Repeat playlist.')


if __name__ == '__main__':
    main()
