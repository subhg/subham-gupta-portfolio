export const profile = {
  name: 'Subham Gupta',
  role: 'Java Backend Developer',
  subtitle: 'Spring Boot Developer',
  headline: 'Building resilient Java & Spring Boot backend services, REST APIs, and enterprise workflows.',
  summary:
    'Java Backend Developer with 1+ year of experience developing enterprise applications using Java, Spring Boot, Spring Framework, Hibernate, HQL, SQL, and REST APIs. Experienced in backend development, RESTful web services, microservices, database operations, API integration, business logic, exception handling, debugging, root-cause analysis, and defect resolution.',
  email: 'subhg2600@gmail.com',
  phone: '+91 8910527185',
  location: 'Kolkata, India',
  workLocation: 'Hyderabad, India',
  githubUrl: 'https://github.com/subhg',
  githubReposUrl: 'https://github.com/subhg?tab=repositories',
  githubUsername: 'subhg',
  linkedinUrl: 'https://www.linkedin.com/in/subham-gupta-6aa701218/',
  leetcodeUrl: 'https://leetcode.com/u/subhg2600/',
  leetcodeUsername: 'subhg2600',
  avatarUrl: 'https://avatars.githubusercontent.com/u/113555022?v=4',
  publicReposCount: 34,
};

export const highlights = [
  {
    value: '1+ Yr',
    label: 'Enterprise Backend Exp.',
    detail: 'Java, Spring Boot & Microservices at TCS',
  },
  {
    value: '70+',
    label: 'QA Defects Resolved',
    detail: '~30–40% of team QA defect resolutions',
  },
  {
    value: '34',
    label: 'GitHub Repositories',
    detail: 'Full-stack, API & database projects',
  },
  {
    value: '2024',
    label: 'B.Tech Engineering',
    detail: 'BBIT, Kolkata',
  },
];

export const experiences = [
  {
    id: 'tcs',
    role: 'System Engineer',
    company: 'Tata Consultancy Services (TCS)',
    location: 'Hyderabad',
    period: 'Apr 2025 – Present',
    current: true,
    bullets: [
      'Developed and maintained Java and Spring Boot backend services and REST APIs for container, vessel, scheduling, and logistics workflows across enterprise business modules.',
      'Implemented Hibernate entity mappings, HQL/SQL queries, database operations, exception handling, timeouts, and retry mechanisms for enterprise applications.',
      'Translated business requirements and user stories into backend services, business logic, API integrations, and application enhancements.',
      'Resolved 70+ QA-identified defects, contributing approximately 30–40% of QA defect resolutions through debugging, root-cause analysis, code fixes, and timely resolution.',
      'Developed and maintained EXTJS interfaces integrated with REST APIs and collaborated with development and QA teams to troubleshoot application issues.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Framework',
      'Hibernate',
      'HQL',
      'SQL',
      'REST APIs',
      'Microservices',
      'EXTJS',
    ],
  },
  {
    id: 'promact',
    role: 'Software Engineer Trainee',
    company: 'Promact InfoTech',
    location: 'India',
    period: 'Jan 2024 – Apr 2024',
    current: false,
    bullets: [
      'Developed a Customer Success Platform supporting project management, task assignment, documentation, resource management, reporting, and feedback workflows.',
      'Built frontend and backend modules using React.js, Node.js, REST APIs, and MongoDB.',
      'Implemented authentication, role-based authorization, email notifications, and PDF generation/download features.',
    ],
    technologies: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
  },
];

