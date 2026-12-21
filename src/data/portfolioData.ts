export type ProjectCategory =
  | 'Valuation & Modeling'
  | 'Equity Research'
  | 'Financial Analysis'
  | 'Investment Presentations'
  | 'BI & Analytics';

export type PortfolioProject = {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  tools: string[];
  summary: string;
  details: string[];
  metrics: string[];
};

export const profile = {
  name: 'Siddharth Dahal',
  displayName: 'SIDDHARTH DAHAL',
  positioning: 'MBA Finance Graduate | Financial Modeling, Valuation (DCF/FCFF) & Equity Research',
  location: 'Guwahati, Assam, India',
  phone: '+91 7576031799',
  email: 'siddharthdahal5@gmail.com',
  linkedin: 'linkedin.com/in/siddharth-dahal-sd11',
  linkedinUrl: 'https://linkedin.com/in/siddharth-dahal-sd11',
  cvPath: '/Siddharth_Dahal_CV_.pdf',
};

export const heroMetrics = [
  { value: '9.3/10.0', label: 'MBA Finance CGPA' },
  { value: '10+', label: 'Listed Enterprises Modeled' },
  { value: '₹59,850 Cr–₹4.58L Cr', label: 'EV Coverage' },
  { value: '11', label: 'Verified Finance Projects' },
];

export const experiences = [
  {
    company: 'PredictRAM (Params Data Provider Pvt. Ltd.)',
    role: 'Financial Research Associate',
    location: 'New Delhi (Virtual)',
    period: 'Jan. 2026 – Apr. 2026',
    bullets: [
      'Built and maintained multi-year financial models, forecasts, and valuation sheets for 10+ listed enterprises across diverse sectors (EV range: ₹59,850 Cr–₹4,58,079 Cr).',
      'Generated executive-level sector research reports and macroeconomic trend analyses, using quantitative data models while actively building Python capabilities for future predictive analytics.',
      'Performed complex DCF (FCFF) valuations, WACC estimation, Comparable Company Analyses, and multi-variable Sensitivity Grids to establish intrinsic business value.',
      'Structured and normalized raw financial data from annual reports into integrated 3-statement models using Advanced Excel.',
    ],
  },
  {
    company: 'Sapient Finserv Pvt. Ltd.',
    role: 'Operations Executive',
    location: 'Guwahati, Assam',
    period: 'Jun. 2024 – Oct. 2024',
    bullets: [
      'Built and automated weekly operational dashboards and performance tracking reports using Advanced Excel for cross-functional management review.',
      'Collaborated with operations, compliance, and onboarding teams to streamline service workflows and maintain data accuracy across client accounts.',
      'Monitored real-time SEBI compliance guidelines and internal operational standards to protect data integrity and service quality.',
    ],
  },
  {
    company: 'Bijoy Agarwala & Associates',
    role: 'Accounts & Finance Intern',
    location: 'Guwahati, Assam',
    period: 'Feb. 2024 – May 2024',
    bullets: [
      'Conducted monthly variance analysis, budget tracking, and financial trend reviews during client statutory audit engagements.',
      'Supported month-end close procedures by executing AP/AR reconciliations, bank reconciliations, and general ledger verification.',
      'Prepared compliant Balance Sheets, Profit & Loss Statements, and Cash Flow Statements adhering to Indian GAAP standards.',
    ],
  },
];

export const education = [
  {
    institution: "Vignan's Foundation for Science, Technology & Research",
    degree: 'Master of Business Administration (MBA) - Finance',
    location: 'Guntur, Andhra Pradesh',
    grade: 'CGPA: 9.3/10.0',
    period: 'Jun. 2024 – May 2026',
  },
  {
    institution: 'NERIM Commerce College (Affiliated to Gauhati University)',
    degree: 'Bachelor of Commerce (B.Com) - Accounts and Finance',
    location: 'Guwahati, Assam',
    grade: 'CGPA: 7.18/10.0',
    period: 'Aug. 2019 – Sep. 2022',
  },
];

export const technicalSkills = [
  'Advanced Excel',
  'Financial Modelling',
  'DCF/FCFF',
  'Financial Analysis',
  'Income Statement',
  'Balance Sheet and Cash Flow Statement (3-Statement Modelling)',
  'Forecasting',
  'PowerPoint',
];

export const learningSkills = ['Python', 'SQL', 'Power BI'];

export const certifications = [
  { name: 'Bank of America Investment Banking Job Simulation', issuer: 'Forage' },
  { name: 'The Complete Financial Analyst Course', issuer: 'Udemy' },
  { name: 'Generative AI', issuer: 'Outskill' },
  { name: 'Advance Diploma in Computer Application', issuer: 'SPI' },
];

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Professional' },
  { name: 'Assamese', level: 'Professional' },
  { name: 'Nepali', level: 'Native' },
];

