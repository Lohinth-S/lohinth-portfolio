import { DeveloperProfile, Project, SkillCategory, ExperienceItem, EducationItem, CertificationItem } from '../types';

export const profileData: DeveloperProfile = {
  name: 'Lohinth S',
  title: 'IT Undergraduate & Software Developer',
  headline: 'Building Scalable Systems & Digital Experiences.',
  subheadline:
    'Motivated IT undergraduate skilled in Java, Python, and SQL, seeking to contribute as a Software Developer through continuous learning, clean code, and hands-on problem solving.',
  bio: 'Information Technology undergraduate at KSR Institute for Engineering and Technology with practical background in Java, Python, SQL database management, and web applications (HTML, CSS, JavaScript).',
  location: 'Tamil Nadu, India',
  phone: '+91 8610092255',
  email: 'lohinth2517@gmail.com',
  status: 'Open for Software Developer Roles',
  // Professional portrait
  avatarUrl: 'lohinth cort oic.jpeg',
  socials: {
    github: 'https://github.com/Lohinth-S',
    linkedin: 'https://www.linkedin.com/in/lohinth-s-762773309?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    email: 'mailto:lohinth2517@gmail.com',
    phone: 'tel:+918610092255',
  },
};

export const codeSnippet = `const dev = {
  name: "Lohinth S",
  skills: ["Java", "Python", "SQL"],
  web: ["HTML", "CSS", "JS"],
  coffee: true,
  status: "Ready to Build"
};`;

export const statsData = [
  { label: 'B.Tech IT CGPA', value: '7.97', suffix: 'KSRIET (2023–2027)' },
  { label: 'HSC Higher Secondary', value: '75%', suffix: 'Kongu Kalvi Nilayam' },
  { label: 'Industry Internships', value: '2', suffix: 'AI/ML & MERN Stack' },
  { label: 'Core Technical Stack', value: 'Java • Python', suffix: '& SQL Databases' },
];

