# Project memory

## Product intent & audience

- Portfolio-style site (personal or brand) showcasing work; visitors arrive via menu/hero CTAs and contact via footer links.

## Brand personality & voice

- Professional, polished; contact presented cleanly and functionally rather than promotional.

## Visual design & UX direction

- Single-page layout with top nav, hero, content sections, and a footer that acts as the sole contact destination.
- Footer includes email (mailto:), phone (tel:), LinkedIn (external, new tab), and location (Google Maps link) — all as clickable links.
- Anchor-based navigation: "Contact" buttons in menu and hero smooth-scroll to the footer (`#contact` anchor).
- Removed a mid-page "Let's Connect" contact-card section to avoid duplicated contact info and reduce page length.

## Decisions, constraints & rationale

- Consolidated contact details into the footer only; footer carries the contact anchor so nav CTAs remain functional after section removal.
- Prefer clickable/interactive contact items over plain text.

## Open questions & assumptions

- Assumed LinkedIn URL and contact values already present are correct; not user-verified.
- Location Google Maps link assumed to be desired behavior; map embed not requested.