import { formatYearsCompact, getTotalExperienceMonths } from './utils/dateUtils.js'

export const annualHoursSaved = '4,500+'

export const profile = {
  name: 'Vivekanand Vaidya',
  nameShort: 'Vivek',
  tagline: 'Turning data into decisions — one dashboard at a time.',
  roles: ['BI Professional', 'FP&A Transformation', 'AI & Automation Advocate', 'Data Engineer'],
  location: 'Pune, Maharashtra, India',
  email: 'vaidya764@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vivek-vaidya',
  github: 'https://github.com/Vivek-Vaidya',
  whatsapp: '919999999999', // Replace with your actual WhatsApp number (Country code + Number, no plus sign)
  summary: `Seasoned Business Intelligence & Data professional at the intersection of finance, data engineering, and technology. I build intelligent, automated solutions that actually move the needle — from large-scale ETL pipelines to interactive Power BI dashboards that put real-time insights in decision-makers' hands.`,
}

// Static stats template — ADP tenure is computed dynamically from `experience` at runtime
export const getStats = (now = new Date()) => {
  const adpRoles = experience.filter(job => job.company === 'ADP')
  const adpMonths = getTotalExperienceMonths(adpRoles, now)

  return [
    { value: annualHoursSaved, label: 'Manual hours saved annually via automation' },
    { value: formatYearsCompact(adpMonths), label: 'Driving FP&A transformation at ADP' },
    { value: '4+', label: 'Enterprise tools mastered & deployed' },
  ]
}

export const experience = [
  {
    id: 'adp-analyst',
    company: 'ADP',
    role: 'Financial Analyst',
    type: 'Full-time',
    startDate: '2025-02',
    endDate: null, // null = Present
    location: 'Pune, India',
    description: `Core member of ADP's FP&A Transformation Team, reimagining the organization's entire financial reporting landscape. Architected a fully automated end-to-end reporting pipeline that eliminated redundant manual effort — saving ${annualHoursSaved} manual hours annually. Led cloud migration from on-premises infrastructure to a modern, scalable CI/CD-enabled ecosystem using Databricks, Jenkins, and Bitbucket. Partnered with finance, data engineering, and IT teams to ensure seamless adoption across the transformation roadmap.`,
    highlights: [
      `Saved ${annualHoursSaved} manual hours annually via automated reporting pipeline`,
      'Built interactive Power BI dashboards for real-time financial insights',
      'Led cloud migration with Databricks, Jenkins & Bitbucket (CI/CD)',
      'Designed large-scale Alteryx ETL workflows for clean, analysis-ready data',
    ],
    tags: ['Power BI', 'Alteryx', 'Databricks', 'Jenkins', 'Bitbucket', 'FP&A', 'ETL', 'Cloud Migration'],
    accent: 'accent',
  },
  {
    id: 'adp-intern',
    company: 'ADP',
    role: 'Global Finance Intern',
    type: 'Internship',
    startDate: '2024-10',
    endDate: '2025-02',
    location: 'Pune, India',
    description: `Documented PRECISE — an internal Microsoft Power Platform solution (Power BI, Power Automate, Power Apps) that transformed the Contract Price Increase process. The tool replaced a tedious, weeks-long manual workflow, significantly reducing processing time while recovering lost revenue by identifying clients consistently missed during manual reviews.`,
    highlights: [
      'Documented PRECISE — internal Power Platform automation tool',
      'Replaced weeks-long manual Contract Price Increase process',
      'Recovered missed revenue by surfacing overlooked client segments',
    ],
    tags: ['Power Apps', 'Power Automate', 'Power BI', 'Process Automation', 'Revenue Recovery'],
    accent: 'teal',
  },
  {
    id: 'flourisense',
    company: 'Flourisense',
    role: 'Web Developer',
    type: 'Internship',
    startDate: '2024-01',
    endDate: '2024-07',
    location: 'Pune, India',
    description: 'Web Development Intern — contributing to frontend development and web projects during the final year of B.Tech.',
    highlights: ['Frontend development and web project contributions'],
    tags: ['Web Development', 'Frontend'],
    accent: 'amber',
  },
]