export const projects: PortfolioProject[] = [
  {
    id: 'infosys-financial-modeling',
    number: '01',
    title: 'Infosys Ltd. — Financial Modeling, Valuation & Reporting',
    category: 'Valuation & Modeling',
    tools: ['Advanced Excel', 'Annual Reports'],
    summary: 'Built a 10-year integrated 3-statement model and a full valuation and reporting framework for Infosys Ltd.',
    details: [
      'Built a 10-year integrated 3-statement model (FY17–FY26) tracking 20+ key financial, efficiency, and return metrics.',
      'Executed DCF (FCFF) valuation with mid-year convention, Sensitivity Matrices, Football Field Visualization, DuPont Analysis, Altman Z-Score, and Monte Carlo Simulation.',
      'Performed Comparable Company Analysis against Indian IT peers (TCS, HCL Technologies, Wipro, LTIMindtree, Tech Mahindra, Persistent Systems, Oracle Financial Services) using EV/Revenue, EV/EBITDA, and P/E multiples.',
    ],
    metrics: ['Sales CAGR ~11.4%', 'EBITDA Margin ~25.5%', 'ROIC ~61.9%', 'WACC: 7.95%', 'Expected Growth: 8.1%', 'Terminal Growth: 6.8%', 'Tax Rate: 29%'],
  },
  {
    id: 'multi-sector-equity-trend',
    number: '02',
    title: 'Multi-Sector Equity & Trend Analysis (Mining & Media)',
    category: 'Equity Research',
    tools: ['Advanced Excel'],
    summary: 'Developed cross-sector forecasts and peer benchmarks across Mining and Media listed entities.',
    details: [
      'Developed 6-year P&L forecasts using weighted-average projections for major listed entities across Mining (Coal India, NMDC, HZL) and Media (Sun TV, Zee, PVR Inox).',
      'Applied statistical percentile benchmarking (High, 75th, Median, 25th, Low) across peer groups to surface underlying metric variances and operational insights.',
    ],
    metrics: ['6-year P&L forecasts', 'High / 75th / Median / 25th / Low benchmarking'],
  },
  {
    id: 'tesla-case-study',
    number: '03',
    title: 'Tesla Practical Case Study — Integrated Financial Model',
    category: 'Valuation & Modeling',
    tools: ['Advanced Excel'],
    summary: 'Built a comprehensive USD 3-statement model with operating, market-driver, and financing modules.',
    details: [
      'Comprehensive USD 3-statement financial model built on historical actuals (FY14–2018 H1).',
      'Included dedicated modules for Automotive Deliveries, Revenue & Gross Profit (Automotive, Energy Generation & Storage, Services & Other), OpEx Comparables, PP&E, Working Capital, and Financing.',
      'Incorporated market drivers: US 10-Year Treasury Yield (3.07%), Market Risk Premium (5.0%), Beta (0.78), Corporate Tax Rate (30%), and Expected Inflation (2.0%).',
    ],
    metrics: ['Currency: USD', 'US 10-Year Treasury Yield: 3.07%', 'Market Risk Premium: 5.0%', 'Beta: 0.78', 'Corporate Tax Rate: 30%', 'Expected Inflation: 2.0%'],
  },
  {
    id: 'wacc-regression-beta',
    number: '04',
    title: 'WACC & Regression Beta Valuation Model (Indian FMCG & Retail)',
    category: 'Valuation & Modeling',
    tools: ['Advanced Excel'],
    summary: 'Built peer-based WACC and regression beta analysis across Indian FMCG and Retail / Consumer Tech peers.',
    details: [
      'Multi-peer WACC and Beta Comps analysis in INR across Indian FMCG peers (Hindustan Unilever, Nestle India, Britannia Industries, Godrej Consumer, Dabur India) and Indian Retail/Consumer Tech peers (Avenue Supermarts, Trent, Swiggy Ltd., Info Edge, FSN E-Commerce).',
      'Built 1-year weekly return regression beta schedules against Nifty returns with Beta Drifting and Adjusted Beta calculations.',
    ],
    metrics: ['Pre-Tax Cost of Debt: 6.28%', 'Tax Rate: 30.00%', 'Post Tax Cost of Debt: 4.39%', 'Cost of Equity: 9.31%', 'WACC: 9.24%'],
  },
  {
    id: 'abc-fast-food-pitch',
    number: '05',
    title: 'ABC Fast Food — QSR Investment Pitch Deck',
    category: 'Investment Presentations',
    tools: ['PowerPoint'],
    summary: 'Created a 10-slide investor pitch deck for a ₹50 Lakh QSR investment opportunity.',
    details: [
      "10-slide investor pitch deck for a ₹50 Lakh QSR investment opportunity targeting India's foodservice market.",
      'Covers Business Model, Competitive Positioning, SWOT Analysis, Use of Funds, 5-Year Financial Outlook, Break-Even & Unit Economics Waterfall, and ROI/Payback Trajectory.',
    ],
    metrics: ['Investment opportunity: ₹50 Lakh', 'India foodservice market: USD 126 bn in 2026 to USD 282 bn by 2034', '~10.6% CAGR', 'AOV ₹220 vs. KFC ₹450 / Burger King ₹400', '60% core allocation: 30% Fit-out, 16% Kitchen, 14% Working Capital'],
  },
  {
    id: 'lbo-modeling',
    number: '06',
    title: 'LBO Modeling — M&A & Real Estate Mini Models',
    category: 'Valuation & Modeling',
    tools: ['Advanced Excel'],
    summary: 'Built separate M&A and Real Estate mini LBO models with acquisition financing and deleveraging schedules.',
    details: [
      'M&A Mini LBO: Target EBITDA 7.5M at 6.0x purchase multiple (Purchase Price 45.0M; Equity 12.5M / Debt 32.5M; 4.0M annual principal repayment) modeling 3.5% EBITDA growth and 6.5x exit multiple.',
      'Real Estate Mini LBO: 12.0M purchase price (2.4M down payment / 9.6M debt; 1.8M annual principal repayment) tracking 5-year equity build and deleveraging.',
    ],
    metrics: ['Target EBITDA: 7.5M', 'Purchase Price: 45.0M', 'Equity 12.5M / Debt 32.5M', '3.5% EBITDA growth', '6.5x exit multiple', 'Real Estate purchase price: 12.0M'],
  },
  {
    id: 'corporate-scenario-model',
    number: '07',
    title: 'Multi-Year Corporate Financial Model & Scenario Forecast',
    category: 'Financial Analysis',
    tools: ['Advanced Excel'],
    summary: 'Built an integrated corporate model with historical actuals, forecasts, and Best-Case scenario modeling.',
    details: [
      'Integrated P&L, Balance Sheet, Cash Flow, Financial Liabilities, Equity Schedule, and Fixed Asset Roll Forward ($ in millions).',
      'Covered 2014–2016 actuals and 2017–2020 forecasts across Supermarkets, Discounters, Grocery, and Retail segments with Best-Case scenario modeling.',
    ],
    metrics: ['$ in millions', '2014–2016 actuals', '2017–2020 forecasts', 'Best-Case scenario modeling'],
  },
  {
    id: 'operational-driver-model',
    number: '08',
    title: '3-Statement Operational Driver Model',
    category: 'Valuation & Modeling',
    tools: ['Advanced Excel'],
    summary: 'Built a multi-year driver-based model linking market size, share, service units, revenue, COGS, and OpEx assumptions.',
    details: [
      'Multi-year driver-based model (FY23–FY29) forecasting New Equipment Market Size, Market Share, Service Maintenance Units, Revenue per Service Unit, Product & Service COGS % of Revenue, and OpEx % of Revenue.',
    ],
    metrics: ['FY23–FY29 forecast period', 'New Equipment Market Size', 'Market Share', 'Service Maintenance Units', 'Revenue per Service Unit'],
  },
  {
    id: 'trend-correlation-time-series',
    number: '09',
    title: 'Trend, Comparative, Correlation & Time-Series Analysis',
    category: 'Financial Analysis',
    tools: ['Advanced Excel'],
    summary: 'Analyzed multi-country commercial financial data using trend, margin, pricing, correlation, and lag regression techniques.',
    details: [
      'Multi-country commercial financial analytics (USA, Canada, Mexico, Brazil; 2019–2020) covering Trend Analysis, Comparative Gross Margin Analysis, Value-Based Pricing Scenarios (3 scenarios), Correlation Analysis, and Time-Series Lag Regression.',
    ],
    metrics: ['Revenue vs. Advertising Spend r = 0.5373', 'Revenue vs. Staff Costs r = 0.7020', 'R² = 0.3154', '35 observations'],
  },
  {
    id: 'saldi-presentation',
    number: '10',
    title: 'Saldi Company — Executive Financial Presentation',
    category: 'Investment Presentations',
    tools: ['PowerPoint'],
    summary: 'Created a 6-slide corporate overview covering organization, P&L performance, and balance sheet growth.',
    details: [
      '6-slide corporate overview of Saldi Company (Denver, Colorado; 91 employees worldwide; inventory storage systems supplier).',
      'Detailed organizational structure, P&L 2015 performance, and Balance Sheet 2015 growth.',
    ],
    metrics: ['6 slides', 'Denver, Colorado', '91 employees worldwide', 'P&L 2015 performance', 'Balance Sheet 2015 growth'],
  },
  {
    id: 'data-professional-survey',
    number: '11',
    title: 'Data Professional Survey — Interactive Power BI Dashboard',
    category: 'BI & Analytics',
    tools: ['Power BI'],
    summary: 'Built a single-page Power BI analytics dashboard with 10 visuals for survey-based professional insights.',
    details: [
      'Single-page Power BI analytics dashboard (10 visuals) analyzing Average Salary by Job Title, Favorite Programming Language, Country of Survey Takers (Treemap), Work-Life Balance & Salary Happiness Gauges, and Difficulty to Break into Data (Donut Chart).',
    ],
    metrics: ['Single-page dashboard', '10 visuals', 'Treemap', 'Gauges', 'Donut Chart'],
  },
];

export const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Valuation & Modeling',
  'Equity Research',
  'Financial Analysis',
  'Investment Presentations',
  'BI & Analytics',
];
