# Project memory

## Product intent & audience

- Finance portfolio site for Siddharth Dahal (MBA Finance), targeting recruiters/hiring managers; showcases 11 verified finance projects, experience, skills, education; CV download and contact via footer.
- Email (`siddharthdahal5@gmail.com`) and LinkedIn (`linkedin.com/in/siddharth-dahal-sd11`) are the only contact channels.

## Brand personality & voice

- High-trust dark fintech / institutional finance aesthetic; precise, data-driven, professional copy with no fabrication.

## Visual design & UX direction

- Theme: deep slate/obsidian background `#0B0F19`, elevated cards `#111827`, borders `#1F2937`, emerald/cyan accents for positive financial highlights, white/slate typography.
- Typography: Inter or Plus Jakarta Sans; `tabular-nums` on all financial metrics, dates, CGPAs, percentages.
- Charts: Recharts-based dark interactive previews embedded in all 11 project cards and expanded modal views, with "Visual Summary" captions and verified data tables alongside.
- Chart labeling standard (established): donut charts pair with a color-keyed legend listing each allocation name and share (e.g., ₹50L funds donut: Fit-out 30%, Kitchen 16%, Working Capital 14%, Capex/Buffer 40%); bar and line charts show explicit value labels on every bar/point so figures are readable without hover.
- Layout: sticky nav (name + smooth-scroll links: About, Experience, Projects, Skills, Education, Contact + Download CV), executive hero with 4 KPI credential cards, category filter tabs (All / Valuation & Modeling / Equity Research / Financial Analysis / Investment Presentations / BI & Analytics), reverse-chronological experience timeline, two-column skills split (Core Technical vs Continuous Learning Phase), education cards, minimalist footer.
- Projects open in a read-only "Interactive Case Study Modal" with a top badge reading "View-Only Case Study • Downloads Disabled".
- WCAG AA contrast, generous whitespace, smooth section scrolling, full mobile responsiveness.

## Decisions, constraints & rationale

- Strict zero-hallucination rule: render only exact verified figures from the provided CV context; no rounding, estimation, or invented content (no dummy testimonials/blog posts).
- Project isolation: each project stored as a typed isolated object in `src/data/portfolioData.ts`; never mix metrics/companies/tools across projects.
- View-only protection (critical): project files (`.xlsx`, `.pptx`, `.pbix`) and any CSV/sheet data must never be downloadable, exportable, or extractable. Enforced in the case study modal via: `select-none`, blocked `onContextMenu`, keyboard listener blocking Ctrl/Cmd + C/S/P while modal is open, and a non-obstructive diagonal watermark ("VIEW ONLY • SIDDHARTH DAHAL", `pointer-events-none`). No download/export/print buttons or raw file links exist anywhere.
- CV download: file lives at `/public/Siddharth_Dahal_CV_.pdf`; all Download CV buttons (nav, hero, footer) use `<a download="Siddharth_Dahal_CV.pdf">`. Footer button was reinstated per user brief (an earlier user request had removed it — the three-location requirement supersedes).
- No separate CSV sheet viewer exists; all project data renders only inside the modal, where protections apply.
- Honest skill categorization: Core Technical Skills separated from Continuous Learning Phase (Python, SQL, Power BI).
- Build stack: Vite + React + TypeScript + Tailwind; lucide-react for icons; Recharts for data visualizations (per `.bolt/prompt`, avoid other extra UI packages).
- Verification status: type check, production build, lint, and privacy scan all pass after view-only hardening; legacy lint warnings remain in an old unused chart folder.

## Open questions & assumptions

- Email and LinkedIn taken as provided; not independently verified by user.
- Exact experience dates and all 11 project metrics locked from provided context; any future edits should come only from user-supplied corrections.
- Legacy chart folder with lint warnings may be removable if user confirms it's unused.
- Client-side view-only protections (selection/context-menu/keyboard blocking, watermark) are deterrents, not true security; assume user accepts this limitation.