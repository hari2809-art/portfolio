import { Project, SkillCategory, ExperienceItem, EducationItem, CertificationItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Harinath Gurram',
  initials: 'HG',
  headline: 'Beyond Data. Into Intelligence.',
  tagline: 'Turning complex data into meaningful insights and building intelligent solutions through technology.',
  designation: 'Data Analyst | Python, SQL & Power BI | Exploring AI/ML and Data Science',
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
    id: 'itunes-music-store-analysis',
    title: 'iTunes Music Store Analysis',
    category: 'Data Analytics',
    technologies: ['MySQL', 'SQL', 'Power BI', 'Data Visualization'],
    shortDescription: 'Performed SQL-based analysis of music store data using joins, subqueries, and window functions. Investigated customer purchasing patterns, revenue distribution, top genres, and high-value customers. Created an interactive Power BI dashboard to communicate business insights.',
    confirmedDetails: [
      'Engineered multi-table relational SQL queries with advanced window functions and joins',
      'Identified top revenue-generating genres, artist catalogues, and geographic sales drivers',
      'Designed executive Power BI dashboards with custom filters for stakeholder reporting'
    ],
    image: './projects/itunes-preview.png',
    githubUrl: 'https://github.com/hari2809-art/Itunes-project',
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
  },
  {
    id: 'customer-data-analysis',
    title: 'Customer Data Analysis',
    category: 'Business Intelligence',
    technologies: ['SQL', 'Power BI', 'Data Visualization'],
    shortDescription: 'Comprehensive customer intelligence analysis translating transactional purchasing data into strategic business insights using SQL and an executive Power BI dashboard.',
    fullDescription: [
      'Performed Exploratory Data Analysis (EDA) using SQL to analyze customer purchasing behaviour, sales trends, and revenue patterns.',
      'Analyzed customer demographics, including gender and age groups, to identify purchasing patterns and high-performing product categories.',
      'Developed an interactive Power BI dashboard with KPI cards, charts, and data visualizations to monitor key sales performance indicators.',
      'Transformed raw customer data into actionable business insights to evaluate revenue performance, identify customer preferences, and support data-driven business decisions.'
    ],
    confirmedDetails: [
      'Performed deep exploratory data analysis (EDA) using advanced SQL queries',
      'Segmented demographic cohorts across age brackets and gender buying behaviors',
      'Built interactive Power BI dashboard with KPI cards, dynamic trend lines, and category heatmaps'
    ],
    image: './projects/customer-analysis-preview.png',
    githubUrl: undefined,
    hasRepository: false, // Repository pending upload
    featured: true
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
      { name: 'Seaborn' }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL' }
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
      { name: 'Jupyter Notebook' }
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
    id: 'cda-datamites',
    title: 'Certified Data Analyst (CDA)',
    issuer: 'DataMites',
    duration: '112 Hours of Intensive Training',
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
