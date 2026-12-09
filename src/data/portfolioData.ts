import { Project, SkillCategory, ExperienceItem, EducationItem, CertificationItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Harinath Gurram',
  initials: 'HG',
  headline: 'Beyond Data. Into Intelligence.',
  tagline: 'Turning complex data into meaningful insights and building intelligent solutions through technology.',
  designation: 'Data Analyst | Python, SQL & Power BI | IABAC Certified Data Analyst',
  location: 'Hyderabad, Telangana, India',
  email: 'gurramharinath28@gmail.com',
  github: 'https://github.com/hari2809-art',
  linkedin: 'https://linkedin.com/in/harinath-gurram-382b7b304/',
  portfolioUrl: 'https://hari2809-art.github.io/portfolio/',
  resumePath: './Harinath_Gurram_Resume.pdf',
  about: `I'm a B.Tech graduate in Artificial Intelligence and Machine Learning with a strong interest in data analytics, business intelligence, and emerging technologies. I enjoy working with Python, SQL, and Power BI to explore data, uncover meaningful patterns, and transform information into actionable insights. I'm continuously expanding my knowledge in machine learning and data science while building practical projects that solve real-world problems.`,
  quickFacts: [
    { label: 'Name', value: 'Harinath Gurram' },
    { label: 'Location', value: 'Hyderabad, Telangana, India' },
    { label: 'Education', value: 'B.Tech in Artificial Intelligence & Machine Learning' },
    { label: 'Career Focus', value: 'Data Analytics and AI/ML' },
    { label: 'Availability', value: 'Open to entry-level opportunities', statusBadge: true }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'customer-data-analysis',
    title: 'Customer Data Analysis',
    category: 'Business Intelligence',
    technologies: ['SQL', 'Power BI', 'Data Visualization'],
    shortDescription: 'Performed Exploratory Data Analysis (EDA) using SQL across 99,457 transactions from 10 Istanbul shopping malls and developed an interactive Power BI dashboard to analyze customer demographics, revenue drivers, and purchasing behavior.',
    confirmedDetails: [
      'Analyzed 99,457 transactions across 10 Istanbul shopping malls with 10 SQL queries on gender, age, category, and payment behavior',
      'Found that Clothing, Shoes, and Technology generate ~95% of 251.5M TL revenue, with Clothing alone contributing ~45%',
      'Showed female customers represent 59.81% of customers and ~60% of revenue, while the 56+ age group leads revenue at 67.1M TL',
      'Built a Power BI dashboard with 4 KPI cards, 6 visuals, and 4 filters; Mall of Istanbul and Kanyon drive ~40% of revenue'
    ],
    image: './projects/customer-analysis-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Customer_data_analysis',
    hasRepository: true,
    featured: true
  },
  {
    id: 'supply-chain-analysis',
    title: 'Supply Chain Analysis',
    category: 'Business Intelligence',
    technologies: ['Power BI', 'KPI Analysis', 'Data Visualization'],
    shortDescription: 'Designed a 4-page interactive Power BI dashboard (overview, inventory, suppliers & logistics, quality) tracking 8 KPIs across 100 products, 5 suppliers, and 46K units sold to uncover defect drivers and supplier cost inefficiencies.',
    confirmedDetails: [
      'Tracked 8 KPIs across 100 products, 5 suppliers, and 46K units sold (577.60K total revenue)',
      'Found haircare defect rate ~32% above cosmetics (2.5 vs 1.9) and road transport ~44% above air (2.62 vs 1.82)',
      'Benchmarked suppliers & carriers: Supplier 4 had highest manufacturing cost (63 vs 42–45) and longest lead time (17.0); Carrier B cost ~52% more than Carrier A',
      'Added 5 slicers for drill-down and recommended a haircare root-cause review and a supplier cost review'
    ],
    image: './projects/supply-chain-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Supply-chain-project',
    hasRepository: true,
    featured: true
  },
  {
    id: 'itunes-music-store-analysis',
    title: 'iTunes Music Store Analysis',
    category: 'Data Analytics',
    technologies: ['MySQL', 'SQL', 'Power BI', 'Data Visualization'],
    shortDescription: 'Performed SQL-based analysis on MySQL using joins, subqueries, and window functions to answer 6 business questions on revenue by country, genre, customer, artist, and monthly trends (Jan 2017 – Dec 2020), paired with an interactive Power BI dashboard.',
    confirmedDetails: [
      'Identified the USA as the top market (1,040 in revenue vs 536 for Canada) and Rock as the top-earning genre',
      'Built a Power BI dashboard with 4 KPI cards and 5 charts tracking 4,709.43 in revenue across 59 customers and 614 orders',
      'Engineered multi-table relational SQL queries with window functions and joins for stakeholder reporting'
    ],
    image: './projects/itunes-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Itunes-project',
    hasRepository: true,
    featured: true
  },
  {
    id: 'zomato-sentiment-analysis',
    title: 'Zomato Sentiment Analysis',
    category: 'Machine Learning',
    technologies: ['Python', 'NLP', 'TF-IDF', 'Logistic Regression', 'K-Means', 'PCA'],
    shortDescription: 'Developed a sentiment analysis solution using restaurant review data to classify customer feedback into positive and negative sentiments. Applied text preprocessing, TF-IDF vectorization, Logistic Regression, and K-Means clustering to identify review patterns.',
    confirmedDetails: [
      'Analyzed approximately 10,000 restaurant review records',
      'Achieved approximately 87.7% sentiment classification accuracy',
      'Applied K-Means clustering and PCA dimensionality reduction for pattern discovery'
    ],
    image: './projects/zomato-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Zomato-Project',
    hasRepository: true,
    featured: true
  },
  {
    id: 'netflix-clustering',
    title: 'Netflix Clustering',
    category: 'Machine Learning',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning', 'EDA'],
    shortDescription: 'Performed exploratory data analysis, feature engineering, and clustering on Netflix-related data to identify patterns and meaningful groups. Applied machine learning techniques and evaluated model configurations.',
    confirmedDetails: [
      'Executed thorough Exploratory Data Analysis (EDA) on titles, genres, and cast metadata',
      'Engineered text and categorical features using NumPy and Pandas pipelines',
      'Segmented content catalog with unsupervised machine learning to uncover audience groupings'
    ],
    image: './projects/netflix-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Netflix-Clustering',
    hasRepository: true,
    featured: false
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    skills: [
      { name: 'Python' },
      { name: 'SQL' },
      { name: 'JavaScript' }
    ]
  },
  {
    category: 'Data Analysis',
    skills: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Excel' },
      { name: 'Statistics' }
    ]
  },
  {
    category: 'Data Visualization',
    skills: [
      { name: 'Power BI' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'Plotly' }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL' },
      { name: 'SQLite' }
    ]
  },
  {
    category: 'Machine Learning',
    skills: [
      { name: 'Scikit-learn' },
      { name: 'NLP' },
      { name: 'Clustering' }
    ]
  },
  {
    category: 'Web Technologies',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' }
    ]
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Jupyter Notebook' },
      { name: 'Streamlit' }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'SkillDzire',
    position: 'AI Intern',
    duration: 'June 2025 – August 2025',
    isDateVerified: true,
    type: 'Internship',
    location: 'Remote'
  },
  {
    company: 'Indo-Synchronization',
    position: 'Advanced Data Science Intern',
    duration: 'Dates pending verification',
    isDateVerified: false,
    type: 'Internship',
    location: 'Hybrid'
  }
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'B.Tech',
    field: 'Artificial Intelligence & Machine Learning',
    institution: 'Annamacharya Institute of Technology and Sciences (AITS), Rajampet',
    university: 'JNTUA',
    duration: '2022 – 2026',
    score: '8.65 / 10',
    scoreType: 'CGPA'
  },
  {
    degree: 'Intermediate',
    field: 'MPC (Mathematics, Physics, Chemistry)',
    institution: 'MJPA PBCWR College',
    duration: '2020 – 2022',
    score: '95.2%',
    scoreType: 'Percentage'
  },
  {
    degree: 'SSC',
    field: 'Secondary School Certificate',
    institution: 'M.H.S 2nd High School',
    duration: '2019 – 2020',
    score: '9.7 / 10',
    scoreType: 'GPA'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iabac-cda',
    title: 'Certified Data Analyst',
    issuer: 'IABAC',
    duration: 'Effective 03 Dec 2026 • Cert ID: IAB1120180872',
    period: 'Dec 2026 • Candidate: C9945765011',
    image: './certificates/iabac_cda_certificate.jpg',
    hasViewer: true,
    credentialUrl: 'https://www.iabac.org/verify-certificate'
  },
  {
    id: 'cda-datamites',
    title: 'Certified Data Analyst (CDA)',
    issuer: 'DataMites',
    duration: '112 Hours Training • Cert No: 99261001850705',
    period: '6 July 2026 – 15 October 2026',
    image: './certificates/cda_datamites_certificate.jpg',
    hasViewer: true
  },
  {
    id: 'tata-job-simulation',
    title: 'Tata Data Analytics Virtual Job Simulation',
    issuer: 'Forage',
    duration: 'Hands-on Business Simulation',
    period: 'Completed Credential',
    image: './certificates/tata_simulation_certificate.png',
    hasViewer: true
  },
  {
    id: 'gfg-javascript',
    title: 'JavaScript Certificate',
    issuer: 'GeeksforGeeks',
    duration: 'Full Course Certification',
    period: 'Verified Credential',
    image: './certificates/javascript_gfg_certificate.png',
    hasViewer: true
  }
];
