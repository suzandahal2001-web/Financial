# Project memory

## Product intent & audience

- Finance portfolio site for Siddharth Dahal (MBA Finance), targeting recruiters/hiring managers; showcases 11 verified finance projects, experience, skills, education; CV download and contact via footer.

## Brand personality & voice

- High-trust dark fintech / institutional finance aesthetic; precise, data-driven, professional copy with no fabrication.

## Visual design & UX direction

- Theme: deep slate/obsidian background `#0B0F19`, elevated cards `#111827`, borders `#1F2937`, emerald/cyan accents for positive financial highlights, white/slate typography.
- Typography: Inter or Plus Jakarta Sans; `tabular-nums` on all financial metrics, dates, CGPAs, percentages.
- Charts: Recharts-based dark interactive previews embedded in all 11 project cards and expanded modal views, with "Visual Summary" captions and verified data tables alongside.
- Layout: sticky nav (name + smooth-scroll links: About, Experience, Projects, Skills, Education, Contact + Download CV), executive hero with 4 KPI credential cards, category filter tabs (All / Valuation & Modeling / Equity Research / Financial Analysis / Investment Presentations / BI & Analytics), reverse-chronological experience timeline, two-column skills split (Core Technical vs Continuous Learning Phase), education cards, minimalist footer.
- Projects open in read-only "Interactive Case Study Modal" with subtle "View-Only Case Study" badge and zero download/export buttons.
- WCAG AA contrast, generous whitespace, smooth section scrolling, full mobile responsiveness.

## Decisions, constraints & rationale

- Strict zero-hallucination rule: render only exact verified figures from the provided CV context; no rounding, estimation, or invented content (no dummy testimonials/blog posts).
- Project isolation: each project stored as a typed isolated object in `src/data/portfolioData.ts`; never mix metrics/companies/tools across projects.
- View-only protection (critical): CV is downloadable but project files (`.xlsx`, `.pptx`, `.pbix`) must never be downloadable or extractable.
- Contact channels reduced to email and LinkedIn only — phone number removed deliberately (privacy scan confirms).
- Honest skill categorization: Core Technical Skills separated from Continuous Learning Phase (Python, SQL, Power BI).
- Build stack: Vite + React + TypeScript + Tailwind; lucide-react for icons; Recharts added for data visualizations (per `.bolt/prompt`, avoid other extra UI packages).
- Verification status: type check, production build, focused lint, and privacy scan all pass after chart-led update; legacy lint warnings remain in an old unused chart folder.
- CV download available from nav, hero, and footer; modals confirmed download-free.

## Open questions & assumptions

- Email and LinkedIn taken as provided; not independently verified by user.
- Exact experience dates and all 11 project metrics locked from provided context; any future edits should come only from user-supplied corrections.
- Legacy chart folder with lint warnings may be removable if user confirms it's unused.