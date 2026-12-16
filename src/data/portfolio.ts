export type SkillCategoryFilter = "All" | ".NET" | "React.js" | "SQL" | "Power BI";

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  layer: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  metricLabel: string;
  metricValue: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  iconName: "server" | "layout" | "database" | "barChart";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  tags: Exclude<SkillCategoryFilter, "All">[];
  highlights: string[];
  techStack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  stack: string[];
  description: string;
}

export interface BiFilterPreset {
  id: "all" | "erp" | "sql" | "bi";
  label: string;
  kpis: {
    label: string;
    value: string;
    delta: string;
  }[];
  series: {
    name: string;
    value: number;
    target: number;
  }[];
  queryNote: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "E. Shanmugam",
    monogram: "ES.",
    headlineRole: "Full-Stack .NET & React Developer | SQL & Power BI Specialist",
    liveStatus: "Currently Building at Infosys • .NET | React.js | SQL | Power BI",
    heroTitle: "From database schema to production interface—engineered end to end.",
    heroSubtitle:
      "Software Engineer at Infosys with 5+ years of enterprise delivery experience. I architect relational MS-SQL foundations, build resilient .NET services and React.js frontends, and transform operational data into executive Power BI insights.",
    aboutSummary:
      "Over five years of enterprise software development have taught me that reliable systems come from owning the entire vertical slice. From collaborating on a 1,000+ module enterprise product at Wondersoft to engineering modern full-stack web platforms and BI pipelines at Infosys, I bridge backend rigor, responsive UI engineering, and decision-ready analytics.",
    experienceYears: "5+ Years",
    modulesScaled: "1,000+ Modules",
    coreStackCount: "4 Core Layers",
    locationShort: "Tiruvannamalai, Tamil Nadu, India",
    locationFull:
      "No. 29, Balakrishna Naidu St, Narayanakuppam Post, Thandrampet Tk, Tiruvannamalai Dt, Tamil Nadu – 606708",
    email: "shanmugamcse88@gmail.com",
    phoneDisplay: "+91 7200411081",
    phoneHref: "tel:+917200411081",
    linkedinUrl: "https://www.linkedin.com/in/shanmugam-elumalai-7301501aa",
    linkedinHandle: "linkedin.com/in/shanmugam-elumalai-7301501aa",
  },

  navLinks: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "resume", label: "Resume", href: "#resume" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] as const,

  pipelineStages: [
    {
      id: "sql",
      step: "01",
      title: "MS-SQL Data Layer",
      shortTitle: "MS-SQL Data",
      layer: "Persistence & Schema",
      summary:
        "Normalized relational schemas, parameterized stored procedures, and user-defined functions engineered for transactional integrity and fast reporting reads.",
      deliverables: [
        "Normalized tables, indexes & constraints (MS-SQL 2019)",
        "Stored procedures & scalar/table-valued functions",
        "Execution-plan tuning for high-volume ERP queries",
      ],
      technologies: ["MS-SQL 2019", "Stored Procedures", "UDFs", "Query Tuning"],
      metricLabel: "Enterprise Scope",
      metricValue: "1,000+ Modules",
    },
    {
      id: "dotnet",
      step: "02",
      title: ".NET / C# APIs",
      shortTitle: ".NET / C# APIs",
      layer: "Domain & Service Tier",
      summary:
        "Maintainable object-oriented business logic across ASP.NET Core MVC 6 LTS, Entity Framework, ADO.NET, and legacy .NET Framework 4.5 enterprise systems.",
      deliverables: [
        "RESTful endpoints & MVC controllers with clean separation",
        "Data access via Entity Framework & tuned ADO.NET",
        "Production defect resolution & modular feature delivery",
      ],
      technologies: [".NET", "C#", "ASP.NET Core MVC", "EF & ADO.NET"],
      metricLabel: "Runtime Coverage",
      metricValue: ".NET 4.5 → Core 6+",
    },
    {
      id: "react",
      step: "03",
      title: "React.js Frontend",
      shortTitle: "React.js UI",
      layer: "Interactive Presentation",
      summary:
        "Component-driven, responsive web interfaces built with React.js, modern JavaScript (ES6+), TypeScript, and semantic HTML5/CSS3 for frictionless workflows.",
      deliverables: [
        "Reusable, accessible component architectures",
        "Responsive multi-device layouts from 320px to 4K",
        "Seamless integration with .NET backend APIs",
      ],
      technologies: ["React.js", "TypeScript / ES6+", "HTML5 / CSS3", "Bootstrap"],
      metricLabel: "Interface Standard",
      metricValue: "Mobile-First UI",
    },
    {
      id: "powerbi",
      step: "04",
      title: "Power BI Insights",
      shortTitle: "Power BI",
      layer: "Analytics & Automation",
      summary:
        "Executive-ready dashboards, paginated reports, and automated data refresh workflows connecting SQL datasets directly to business KPIs.",
      deliverables: [
        "Interactive data models in Power BI Desktop & Service",
        "Paginated operational reports via Report Builder",
        "Workflow automation triggers with Power Automate",
      ],
      technologies: ["Power BI Desktop", "Power BI Service", "Report Builder", "Power Automate"],
      metricLabel: "Decision Layer",
      metricValue: "Automated BI",
    },
  ] satisfies PipelineStage[],

  skillPillars: [
    {
      id: "backend",
      title: "Backend & .NET Ecosystem",
      subtitle: "Enterprise services & modular OOP architecture",
      iconName: "server",
      skills: [
        ".NET",
        "C#",
        "ASP.NET Core MVC",
        "ASP.NET Web Forms (.NET 4.5)",
        "Entity Framework",
        "ADO.NET",
        "Object-Oriented Programming (OOPS)",
      ],
    },
    {
      id: "frontend",
      title: "Modern Frontend",
      subtitle: "Component-driven, accessible user interfaces",
      iconName: "layout",
      skills: [
        "React.js",
        "TypeScript / JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Responsive UI Architecture",
      ],
    },
    {
      id: "database",
      title: "Data & SQL Engineering",
      subtitle: "High-integrity relational modeling & tuning",
      iconName: "database",
      skills: [
        "MS-SQL Server 2019",
        "Stored Procedures",
        "User-Defined Functions",
        "Query Optimization",
        "Relational Schema Design",
      ],
    },
    {
      id: "bi",
      title: "BI & Automation",
      subtitle: "Operational reporting & workflow orchestration",
      iconName: "barChart",
      skills: [
        "Power BI Desktop",
        "Power BI Service",
        "Power BI Report Builder",
        "Power Automate",
        "Visual Studio 2019 / VS Code / Git",
      ],
    },
  ] satisfies SkillPillar[],

  featuredProject: {
    name: "e-Tickets",
    subtitle: "Online Ticket Booking eCommerce Web Application",
    badge: "ASP.NET Core MVC 6 LTS",
    summary:
      "End-to-end transactional eCommerce ticket booking platform engineered with ASP.NET Core MVC Version 6 (LTS), featuring structured MVC separation, relational persistence, and complete checkout workflows.",
    workflowSteps: [
      {
        stage: "Catalog & Discovery",
        detail: "Event, cinema, and producer browsing with relational filtering",
      },
      {
        stage: "Cart & Session State",
        detail: "Dynamic shopping cart management with server-validated line items",
      },
      {
        stage: "Order & Persistence",
        detail: "Entity Framework Core transactional checkout and order history",
      },
      {
        stage: "Role-Based Access",
        detail: "ASP.NET Core MVC authentication and admin catalog management",
      },
    ],
    techTags: ["ASP.NET Core MVC 6 LTS", "C#", "Entity Framework Core", "MS-SQL", "Bootstrap"],
  },

  biPresets: [
    {
      id: "all",
      label: "All Modules",
      kpis: [
        { label: "Enterprise Modules", value: "1,000+", delta: "Production Scale" },
        { label: "SQL Pipeline Layer", value: "MS-SQL 2019", delta: "SPs & UDFs" },
        { label: "BI Delivery Suite", value: "Power BI", delta: "Desktop + Service" },
      ],
      series: [
        { name: "Core ERP", value: 94, target: 90 },
        { name: "SQL Layer", value: 91, target: 88 },
        { name: ".NET APIs", value: 89, target: 85 },
        { name: "React UI", value: 87, target: 82 },
        { name: "Power BI", value: 92, target: 85 },
      ],
      queryNote: "SELECT ModuleGroup, DeliveryReadiness FROM vw_EnterpriseAnalytics WHERE Active = 1",
    },
    {
      id: "erp",
      label: "Core ERP",
      kpis: [
        { label: "Product Footprint", value: "1,000+", delta: "Wondersoft Suite" },
        { label: "Backend Runtime", value: ".NET 4.5 / Core", delta: "C# + ADO.NET" },
        { label: "Workflow Focus", value: "Full-Stack", delta: "Module Delivery" },
      ],
      series: [
        { name: "Inventory", value: 96, target: 90 },
        { name: "Billing", value: 93, target: 90 },
        { name: "Procurement", value: 88, target: 85 },
        { name: "Audit Trail", value: 91, target: 85 },
        { name: "Exports", value: 85, target: 80 },
      ],
      queryNote: "EXEC dbo.usp_GetErpModuleHealth @IncludeLegacyWebForms = 1",
    },
    {
      id: "sql",
      label: "SQL Procedures",
      kpis: [
        { label: "Database Engine", value: "MS-SQL 2019", delta: "Relational Core" },
        { label: "Programmability", value: "SP + UDF", delta: "Modular Logic" },
        { label: "Optimization", value: "Index / Plan", delta: "Tuned Joins" },
      ],
      series: [
        { name: "Stored Procs", value: 95, target: 90 },
        { name: "UDFs", value: 89, target: 85 },
        { name: "Views", value: 92, target: 88 },
        { name: "Indexes", value: 88, target: 84 },
        { name: "ETL Feeds", value: 90, target: 85 },
      ],
      queryNote: "SELECT ProcedureName, ExecutionScore FROM dbo.fn_SqlOptimizationSummary()",
    },
    {
      id: "bi",
      label: "BI Reports",
      kpis: [
        { label: "Authoring", value: "BI Desktop", delta: "Star Schema" },
        { label: "Paginated Ops", value: "Report Builder", delta: "Enterprise R&D" },
        { label: "Orchestration", value: "Power Automate", delta: "Scheduled Flows" },
      ],
      series: [
        { name: "Exec KPIs", value: 94, target: 88 },
        { name: "Sales Mix", value: 90, target: 85 },
        { name: "Ops Latency", value: 86, target: 82 },
        { name: "Paginated", value: 91, target: 85 },
        { name: "Alerts", value: 88, target: 80 },
      ],
      queryNote: "EVALUATE SUMMARIZECOLUMNS('Module'[Domain], \"Coverage\", [KPI Coverage %])",
    },
  ] satisfies BiFilterPreset[],

  experience: [
    {
      id: "infosys",
      company: "Infosys",
      role: "Software Engineer / Technology Analyst",
      period: "January 2025 – Present",
      location: "India",
      isCurrent: true,
      tags: [".NET", "React.js", "SQL", "Power BI"],
      highlights: [
        "Developing and maintaining enterprise-grade web applications and analytics solutions utilizing .NET, React.js, SQL, and Power BI.",
        "Building responsive, component-driven frontend interfaces in React.js integrated with scalable .NET backend services and APIs.",
        "Designing complex SQL queries and data models to power interactive Power BI dashboards and organizational reporting workflows.",
      ],
      techStack: [".NET", "React.js", "MS-SQL", "Power BI"],
    },
    {
      id: "wondersoft",
      company: "Wondersoft Private Limited",
      role: "Associate Developer (Associate Product Development)",
      period: "September 2021 – December 2024",
      location: "India",
      tags: [".NET", "SQL", "Power BI"],
      highlights: [
        "Collaborated with cross-functional engineering teams on a large-scale enterprise product comprising 1,000+ modules.",
        "Engineered new product modules, resolved production bugs, and authored complex stored procedures and functions in ASP.NET Web Forms using C# and ADO.NET (.NET Framework 4.5).",
        "Managed database operations and development workflows using MS-SQL 2019 and Visual Studio 2019.",
        "Conducted R&D and implemented Microsoft Power BI reporting solutions tailored to organizational business requirements.",
      ],
      techStack: ["ASP.NET Web Forms", "C#", "ADO.NET (.NET 4.5)", "MS-SQL 2019", "Power BI"],
    },
    {
      id: "creepro",
      company: "Creepro Technologies Private Ltd.",
      role: "Dotnet Trainee",
      period: "March 2021 – August 2021",
      location: "India",
      tags: [".NET"],
      highlights: [
        "Acquired hands-on proficiency in Object-Oriented Programming (OOPS), C#, and ASP.NET Core MVC application architecture.",
        "Built foundational full-stack CRUD modules following clean MVC design patterns.",
      ],
      techStack: ["OOPS", "C#", "ASP.NET Core MVC"],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "be-cse",
      degree: "B.E. in Computer Science and Engineering",
      institution: "University College of Engineering – Ariyalur",
      period: "2014 – 2018",
      score: "60%",
    },
    {
      id: "hsc",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Sri Venkateswara Matric Higher Secondary School",
      period: "2014",
      score: "79%",
    },
    {
      id: "sslc",
      degree: "Secondary School Leaving Certificate (S.S.L.C)",
      institution: "Sri Venkateswara Matric Higher Secondary School",
      period: "2011",
      score: "83.4%",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: "udemy-etickets",
      title: "ASP.NET Core MVC Version 6 (LTS) — e-Tickets eCommerce",
      issuer: "Udemy Certification",
      stack: ["ASP.NET Core MVC 6 LTS", "C#", "Entity Framework Core", "SQL Server"],
      description:
        "Hands-on full-stack ticket booking eCommerce web application covering MVC architecture, data modeling, shopping cart workflows, and checkout persistence.",
    },
  ] satisfies CertificationItem[],
} as const;