export const featuredProjects = [
  {
    id: 'hotel-management',
    title: 'Hotel Management System Backend',
    category: 'Java / Spring Boot',
    source: 'Resume Project',
    summary:
      'Spring Boot REST API platform powering room inventory, reservations, customer records, and check-in/check-out workflows with stateless JWT security.',
    highlights: [
      'RESTful APIs for room management, bookings, customer management, and check-in/check-out flows.',
      'JWT authentication, role-based access control, request validation, global exception handling, and MySQL CRUD operations.',
    ],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'REST APIs'],
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'customer-success-platform',
    title: 'Customer Success Platform',
    category: 'Full Stack (MERN)',
    source: 'GitHub & Promact InfoTech',
    summary:
      'Full-stack MERN platform automating stakeholder notifications and project delivery workflows with Admin, Auditor, and role-based access controls.',
    highlights: [
      'Supports project management, task assignment, documentation, resource tracking, reporting, and feedback.',
      'Role-based authorization, automated email notifications, and downloadable PDF reports.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'RBAC'],
    repoUrl: 'https://github.com/subhg/Promact-Customer-Support-Platform',
    liveUrl: 'https://promact-customer-support-platform.vercel.app',
  },
  {
    id: 'e-library',
    title: 'E-Library System (Frontend & Backend)',
    category: 'Full Stack (MERN)',
    source: 'Resume & GitHub',
    summary:
      'E-book management platform with Admin and User portals supporting search/filtering, borrowing/returns, due-date tracking, and Google OAuth 2.0 login.',
    highlights: [
      'Separated frontend (Elibrary) and REST backend (E-librarybackend) architecture.',
      'Google OAuth 2.0 authentication paired with MongoDB persistence and role-scoped CRUD.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OAuth 2.0'],
    repoUrl: 'https://github.com/subhg/Elibrary',
    secondaryRepoUrl: 'https://github.com/subhg/E-librarybackend',
    secondaryRepoLabel: 'Backend Repo',
    liveUrl: null,
  },
  {
    id: 'bus-ticket-booking',
    title: 'Online Bus Ticket Booking System',
    category: 'Database',
    source: 'GitHub',
    summary:
      'Relational database project modeling bus ticket reservations across passengers, fleet schedules, route destinations, and payment transaction IDs.',
    highlights: [
      'Structured schema for passenger profiles, bus schedules, boarding/destination places, and payment tracking.',
      'Most recently updated repository on GitHub (March 2025).',
    ],
    technologies: ['Database Design', 'SQL', 'Relational Modeling'],
    repoUrl: 'https://github.com/subhg/OnlineBusTicketBookingSystem.com',
    liveUrl: null,
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    category: 'Frontend',
    source: 'GitHub',
    summary:
      'React & Redux application for creating, viewing, editing, and deleting employee records with input validation and department/experience tracking.',
    highlights: [
      'Centralized state management with Redux for employee directory CRUD.',
      'Strict field validation on employee names, birthdates, departments, and experience.',
    ],
    technologies: ['React.js', 'Redux', 'JavaScript', 'CSS'],
    repoUrl: 'https://github.com/subhg/Promact-React-Employee-Management',
    liveUrl: 'https://promact-react-employee-management.vercel.app',
  },
  {
    id: 'ocr-and-news',
    title: 'OCR Extractor & Health News App',
    category: 'Frontend',
    source: 'GitHub',
    summary:
      'JavaScript utility for extracting structured information via OCR alongside a React + Vite + Tailwind health news reader application.',
    highlights: [
      'ocr-information-extractor: JavaScript-based text extraction workflow.',
      'Health_News_App: Fast React + Vite + Tailwind CSS news interface.',
    ],
    technologies: ['JavaScript', 'React.js', 'Vite', 'Tailwind CSS'],
    repoUrl: 'https://github.com/subhg/ocr-information-extractor',
    secondaryRepoUrl: 'https://github.com/subhg/Health_News_App',
    secondaryRepoLabel: 'Health News Repo',
    liveUrl: null,
  },
];