export const skills = [
  {
    category: 'Business Intelligence',
    icon: '📊',
    items: ['Power BI', 'DAX', 'Interactive Dashboards', 'Self-Serve Analytics', 'Financial Reporting'],
  },
  {
    category: 'Data Engineering & ETL',
    icon: '⚙️',
    items: ['Alteryx', 'ETL Pipeline Design', 'Data Transformation', 'Pipeline Automation', 'Data Cleaning'],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    items: ['Databricks', 'Jenkins', 'Bitbucket', 'CI/CD', 'Cloud Migration', 'On-Prem to Cloud'],
  },
  {
    category: 'AI & Automation',
    icon: '🤖',
    items: ['Microsoft Power Apps', 'Power Automate', 'Process Automation', 'Workflow Design', 'Machine Learning'],
  },
  {
    category: 'Finance & FP&A',
    icon: '💰',
    items: ['Financial Planning', 'Financial Reporting', 'FP&A Transformation', 'Budget Analysis', 'Revenue Recovery'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    items: ['Microsoft Power Platform', 'GitHub', 'Bitbucket', 'Excel / Advanced', 'SQL'],
  },
]

export const impact = [
  {
    metric: annualHoursSaved,
    unit: 'Hrs / Year',
    description: 'Manual hours eliminated annually through an end-to-end automated reporting pipeline at ADP — the single biggest efficiency win of the FP&A transformation.',
    accent: 'accent',
  },
  {
    metric: 'PRECISE',
    unit: 'Tool',
    description: 'Documented a Power Platform solution replacing a weeks-long manual Contract Price Increase process — recovering lost revenue for ADP clients at scale.',
    accent: 'teal',
  },
  {
    metric: 'Published',
    unit: 'Research',
    description: 'Co-authored research on designing and implementing a Machine Learning application for Bank Customer Churn Rate Prediction and Analysis.',
    accent: 'amber',
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology — Computer Science',
    institution: 'Savitribai Phule Pune University',
    period: 'July 2020 – August 2024',
    icon: '🎓',
  },
  {
    degree: 'HSC (12th) — Mathematics',
    institution: 'Podar International School',
    period: 'June 2018 – March 2020',
    icon: '📚',
  },
]

export const publication = {
  title: 'To Design and Implement Application for Bank Customer Churning Rate Prediction and Analysis using Machine Learning Algorithm',
  description: 'Research publication applying ML algorithms to predict and analyse bank customer churn rates — combining academic rigor with real-world financial domain knowledge.',
}

export const projects = [
  {
    id: 'pdf-playground',
    title: 'PDF Playground',
    description: 'A client-side web application allowing users to merge, split, and convert PDF files seamlessly without server uploads, prioritizing privacy and speed.',
    tags: ['React', 'Vite', 'PDF.js', 'Frontend'],
    github: 'https://github.com/Vivek-Vaidya/pdf-playground',
    demo: '#',
    image: './Images/PDF Playground LOGO.png',
    accent: 'accent'
  },
  {
    id: 'finance-dashboard',
    title: 'Automated FP&A Dashboard',
    description: 'An interactive Power BI dashboard tracking real-time financial metrics, backed by a large-scale Alteryx ETL pipeline automating data aggregation.',
    tags: ['Power BI', 'Alteryx', 'Data Engineering', 'Finance'],
    github: '#',
    demo: '#',
    image: './Images/FP&A Dashboards Logo.png',
    accent: 'teal'
  },
  {
    id: 'churn-predictor',
    title: 'Bank Churn Predictor',
    description: 'Machine Learning application designed to predict and analyze bank customer churn rates, providing actionable insights for retention strategies.',
    tags: ['Python', 'Machine Learning', 'Data Science', 'Pandas'],
    github: '#',
    demo: '#',
    image: './Images/Bank Churn Predictor.png',
    accent: 'amber'
  }
]

export const awards = [
  {
    title: 'H1 Semi Annual Award',
    category: 'Functional Expertise',
    description: 'Recognized for demonstrating exceptional functional expertise and delivering impactful results.',
    icon: '🏆',
    accent: 'accent'
  },
  {
    title: 'Kaizen Award',
    category: 'Reporting Automation',
    description: 'Awarded for streamlining the Reporting Automation Project and significantly improving operational efficiency.',
    icon: '⚙️',
    accent: 'teal'
  },
  {
    title: 'Associate of the Month',
    category: 'Outstanding Performance',
    description: 'Awarded for consistently delivering outstanding performance and driving team success.',
    icon: '⭐',
    accent: 'amber'
  },
  {
    title: 'Pat on the Back (3+)',
    category: 'Problem Solving',
    description: 'Received multiple formal recognitions for tackling and successfully solving critical problems.',
    icon: '💡',
    accent: 'green'
  }
]