export const skillsData: SkillCategory[] = [
  {
    title: 'Programming Languages',
    description: 'Object-oriented programming, data handling, and backend logic',
    skills: [
      { name: 'Java', level: 75, experience: 'Core & OOP', highlight: false, tag: 'Backend & OOP' },
      { name: 'Python', level: 75, experience: 'Data & Scripting', highlight: false, tag: 'AI/ML & Algorithms' },
      { name: 'JavaScript', level: 50, experience: 'Frontend & Logic', highlight: false, tag: 'Web Interactivity' },
    ],
  },
  {
    title: 'Web Development',
    description: 'Responsive user interfaces and client-side web applications',
    skills: [
      { name: 'HTML5', level: 85, experience: 'Semantic Web', highlight: false, tag: 'Structure & Accessibility' },
      { name: 'CSS3', level: 75, experience: 'Responsive UI', highlight: false, tag: 'Styling & Layouts' },
      { name: 'JavaScript (ES6+)', level: 50, experience: 'DOM & Events', highlight: false, tag: 'Client-Side Scripting' },
    ],
  },
  {
    title: 'Database Management',
    description: 'Relational data modeling, querying, and data integrity',
    skills: [
      { name: 'SQL', level: 80, experience: 'Queries & Schemas', highlight: false, tag: 'Relational Databases' },
      { name: 'Database Design', level: 75, experience: 'Normalization', highlight: false, tag: 'Data Integrity' },
    ],
  },
  {
    title: 'Tools & Technologies',
    description: 'Version control and developer collaboration environments',
    skills: [
      { name: 'Git', level: 60, experience: 'Version Control', highlight: false, tag: 'Branching & Commits' },
      { name: 'GitHub', level: 55, experience: 'Repository Mgmt', highlight: false, tag: 'Collaboration & Hosting' },
    ],
  },
  {
    title: 'Professional & Soft Skills',
    description: 'Interpersonal effectiveness, teamwork, and execution speed',
    skills: [
      { name: 'Time Management', level: 95, experience: 'Disciplined', highlight: false, tag: 'Task Prioritization' },
      { name: 'Team Collaboration', level: 94, experience: 'Active Partner', highlight: false, tag: 'Cross-functional' },
      { name: 'Adaptability', level: 92, experience: 'Continuous Learner', highlight: false, tag: 'Agile & Open Mindset' },
      { name: 'Hands-on Problem Solving', level: 90, experience: 'Analytical', highlight: false, tag: 'Engineering Approach' },
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: 'rail-360',
    title: 'RAIL 360 – Railway Station Navigation Website',
    tagline: 'Enhancing Navigation for Railway Station Facilities and Location',
    description:
      'A comprehensive web-based platform developed to enhance navigation and accessibility for railway station facilities and locations. Helps travelers effortlessly find ticket counters, platforms, waiting halls, restrooms, and emergency services.',
    category: 'Web Development',
    featured: true,
    image: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=800&q=80',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Git', 'UI/UX'],
    metrics: [
      { label: 'Platform Scope', value: 'Station Facility Nav' },
      { label: 'UI Responsiveness', value: 'Mobile & Desktop' },
      { label: 'Key Goal', value: 'Commuter Ease' },
    ],
    highlights: [
      'Engineered clean, responsive user interfaces allowing passengers to easily explore and locate essential railway amenities',
      'Implemented categorized layout structure organizing platforms, waiting areas, ticketing booths, and accessibility ramps',
      'Utilized modular JavaScript for seamless client-side filtering, fast amenity lookup, and intuitive interactive feedback',
      'Adhered to best web practices with semantic HTML5 and styled CSS3 for high readability in high-traffic environments',
    ],
    architecture: 'Client Browser -> Semantic HTML5 Layout -> Responsive CSS Grid/Flexbox -> Interactive JavaScript Controller',
    githubUrl: 'https://github.com/Lohinth-S',
    liveUrl: 'https://github.com/Lohinth-S',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-inetz',
    role: 'AI/ML Intern',
    company: 'Inetz Technologies',
    location: 'Chennai, India',
    period: '15-Day Intensive Internship',
    type: 'Internship',
    description: [
      'Completed an intensive 15-day internship gaining comprehensive exposure to Artificial Intelligence and Machine Learning fundamentals.',
      'Studied core concepts of supervised and unsupervised learning, exploratory data analysis, and predictive workflows.',
      'Collaborated on hands-on practical exercises analyzing algorithms and data processing pipelines.',
    ],
    technologies: ['Artificial Intelligence', 'Machine Learning', 'Python', 'Data Preprocessing'],
  },
  {
    id: 'exp-xplore',
    role: 'MERN Stack Development Intern',
    company: 'Xplore IT Corporation',
    location: 'Coimbatore, India',
    period: '10-Day Intensive Internship',
    type: 'Internship',
    description: [
      'Completed a focused 10-day internship concentrated on modern full-stack web development concepts and MERN stack architecture.',
      'Explored frontend UI creation with React, server-side development with Node.js and Express.js, and database connectivity with MongoDB.',
      'Gained practical understanding of full-stack data flow, RESTful communication, and component-driven engineering.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'HTML/CSS'],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    institution: 'KSR Institute for Engineering and Technology, Tiruchengode',
    period: '2023 – 2027',
    score: 'CGPA: 7.97',
    details: [
      'Specializing in Information Technology, Software Engineering, Database Systems, and Object-Oriented Programming.',
      'Active participant in technical workshops, web development projects, and computer science forums.',
      'Hands-on coursework covering Java, Python, SQL Database Management, and Data Structures.',
    ],
    courses: [
      'Java Programming',
      'Python Programming',
      'SQL & Database Management',
      'Web Development (HTML/CSS/JS)',
      'Data Structures',
      'Operating Systems',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Kongu Kalvi Nilayam Matriculation Higher Secondary School',
    period: '2023',
    score: 'Percentage: 75%',
    details: [
      'Completed Higher Secondary education with 75% marks with strong foundation in Mathematics, Physics, and Computer Science.',
    ],
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'RD International School',
    period: '2021',
    score: 'Result: 70% [All Pass]',
    details: [
      'Successfully completed secondary school education with solid academic performance across all disciplines.',
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'AI & CLAUDE WORKSHOP',
    issuer: 'BE10X',
    description:
      'Certified in generative ai tools and claude for rapid presention building ,automated data analysis and fast code debugging.',
  },
  {
    title: 'Machine Learning – MATLAB Onramp',
    issuer: 'MathWorks / MATLAB',
    description: 'Certified practical completion covering Machine Learning workflows, data classification, and algorithmic computations.',
  },
  {
    title: 'Professionalism',
    issuer: 'Wadhwani Foundation',
    description: 'Certified in workplace professionalism, effective team collaboration, communication etiquette, and time management.',
  },
];

export const terminalInitialCommands = [
  { cmd: 'whoami', output: 'Lohinth S — B.Tech Information Technology (KSRIET) | Java, Python & SQL' },
  { cmd: 'cat status.txt', output: '🟢 Seeking opportunities as a Software Developer | Ready to build & ship clean code' },
  { cmd: 'help', output: 'Available commands: whoami, skills, projects, experience, education, certifications, contact, clear' },
];