export const githubRepositories = [
  { name: 'OnlineBusTicketBookingSystem.com', lang: 'Database', updated: '2025-03', desc: 'Database project for bus ticket booking (passengers, buses, places, payment IDs).', url: 'https://github.com/subhg/OnlineBusTicketBookingSystem.com' },
  { name: 'ocr-information-extractor', lang: 'JavaScript', updated: '2024-09', desc: 'JavaScript OCR information extraction project.', url: 'https://github.com/subhg/ocr-information-extractor' },
  { name: 'Health_News_App', lang: 'JavaScript', updated: '2024-09', desc: 'React + Vite + Tailwind health news application.', url: 'https://github.com/subhg/Health_News_App' },
  { name: 'E-librarybackend', lang: 'Node.js', updated: '2024-05', desc: 'Backend service for the E-Library e-book management platform.', url: 'https://github.com/subhg/E-librarybackend' },
  { name: 'Elibrary', lang: 'JavaScript', updated: '2024-05', desc: 'React frontend for the E-Library e-book management platform.', url: 'https://github.com/subhg/Elibrary' },
  { name: 'Todo-Using-react', lang: 'JavaScript', updated: '2024-04', desc: 'Task management web app built with React.', url: 'https://github.com/subhg/Todo-Using-react' },
  { name: 'Promact-Customer-Support-Platform', lang: 'JavaScript', updated: '2024-03', desc: 'MERN Customer Success Platform with RBAC & stakeholder notifications.', url: 'https://github.com/subhg/Promact-Customer-Support-Platform', live: 'https://promact-customer-support-platform.vercel.app' },
  { name: 'Promact-React-Employee-Management', lang: 'JavaScript', updated: '2024-02', desc: 'Employee Management System built with React & Redux.', url: 'https://github.com/subhg/Promact-React-Employee-Management', live: 'https://promact-react-employee-management.vercel.app' },
  { name: 'Promact-Fullstack-Project-Week-2-T', lang: 'JavaScript', updated: '2024-02', desc: 'Full-stack week 2 project deployed on Vercel.', url: 'https://github.com/subhg/Promact-Fullstack-Project-Week-2-T', live: 'https://promact-react-employee-management-9eub.vercel.app' },
  { name: 'Promact-Node-Assignment5', lang: 'JavaScript', updated: '2024-03', desc: 'Node.js backend assignment 5.', url: 'https://github.com/subhg/Promact-Node-Assignment5' },
  { name: 'Promact-Node-Assignment4', lang: 'JavaScript', updated: '2024-03', desc: 'Node.js backend assignment 4.', url: 'https://github.com/subhg/Promact-Node-Assignment4' },
  { name: 'Promact-Node-Assignment3', lang: 'JavaScript', updated: '2024-03', desc: 'Node.js backend assignment 3.', url: 'https://github.com/subhg/Promact-Node-Assignment3' },
  { name: 'Promact-Node-Assignment2', lang: 'JavaScript', updated: '2024-03', desc: 'Node.js backend assignment 2.', url: 'https://github.com/subhg/Promact-Node-Assignment2' },
  { name: 'Promact-Node-Assignment1', lang: 'JavaScript', updated: '2024-03', desc: 'Node.js backend assignment 1.', url: 'https://github.com/subhg/Promact-Node-Assignment1' },
  { name: 'Promact---JavaScript---Assignment2', lang: 'JavaScript', updated: '2024-02', desc: 'JavaScript engineering assignment 2.', url: 'https://github.com/subhg/Promact---JavaScript---Assignment2' },
  { name: 'Promact--Javascript--Assignment1', lang: 'JavaScript', updated: '2024-02', desc: 'JavaScript engineering assignment 1.', url: 'https://github.com/subhg/Promact--Javascript--Assignment1' },
  { name: 'Fullstack-Project-Task-1-Week-1', lang: 'Fullstack', updated: '2024-02', desc: 'Full-stack project week 1 deliverable.', url: 'https://github.com/subhg/Fullstack-Project-Task-1-Week-1' },
  { name: 'Promact-Assignment3-DatabaseEssentials', lang: 'SQL', updated: '2024-01', desc: 'Database essentials assignment 3.', url: 'https://github.com/subhg/Promact-Assignment3-DatabaseEssentials' },
  { name: 'Promact-Assignment2-DatabaseEssentials', lang: 'SQL', updated: '2024-01', desc: 'Database essentials assignment 2.', url: 'https://github.com/subhg/Promact-Assignment2-DatabaseEssentials' },
  { name: 'Promact-Assignment1-DatabaseEssentials', lang: 'SQL', updated: '2024-01', desc: 'Database essentials assignment 1.', url: 'https://github.com/subhg/Promact-Assignment1-DatabaseEssentials' },
  { name: 'Promact-Assignment5CSS', lang: 'CSS', updated: '2024-01', desc: 'CSS styling assignment 5.', url: 'https://github.com/subhg/Promact-Assignment5CSS' },
  { name: 'Promact-Assignment4CSS', lang: 'CSS', updated: '2024-01', desc: 'CSS styling assignment 4.', url: 'https://github.com/subhg/Promact-Assignment4CSS' },
  { name: 'Promact-Assignment3CSS', lang: 'CSS', updated: '2024-01', desc: 'CSS styling assignment 3.', url: 'https://github.com/subhg/Promact-Assignment3CSS' },
  { name: 'Promact-Assignment2CSS', lang: 'SCSS', updated: '2024-01', desc: 'SCSS styling assignment 2.', url: 'https://github.com/subhg/Promact-Assignment2CSS' },
  { name: 'Promact-Assignment1CSS', lang: 'HTML', updated: '2024-01', desc: 'CSS styling assignment 1.', url: 'https://github.com/subhg/Promact-Assignment1CSS' },
  { name: 'Promact-Assignment2HTML', lang: 'HTML', updated: '2024-01', desc: 'HTML structure assignment 2.', url: 'https://github.com/subhg/Promact-Assignment2HTML' },
  { name: 'Promact-Assignment4Html', lang: 'HTML', updated: '2024-01', desc: 'HTML structure assignment 4.', url: 'https://github.com/subhg/Promact-Assignment4Html' },
  { name: 'Promact-Assignment3Html', lang: 'HTML', updated: '2024-01', desc: 'HTML structure assignment 3.', url: 'https://github.com/subhg/Promact-Assignment3Html' },
  { name: 'Promact-Assignment1Html', lang: 'HTML', updated: '2024-01', desc: 'HTML structure assignment 1.', url: 'https://github.com/subhg/Promact-Assignment1Html' },
  { name: 'Promact-Prompt-Engineering', lang: 'Docs', updated: '2024-01', desc: 'Prompt engineering exploration & exercises.', url: 'https://github.com/subhg/Promact-Prompt-Engineering' },
  { name: 'git-promact', lang: 'Git', updated: '2023-12', desc: 'Git version control workflow exercises.', url: 'https://github.com/subhg/git-promact' },
  { name: 'To-Do-List', lang: 'CSS', updated: '2023-02', desc: 'Classic web To-Do list app.', url: 'https://github.com/subhg/To-Do-List' },
  { name: 'Tribute-Page', lang: 'HTML', updated: '2023-02', desc: 'Responsive tribute page built with HTML & CSS.', url: 'https://github.com/subhg/Tribute-Page' },
  { name: 'Calculator', lang: 'HTML', updated: '2023-02', desc: 'Interactive web calculator.', url: 'https://github.com/subhg/Calculator' },
];

