(() => {
  const root = document.getElementById('ai-tool-carousel');
  if (!root) return;
  // Public product icons are Simple Icons (CC0); text marks cover products without a matching icon.
  const tools = [
    ['Claude', 'AI', 'claude'], ['Instinct', 'AI', null], ['Codex', 'AI', 'openai'],
    ['Cursor', 'AI', 'cursor'], ['Grok Bot', 'AI', 'x'], ['Gemini', 'AI', 'googlegemini'], ['ChatGPT', 'AI', 'openai'],
    ['GitHub', 'Available integration', 'github'], ['Google Drive', 'Available integration', 'googledrive'], ['Gmail', 'Available integration', 'gmail'],
    ['Google Calendar', 'Available integration', 'googlecalendar'], ['Google Contacts', 'Available integration', null],
    ['Notion', 'Available integration', 'notion'], ['Spotify', 'Available integration', 'spotify'], ['Vercel', 'Available integration', 'vercel'],
    ['Supabase', 'Available integration', 'supabase'], ['Todoist', 'Available integration', 'todoist'], ['Outlook', 'Available integration', null],
    ['ChatGPT Spaces', 'Available integration', 'openai'], ['Sites', 'Available integration', 'openai'],
    ['Web search', 'Available integration', null], ['Computer use', 'Assistant skill', null],
    ['Python', 'Résumé', 'python'], ['PostgreSQL', 'Résumé', 'postgresql'], ['Pandas', 'Résumé', 'pandas'],
    ['NumPy', 'Résumé', 'numpy'], ['scikit-learn', 'Résumé', 'scikitlearn'], ['Jira', 'Résumé', 'jira'],
    ['Confluence', 'Résumé', 'confluence'], ['Figma', 'Résumé', 'figma'],
    ['PDF', 'Assistant skill', null], ['Documents', 'Assistant skill', null], ['Spreadsheets', 'Assistant skill', null],
    ['Presentations', 'Assistant skill', null], ['Web design', 'Assistant skill', null], ['Data analysis', 'Assistant skill', null]
  ];
  const label = document.createElement('div'); label.className = 'ai-tools-heading';
  const heading = document.createElement('h3'); heading.textContent = 'Tools in the mix';
  const controls = document.createElement('div'); controls.className = 'ai-tools-controls';
  const viewport = document.createElement('div'); viewport.className = 'ai-tools-track';
  viewport.id = 'ai-tools-track'; viewport.tabIndex = 0; viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'AI tools, integrations and skills. Scroll to browse.');
  for (const [name, category, icon] of tools) {
    const card = document.createElement('div'); card.className = 'ai-tool';
    const mark = document.createElement('div'); mark.className = 'ai-tool-mark';
    if (icon) {
      const img = document.createElement('img'); img.src = `assets/tool-logos/${icon}.svg`; img.alt = ''; img.width = 28; img.height = 28; img.loading = 'lazy'; mark.appendChild(img);
    } else { const monogram = document.createElement('span'); monogram.textContent = name.slice(0, 1); monogram.setAttribute('aria-hidden', 'true'); mark.appendChild(monogram); }
    const text = document.createElement('div'); text.className = 'ai-tool-text';
    const title = document.createElement('strong'); title.textContent = name;
    const type = document.createElement('span'); type.textContent = category;
    text.append(title, type); card.append(mark, text); viewport.appendChild(card);
  }
  for (const [symbol, direction, accessibleName] of [['←', -1, 'Previous tools'], ['→', 1, 'Next tools']]) {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = symbol;
    button.setAttribute('aria-label', accessibleName); button.setAttribute('aria-controls', viewport.id);
    button.addEventListener('click', () => viewport.scrollBy({ left: direction * viewport.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
    controls.appendChild(button);
  }
  label.append(heading, controls); root.append(label, viewport);
})();
