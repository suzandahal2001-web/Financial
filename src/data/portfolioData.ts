export type ProjectCategory =
  | 'Valuation & Modeling'
  | 'Equity Research'
  | 'Financial Analysis'
  | 'Investment Presentations'
  | 'BI & Analytics';

export type ProjectChartKind = 'metricBar' | 'donut' | 'line' | 'horizontalBar';

export type ProjectChart = {
  kind: ProjectChartKind;
  title: string;
  visualSummary: string;
  xKey: string;
  series: string[];
  data: Array<Record<string, string | number>>;
  tableHeaders: string[];
  tableRows: Array<Array<string | number>>;
};

export type RawProjectFile = {
  label: string;
  href: string;
};

export type PortfolioProject = {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  tools: string[];
  summary: string;
  details: string[];
  metrics: string[];
  chart: ProjectChart;
  rawFiles?: RawProjectFile[];
};

export const profile = {
  name: 'Siddharth Dahal',
  displayName: 'SIDDHARTH DAHAL',
  positioning: 'MBA Finance Graduate | Financial Modeling, Valuation (DCF/FCFF) & Equity Research',
  location: 'Guwahati, Assam, India',
  email: 'siddharthdahal5@gmail.com',
  linkedin: 'linkedin.com/in/siddharth-dahal-sd11',
  linkedinUrl: 'https://linkedin.com/in/siddharth-dahal-sd11',
  cvPath: '/Siddharth_Dahal_CV_.pdf',
  cvFileName: 'Siddharth_Dahal_CV.pdf',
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
    rawFiles: [
      { label: 'Infosys.xlsx — Integrated 3-Statement Model', href: '/project_files/Infosys.xlsx' },
      { label: 'Infosys_Company_Profile.xlsx — Company Profile', href: '/project_files/Infosys_Company_Profile.xlsx' },
    ],
    chart: {
      kind: 'metricBar',
      title: 'Operating profile',
      visualSummary: 'Tracks 10-year top-line expansion (~11.4% Sales CAGR) alongside resilient operating profitability (~25.5% EBITDA Margin, ~61.9% ROIC), triangulating intrinsic value via mid-year FCFF DCF and 10 IT peer multiples.',
      xKey: 'label',
      series: ['value'],
      data: [
        { label: 'Sales CAGR', value: 11.4 },
        { label: 'EBITDA Margin', value: 25.5 },
        { label: 'ROIC', value: 61.9 },
      ],
      tableHeaders: ['Metric', 'Verified value'],
      tableRows: [['Sales CAGR', '~11.4%'], ['EBITDA Margin', '~25.5%'], ['ROIC', '~61.9%'], ['WACC', '7.95%'], ['Terminal Growth', '6.8%']],
    },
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
    chart: {
      kind: 'metricBar',
      title: 'Verified scope profile',
      visualSummary: 'Benchmarks 6-year weighted-average P&L forecasts across Mining and Media leaders, using percentile bands to isolate top-quartile margin outperformers from sector laggards.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Forecast years', value: 6 }, { label: 'Percentile bands', value: 5 }],
      tableHeaders: ['Scope', 'Verified detail'],
      tableRows: [['Mining entities', 'Coal India, NMDC, HZL'], ['Media entities', 'Sun TV, Zee, PVR Inox'], ['Forecast horizon', '6-year P&L forecasts'], ['Benchmark bands', 'High, 75th, Median, 25th, Low']],
    },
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
    chart: {
      kind: 'metricBar',
      title: 'Macro driver summary',
      visualSummary: 'Visualizes Tesla’s revenue mix shift and gross profit trajectory from FY14 through 2018 H1, linking delivery volume assumptions directly to PP&E, working capital, and financing schedules.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'US 10Y Yield', value: 3.07 }, { label: 'Market Risk Premium', value: 5 }, { label: 'Beta', value: 0.78 }, { label: 'Tax Rate', value: 30 }, { label: 'Inflation', value: 2 }],
      tableHeaders: ['Driver', 'Verified value'],
      tableRows: [['Currency', 'USD'], ['US 10-Year Treasury Yield', '3.07%'], ['Market Risk Premium', '5.0%'], ['Beta', '0.78'], ['Corporate Tax Rate', '30%'], ['Expected Inflation', '2.0%']],
    },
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
    rawFiles: [
      { label: 'DCF_modeling_-WACC.xlsx — WACC Model', href: '/project_files/DCF_modeling_-WACC.xlsx' },
    ],
    chart: {
      kind: 'metricBar',
      title: 'WACC build',
      visualSummary: 'Contrasts 1-year Nifty regression betas and capital structures across 10 Indian consumer peers, illustrating how low-leverage FMCG names exhibit tighter beta dispersion than high-growth retail.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Pre-tax debt', value: 6.28 }, { label: 'Post-tax debt', value: 4.39 }, { label: 'Cost of equity', value: 9.31 }, { label: 'WACC', value: 9.24 }],
      tableHeaders: ['WACC component', 'Verified value'],
      tableRows: [['Pre-Tax Cost of Debt', '6.28%'], ['Tax Rate', '30.00%'], ['Post Tax Cost of Debt', '4.39%'], ['Cost of Equity', '9.31%'], ['WACC', '9.24%']],
    },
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
    chart: {
      kind: 'donut',
      title: '₹50L use of funds',
      visualSummary: 'Demonstrates a high-velocity single-outlet QSR model (180 orders/day at ₹220 AOV) achieving break-even at 119 orders/day (33.9% margin of safety) and full ₹50L capital payback in 2.06 years.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Fit-out', value: 30 }, { label: 'Kitchen', value: 16 }, { label: 'Working Capital', value: 14 }, { label: 'Capex / Buffer', value: 40 }],
      tableHeaders: ['Allocation', 'Verified share'],
      tableRows: [['Fit-out', '30%'], ['Kitchen', '16%'], ['Working Capital', '14%'], ['Capex / Buffer', '40%'], ['Food / Packaging', '₹83.60 (38%)'], ['Contribution Margin', '₹136.40 (62%)']],
    },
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
    rawFiles: [
      { label: 'LBO_Medelling_Test_Part.xlsx — LBO Mini Models', href: '/project_files/LBO_Medelling_Test_Part.xlsx' },
    ],
    chart: {
      kind: 'horizontalBar',
      title: 'Capital structure comparison',
      visualSummary: 'Illustrates how disciplined annual debt amortization and modest EBITDA expansion compound sponsor equity value over a 5-year holding period across both corporate M&A and real estate structures.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'M&A Equity', value: 12.5 }, { label: 'M&A Debt', value: 32.5 }, { label: 'Real Estate Down Payment', value: 2.4 }, { label: 'Real Estate Debt', value: 9.6 }],
      tableHeaders: ['Structure', 'Verified capital'],
      tableRows: [['M&A purchase price', '45.0M'], ['M&A equity / debt', '12.5M / 32.5M'], ['M&A annual repayment', '4.0M'], ['Real Estate purchase price', '12.0M'], ['Real Estate down payment / debt', '2.4M / 9.6M'], ['Real Estate annual repayment', '1.8M']],
    },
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
    chart: {
      kind: 'metricBar',
      title: 'Model coverage',
      visualSummary: 'Connects historical actuals (2014–2016) to a 4-year Best-Case forecast, tracking how operating leverage and fixed-asset roll-forwards expand cash reserves and reduce financial liabilities.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Actual years', value: 3 }, { label: 'Forecast years', value: 4 }, { label: 'Segments', value: 4 }],
      tableHeaders: ['Model scope', 'Verified detail'],
      tableRows: [['Currency', '$ in millions'], ['Actuals', '2014–2016'], ['Forecasts', '2017–2020'], ['Segments', 'Supermarkets, Discounters, Grocery, Retail'], ['Scenario', 'Best-Case']],
    },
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
    chart: {
      kind: 'line',
      title: 'Service maintenance trajectory',
      visualSummary: 'Maps bottom-up operational drivers—market share, service unit volume, and unit pricing—directly into multi-year margin stability across Product (83.4% COGS) and Service (62.1% COGS) lines.',
      xKey: 'period',
      series: ['units'],
      data: [{ period: 'FY23', units: 5.92 }, { period: 'FY29', units: 8.07 }],
      tableHeaders: ['Driver', 'Verified detail'],
      tableRows: [['Forecast period', 'FY23–FY29'], ['Service Maintenance Units', '5.92 to 8.07'], ['Product COGS', '83.4%'], ['Service COGS', '62.1%']],
    },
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
    rawFiles: [
      { label: 'forecasting_Regression.xlsx — Regression Analysis', href: '/project_files/forecasting_Regression.xlsx' },
    ],
    chart: {
      kind: 'metricBar',
      title: '2020 gross margin comparison',
      visualSummary: 'Pinpoints regional gross-margin disparities across four Americas markets while quantifying stronger revenue sensitivity to staffing investment (r = 0.70) than advertising spend (r = 0.54).',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Mexico', value: 81.2 }, { label: 'USA', value: 79.8 }, { label: 'Canada', value: 74.9 }, { label: 'Brazil', value: 30.9 }],
      tableHeaders: ['Market / relationship', 'Verified value'],
      tableRows: [['Mexico gross margin (2020)', '81.2%'], ['USA gross margin (2020)', '79.8%'], ['Canada gross margin (2020)', '74.9%'], ['Brazil gross margin (2020)', '30.9%'], ['Revenue vs. Advertising Spend', 'r = 0.5373'], ['Revenue vs. Staff Costs', 'r = 0.7020'], ['Lag Regression', 'R² = 0.3154, 35 observations']],
    },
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
    chart: {
      kind: 'metricBar',
      title: 'FY15 financial profile',
      visualSummary: 'Highlights consistent FY15 top-line momentum and strong capital efficiency (48% ROE, 26% ROA), backed by a liquid 2.97:1 current ratio supporting short-term obligations.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Total Revenue', value: 526449000 }, { label: 'Net Income', value: 109989150 }, { label: 'ROA', value: 26 }, { label: 'ROE', value: 48 }, { label: 'Current Ratio', value: 2.97 }],
      tableHeaders: ['FY15 KPI', 'Verified value'],
      tableRows: [['Total Revenue', '52,64,49,000'], ['Net Income', '10,99,89,150'], ['ROA', '26%'], ['ROE', '48%'], ['Current Ratio', '2.97:1']],
    },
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
    chart: {
      kind: 'metricBar',
      title: 'Dashboard visual count',
      visualSummary: 'Synthesizes global survey responses across 10 interactive visuals to compare compensation tiers by role, preferred tech stacks, and workforce sentiment on work-life balance.',
      xKey: 'label',
      series: ['value'],
      data: [{ label: 'Power BI visuals', value: 10 }],
      tableHeaders: ['Analysis area', 'Verified visual'],
      tableRows: [['Average Salary by Job Title', 'Bar chart'], ['Favorite Programming Language', 'Column chart'], ['Country of Survey Takers', 'Treemap'], ['Work-Life Balance & Salary Happiness', 'Gauges'], ['Difficulty to Break into Data', 'Donut chart']],
    },
  }
];

export const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Valuation & Modeling',
  'Equity Research',
  'Financial Analysis',
  'Investment Presentations',
  'BI & Analytics',
];