export const skillGroups = [
  {
    title: 'Backend & Frameworks',
    items: ['Java', 'Spring Boot', 'Spring Framework', 'Hibernate', 'HQL', 'Node.js', 'Express.js'],
  },
  {
    title: 'APIs & Architecture',
    items: ['REST APIs', 'RESTful Web Services', 'Microservices', 'API Integration', 'Timeouts & Retries'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL', 'Entity Mapping'],
  },
  {
    title: 'Programming Languages',
    items: ['Java', 'JavaScript', 'SQL', 'C++'],
  },
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'Bootstrap', 'React.js', 'EXTJS'],
  },
  {
    title: 'Security & Tools',
    items: ['Spring Security', 'JWT', 'OAuth 2.0', 'Git', 'GitHub', 'TortoiseSVN', 'iReport'],
  },
  {
    title: 'Core Engineering',
    items: [
      'Backend Development',
      'Business Logic',
      'CRUD Operations',
      'Exception Handling',
      'Debugging',
      'Root Cause Analysis',
      'Database Operations',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech / B.E. in Engineering',
    institution: 'Budge Budge Institute of Technology (BBIT), Kolkata',
    year: '2024',
  },
  {
    degree: '12th (Higher Secondary)',
    institution: 'West Bengal Council of Higher Secondary Education',
    year: '2018',
  },
  {
    degree: '10th (Secondary)',
    institution: 'West Bengal Board of Secondary Education',
    year: '2016',
  },
];

export const spokenLanguages = ['Bengali', 'English', 'Hindi'];
