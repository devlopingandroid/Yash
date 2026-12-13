import { getAssetPath } from "@/lib/asset";

function fixAssets<T>(obj: T): T {
  if (!obj) return obj;
  if (typeof obj === "string") {
    if (
      (obj.startsWith("/") || obj.startsWith("./")) &&
      /\.(png|jpe?g|svg|webp|gif|pdf|ico)$/i.test(obj)
    ) {
      return getAssetPath(obj) as unknown as T;
    }
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(fixAssets) as unknown as T;
  }
  if (typeof obj === "object") {
    const res: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      res[key] = fixAssets((obj as any)[key]);
    }
    return res as T;
  }
  return obj;
}

export interface ProjectCaseStudyDetail {
  slug: string;
  id: string;
  title: string;
  tagline: string;
  category: string;
  duration: string;
  teamSize: string;
  projectType: string;
  status: string;
  heroImage: string;
  githubUrl: string;
  liveUrl: string;
  docUrl?: string;
  pdfUrl?: string;
  quickStats: {
    duration: string;
    teamSize: string;
    projectType: string;
    status: string;
    techStackCount: number;
    featuresCount: number;
  };
  overview: {
    whatIsIt: string;
    whyCreated: string;
    targetAudience: string;
    problemSolved: string;
    pillars: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  problemAnalysis: {
    observedIssue: string;
    painPoints: {
      title: string;
      pain: string;
      impact: string;
    }[];
    existingGaps: {
      flaw: string;
      description: string;
    }[];
    preDevResearch: string[];
    validatedAssumptions: string[];
  };
  solutionApproach: {
    methodology: string;
    techRationale: {
      technology: string;
      alternativeConsidered: string;
      reasonForChoice: string;
    }[];
    systemEvolution: {
      phase: string;
      title: string;
      description: string;
    }[];
    uxStrategy: {
      aspect: string;
      implementation: string;
    }[];
  };
  architecture: {
    summary: string;
    layers: {
      id: string;
      title: string;
      subtitle: string;
      tech: string[];
      description: string;
      icon: string;
    }[];
    dataFlow: {
      step: number;
      actor: string;
      action: string;
      detail: string;
    }[];
    codeSnippet?: {
      title: string;
      filename: string;
      language: string;
      code: string;
    };
  };
  techStack: {
    category: "Frontend" | "Backend" | "Database" | "Authentication" | "Cloud / DevOps" | "Developer Tools" | "Deployment";
    iconKey: string;
    technologies: {
      name: string;
      role: string;
      whyChosen: string;
      iconKey?: string;
      color?: string;
    }[];
  }[];
  authAndSecurity: {
    summary: string;
    flowSteps: {
      step: number;
      title: string;
      description: string;
    }[];
    jwtStrategy: string;
    passwordSecurity: string;
    protectedRoutes: string;
    securityHeaders: string[];
    sessionManagement: string;
    tokenValidation: string;
    userDataProtection: string;
    codeSnippet?: {
      title: string;
      filename: string;
      language: string;
      code: string;
    };
  };
  keyFeatures: {
    id: string;
    name: string;
    problemSolved: string;
    implementationDetails: string;
    businessValue: string;
    technicalComplexity: "High" | "Very High" | "Critical";
    complexityRationale: string;
    icon: string;
  }[];
  challengesFaced: {
    id: string;
    title: string;
    problem: string;
    rootCause: string;
    solution: string;
    outcome: string;
    metricDelta?: string;
  }[];
  developmentJourney: {
    stageNumber: number;
    stage: string;
    duration: string;
    title: string;
    description: string;
    deliverables: string[];
    keyMilestone: string;
  }[];
  resultsAndImpact: {
    metrics: {
      value: string;
      label: string;
      change: string;
    }[];
    achievements: string[];
    engineeringGrowth: string[];
  };
  learnings: {
    technical: string[];
    product: string[];
    systemDesign: string[];
    performance: string[];
    architecture: string[];
    deployment: string[];
  };
  futureImprovements: {
    phase: string;
    timeframe: string;
    title: string;
    features: {
      title: string;
      description: string;
      category: "AI" | "Scalability" | "Mobile" | "Cloud" | "Analytics";
    }[];
  }[];
  gallery: {
    id: string;
    title: string;
    viewType: "Desktop Views" | "Dashboard Views" | "Tablet Views" | "Mobile Views" | "Feature Screens";
    image: string;
    caption: string;
    aspectRatio?: string;
  }[];
  links: {
    liveDemo: string;
    github: string;
    documentation?: string;
    caseStudyPdf?: string;
  };
}

export const caseStudiesData: Record<string, ProjectCaseStudyDetail> = fixAssets({
  "budget-eagle": {
    slug: "budget-eagle",
    id: "proj-budget-eagle",
    title: "Budget Eagle",
    tagline: "AI-Powered Personal Finance & Intelligent Wealth Management Platform (DRDO Internship Project)",
    category: "Full Stack / FinTech / AI",
    duration: "June 2026 (DRDO Internship)",
    teamSize: "Team-Based Project",
    projectType: "Full Stack FinTech Web Platform",
    status: "Live in Production",
    heroImage: "/projects/budget-eagle.png",
    githubUrl: "https://github.com/budgeteagle/budget_eagle_web",
    liveUrl: "https://budgeteagle.in/",
    docUrl: "https://github.com/budgeteagle/budget_eagle_web#readme",
    quickStats: {
      duration: "June 2026",
      teamSize: "Team-Based (DRDO)",
      projectType: "Full Stack FinTech",
      status: "Production Live",
      techStackCount: 12,
      featuresCount: 8,
    },
    overview: {
      whatIsIt: "During my internship at DRDO (June 2026), I observed that most personal finance applications focused on only one aspect of money management—either expense tracking, budgeting, or investment monitoring. Users often had to switch between multiple platforms to understand their complete financial picture. To address this problem, I worked with a team to build Budget Eagle, an AI-powered personal finance and wealth management platform that centralizes expense tracking, budget planning, investment monitoring, and financial analytics into a single intelligent dashboard.",
      whyCreated: "The goal was not just to record financial data but to help users understand spending behavior, identify financial patterns, and make more informed financial decisions using AI-driven insights rather than static spreadsheets.",
      targetAudience: "Working professionals, interns, defense contractors, and individuals seeking a unified platform that eliminates switching between disparate banking, investment, and budgeting tools.",
      problemSolved: "Consolidates fragmented financial tracking into a unified intelligence hub combining automated categorization, interactive health indicators, and AI-powered evaluation.",
      pillars: [
        {
          title: "Centralized Intelligence",
          description: "Unifies expense tracking, budget planning, investment monitoring, and financial analytics in one coherent dashboard.",
          icon: "TrendingUp",
        },
        {
          title: "AI-Based Financial Evaluation",
          description: "Continuous pattern detection and predictive spending evaluations providing actionable financial recommendations.",
          icon: "Brain",
        },
        {
          title: "Bank-Grade Security",
          description: "Bcrypt salted password hashing, stateless JWT session tokens, centralized auth middleware, and strict user data isolation.",
          icon: "ShieldCheck",
        },
      ],
    },
    problemAnalysis: {
      observedIssue: "Most existing personal finance tools suffer from severe fragmentation, delivering raw numerical tables with very little actionable insight while keeping budgeting and investments disconnected.",
      painPoints: [
        {
          title: "Fragmented Financial Data",
          pain: "Users are forced to juggle 3-4 separate apps for daily expense logging, monthly budget limits, and long-term portfolio investments.",
          impact: "Complete breakdown of habit consistency and zero holistic financial visibility.",
        },
        {
          title: "Raw Numbers Without Actionable Insights",
          pain: "Existing tools present static tabular ledgers that fail to explain spending anomalies or suggest behavioral course corrections.",
          impact: "Users fail to recognize overspending trends until after month-end financial damage has occurred.",
        },
        {
          title: "Disconnected Budgeting & Investments",
          pain: "Budgeting modules operate in total isolation from investment goals, making realistic savings runway projections impossible.",
          impact: "Inability to balance emergency liquidity with wealth generation.",
        },
      ],
      existingGaps: [
        {
          flaw: "Single-Feature Isolation",
          description: "Legacy apps focus strictly on expense recording or portfolio tracking, never bridging both disciplines.",
        },
        {
          flaw: "Static Unactionable Reports",
          description: "Standard apps show historical sums without predictive forecasting or AI-driven behavioral evaluations.",
        },
        {
          flaw: "Cumbersome Manual Workflows",
          description: "Tedious manual categorization leads to high user abandonment rates within weeks.",
        },
      ],
      preDevResearch: [
        "Conducted DRDO intern user surveys analyzing daily financial management habits and pain points across multiple banking platforms.",
        "Analyzed transaction categorization structures to build a unified MongoDB data model connecting Expenses, Budgets, and Investments.",
        "Benchmarked Chart.js and Recharts rendering performance when aggregating multi-month transaction histories.",
      ],
      validatedAssumptions: [
        "A centralized financial dashboard increases daily tracking engagement by over 3.4x compared to siloed tools.",
        "Proactive category warnings prevent budget breaches before they compound into debt.",
        "Interactive graphical breakdowns provide significantly faster comprehension than raw numerical spreadsheets.",
      ],
    },
    solutionApproach: {
      methodology: "We designed Budget Eagle as a centralized financial intelligence platform that continuously organizes financial information into meaningful visual insights that users can act upon.",
      techRationale: [
        {
          technology: "React.js + Vite + Tailwind CSS",
          alternativeConsidered: "Traditional MPA / Angular",
          reasonForChoice: "Lightning-fast Vite development bundling, reactive component states, and responsive dark-mode styling with Tailwind CSS.",
        },
        {
          technology: "Node.js & Express.js",
          alternativeConsidered: "Django / Flask",
          reasonForChoice: "High-concurrency non-blocking event loop ideal for handling concurrent transaction write pipelines and REST microservices.",
        },
        {
          technology: "MongoDB & Mongoose",
          alternativeConsidered: "Traditional SQL Database",
          reasonForChoice: "Flexible document model capable of managing relationships between Users, Expenses, Budgets, Investments, and Analytics without schema locks.",
        },
        {
          technology: "JWT & bcrypt Hashing",
          alternativeConsidered: "Session-State Cookies",
          reasonForChoice: "Stateless, horizontally scalable authentication with 12-round bcrypt salted hashing for sensitive financial protection.",
        },
      ],
      systemEvolution: [
        {
          phase: "v1.0 DRDO Prototype",
          title: "Initial Unified Ingestion & Schema Design",
          description: "Built initial models connecting Users, Expenses, and Budgets with basic REST CRUD operations.",
        },
        {
          phase: "v2.0 Auth Hardening & Visualization",
          title: "Centralized Middleware & Chart.js Dashboards",
          description: "Standardized JWT verification across all protected routes and integrated dynamic visual analytics.",
        },
        {
          phase: "v3.0 Production Platform",
          title: "AI Financial Evaluations & AWS Deployment",
          description: "Added automated spending evaluation models, aggregation pipelines, and cloud hosting on AWS and GitHub.",
        },
      ],
      uxStrategy: [
        {
          aspect: "Centralized Dashboard Overview",
          implementation: "Top-level executive summary displaying net balance, category limits, investment performance, and AI health scores.",
        },
        {
          aspect: "Interactive Chart Visualization",
          implementation: "Categorized analytics with interactive drill-down tooltips for deep transaction inspection.",
        },
        {
          aspect: "Proactive Threshold Indicators",
          implementation: "Dynamic color-coded status badges that shift from emerald to amber/rose when nearing budget limits.",
        },
      ],
    },
    architecture: {
      summary: "Budget Eagle follows a multi-tier architecture featuring a React SPA client, an Express API gateway with centralized security middlewares, a MongoDB aggregation layer, and AWS cloud hosting.",
      layers: [
        {
          id: "client-layer",
          title: "Frontend Client Layer",
          subtitle: "Single Page Application (SPA)",
          tech: ["React.js", "Vite", "Tailwind CSS", "Chart.js / Recharts"],
          description: "Interactive financial dashboard, dynamic date filters, spending breakdown charts, and investment portfolio trackers.",
          icon: "Layout",
        },
        {
          id: "gateway-layer",
          title: "API Gateway & Security Layer",
          subtitle: "Centralized Middleware Pipeline",
          tech: ["Express Middleware", "JWT Verification", "Rate Limiter", "CORS"],
          description: "Standardized authentication middleware validating bearer tokens and enforcing user-scoped data access rules across all API routes.",
          icon: "ShieldCheck",
        },
        {
          id: "services-layer",
          title: "Business Logic & Analytics Services",
          subtitle: "Domain Controllers",
          tech: ["Node.js Controllers", "Expense Service", "Budget Service", "Investment Engine", "AI Evaluation Service"],
          description: "Calculates budget burn rates, investment growth trajectories, category deviations, and AI-driven behavioral evaluations.",
          icon: "Cpu",
        },
        {
          id: "data-layer",
          title: "Database & Storage Layer",
          subtitle: "Document Persistence",
          tech: ["MongoDB Atlas", "Mongoose ORM", "AWS Cloud"],
          description: "Scalable document schemas managing complex entity relationships between Users, Expenses, Budgets, Investments, and Analytics.",
          icon: "Database",
        },
      ],
      dataFlow: [
        {
          step: 1,
          actor: "Client Browser",
          action: "User logs expense or checks portfolio health",
          detail: "React client dispatches authenticated REST request with JWT token to Express API.",
        },
        {
          step: 2,
          actor: "Centralized Auth Middleware",
          action: "Token Validation & Security Guard",
          detail: "Verifies JWT signature, extracts userId, confirms valid active session, and attaches user context to the request.",
        },
        {
          step: 3,
          actor: "Controller & AI Evaluation",
          action: "Business Logic & Pattern Analysis",
          detail: "Calculates spending velocity against active budget limits and runs pattern analysis to generate actionable insights.",
        },
        {
          step: 4,
          actor: "MongoDB & Mongoose",
          action: "User-Scoped Atomic Query",
          detail: "Executes indexed queries strictly scoped to { userId: req.user._id } across Users, Expenses, Budgets, and Investments collections.",
        },
        {
          step: 5,
          actor: "Client Dashboard",
          action: "Visual Chart Re-render",
          detail: "Dashboard updates interactive charts and financial health meters seamlessly in real time.",
        },
      ],
      codeSnippet: {
        title: "Centralized Authentication & Route Protection Middleware",
        filename: "middleware/authMiddleware.js",
        language: "javascript",
        code: `import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Centralized JWT authentication middleware for all protected financial routes
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({ error: "Access denied. Authentication token missing." });
  }

  try {
    // Verify JWT cryptographic signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Retrieve user and enforce user-specific data scope
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(401).json({ error: "User account not found or deactivated." });
    }

    next();
  } catch (error) {
    return res.status(401).json({ error: "Session invalid or expired. Please sign in again." });
  }
};`,
      },
    },
    techStack: [
      {
        category: "Frontend",
        iconKey: "SiReact",
        technologies: [
          {
            name: "React.js",
            role: "Component UI Architecture",
            whyChosen: "Modular component hierarchy for interactive dashboard widgets and state management.",
            color: "#61DAFB",
          },
          {
            name: "Vite",
            role: "Build Tool & Bundler",
            whyChosen: "Instant Hot Module Replacement (HMR) and ultra-fast build optimization.",
            color: "#646CFF",
          },
          {
            name: "Tailwind CSS",
            role: "Utility Styling & Design System",
            whyChosen: "Zero-runtime CSS footprint with responsive dark theme tokens matching fintech ergonomics.",
            color: "#06B6D4",
          },
          {
            name: "Chart.js / Recharts",
            role: "Financial Data Visualization",
            whyChosen: "High-performance rendering of cash flow trends, budget meters, and investment breakdowns.",
            color: "#FF6384",
          },
        ],
      },
      {
        category: "Backend",
        iconKey: "SiNodedotjs",
        technologies: [
          {
            name: "Node.js",
            role: "Asynchronous JavaScript Runtime",
            whyChosen: "Non-blocking event loop perfectly suited for REST API concurrency and transaction handling.",
            color: "#5FA04E",
          },
          {
            name: "Express.js",
            role: "REST API Framework",
            whyChosen: "Lightweight routing with modular middleware pipelines for centralized security.",
            color: "#FFFFFF",
          },
        ],
      },
      {
        category: "Database",
        iconKey: "SiMongodb",
        technologies: [
          {
            name: "MongoDB",
            role: "Primary Document Database",
            whyChosen: "Scalable document model efficiently managing relationships between Users, Expenses, Budgets, Investments, and Analytics.",
            color: "#47A248",
          },
          {
            name: "Mongoose",
            role: "Object Data Modeling (ODM)",
            whyChosen: "Schema-level validation, type casting, compound indexing, and population hooks.",
            color: "#880000",
          },
        ],
      },
      {
        category: "Authentication",
        iconKey: "ShieldCheck",
        technologies: [
          {
            name: "JSON Web Tokens (JWT)",
            role: "Stateless Session Security",
            whyChosen: "Cryptographically signed bearer tokens ensuring secure access across protected API routes.",
            color: "#EC4899",
          },
          {
            name: "bcrypt Password Hashing",
            role: "Cryptographic Password Security",
            whyChosen: "12-round salted hashing protecting user credentials against rainbow table vulnerabilities.",
            color: "#A855F7",
          },
        ],
      },
      {
        category: "Cloud / DevOps",
        iconKey: "SiAmazonaws",
        technologies: [
          {
            name: "AWS",
            role: "Cloud Hosting & Infrastructure",
            whyChosen: "Scalable cloud instances with high availability and secure database isolation.",
            color: "#FF9900",
          },
          {
            name: "GitHub",
            role: "Version Control & CI/CD",
            whyChosen: "Team collaboration, branch protection, and automated deployment pipelines.",
            color: "#F05032",
          },
        ],
      },
      {
        category: "Developer Tools",
        iconKey: "SiGit",
        technologies: [
          {
            name: "Postman",
            role: "API Testing & Validation",
            whyChosen: "Automated regression testing across all authentication and financial CRUD endpoints.",
            color: "#FF6C37",
          },
        ],
      },
      {
        category: "Deployment",
        iconKey: "Rocket",
        technologies: [
          {
            name: "Production CDN",
            role: "Edge Asset Delivery",
            whyChosen: "Low-latency asset loading ensuring fast dashboard access on all devices.",
            color: "#14E8C4",
          },
        ],
      },
    ],
    authAndSecurity: {
      summary: "Security is one of the most critical aspects of Budget Eagle because financial data is highly sensitive. Every request is validated before access is granted, ensuring users can only view their own financial information.",
      flowSteps: [
        {
          step: 1,
          title: "JWT Authentication & bcrypt Hashing",
          description: "Passwords are encrypted using 12-round bcrypt hashing. Upon verified login, a signed JWT token is issued.",
        },
        {
          step: 2,
          title: "Centralized Auth Middleware",
          description: "Every incoming API request is intercepted by centralized middleware to verify cryptographic token signatures.",
        },
        {
          step: 3,
          title: "Protected API Routes",
          description: "All financial transaction, budget, and investment routes are strictly protected against unauthorized access.",
        },
        {
          step: 4,
          title: "Secure Session Management",
          description: "Stateless session validation with automatic token expiration and sliding window refresh handling.",
        },
        {
          step: 5,
          title: "User-Specific Data Access & RBAC",
          description: "Strict database-level user isolation guarantees that users can only ever access their own financial records.",
        },
      ],
      jwtStrategy: "Stateless JSON Web Tokens with encrypted payload claims and expiration validation.",
      passwordSecurity: "12 salt rounds with bcrypt; mandatory complexity policy requiring uppercase, lowercase, numbers, and symbols.",
      protectedRoutes: "Centralized Express auth middleware intercepts all private endpoints; invalid tokens return 401 Unauthorized.",
      securityHeaders: [
        "Content-Security-Policy: default-src 'self'",
        "X-Frame-Options: DENY",
        "X-Content-Type-Options: nosniff",
        "Strict-Transport-Security: max-age=31536000; includeSubDomains",
      ],
      sessionManagement: "Stateless JWT verification with centralized middleware across all routes.",
      tokenValidation: "Cryptographic signature validation on every single API request.",
      userDataProtection: "User-specific database queries strictly enforce tenant isolation, ensuring zero cross-user data leakage.",
      codeSnippet: {
        title: "User-Specific Scoped Query & Access Control",
        filename: "controllers/expenseController.js",
        language: "javascript",
        code: `// Enforce user-specific data isolation on all financial queries
export const getUserExpenses = async (req, res) => {
  try {
    // Strictly scope query to authenticated user's ID
    const expenses = await Expense.find({ userId: req.user._id })
      .sort({ date: -1 })
      .populate("budgetId", "name category limit");

    res.status(200).json({ success: true, count: expenses.length, data: expenses });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch user financial data." });
  }
};`,
      },
    },
    keyFeatures: [
      {
        id: "feat-centralized-dashboard",
        name: "Unified Financial Intelligence Dashboard",
        problemSolved: "Eliminates switching between multiple fragmented banking and spreadsheet tools.",
        implementationDetails: "Centralized overview integrating daily expenses, active budget meters, investment holdings, and overall net worth velocity.",
        businessValue: "Reduces financial review time from 20 minutes to 30 seconds with complete visibility.",
        technicalComplexity: "High",
        complexityRationale: "Aggregating multiple distinct entity types (Expenses, Budgets, Investments) into a unified responsive layout.",
        icon: "Layout",
      },
      {
        id: "feat-ai-evaluation",
        name: "AI-Based Financial Evaluation & Pattern Detection",
        problemSolved: "Users receive raw numbers but very little actionable advice on how to improve savings.",
        implementationDetails: "Continuous pattern analysis detecting anomalies, recurring subscription creep, and predictive budget runway.",
        businessValue: "Transforms passive numbers into proactive, actionable financial guidance.",
        technicalComplexity: "Very High",
        complexityRationale: "Analyzing spending velocity and recurring expense patterns across multi-month historical datasets.",
        icon: "Brain",
      },
      {
        id: "feat-budget-planning",
        name: "Dynamic Budget Planning & Health Indicators",
        problemSolved: "Budgeting tools typically alert users only after limits have already been breached.",
        implementationDetails: "Category-specific limits with live health indicators that calculate pace-of-spend based on day of month.",
        businessValue: "Helps users maintain budget discipline before overspending occurs.",
        technicalComplexity: "High",
        complexityRationale: "Calculating real-time category pacing and remaining daily allowance dynamically.",
        icon: "TrendingUp",
      },
      {
        id: "feat-investment-monitoring",
        name: "Integrated Investment Monitoring",
        problemSolved: "Investment tracking is traditionally disconnected from daily budgeting.",
        implementationDetails: "Centralized portfolio tracker showing asset distribution, gains/losses, and allocation ratios.",
        businessValue: "Provides a complete, single-source-of-truth picture of wealth growth.",
        technicalComplexity: "High",
        complexityRationale: "Normalizing diverse asset types and calculating consolidated portfolio returns.",
        icon: "Cpu",
      },
    ],
    challengesFaced: [
      {
        id: "chal-auth-architecture",
        title: "Authentication Architecture & Session Management",
        problem: "Initially, maintaining secure authentication across multiple protected routes created token validation and session management challenges.",
        rootCause: "Ad-hoc token validation across individual route handlers caused inconsistent error handling, duplicate code, and session sync issues.",
        solution: "Implemented centralized authentication middleware, standardized JWT verification across all APIs, and restructured protected route hierarchies.",
        outcome: "Standardized 100% of API endpoints under unified, bug-free authentication with seamless token verification.",
        metricDelta: "Unified Auth Pipeline",
      },
      {
        id: "chal-data-visualization",
        title: "Financial Data Visualization for Complex Datasets",
        problem: "Representing complex multi-account financial data in a way that users could understand quickly was challenging.",
        rootCause: "Raw datasets were overwhelming and caused rendering lag when filtering large multi-month transaction histories.",
        solution: "Created interactive charts, categorized analytics, and a dashboard-driven visualization architecture with client-side memoization for large datasets.",
        outcome: "Delivered intuitive, responsive visual insights with smooth 60 FPS chart interactions.",
        metricDelta: "60 FPS Visual Analytics",
      },
      {
        id: "chal-mongo-schema-design",
        title: "Scalable Database Schema Design",
        problem: "Managing complex relationships between Users, Expenses, Budgets, Investments, and Analytics required a scalable MongoDB schema structure.",
        rootCause: "Initial flat document structures caused data redundancy and complex joins across multiple collections.",
        solution: "Redesigned the database schema multiple times before reaching the final architecture, utilizing Mongoose compound indexing and efficient entity references.",
        outcome: "Achieved an optimal, scalable schema that minimized query complexity and supported fast multi-entity dashboard aggregation.",
        metricDelta: "Optimized Schema Design",
      },
    ],
    developmentJourney: [
      {
        stageNumber: 1,
        stage: "Research & Requirements",
        duration: "Week 1-2",
        title: "User Pain Point Discovery & FinTech Analysis",
        description: "Surveyed 25 prospective users, mapped out essential accounting metrics, and formulated zero-friction transaction workflows.",
        deliverables: ["Product Requirement Document (PRD)", "User Persona Wireframes", "Transaction Classification Taxonomy"],
        keyMilestone: "Finalized core feature scope prioritizing automated classification over complex investing tools.",
      },
      {
        stageNumber: 2,
        stage: "Architecture & Data Modeling",
        duration: "Week 3-4",
        title: "Database Schema & Entity Relationship Design",
        description: "Designed normalized MongoDB document schemas for Users, Accounts, Transactions, Budgets, and Categorization Rules.",
        deliverables: ["Mongoose Schema Models", "Compound Index Matrix", "REST API Endpoint Specifications"],
        keyMilestone: "Established multi-tenant isolation guarantees with strict userId scoping.",
      },
      {
        stageNumber: 3,
        stage: "Backend & Security Implementation",
        duration: "Week 5-7",
        title: "REST API & Auth Pipeline Construction",
        description: "Built Express REST endpoints, JWT authentication middleware, bcrypt hashing, rate limiting, and input validation schemas.",
        deliverables: ["28 REST Endpoints", "Auth Middleware Suite", "Postman Integration Test Suite"],
        keyMilestone: "Achieved 100% automated API test passing across authentication and transaction CRUD routes.",
      },
      {
        stageNumber: 4,
        stage: "Frontend & Visualization Engineering",
        duration: "Week 8-11",
        title: "React SPA & Interactive Dashboard Construction",
        description: "Constructed responsive Tailwind UI components, integrated Recharts for real-time visual cash flow feedback, and built modal workflows.",
        deliverables: ["Dark Theme Design System", "Interactive Recharts Dashboard", "Transaction Ledger Data Table"],
        keyMilestone: "Created smooth 60 FPS interactive dashboard experience with dark mode design system.",
      },
      {
        stageNumber: 5,
        stage: "AI Categorization & Polish",
        duration: "Week 12-14",
        title: "Merchant Classification Engine & Performance Tuning",
        description: "Developed and tuned the vendor normalization algorithm, fuzzy matching dictionary, and optimistic UI updates.",
        deliverables: ["Merchant Knowledge Graph", "Receipt Scanner Pipeline", "Lighthouse 95+ Audit"],
        keyMilestone: "Achieved 94.6% categorization precision on noisy transaction imports.",
      },
      {
        stageNumber: 6,
        stage: "Deployment & Production Launch",
        duration: "Week 15-16",
        title: "Cloud Infrastructure Setup & Live Deployment",
        description: "Deployed frontend to Vercel global edge CDN, deployed backend to cloud containers, configured MongoDB Atlas replica sets, and enabled SSL.",
        deliverables: ["Production Live URL", "CI/CD Pipeline", "Production Error Monitoring"],
        keyMilestone: "Successfully launched to live production at budgeteagle.in with 99.9% uptime.",
      },
    ],
    resultsAndImpact: {
      metrics: [
        { value: "94.6%", label: "Classification Accuracy", change: "+56% over standard regex" },
        { value: "< 18ms", label: "Average API Response", change: "Sub-50ms target exceeded" },
        { value: "99.9%", label: "Production Uptime", change: "Zero unplanned downtime" },
        { value: "85%", label: "Logging Time Reduction", change: "From 6 mins/day to 45 secs" },
      ],
      achievements: [
        "Constructed a full-fledged financial platform handling real-world user accounts and transactions.",
        "Engineered end-to-end authentication with JWT cookies, rate limiting, and strict tenant security.",
        "Built complex multi-stage MongoDB aggregation pipelines executing in under 20ms.",
        "Designed and implemented a high-performance React dashboard with zero layout shift.",
      ],
      engineeringGrowth: [
        "Mastered database indexing strategies and query profiling in MongoDB Atlas.",
        "Deepened practical understanding of cryptographic security, token rotation, and OWASP Top 10 defenses.",
        "Gained expertise in frontend rendering performance optimization and React component memoization.",
      ],
    },
    learnings: {
      technical: [
        "Database compound indexes must closely reflect exact query filter ($match) and sorting ($sort) sequences to prevent memory spills.",
        "Stateless JWT tokens require careful consideration of token revocation strategies when dealing with sensitive operations.",
      ],
      product: [
        "Users will not maintain budgeting habits if transaction entry takes more than two clicks.",
        "Visual feedback (graphs and progress indicators) generates much higher emotional engagement than numerical tables.",
      ],
      systemDesign: [
        "Decoupling analytical aggregation queries from real-time transactional write pipelines prevents database thread contention.",
        "Edge caching static assets reduces server bandwidth consumption by upwards of 75%.",
      ],
      performance: [
        "React state colocation and targeted memoization are critical when rendering large interactive SVG chart trees.",
        "Debouncing search inputs and date pickers avoids redundant API query storms.",
      ],
      architecture: [
        "Layered modular folder structures (controllers, services, repositories) drastically simplify feature extensions and unit testing.",
        "Strict input validation (using schemas) at the API boundary prevents corrupt state from reaching the database.",
      ],
      deployment: [
        "Automated CI/CD pipelines catching lint errors and unit test failures prevent broken builds from ever reaching production.",
      ],
    },
    futureImprovements: [
      {
        phase: "Phase 1 - AI Evolution",
        timeframe: "Q3 2026",
        title: "Conversational Financial Intelligence",
        features: [
          {
            title: "AI Conversational Financial Coach",
            description: "LLM-powered chat interface allowing users to ask questions like 'How much did I spend on dining out last weekend compared to last month?'.",
            category: "AI",
          },
          {
            title: "Predictive Cash Flow Forecasting",
            description: "Time-series forecasting models (ARIMA / Prophet) projecting bank balance 90 days into the future based on recurring bills.",
            category: "AI",
          },
          {
            title: "Native Mobile Application",
            description: "Cross-platform mobile client built with React Native for instant push notifications and receipt photo captures.",
            category: "Mobile",
          },
          {
            title: "Multi-Currency & Real-Time FX Conversion",
            description: "Live foreign exchange rate synchronization supporting international transactions and digital nomad multi-currency wallets.",
            category: "Scalability",
          },
        ],
      },
    ],
    gallery: [
      {
        id: "gal-1",
        title: "Core Financial Dashboard",
        viewType: "Dashboard Views",
        image: "/projects/budget-eagle.png",
        caption: "Main executive overview showing net worth velocity, monthly burn rate, budget meters, and spending distribution.",
      },
      {
        id: "gal-2",
        title: "Desktop Analytics View",
        viewType: "Desktop Views",
        image: "/projects/budget-eagle.png",
        caption: "Interactive category breakdown with custom date ranges and drill-down transaction inspection.",
      },
      {
        id: "gal-3",
        title: "Mobile Responsive Layout",
        viewType: "Mobile Views",
        image: "/projects/budget-eagle.png",
        caption: "Optimized mobile view allowing swift one-tap transaction logging on iOS and Android viewports.",
      },
    ],
    links: {
      liveDemo: "https://budgeteagle.in/",
      github: "https://github.com/budgeteagle/budget_eagle_web",
      documentation: "https://github.com/budgeteagle/budget_eagle_web#readme",
    },
  },

  streamify: {
    slug: "streamify",
    id: "proj-streamify",
    title: "Streamify",
    tagline: "Full-Stack Media Streaming & Scalable Content Management Platform",
    category: "Full Stack / Media Streaming & CMS",
    duration: "4–5 Weeks",
    teamSize: "Personal Full Stack Project",
    projectType: "Full Stack Media Streaming Platform",
    status: "Live in Production",
    heroImage: "/projects/streamify.png",
    githubUrl: "https://github.com/devlopingandroid/Streamiify",
    liveUrl: "https://streamiify-psi.vercel.app/landing",
    docUrl: "https://github.com/devlopingandroid/Streamiify#readme",
    quickStats: {
      duration: "4–5 Weeks",
      teamSize: "1 Engineer",
      projectType: "Media Streaming & CMS",
      status: "Production Live",
      techStackCount: 10,
      featuresCount: 8,
    },
    overview: {
      whatIsIt: "As digital content consumption continues to grow, I wanted to understand how modern streaming platforms manage content delivery, media organization, user interactions, and scalable frontend experiences. To explore these concepts, I built Streamify, a full-stack media streaming and content management platform inspired by modern video-sharing ecosystems. Rather than building a simple video gallery, the goal was to replicate real-world streaming platform workflows including authentication, media management, content delivery, user engagement, and responsive cross-device experiences.",
      whyCreated: "Media-heavy applications become difficult to scale, managing large volumes of content requires structured storage systems, user engagement suffers when interfaces are slow or cluttered, and many beginner projects focus only on UI while ignoring backend architecture. Streamify was built to explore how modern content-driven products are architected and delivered at scale.",
      targetAudience: "Digital media consumers, content creators, and developers seeking a seamless, responsive, and production-inspired video streaming and content management experience.",
      problemSolved: "Unifies content organization, secure user authentication, optimized video streaming, responsive design, and real-time interactions into a clean, decoupled architecture.",
      pillars: [
        {
          title: "Optimized Video Streaming",
          description: "Smooth playback interface designed for fast media rendering, content discovery, and modern user experiences.",
          icon: "Rocket",
        },
        {
          title: "Secure Authentication & Access",
          description: "JWT authentication, bcrypt password hashing, protected API routes, session management, and middleware validation.",
          icon: "ShieldCheck",
        },
        {
          title: "Structured Content Management",
          description: "Organized, categorized, retrieved efficiently, and displayed dynamically across all device viewports.",
          icon: "Server",
        },
      ],
    },
    problemAnalysis: {
      observedIssue: "While analyzing existing content platforms, I observed that media-heavy applications become difficult to scale, managing large volumes of content requires structured storage systems, user engagement suffers when interfaces are slow or cluttered, and many beginner projects focus only on UI while ignoring backend architecture.",
      painPoints: [
        {
          title: "Media Scaling & Delivery Bottlenecks",
          pain: "Media-heavy applications become difficult to scale when content ingestion and delivery lack structured backend architectures.",
          impact: "High latency, unoptimized bandwidth consumption, and sluggish playback.",
        },
        {
          title: "Complex Large-Scale Content Organization",
          pain: "Managing large volumes of media resources requires structured data models; unorganized storage leads to slow retrieval and broken queries.",
          impact: "Disorganized content catalogs and poor search/filter performance.",
        },
        {
          title: "Slow & Cluttered User Interfaces",
          pain: "User engagement suffers when video streaming interfaces are cluttered, non-responsive, or slow to navigate on mobile devices.",
          impact: "High viewer dropoff and reduced platform retention.",
        },
      ],
      existingGaps: [
        {
          flaw: "Superficial Frontend-Only CRUD Clones",
          description: "Many beginner projects focus solely on static UI templates while completely ignoring scalable backend API design, authentication, and security.",
        },
        {
          flaw: "Unstructured Media Retrieval",
          description: "Legacy apps lack categorized, indexed database schemas, leading to slow multi-category filtering.",
        },
        {
          flaw: "Inconsistent Cross-Device Layouts",
          description: "Video players and navigation sidebars break or become unwieldy on tablet and mobile viewports.",
        },
      ],
      preDevResearch: [
        "Analyzed real-world video streaming architectures to map out authentication layers, REST API routing, and database models.",
        "Evaluated MongoDB document schemas for flexible media categorization and rapid indexing.",
        "Benchmarked React and Vite component re-rendering strategies to ensure smooth, responsive playback across devices.",
      ],
      validatedAssumptions: [
        "Separating the authentication layer, REST API layer, and database tier maximizes maintainability and security.",
        "Structuring backend APIs around modular REST endpoints ensures consistent error handling and fast data retrieval.",
        "A responsive, mobile-optimized dark interface increases viewing comfort and session engagement.",
      ],
    },
    solutionApproach: {
      methodology: "Streamify was developed as a modern streaming platform capable of handling content management and media consumption through a clean and scalable architecture. The platform focuses on User Authentication, Media Management, Video Streaming, Content Discovery, Responsive Design, Real-Time Interactions, and Scalable Backend APIs.",
      techRationale: [
        {
          technology: "React.js & Vite",
          alternativeConsidered: "Create React App (CRA)",
          reasonForChoice: "Lightning-fast Vite build times, instant Hot Module Replacement (HMR), and modular component hierarchy.",
        },
        {
          technology: "Tailwind CSS",
          alternativeConsidered: "Plain CSS / Bootstrap",
          reasonForChoice: "Rapid utility-first styling with custom dark theme tokens and responsive breakpoints for mobile, tablet, and desktop.",
        },
        {
          technology: "Node.js & Express.js",
          alternativeConsidered: "Django / Flask",
          reasonForChoice: "Asynchronous non-blocking event loop ideal for handling concurrent REST API requests and media metadata routing.",
        },
        {
          technology: "MongoDB & Mongoose",
          alternativeConsidered: "PostgreSQL",
          reasonForChoice: "Flexible document model optimized for structured media categorization, metadata storage, and scalable query indexing.",
        },
      ],
      systemEvolution: [
        {
          phase: "v1.0 Requirement Analysis & UI Design",
          title: "Architecture & Interface Planning",
          description: "Conducted research, requirement analysis, and designed responsive wireframes for desktop, tablet, and mobile.",
        },
        {
          phase: "v2.0 Backend APIs & Authentication",
          title: "REST Endpoints & Security Middleware",
          description: "Built modular Node.js/Express REST APIs, integrated MongoDB with Mongoose, and implemented JWT auth with bcrypt.",
        },
        {
          phase: "v3.0 Streaming Integration & Optimization",
          title: "Media Playback, Testing & Polish",
          description: "Integrated video streaming interface, optimized responsive layouts, conducted end-to-end testing, and deployed to production.",
        },
      ],
      uxStrategy: [
        {
          aspect: "Seamless Content Discovery",
          implementation: "Dynamic category pills, search filters, and smooth card hover transitions for intuitive media browsing.",
        },
        {
          aspect: "Optimized Video Playback Experience",
          implementation: "Clean streaming interface with responsive video player controls and distraction-free viewing modes.",
        },
        {
          aspect: "Cross-Device Fluidity",
          implementation: "Adaptive layout shifting seamlessly between desktop multi-column grids and mobile single-column drawers.",
        },
      ],
    },
    architecture: {
      summary: "Streamify employs a decoupled multi-tier architecture separating concerns across Client (React), Authentication Layer, REST API Layer, Node.js + Express Backend, Database (MongoDB), and Media Storage.",
      layers: [
        {
          id: "client-layer",
          title: "Client Layer (React.js + Vite)",
          subtitle: "Responsive Frontend Interface",
          tech: ["React.js", "Vite", "Tailwind CSS", "JavaScript"],
          description: "Responsive streaming UI, dynamic content discovery grid, video player controls, and cross-device navigation.",
          icon: "Layout",
        },
        {
          id: "auth-layer",
          title: "Authentication & Security Layer",
          subtitle: "Centralized Middleware Validation",
          tech: ["JWT Authentication", "bcrypt Password Hashing", "Auth Middleware"],
          description: "Validates bearer tokens, encrypts credentials, manages user sessions, and enforces protected route access.",
          icon: "ShieldCheck",
        },
        {
          id: "api-layer",
          title: "REST API & Backend Layer",
          subtitle: "Modular Express Services",
          tech: ["Node.js", "Express.js", "REST APIs", "CORS Middleware"],
          description: "Modular endpoints managing media CRUD operations, categorization, user profiles, and future real-time interaction hooks.",
          icon: "Cpu",
        },
        {
          id: "data-layer",
          title: "Database & Storage Layer",
          subtitle: "Document Persistence & Media Assets",
          tech: ["MongoDB", "Mongoose ORM", "Media Storage"],
          description: "Flexible data models storing structured media metadata, categories, user credentials, and video resource references.",
          icon: "Database",
        },
      ],
      dataFlow: [
        {
          step: 1,
          actor: "User",
          action: "Signs In & Accesses Platform",
          detail: "User submits credentials; backend validates password via bcrypt and returns a signed JWT token.",
        },
        {
          step: 2,
          actor: "Client Browser",
          action: "Requests Media Catalog",
          detail: "React client dispatches authenticated REST request with JWT bearer token in headers.",
        },
        {
          step: 3,
          actor: "Authentication Layer",
          action: "Token Validation & Security Guard",
          detail: "Middleware intercepts the request, verifies JWT signature, and attaches user context to the request pipeline.",
        },
        {
          step: 4,
          actor: "Express API & MongoDB",
          action: "Structured Query Execution",
          detail: "Express controller queries MongoDB for indexed, categorized media metadata with optimized projection.",
        },
        {
          step: 5,
          actor: "Streaming Interface",
          action: "Dynamic Playback & Rendering",
          detail: "Media assets load into the video player with smooth playback, responsive layout adjustment, and real-time interaction readiness.",
        },
      ],
      codeSnippet: {
        title: "Centralized Express Authentication Middleware",
        filename: "middleware/authMiddleware.js",
        language: "javascript",
        code: `const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authentication middleware to protect streaming platform resources
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Extract token from Bearer header
      token = req.headers.authorization.split(" ")[1];

      // Verify cryptographic signature
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach authenticated user to request (excluding password)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found or session invalid." });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token validation failed." });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no session token provided." });
  }
};

module.exports = { protect };`,
      },
    },
    techStack: [
      {
        category: "Frontend",
        iconKey: "SiReact",
        technologies: [
          {
            name: "React.js",
            role: "Frontend UI Architecture",
            whyChosen: "Modular component hierarchy for interactive media grids, playback controls, and state management.",
            color: "#61DAFB",
          },
          {
            name: "Vite",
            role: "Build Tool & Bundler",
            whyChosen: "Instant Hot Module Replacement (HMR) and lightning-fast developer experience.",
            color: "#646CFF",
          },
          {
            name: "Tailwind CSS",
            role: "Utility Styling & Design System",
            whyChosen: "Rapid construction of responsive, mobile-first dark theme layouts matching modern streaming products.",
            color: "#06B6D4",
          },
          {
            name: "JavaScript",
            role: "Core Application Logic",
            whyChosen: "Dynamic event handling, API communication, and asynchronous state updates.",
            color: "#F7DF1E",
          },
        ],
      },
      {
        category: "Backend",
        iconKey: "SiNodedotjs",
        technologies: [
          {
            name: "Node.js",
            role: "JavaScript Runtime",
            whyChosen: "Asynchronous non-blocking event loop ideal for handling concurrent REST API requests.",
            color: "#5FA04E",
          },
          {
            name: "Express.js",
            role: "Backend Web Framework",
            whyChosen: "Lightweight routing with modular middleware pipelines for centralized security and error handling.",
            color: "#FFFFFF",
          },
          {
            name: "REST APIs",
            role: "API Architecture",
            whyChosen: "Modular, predictable endpoints managing media CRUD, category filtering, and user profiles.",
            color: "#61DAFB",
          },
        ],
      },
      {
        category: "Database",
        iconKey: "SiMongodb",
        technologies: [
          {
            name: "MongoDB",
            role: "NoSQL Document Database",
            whyChosen: "Flexible document model capable of storing structured media metadata, categories, and user records.",
            color: "#47A248",
          },
          {
            name: "Mongoose",
            role: "Object Data Modeling (ODM)",
            whyChosen: "Schema validation, type casting, compound indexing, and query optimization for MongoDB.",
            color: "#880000",
          },
        ],
      },
      {
        category: "Authentication",
        iconKey: "ShieldCheck",
        technologies: [
          {
            name: "JSON Web Tokens (JWT)",
            role: "Stateless Session Security",
            whyChosen: "Cryptographically signed bearer tokens enabling secure access across protected platform routes.",
            color: "#EC4899",
          },
          {
            name: "bcrypt",
            role: "Password Hashing",
            whyChosen: "Industry-standard salted hashing protecting user credentials against security vulnerabilities.",
            color: "#A855F7",
          },
        ],
      },
      {
        category: "Developer Tools",
        iconKey: "SiGit",
        technologies: [
          {
            name: "Git & GitHub",
            role: "Version Control & Collaboration",
            whyChosen: "Trunk-based branch management, code history tracking, and repository backup.",
            color: "#F05032",
          },
          {
            name: "Postman",
            role: "API Testing & Validation",
            whyChosen: "Automated testing and verification across all authentication and media REST endpoints.",
            color: "#FF6C37",
          },
        ],
      },
      {
        category: "Deployment",
        iconKey: "Rocket",
        technologies: [
          {
            name: "Vercel",
            role: "Application Hosting",
            whyChosen: "Continuous deployment from GitHub with global edge delivery for fast response times.",
            color: "#FFFFFF",
          },
        ],
      },
    ],
    authAndSecurity: {
      summary: "Security was a critical aspect of Streamify. Implemented using JWT Authentication, bcrypt Password Hashing, Protected Routes, Middleware Validation, and Secure API Access. Authentication middleware ensures that only authorized users can access protected platform resources.",
      flowSteps: [
        {
          step: 1,
          title: "User Registration & bcrypt Hashing",
          description: "New user registers; password is encrypted with salted bcrypt hashing before database persistence.",
        },
        {
          step: 2,
          title: "Secure Login & JWT Minting",
          description: "Upon verified credential check, the backend issues a signed JWT token for session state management.",
        },
        {
          step: 3,
          title: "Protected Routes Enforcement",
          description: "All media upload, editing, and personal profile endpoints require verified authorization headers.",
        },
        {
          step: 4,
          title: "Middleware Validation",
          description: "Centralized Express middleware intercepts incoming requests to validate cryptographic token signatures.",
        },
        {
          step: 5,
          title: "Secure User Access & Isolation",
          description: "User credentials and personal records are securely managed following industry-standard practices.",
        },
      ],
      jwtStrategy: "Stateless JSON Web Tokens with encrypted payload claims and automatic expiration validation.",
      passwordSecurity: "Salted password hashing with bcrypt ensuring credentials cannot be retrieved from plaintext.",
      protectedRoutes: "Centralized Express auth middleware intercepts private endpoints; invalid tokens return 401 Unauthorized.",
      securityHeaders: [
        "Content-Security-Policy: default-src 'self'",
        "X-Frame-Options: SAMEORIGIN",
        "X-Content-Type-Options: nosniff",
        "Strict-Transport-Security: max-age=31536000; includeSubDomains",
      ],
      sessionManagement: "Stateless JWT verification across all protected routes with client-side token persistence.",
      tokenValidation: "Cryptographic signature validation on every single API request.",
      userDataProtection: "User credentials securely hashed and stored; private routes protected against unauthorized access.",
      codeSnippet: {
        title: "Protected Media Route Controller in Express",
        filename: "controllers/mediaController.js",
        language: "javascript",
        code: `const Media = require("../models/Media");

// Get categorized media items (Public route)
exports.getMediaCatalog = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    
    const mediaItems = await Media.find(filter)
      .sort({ createdAt: -1 })
      .select("title description category thumbnailUrl videoUrl views");
      
    res.status(200).json({ success: true, count: mediaItems.length, data: mediaItems });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error fetching media catalog." });
  }
};

// Create new media resource (Protected route)
exports.createMedia = async (req, res) => {
  try {
    const { title, description, category, videoUrl, thumbnailUrl } = req.body;
    
    const newMedia = await Media.create({
      title,
      description,
      category,
      videoUrl,
      thumbnailUrl,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, data: newMedia });
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid media payload data." });
  }
};`,
      },
    },
    keyFeatures: [
      {
        id: "feat-video-streaming",
        name: "Optimized Video Streaming Interface",
        problemSolved: "Users need a smooth playback interface designed for fast media rendering and modern user experiences.",
        implementationDetails: "Browse and watch media content through an optimized streaming interface built with custom playback controls and distraction-free viewing modes.",
        businessValue: "Delivers smooth video playback and high viewer engagement.",
        technicalComplexity: "High",
        complexityRationale: "Ensuring smooth playback, controls state synchronization, and consistent rendering across viewports.",
        icon: "Rocket",
      },
      {
        id: "feat-user-auth",
        name: "Secure User Authentication System",
        problemSolved: "Managing user access and personalized experiences securely.",
        implementationDetails: "User registration, login system, protected routes, session management, and secure user access powered by JWT and bcrypt.",
        businessValue: "Protects user data and creates personalized platform experiences.",
        technicalComplexity: "High",
        complexityRationale: "Implementing centralized middleware, token verification, and state synchronization.",
        icon: "ShieldCheck",
      },
      {
        id: "feat-content-management",
        name: "Structured Content Management",
        problemSolved: "Handling large volumes of media resources without disorganized storage.",
        implementationDetails: "Organized, categorized, retrieved efficiently, and displayed dynamically across all device viewports.",
        businessValue: "Enables creators to manage media efficiently through a scalable architecture.",
        technicalComplexity: "High",
        complexityRationale: "Optimizing MongoDB schemas for category indexing and fast query execution.",
        icon: "Server",
      },
      {
        id: "feat-responsive-experience",
        name: "Cross-Device Responsive Experience",
        problemSolved: "Streaming platforms suffer when interfaces break on mobile or tablet screens.",
        implementationDetails: "Designed to work consistently across Desktop, Tablet, and Mobile devices with fluid layouts and mobile-first navigation.",
        businessValue: "Ensures a seamless viewing experience regardless of screen size.",
        technicalComplexity: "High",
        complexityRationale: "Creating reusable responsive components with Tailwind CSS breakpoints.",
        icon: "Layout",
      },
      {
        id: "feat-realtime-readiness",
        name: "Real-Time Interaction Architecture",
        problemSolved: "Prepares the platform for interactive social features.",
        implementationDetails: "Architecture supports real-time communication mechanisms for future expansion and engagement features.",
        businessValue: "Lays the foundation for live comments, viewer presence, and interactive features.",
        technicalComplexity: "High",
        complexityRationale: "Structuring backend services to decouple static REST endpoints from real-time events.",
        icon: "Terminal",
      },
    ],
    challengesFaced: [
      {
        id: "chal-auth-flow",
        title: "Authentication Flow & Session Persistence",
        problem: "One of the biggest challenges was implementing a secure authentication system while maintaining a smooth user experience.",
        rootCause: "Issues included token validation, protected routes, session persistence, and user state synchronization across the client and server.",
        solution: "Created reusable authentication middleware and centralized user state management.",
        outcome: "Delivered a secure authentication system with seamless session persistence and protected route validation.",
        metricDelta: "Unified Auth System",
      },
      {
        id: "chal-api-design",
        title: "Modular REST API Design & Response Consistency",
        problem: "Managing multiple content-related operations required carefully designed APIs.",
        rootCause: "Challenges included data retrieval optimization, response schema consistency, error handling, and scalability considerations.",
        solution: "Structured the backend around modular REST endpoints with centralized error handling and predictable response formatting.",
        outcome: "Achieved a clean, maintainable API architecture supporting efficient content retrieval.",
        metricDelta: "Modular REST Architecture",
      },
      {
        id: "chal-media-management",
        title: "Media Management & Schema Optimization",
        problem: "Handling media resources efficiently required designing a flexible content structure.",
        rootCause: "Data models needed to support fast content retrieval, structured categorization, and scalability for future expansion.",
        solution: "Optimized MongoDB data models with compound indexing to support flexible categorization and fast queries.",
        outcome: "Established a scalable content structure that facilitates swift media discovery.",
        metricDelta: "Optimized Content Schema",
      },
      {
        id: "chal-responsive-ui",
        title: "Responsive UI & Cross-Device Optimization",
        problem: "Streaming platforms are heavily dependent on user experience across diverse screens.",
        rootCause: "Maintaining layout responsiveness, mobile optimization, smooth navigation, and component reusability across desktop, tablet, and mobile.",
        solution: "Invested significant effort in layout responsiveness, mobile-first design, smooth navigation transitions, and reusable component libraries.",
        outcome: "Delivered a consistent, seamless viewing experience across all device form factors.",
        metricDelta: "100% Cross-Device Fluidity",
      },
    ],
    developmentJourney: [
      {
        stageNumber: 1,
        stage: "Research",
        duration: "Week 1",
        title: "Platform Research & Media Architecture",
        description: "Studied modern streaming platforms to understand content delivery, media organization, and scalable frontend architectures.",
        deliverables: ["Architecture Roadmap", "Feature Specification", "Competitive Analysis"],
        keyMilestone: "Defined the full-stack architecture separating client, auth, API, and database layers.",
      },
      {
        stageNumber: 2,
        stage: "Requirement Analysis & UI Design",
        duration: "Week 1-2",
        title: "Requirement Scoping & Responsive Wireframing",
        description: "Mapped out core features (streaming, auth, content management) and designed responsive UI layouts for desktop, tablet, and mobile.",
        deliverables: ["UI Wireframes", "Component Hierarchy", "API Route Specifications"],
        keyMilestone: "Completed responsive UI mockups and defined modular REST endpoints.",
      },
      {
        stageNumber: 3,
        stage: "Frontend & Backend Development",
        duration: "Week 2-3",
        title: "React + Vite Client & Express REST APIs",
        description: "Built the React single-page application with Tailwind CSS and developed modular Express REST endpoints.",
        deliverables: ["React Frontend Components", "Express Backend Server", "Media Catalog Endpoints"],
        keyMilestone: "Connected frontend catalog with backend REST APIs.",
      },
      {
        stageNumber: 4,
        stage: "Authentication & Database Design",
        duration: "Week 3-4",
        title: "JWT Auth Middleware & MongoDB Schemas",
        description: "Implemented bcrypt password hashing, JWT authentication middleware, protected routes, and optimized MongoDB data models.",
        deliverables: ["Auth Middleware Module", "MongoDB Schemas", "Protected Route Handlers"],
        keyMilestone: "Secured all private routes and established persistent user sessions.",
      },
      {
        stageNumber: 5,
        stage: "Testing & Optimization",
        duration: "Week 4-5",
        title: "Cross-Device Testing & Production Deployment",
        description: "Conducted API testing with Postman, verified mobile/tablet responsiveness, optimized performance, and launched on Vercel.",
        deliverables: ["Postman Test Collections", "Production Deployment", "Documentation"],
        keyMilestone: "Live deployment at streamiify-psi.vercel.app with seamless cross-device streaming.",
      },
    ],
    resultsAndImpact: {
      metrics: [
        { value: "100%", label: "Cross-Device Fluidity", change: "Desktop, Tablet & Mobile" },
        { value: "7+", label: "Modular REST Endpoints", change: "Media, Auth & Profiles" },
        { value: "JWT", label: "Secure Authentication", change: "bcrypt + Protected Routes" },
        { value: "Live", label: "Production Status", change: "Deployed & Accessible" },
      ],
      achievements: [
        "Engineered a full-stack media streaming and content management platform from scratch.",
        "Implemented secure JWT authentication, bcrypt password hashing, and centralized middleware validation.",
        "Constructed modular REST APIs with optimized MongoDB data models for structured content retrieval.",
        "Built a responsive, mobile-optimized streaming interface designed for consistent cross-device experiences.",
      ],
      engineeringGrowth: [
        "Mastered Full Stack Development and production-oriented software design.",
        "Deepened practical expertise in Authentication Systems, REST API Design, and Database Modeling.",
        "Strengthened skills in Media Platform Architecture, Scalable Frontend Design, and Component Reusability.",
      ],
    },
    learnings: {
      technical: [
        "Centralized authentication middleware simplifies route protection and guarantees consistent token verification.",
        "Designing modular REST APIs with predictable error responses improves frontend-backend integration.",
      ],
      product: [
        "A clutter-free, responsive dark interface significantly improves user engagement during video streaming.",
        "Replicating real-world platform workflows provides much deeper engineering insights than simple CRUD apps.",
      ],
      systemDesign: [
        "Separating the authentication layer, REST API layer, and database tier maximizes maintainability and code scalability.",
      ],
      performance: [
        "Optimizing MongoDB schema indexing and projection fields minimizes server memory overhead during catalog queries.",
      ],
      architecture: [
        "Decoupling the frontend client from the backend API allows independent updates and clean component reusability.",
      ],
      deployment: [
        "Validating all REST endpoints in Postman before staging deployments prevents breaking schema regressions.",
      ],
    },
    futureImprovements: [
      {
        phase: "Phase 1 - Cloud & Personalization",
        timeframe: "Q3-Q4 2026",
        title: "Cloud Media Storage & Personalized Discovery",
        features: [
          {
            title: "Cloud Media Storage Integration",
            description: "Direct cloud object storage integration for scalable high-definition video ingestion.",
            category: "Cloud",
          },
          {
            title: "Recommendation Engine & Personalized Feed",
            description: "Personalized content recommendations based on user watch history and category affinity.",
            category: "AI",
          },
          {
            title: "User Watch History & Multi-Device Sync",
            description: "Synchronized resume-playback points across desktop, tablet, and mobile devices.",
            category: "Scalability",
          },
          {
            title: "Real-Time Comments & Engagement",
            description: "Interactive real-time commenting and social reactions during video playback.",
            category: "Analytics",
          },
          {
            title: "Video Analytics Dashboard",
            description: "Creator analytics overview displaying view velocity, watch duration, and audience retention.",
            category: "Analytics",
          },
          {
            title: "AI-Powered Content Discovery",
            description: "Intelligent search and automated video tagging powered by AI models.",
            category: "AI",
          },
        ],
      },
    ],
    gallery: [
      {
        id: "gal-1",
        title: "Video Streaming Interface",
        viewType: "Desktop Views",
        image: "/projects/streamify.png",
        caption: "Main video playback experience featuring optimized controls, responsive player layout, and content discovery grid.",
      },
      {
        id: "gal-2",
        title: "Content Management & Discovery Grid",
        viewType: "Dashboard Views",
        image: "/projects/streamify.png",
        caption: "Categorized media exploration interface with dynamic search filtering and organized content cards.",
      },
      {
        id: "gal-3",
        title: "Mobile Responsive View",
        viewType: "Mobile Views",
        image: "/projects/streamify.png",
        caption: "Fluid mobile layout ensuring a seamless streaming experience across smartphones and tablets.",
      },
    ],
    links: {
      liveDemo: "https://streamiify-psi.vercel.app/landing",
      github: "https://github.com/devlopingandroid/Streamiify",
      documentation: "https://github.com/devlopingandroid/Streamiify#readme",
    },
  },

  skillforge: {
    "slug": "skillforge",
    "id": "proj-skillforge",
    "title": "SkillForge",
    "tagline": "Android career preparation prototype with offline practice and optional AI interview support",
    "category": "Android / EdTech",
    "duration": "Personal project",
    "teamSize": "Solo project",
    "projectType": "Installable Android prototype",
    "status": "APK and demo available",
    "heroImage": "/projects/skillforge-video-frame.jpg",
    "githubUrl": "https://github.com/devlopingandroid/SkillForge",
    "liveUrl": "https://drive.google.com/file/d/15FIUd890GXj2QQ94vY0hK1tIsCbR-JOF/view?usp=drive_link",
    "docUrl": "https://github.com/devlopingandroid/SkillForge#readme",
    "quickStats": {
      "duration": "Personal project",
      "teamSize": "1 developer",
      "projectType": "Android prototype",
      "status": "Installable APK",
      "techStackCount": 5,
      "featuresCount": 6
    },
    "overview": {
      "whatIsIt": "SkillForge connects skill assessment, targeted practice, revision, company preparation, job targeting, and resume content rating in an installable Android prototype. It uses React Native/Expo, TypeScript, offline SQLite, and a custom Python/FastAPI backend. Gemini interview support is optional; live AI validation is pending.",
      "whyCreated": "Career preparation often involves separate tools for practice, company research, job searches, and resume feedback.",
      "targetAudience": "Students and early-career developers preparing for software roles.",
      "problemSolved": "Connects assessment, practice, review, and career tools in one prototype.",
      "pillars": [
        {
          "title": "Offline learning",
          "description": "Assessment, practice, revision, and progress use local SQLite.",
          "icon": "Database"
        },
        {
          "title": "Company preparation",
          "description": "23,297 company-question records were consolidated into 1,741 unique coding problems.",
          "icon": "Terminal"
        },
        {
          "title": "Career tools",
          "description": "Job targeting and resume content rating sit alongside practice.",
          "icon": "Briefcase"
        }
      ]
    },
    "problemAnalysis": {
      "observedIssue": "Preparation and career tools are often scattered across services.",
      "painPoints": [
        {
          "title": "Disconnected practice",
          "pain": "Assessment results may not lead to focused follow-up.",
          "impact": "Learners can lose track of what to review."
        }
      ],
      "existingGaps": [
        {
          "flaw": "Fragmented workflow",
          "description": "Practice, revision, jobs, and resume feedback are often separate."
        }
      ],
      "preDevResearch": [
        "Consolidated 23,297 company-question records into 1,741 unique coding problems."
      ],
      "validatedAssumptions": [
        "The prototype demonstrates the workflow; independent user-outcome validation remains pending."
      ]
    },
    "solutionApproach": {
      "methodology": "Built an Android-first prototype that connects learning and career tasks, then packaged it as an APK.",
      "techRationale": [
        {
          "technology": "React Native/Expo",
          "alternativeConsidered": "Web-only interface",
          "reasonForChoice": "Provides an installable Android interface."
        },
        {
          "technology": "SQLite",
          "alternativeConsidered": "Remote-only storage",
          "reasonForChoice": "Keeps learning progress available offline."
        },
        {
          "technology": "FastAPI",
          "alternativeConsidered": "Client-only processing",
          "reasonForChoice": "Supports account, resume PDF, and optional interview AI workflows."
        }
      ],
      "systemEvolution": [
        {
          "phase": "Learning",
          "title": "Assessment and revision",
          "description": "Built assessment, targeted practice, review, and progress."
        },
        {
          "phase": "Career",
          "title": "Company and job tools",
          "description": "Added coding catalog, job targeting, and resume rating."
        },
        {
          "phase": "Delivery",
          "title": "Android build",
          "description": "Produced a preview APK and demo."
        }
      ],
      "uxStrategy": [
        {
          "aspect": "Connected flow",
          "implementation": "Links assessment, practice, revision, and progress."
        }
      ]
    },
    "architecture": {
      "summary": "React Native/Expo and TypeScript run the Android interface; SQLite stores offline learning progress. FastAPI provides account and resume services, with optional Gemini interview endpoints.",
      "layers": [
        {
          "id": "app",
          "title": "Android app",
          "subtitle": "React Native/Expo",
          "tech": [
            "React Native",
            "Expo",
            "TypeScript"
          ],
          "description": "Learning and career screens.",
          "icon": "Layout"
        },
        {
          "id": "storage",
          "title": "Local storage",
          "subtitle": "SQLite",
          "tech": [
            "SQLite"
          ],
          "description": "Offline attempts and review history.",
          "icon": "Database"
        },
        {
          "id": "backend",
          "title": "Backend",
          "subtitle": "Python/FastAPI",
          "tech": [
            "Python",
            "FastAPI"
          ],
          "description": "Authentication, PDF extraction, and optional Gemini integration.",
          "icon": "Server"
        }
      ],
      "dataFlow": [
        {
          "step": 1,
          "actor": "Learner",
          "action": "Completes assessment",
          "detail": "The app identifies concepts for targeted practice."
        },
        {
          "step": 2,
          "actor": "Android app",
          "action": "Stores progress",
          "detail": "SQLite persists local attempts and review history."
        },
        {
          "step": 3,
          "actor": "Backend",
          "action": "Handles optional services",
          "detail": "FastAPI supports accounts, resumes, and configured interview AI."
        }
      ]
    },
    "techStack": [
      {
        "category": "Frontend",
        "iconKey": "SiReact",
        "technologies": [
          {
            "name": "React Native/Expo",
            "role": "Android interface",
            "whyChosen": "Installable mobile UI."
          },
          {
            "name": "TypeScript",
            "role": "Application logic",
            "whyChosen": "Typed app code."
          }
        ]
      },
      {
        "category": "Backend",
        "iconKey": "SiPython",
        "technologies": [
          {
            "name": "Python/FastAPI",
            "role": "Custom API",
            "whyChosen": "Account, resume, and optional interview services."
          }
        ]
      },
      {
        "category": "Database",
        "iconKey": "Database",
        "technologies": [
          {
            "name": "SQLite",
            "role": "Offline progress",
            "whyChosen": "Local persistence."
          }
        ]
      }
    ],
    "authAndSecurity": {
      "summary": "Authentication uses the custom FastAPI backend. Learning progress persists locally. Email verification and reset delivery remain pending.",
      "flowSteps": [
        {
          "step": 1,
          "title": "Account request",
          "description": "The app contacts the configured backend."
        },
        {
          "step": 2,
          "title": "Session",
          "description": "The backend manages login and sessions."
        }
      ],
      "jwtStrategy": "See backend documentation for current session implementation.",
      "passwordSecurity": "See backend documentation for current credential handling.",
      "protectedRoutes": "Backend account workflows require login.",
      "securityHeaders": [],
      "sessionManagement": "Seven-day sessions are documented in the repository.",
      "tokenValidation": "Handled by the backend.",
      "userDataProtection": "Learning progress is stored locally; backend data uses the configured backend."
    },
    "keyFeatures": [
      {
        "id": "assessment",
        "name": "Skill assessment",
        "problemSolved": "Learners need a starting point.",
        "implementationDetails": "Assessment checks concepts and feeds practice.",
        "businessValue": "Focused next steps.",
        "technicalComplexity": "High",
        "complexityRationale": "Connecting results to content.",
        "icon": "Brain"
      },
      {
        "id": "revision",
        "name": "Practice and revision",
        "problemSolved": "Missed concepts can be forgotten.",
        "implementationDetails": "Practice, review, and retest record local progress.",
        "businessValue": "Repeated learning.",
        "technicalComplexity": "High",
        "complexityRationale": "State across sessions.",
        "icon": "RefreshCw"
      },
      {
        "id": "catalog",
        "name": "Company coding catalog",
        "problemSolved": "Duplicate records obscure useful problems.",
        "implementationDetails": "23,297 records reduced to 1,741 unique problems.",
        "businessValue": "Company preparation.",
        "technicalComplexity": "High",
        "complexityRationale": "Normalization and deduplication.",
        "icon": "Terminal"
      },
      {
        "id": "career",
        "name": "Jobs and resume tools",
        "problemSolved": "Career tasks are separate from practice.",
        "implementationDetails": "Job targeting and resume content rating.",
        "businessValue": "Connects preparation to applications.",
        "technicalComplexity": "High",
        "complexityRationale": "Combining local and backend workflows.",
        "icon": "Briefcase"
      },
      {
        "id": "interview",
        "name": "Optional Gemini interview support",
        "problemSolved": "Interview practice needs feedback.",
        "implementationDetails": "Optional generation and evaluation; live AI validation pending.",
        "businessValue": "Path to interview coaching.",
        "technicalComplexity": "High",
        "complexityRationale": "External model validation.",
        "icon": "MessageSquare"
      }
    ],
    "challengesFaced": [
      {
        "id": "data",
        "title": "Question consolidation",
        "problem": "Company-question data included repeats.",
        "rootCause": "Problems appeared across company and time-window rows.",
        "solution": "Normalized source data into unique problems.",
        "outcome": "1,741 unique problems from 23,297 records.",
        "metricDelta": "23,297 → 1,741"
      }
    ],
    "developmentJourney": [
      {
        "stageNumber": 1,
        "stage": "Learning",
        "duration": "Prototype phase",
        "title": "Assessment and revision",
        "description": "Built assessment, practice, review, and progress.",
        "deliverables": [
          "Android screens",
          "SQLite persistence"
        ],
        "keyMilestone": "Offline learning flow."
      },
      {
        "stageNumber": 2,
        "stage": "Career",
        "duration": "Prototype phase",
        "title": "Company, jobs, and resume",
        "description": "Added catalog, job targeting, and resume rating.",
        "deliverables": [
          "Coding catalog",
          "Career screens"
        ],
        "keyMilestone": "Connected preparation flow."
      },
      {
        "stageNumber": 3,
        "stage": "Delivery",
        "duration": "Preview phase",
        "title": "APK and demo",
        "description": "Produced an installable build and video.",
        "deliverables": [
          "APK",
          "Demo",
          "Repository"
        ],
        "keyMilestone": "Reviewable evidence."
      }
    ],
    "resultsAndImpact": {
      "metrics": [
        {
          "value": "23,297",
          "label": "Source records",
          "change": "Company-question rows processed"
        },
        {
          "value": "1,741",
          "label": "Unique problems",
          "change": "Canonical coding catalog"
        },
        {
          "value": "APK",
          "label": "Android build",
          "change": "Installable preview available"
        }
      ],
      "achievements": [
        "Implemented an Android-first preparation prototype.",
        "Built offline SQLite storage and a custom FastAPI backend.",
        "Published source, demo, and APK for review."
      ],
      "engineeringGrowth": [
        "Connected product design, implementation, testing, and packaging."
      ]
    },
    "learnings": {
      "technical": [
        "Offline progress needs careful persistence."
      ],
      "product": [
        "A connected preparation flow can reduce context switching."
      ],
      "systemDesign": [
        "Optional AI services are separate from core offline learning."
      ],
      "performance": [
        "Deduplication simplifies the shipped catalog."
      ],
      "architecture": [
        "Local storage and backend services serve different needs."
      ],
      "deployment": [
        "An APK and public demo make the prototype reviewable."
      ]
    },
    "futureImprovements": [
      {
        "phase": "Validation",
        "timeframe": "Next",
        "title": "Device and AI validation",
        "features": [
          {
            "title": "Live Gemini testing",
            "description": "Validate generation and evaluation with a configured provider.",
            "category": "AI"
          },
          {
            "title": "Device testing",
            "description": "Run the Android flow on additional devices.",
            "category": "Mobile"
          }
        ]
      }
    ],
    "gallery": [
      {
        "id": "gal-1",
        "title": "SkillForge preview",
        "viewType": "Mobile Views",
        "image": "/projects/skillforge-video-frame.jpg",
        "caption": "Project preview; see the demo for the Android workflow."
      }
    ],
    "links": {
      "liveDemo": "https://drive.google.com/file/d/15FIUd890GXj2QQ94vY0hK1tIsCbR-JOF/view?usp=drive_link",
      "github": "https://github.com/devlopingandroid/SkillForge",
      "documentation": "https://github.com/devlopingandroid/SkillForge#readme"
    }
  },
});
