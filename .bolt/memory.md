# Project memory

## Product intent & audience

- Marketing/landing site for **PINGOO**, a mobility/rideshare-style product ("Your Journey Starts with a Ping"); targets riders/customers plus a driver network (Chennai-based; registered Chennai address shown as site text).
- Single long-scroll landing page: hero with animated WhatsApp-style booking conversation, five-step booking flow, services, driver network section, updates, FAQs, contact, footer.
- Live page is built from `src/App.tsx` + `src/index.css`; separate component files in the repo are unused leftovers.
- Testimonials are loaded dynamically from a database (testimonials table with row security rules).
- User cares strongly about brand identity accuracy: correct company name, logo treatment, exact brand colours; WhatsApp number must not be changed.

## Brand personality & voice

- Polished, production-quality presentation site; brand palette is **green + orange on black** — user rejected the cream/dark-lettering logo box and wants proper contrast on the dark theme.
- User explicitly likes the black-and-green background — keep it; do not change palette.
- User likes dense, continuously animated ("running"/alive) presentation over static layouts.
- User wants the brand identity to be prominent ("still bigger" elements when under-scaled).

## Visual design & UX direction

- Dark theme: black background with green/orange brand accents.
- **Logo wordmark colour is Deep Emerald Teal `#0C5D54` (RGB 12,93,84)** — user-supplied hex; user provided a colour reference for the font colour, applied to the wordmark. Green/orange mark preserved, background transparent.
- **Logo asset has been rebuilt with a stronger background-removal pass**: earlier version left white dots/light pixels visible against black; final asset must have zero residual light pixels on the dark background.
- **Navigation header labels (desktop and mobile) are pure white** per explicit request.
- Header: enlarged logo and increased header height so the identity reads clearly on desktop and mobile.
- Compact vertical rhythm: tightened section padding, heading margins, card interiors, and column gaps for dense-but-breathing flow.
- Continuous "running" animations define the page's feel; lightweight, disabled under `prefers-reduced-motion`:
  - Scrolling ticker strips (taglines like "Ping. Connect. Go.") under hero and above contact; pause on hover.
  - Endless green signal pulse line under each section heading.
  - Pulsing booking-flow connector dots (left-to-right motion cue).
  - Hero glow slowly drifts/breathes; green shine sweep on step-card hover.
- Ticker items live in an editable list in `App.tsx`.
- Logo asset: transparent PNG with green/orange mark; never paste it on a light card or box.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/icon/theme packages per `.bolt/prompt`.
- Single large landing-page file (1,300+ lines) + theme/styles + DB connection code + SQL schema for testimonials (with security rules); theme config defines custom colors, fonts, shadows.
- Blank-page root causes are usually import mismatches: verify icon names exist in installed lucide version (e.g. `HelpCircle`, not `CircleHelp`) and component import names match exports. Fix, rebuild cleanly, run type check before publishing.
- Logo edits: retint lettering while preserving the original mark colours and transparency — never wrap in a light box; clean background removal fully (no white specks) when regenerating the asset.
- For full-code requests, direct user to Bolt's Download (zip) option rather than pasting 1,300+ lines; offer to paste specific files.

## Open questions & assumptions

- Exact hex of the green/orange mark accents still visually matched from the logo image; only the wordmark teal (`#0C5D54`) is formally confirmed.
- Contrast of dark teal wordmark on black background unverified by user — flag if it reads poorly; user also references an attached colour for fonts whose exact mapping to all text (beyond nav/wordmark) isn't fully confirmed.
- Whether user has verified the rebuilt logo is fully free of white specks.
- Contact form submission target/backend not confirmed.
- Database provider for testimonials inferred but not explicitly confirmed.
- Ticker wording was assistant-chosen; user hasn't confirmed exact copy.