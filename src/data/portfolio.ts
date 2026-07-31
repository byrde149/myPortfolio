export const personalInfo = {
  name: "Lucas Richmond",
  title: "Senior Data Analyst & BI Developer",
  subtitle:
    "I transform complex data into actionable insights that drive business growth. With deep expertise in SQL, Power BI, and Tableau, I design dashboards and analytics solutions that deliver measurable value—from reducing reporting time to uncovering revenue opportunities.",
  email: "alex.morgan@email.com",
  resumeUrl: "/resume.pdf",
  social: {
    linkedin: "https://linkedin.com/in/alex-morgan",
    github: "https://github.com/alex-morgan",
    powerBi: "https://community.powerbi.com/t5/user/viewprofilepage/user-id/000000",
    tableau: "https://public.tableau.com/app/profile/alex.morgan",
  },
};

export const skillCategories = [
  {
    title: "Data Visualization & BI",
    skills: ["Power BI", "Tableau", "DAX", "Power Query", "Looker"],
  },
  {
    title: "Databases & SQL",
    skills: ["PostgreSQL", "SQL Server", "Snowflake", "Data Modeling"],
  },
  {
    title: "Programming & Analytics",
    skills: ["Python (Pandas, NumPy)", "R", "Excel (Advanced)"],
  },
  {
    title: "Analytics & Strategy",
    skills: [
      "A/B Testing",
      "ETL Pipelines",
      "Business Intelligence",
      "Data Governance",
    ],
  },
];

export const experiences = [
  {
    id: 1,
    title: "Senior Data Analyst & BI Developer",
    company: "TechCorp Analytics",
    location: "Remote",
    period: "2022 – Present",
    highlights: [
      "Reduced executive reporting time by 40% through automated Power BI dashboards and scheduled data refreshes.",
      "Optimized SQL queries across Snowflake, improving dashboard refresh performance by 60%.",
      "Led A/B testing framework implementation that increased conversion rates by 12% across key product funnels.",
      "Built self-service analytics portal adopted by 150+ stakeholders across sales, marketing, and operations.",
    ],
  },
  {
    id: 2,
    title: "Business Intelligence Developer",
    company: "DataFlow Solutions",
    location: "Chicago, IL",
    period: "2019 – 2022",
    highlights: [
      "Designed 25+ Tableau dashboards used by C-suite for strategic decision-making.",
      "Developed ETL pipelines processing 2M+ daily records with 99.9% uptime.",
      "Implemented data governance standards that reduced data quality issues by 35%.",
      "Mentored junior analysts on SQL optimization and visualization best practices.",
    ],
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Retail Insights Inc.",
    location: "Boston, MA",
    period: "2016 – 2019",
    highlights: [
      "Created customer segmentation models that drove a 15% increase in campaign ROI.",
      "Automated weekly sales reporting, saving 20+ hours per week for the analytics team.",
      "Partnered with product teams to define KPIs and build tracking infrastructure.",
      "Delivered ad-hoc analysis supporting $5M+ in strategic investment decisions.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Executive Sales Dashboard",
    description:
      "Real-time sales performance dashboard with drill-down capabilities across regions, products, and sales reps. Enables leadership to identify trends and act on opportunities within minutes.",
    impact: "+15% Revenue Growth",
    techStack: ["Power BI", "SQL Server", "DAX", "Power Query"],
    links: {
      live: "https://app.powerbi.com",
      github: "https://github.com/alex-morgan/sales-dashboard",
      caseStudy: "#",
    },
  },
  {
    id: 2,
    title: "Customer Churn Analysis",
    description:
      "Predictive analytics project identifying at-risk customers using behavioral signals and engagement metrics. Includes interactive Tableau story and automated alerting workflow.",
    impact: "22% Churn Reduction",
    techStack: ["Python", "Tableau", "PostgreSQL", "Scikit-learn"],
    links: {
      live: "https://public.tableau.com",
      github: "https://github.com/alex-morgan/churn-analysis",
      caseStudy: "#",
    },
  },
  {
    id: 3,
    title: "Supply Chain ETL Pipeline",
    description:
      "End-to-end data pipeline ingesting inventory, logistics, and supplier data from multiple sources. Powers operational dashboards and demand forecasting models.",
    impact: "60% Faster Refresh",
    techStack: ["Python", "Snowflake", "Power BI", "Airflow"],
    links: {
      live: "https://app.powerbi.com",
      github: "https://github.com/alex-morgan/supply-chain-etl",
      caseStudy: "#",
    },
  },
];

export const communityProfiles = [
  {
    id: "linkedin",
    title: "LinkedIn Profile",
    description:
      "Professional network, recommendations, and career highlights.",
    url: personalInfo.social.linkedin,
    icon: "linkedin" as const,
  },
  {
    id: "powerbi",
    title: "Power BI Community",
    description: "Published reports, forum contributions, and BI solutions.",
    url: personalInfo.social.powerBi,
    icon: "powerbi" as const,
  },
  {
    id: "tableau",
    title: "Tableau Public Portfolio",
    description: "Interactive visualizations and data storytelling projects.",
    url: personalInfo.social.tableau,
    icon: "tableau" as const,
  },
  {
    id: "github",
    title: "GitHub Repository",
    description: "Open-source analytics tools, scripts, and project code.",
    url: personalInfo.social.github,
    icon: "github" as const,
  },
];

export const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#profiles", label: "Profiles" },
  { href: "#contact", label: "Contact" },
];
