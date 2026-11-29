# Editorial Homepage Hero Design

## Goal

Refresh only the homepage hero using an original, type-first editorial direction informed by Alim Joldaspayev's portfolio principles: strong composition, work as proof, and purposeful motion. The result must retain the current portfolio's content and navigation structure.

## Audience

Hiring managers and collaborators scanning for business-analysis, product-delivery, and implementation capability.

## Direction

- Use a near-black graphite surface, warm off-white typography, and one coral-red accent.
- Replace the current generic hero treatment with a left-aligned, statement-led composition.
- Use the headline: **“I turn complex delivery into clear, shipped outcomes.”**
- Keep a concise supporting sentence and the Mumbai availability line.
- Preserve the existing `#ctaWork` and `#ctaResume` IDs; rename their labels to **View selected work** and **Download résumé**.
- Present one case-study proof frame on the right rather than a decorative animation or 3D scene. It will preview the SAP Integration Testing Tracker with an index, outcome, and subtle layered-panel treatment.

## Interaction and motion

- Desktop: the proof frame receives a short, compositor-only entrance and shifts a few pixels with pointer movement.
- Mobile: the proof frame becomes a static, compact panel below the copy.
- `prefers-reduced-motion`: no entrance or pointer motion.
- No autoplay video, WebGL, continuous canvases, or scroll hijacking are introduced.

## Accessibility and performance

- Use semantic headings and links; decorative frame elements are hidden from assistive technology.
- Ensure the headline, primary CTA, and résumé CTA are visible in the initial viewport at common desktop and mobile sizes.
- All interactive states have clear focus and active treatment.
- Avoid external dependencies and retain the existing vanilla HTML/CSS/JS stack.

## Acceptance criteria

1. The fresh GitHub-main hero is changed without modifying portfolio chapters, contact, or project content.
2. The new hero is responsive at 1440×900 and 390×844 with no horizontal overflow.
3. `#ctaWork` targets the selected-work section and `#ctaResume` still opens the existing résumé.
4. The hero works in dark and light themes, with a reduced-motion fallback.
5. Local checks, a browser check, and a live deployment check pass before release.
