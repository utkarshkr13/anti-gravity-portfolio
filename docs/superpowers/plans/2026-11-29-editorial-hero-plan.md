# Editorial Homepage Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current homepage hero with a fast, editorial, type-first product-delivery introduction and a static SAP case-study proof frame.

**Architecture:** Keep the static HTML/CSS/vanilla-JavaScript stack. Replace only the hero subtree in `index.html`, introduce one small pointer-parallax module for the proof frame, and scope all new presentation rules in a dedicated final section of `css/portfolio.css`.

**Tech Stack:** HTML, CSS Grid, CSS media queries, vanilla JavaScript, Node static contract test, existing browser test infrastructure.

## Global Constraints

- Preserve the current section and navigation IDs outside `#hero`.
- Preserve `#ctaWork` and `#ctaResume`; point them to `#sap-chapter` and `assets/resume.pdf` respectively.
- Use graphite, off-white, and a single coral-red accent.
- Do not add WebGL, a canvas, autoplay media, or dependencies.
- Use `min-height: 100dvh` and keep both CTAs initially visible at 1440×900 and 390×844.
- Make decorative proof-frame layers `aria-hidden`; disable nonessential motion under `prefers-reduced-motion`.

---

### Task 1: Define the hero contract

**Files:**
- Create: `tests/verify_editorial_hero.mjs`

**Interfaces:** Consumes `index.html` and `css/portfolio.css`. Produces a repeatable Node check used by later tasks.

- [ ] **Step 1: Write the failing static contract**

```js
assert.match(index, /class="editorial-hero-proof"/, 'proof frame is missing');
assert.match(index, /id="ctaWork"[^>]*href="#sap-chapter"/, 'work CTA must target SAP chapter');
assert.match(index, /id="ctaResume"[^>]*href="assets\/resume\.pdf"/, 'resume CTA must keep the PDF target');
assert.match(styles, /min-height:\s*100dvh/, 'hero must use dynamic viewport height');
assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'reduced-motion fallback is missing');
```

- [ ] **Step 2: Run the contract before implementation**

Run: `node tests/verify_editorial_hero.mjs`

Expected: failure because `editorial-hero-proof` is absent.

- [ ] **Step 3: Commit the test scaffold**

```powershell
git add tests/verify_editorial_hero.mjs
git commit -m "test: define editorial hero contract"
```

### Task 2: Replace the homepage hero markup

**Files:**
- Modify: `index.html:98-117`
- Test: `tests/verify_editorial_hero.mjs`

**Interfaces:** Produces `.editorial-hero-copy`, `.editorial-hero-proof`, and `.proof-card`; retains the CTA IDs consumed by `js/main.js`.

- [ ] **Step 1: Replace only the hero child content**

```html
<div class="editorial-hero-copy">
  <p class="hero-kicker">Product delivery · business analysis</p>
  <h1 class="hero-name">I turn complex delivery into <em>clear, shipped outcomes.</em></h1>
  <p class="hero-subtitle">I turn requirements into workflows, UAT checks, and releases that teams can use with confidence.</p>
  <div class="hero-cta-group">
    <a href="#sap-chapter" class="btn btn-primary" id="ctaWork">View selected work <span aria-hidden="true">↘</span></a>
    <a href="assets/resume.pdf" target="_blank" rel="noopener" class="btn btn-secondary" id="ctaResume">Download résumé</a>
  </div>
  <p class="hero-availability">Open to Business Analyst &amp; Product Analyst roles · Mumbai, India</p>
</div>
<aside class="editorial-hero-proof" aria-label="Featured work: SAP Integration Testing Tracker">
  <div class="proof-card"><p>01 / Featured work</p><h2>SAP Integration Testing Tracker</h2><strong>40+ daily users</strong></div>
</aside>
```

- [ ] **Step 2: Run the contract**

Run: `node tests/verify_editorial_hero.mjs`

Expected: failure only for missing CSS rules.

- [ ] **Step 3: Commit the markup**

```powershell
git add index.html tests/verify_editorial_hero.mjs
git commit -m "feat: add editorial hero structure"
```

