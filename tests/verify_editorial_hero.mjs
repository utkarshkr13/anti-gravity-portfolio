import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const index = readFileSync(join(root, 'index.html'), 'utf8');
const styles = readFileSync(join(root, 'css', 'portfolio.css'), 'utf8');

assert.match(index, /class="editorial-hero-proof"/, 'proof frame is missing');
assert.match(index, /<a(?=[^>]*id="ctaWork")(?=[^>]*href="#sap-chapter")[^>]*>/, 'work CTA must target SAP chapter');
assert.match(index, /<a(?=[^>]*id="ctaResume")(?=[^>]*href="#experience")[^>]*>/, 'experience CTA must remain functional');
assert.match(styles, /min-height:\s*100dvh/, 'hero must use dynamic viewport height');
assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'reduced-motion fallback is missing');
assert.ok(existsSync(join(root, 'js', 'editorial-hero.js')), 'editorial hero script is missing');
assert.match(index, /js\/editorial-hero\.js/, 'editorial hero script is not loaded');

console.log('Editorial hero contract passed.');
