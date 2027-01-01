# GAP-IT UI/UX component and tool inventory

This is an inventory of the libraries, local components, visual effects, and styling foundations used by GAP-IT. Use it as a migration checklist for MaintainXepert; the source paths below are relative to `src/` unless stated otherwise.

## Installed UI/UX libraries

| Library | GAP-IT use |
| --- | --- |
| `next` / `react` / `react-dom` | App Router, pages, client components, dynamic loading, image handling |
| `tailwindcss` 4 | Utility styling; configured through `src/app/globals.css` and PostCSS |
| `motion` | React animation and transitions (`motion/react`); used for sidebars, menus, tabs, profile/page transitions, mascots, and Home/About interactions |
| `@tabler/icons-react` | Main icon set for workspace navigation and Home/UI actions |
| `lucide-react` | Icons for login, date picker, and language selector |
| `@hugeicons/react`, `@hugeicons/core-free-icons` | Icons used by MagicBento and the reusable CodeSlots component |
| `recharts` | Workspace pie chart visualizations |
| `gsap` | Scrambled-text animation (`gsap/SplitText`, `gsap/ScrambleTextPlugin`) |
| `vgpu` | GPU-based ShapeWaves visual |
| `clsx`, `tailwind-merge` | Conditional class names and safe Tailwind class merging (`src/lib/utils.ts`) |

These are already in GAP-IT's `package.json`; check MaintainXepert's dependencies before adding them. GAP-IT also lists `react-element-to-jsx-string`, but it is not imported by the UI source covered by this inventory.

## Reusable UI controls

| Component | Source | Purpose |
| --- | --- | --- |
| `Button`, `Card`, `SearchInput`, `Dropdown`, `Switch`, `SegmentedControl`, `Tabs` | `components/ui/primitives.tsx` | Shared controls and panel styling |
| `GooeyInput` | `components/ui/gooey-input.tsx` | Input with adornment and animated visual treatment; used by SearchInput |
| `DatePicker` | `components/ui/date-picker.tsx` | Calendar/date selection |
| `Dialog` | `components/ui/dialog.tsx` | Modal dialog |
| `StatefulButton` | `components/ui/stateful-button.tsx` | Button with busy/success/error states |
| `LanguageSelector` | `components/ui/language-selector.tsx` and `.css` | Language menu |
| `LanguageSwitch` | `components/ui/language-switch.tsx` | Compact language selection using SegmentedControl |
| `BrandLogo`, `Sidebar`, `SidebarBody`, `SidebarLink` | `components/ui/sidebar.tsx` | Shared logo and navigation sidebar |
| `Sidebar`, `SidebarBody`, `DesktopSidebar`, `MobileSidebar`, `SidebarLink`, `BrandLogo` | `components/ui/aceternity-sidebar.tsx` | Animated responsive workspace sidebar |
| `BackgroundRippleEffect` | `components/ui/background-ripple-effect.tsx` | Decorative background ripple |

The two sidebar modules both export names such as `BrandLogo` and `Sidebar`; import from the intended source explicitly when migrating.

## React Bits and animated visual components

These are present under `components/reactbits/`. Most are wired into the site; **CodeSlots is available source but is not connected to the login flow**.

| Component | Source | Purpose / integration |
| --- | --- | --- |
| `BorderGlow` | `components/reactbits/BorderGlow/BorderGlow.tsx` | Glowing border effect; used on login |
| `ClickSpark` | `components/reactbits/ClickSpark/ClickSpark.tsx` | Click/tap spark effect; wrapped and exposed through `components/effects/click-spark-provider.tsx` |
| `CodeSlots` | `components/reactbits/CodeSlots/CodeSlots.jsx` and `.css` | Reusable one-time-code input; currently not wired into authentication |
| `FuzzyText` | `components/reactbits/FuzzyText/FuzzyText.tsx` | Distorted text effect; used on error and not-found pages |
| `GridScan` | `components/reactbits/GridScan/GridScan.tsx` | Animated interactive grid/scan background; used by light/dark background components |
| `LatticeLoader` | `components/reactbits/LatticeLoader/LatticeLoader.tsx` | Authentication/loading animation |
| `MagicBento` | `components/reactbits/MagicBento/MagicBento.tsx` and `.css` | Interactive Home feature cards |
| `ScrambledText` | `components/reactbits/ScrambledText/ScrambledText.tsx` | GSAP text effect used by Home copy |
| `ShapeWaves` | `components/reactbits/ShapeWaves/ShapeWaves.tsx` | GPU-based animated scene, used on login |

## App-specific UI and effects

| Component / group | Source | Purpose |
| --- | --- | --- |
| Click-spark app provider and `useClickSpark` hook | `components/effects/click-spark-provider.tsx` | Global click effect, theme-aware settings, and programmatic bursts |
| Home section composition, hero, process, stats, roles, CTA, and About entry | `components/home/home-sections.tsx` | Home page sections and scroll/reveal behavior |
| Home text wrapper/context | `components/home/home-text.tsx` | Localized text and ScrambledText integration |
| About experience, CTA, illustration | `components/home/about-section.tsx`, `components/home/about-cta.tsx`, `components/home/about-art.tsx` | Animated About flow and artwork |
| Features section and feature artwork | `components/home/features-section.tsx`, `components/home/feature-art.tsx` | Home MagicBento content and custom SVG art |
| Home dark grid scan | `components/home/home-grid-scan.tsx` | Theme-adjusted dark Home background |
| Site background switching and light grid | `components/SiteBackgrounds.tsx`, `components/LightGridBackground.tsx` | Selects background for public pages and theme |
| Site scene | `components/home/site-scene.tsx` | Login ShapeWaves scene |
| Mascots and speech | `components/mascots/mascots.tsx` | Animated GAP-IT mascots |
| Overview illustration | `components/illustrations/overview-scene.tsx` | Workspace overview SVG graphic |
| Auth loading screen | `components/auth/loading-screen.tsx` | Login/workspace loading state |
| Home/app backgrounds and visual band | `components/app-background.tsx`, `components/AnimatedBackground.tsx`, `components/AnimatedBackgroundLoader.tsx`, `components/GridScan.tsx`, `components/visual-band.tsx` | Supporting background, scan, and visualization components |
| Workspace module pages | `components/workspace-module.tsx` | Dashboard and role-aware workspace sections, including charts, reports, events, and settings |

## Styling and integration foundations

- Global theme tokens, light/dark palette, glacier button sheen, focus styles, and shared layout styles: `src/app/globals.css`.
- Tailwind/PostCSS configuration: `postcss.config.mjs` and Tailwind's CSS-first setup in `src/app/globals.css` (GAP-IT has no `tailwind.config.ts`).
- Next.js configuration: `next.config.ts`.
- Theme persistence/toggling: `src/lib/auth/theme.ts` plus `src/registry/magicui/animated-theme-toggler.tsx`.
- Localization provider and dictionaries: `src/lib/i18n/`.
- Shared class merge helper: `src/lib/utils.ts`.
- Several components expect GAP-IT CSS variables (for example `--surface`, `--primary`, `--secondary`, `--text`, `--border`, and glacier tokens). Define equivalent tokens in MaintainXepert or adapt the component styles before copying.

## Suggested migration order

1. Choose MaintainXepert's light/dark tokens and create its global styles first.
2. Add only the libraries required by the components selected for that app.
3. Migrate basic controls and icons, then motion effects, then page-specific effects.
4. Adapt localization, permissions, and persistence to MaintainXepert rather than copying GAP-IT business/auth logic.
5. Test keyboard access, reduced motion, narrow screens, theme contrast, and production build after each group.