### Task 3: Style the responsive proof-led composition

**Files:**
- Modify: `css/portfolio.css`
- Test: `tests/verify_editorial_hero.mjs`

**Interfaces:** Consumes Task 2 classes. Produces desktop two-column layout, mobile single-column layout, light-theme overrides, and motion fallback.

- [ ] **Step 1: Add the scoped hero rules**

```css
.portfolio-journey .hero { min-height: 100dvh; }
.editorial-hero-proof { position: relative; }
.proof-card { background: #171314; border: 1px solid rgba(246, 246, 242, .2); }
@media (max-width: 760px) { .portfolio-journey .hero-layout { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .editorial-hero-proof, .proof-card { animation: none; transform: none; } }
```

- [ ] **Step 2: Add a coral-only accent and light-theme values**

```css
:root { --editorial-accent: #f65455; }
[data-theme="light"] .portfolio-journey .hero { background: #f4f0eb; color: #141212; }
```

- [ ] **Step 3: Run verification**

Run: `node tests/verify_editorial_hero.mjs; node --check js/main.js; git diff --check`

Expected: contract passes, JavaScript syntax exits 0, and no whitespace errors.

- [ ] **Step 4: Commit styling**

```powershell
git add css/portfolio.css tests/verify_editorial_hero.mjs
git commit -m "style: compose editorial proof-led hero"
```

### Task 4: Add isolated pointer motion

**Files:**
- Create: `js/editorial-hero.js`
- Modify: `index.html`
- Test: `tests/verify_editorial_hero.mjs`

**Interfaces:** Binds `.editorial-hero-proof` and writes only CSS custom properties `--proof-x` and `--proof-y`.

- [ ] **Step 1: Extend the contract**

```js
assert.ok(existsSync(join(root, 'js', 'editorial-hero.js')), 'editorial hero script is missing');
assert.match(index, /js\/editorial-hero\.js/, 'editorial hero script is not loaded');
```

- [ ] **Step 2: Verify the new assertions fail**

Run: `node tests/verify_editorial_hero.mjs`

Expected: failure because the module is not present.

- [ ] **Step 3: Add the isolated, reduced-motion-aware module**

```js
(() => {
  const proof = document.querySelector('.editorial-hero-proof');
  if (!proof || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  proof.addEventListener('pointermove', event => {
    const box = proof.getBoundingClientRect();
    proof.style.setProperty('--proof-x', `${((event.clientX - box.left) / box.width - .5) * 10}px`);
    proof.style.setProperty('--proof-y', `${((event.clientY - box.top) / box.height - .5) * 10}px`);
  });
  proof.addEventListener('pointerleave', () => { proof.style.setProperty('--proof-x', '0px'); proof.style.setProperty('--proof-y', '0px'); });
})();
```

- [ ] **Step 4: Run verification and commit**

Run: `node tests/verify_editorial_hero.mjs; node --check js/editorial-hero.js; git diff --check`

```powershell
git add index.html js/editorial-hero.js tests/verify_editorial_hero.mjs
git commit -m "feat: add restrained proof-frame motion"
```

### Task 5: Verify, publish, and validate production

**Files:**
- Test: `tests/verify_editorial_hero.mjs`, local browser, `https://www.utkarsh.ind.in/`

- [ ] **Step 1: Serve the fresh repository locally**

Run: `npx --yes serve -l 4174 .`

- [ ] **Step 2: Browser-check 1440×900 and 390×844**

Verify the headline, both CTAs, proof card, focus treatment, no horizontal overflow, and the two CTA destinations.

- [ ] **Step 3: Test themes and reduced motion**

Toggle light mode, then verify computed layout and contrast; verify the reduced-motion CSS fallback is present.

- [ ] **Step 4: Push the clean branch to `main`**

Run: `git push origin main`

- [ ] **Step 5: Wait for GitHub Pages and check live cache-bypass URL**

Run: `https://www.utkarsh.ind.in/?release=<commit-sha>`

Verify the live headline and proof frame are present before reporting deployment success.
