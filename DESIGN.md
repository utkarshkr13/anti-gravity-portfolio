# Utkarsh Rajput — portfolio design language

An editorial portfolio for hiring teams and collaborators. The work should feel precise, human and credible: large, clear typography introduces each story; detailed product evidence follows.

## Foundation

Inspired by the Sanity analysis in [awesome-design-md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md), adapted for this portfolio rather than copied as a brand identity.

- **Canvas:** near-black `#111111` in dark mode; soft neutral `#f4f4f2` in light mode.
- **Text:** near-white `#f4f4f2` on dark; near-black `#171717` on light. Supporting text uses restrained neutral grays.
- **Accent:** coral `#f36458` for small labels, important actions and selected details; status colours remain meaningful within product demos.
- **Typography:** the existing Poppins family; strong sans-serif display headings with tight tracking, generous line spacing for body copy, and monospace for technical labels.
- **Structure:** full-width sections with a shared maximum content width, generous spacing and visible dividing lines. Work stories alternate subtly in surface rather than switching palettes.
- **Components:** restrained surfaces, crisp borders, clear link and button states. The demonstrations retain their own functional visual hierarchy.
- **Motion:** short, purposeful interactions only; respect reduced-motion preferences. No continuous decorative canvas animation.
- **Accessibility:** maintain readable contrast, visible keyboard focus, semantic controls, responsive layouts and 44px minimum touch targets.

## Glass material

The interface takes inspiration from [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs): translucent layers, bright rims and responsive controls. The landing actions and contact checkbox use the original React/WebGL components, vendored unchanged under `components/liquid-glass`; other glass surfaces use a CSS interpretation. The component license is included with its source. Run `npm ci && npm run build:glass` after changing the React integration. Glass surfaces have readable fallbacks and reduced-transparency support; motion remains optional.
