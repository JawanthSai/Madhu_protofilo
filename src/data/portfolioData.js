export const personalInfo = {
  fullName: 'Gorige Madhu Mohan Rao',
  displayName: 'Madhu Mohan Rao',
  initials: 'GM',
  headline: 'Cyber Security & Full Stack Python Developer',
  subHeadline:
    'I teach Python to behave, convince hackers to try elsewhere, and somehow got IEEE & ScienceDirect to publish my sleep-deprived ideas.',
  location: 'Kandukur, India',
  phone: '+91 7672014077',
  email: 'madhumohanrao321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/madhu-gorige/',
  github: 'https://github.com/MadhuMohanRao-Gorige',
  resumeUrl: '/resume/Gorige_Madhu_Mohan_Rao_Resume.pdf',
  resumeFilename: 'Gorige_Madhu_Mohan_Rao_Resume.pdf',
  portraitUrl: '/images/madhu-portrait.jpg',
  availability: 'Open to Hire · Zero Known Bugs (Mostly)',
  profileSummary:
    'Motivated Computer Science and Engineering graduate specializing in Cyber Security from Kalasalingam University. Equipped with knowledge of cybersecurity principles, programming, networking, and problem-solving. Passionate about exploring emerging technologies, applying technical skills to real-world challenges, and contributing effectively to organizational success while growing as a technology professional.',
  aboutParagraphs: [
    'CSE (Cyber Security) grad from Kalasalingam University (8.25 CGPA)—which means 4 years of legally breaking things, chasing weird logs, and turning caffeine into 2 published papers with IEEE and ScienceDirect.',
    'Currently sharpening my full-stack edge at Codegnan with Python, ReactJS, and MySQL. My Git commits are honest, my layouts don’t break on mobile, and my try/except blocks actually catch things.',
    'From AI cyber threat detection (ICICT-2025, Nepal) to IoT smart gardening that keeps crops happier than devs on a Monday, I build fast, secure software that makes teams look great.',
  ],
  quickHighlights: [
    { label: 'B.Tech CGPA', value: '8.25 / 10.0' },
    { label: 'Published Papers', value: '2 (IEEE & Elsevier)' },
    { label: 'Specialization', value: 'Cyber Security' },
    { label: 'Core Stack', value: 'Python · ReactJS · MySQL' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'My daily drivers for telling computers what to do (politely).',
    accent: 'sky',
    items: [
      { name: 'Python', tag: 'Core' },
      { name: 'JavaScript', tag: 'ES6+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Making pixels behave nicely on every screen size.',
    accent: 'indigo',
    items: [
      { name: 'ReactJS', tag: 'UI' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Styling' },
      { name: 'JavaScript', tag: 'Interactive' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Core Engineering',
    description: 'Clean logic, OOP structure, and bugs caught early.',
    accent: 'violet',
    items: [
      { name: 'Python OOP', tag: 'Clean Code' },
      { name: 'Data Structures', tag: 'Logic' },
      { name: 'Exception Handling', tag: 'Safe' },
      { name: 'File Handling', tag: 'I/O' },
    ],
  },
  {
    id: 'ai-security',
    title: 'AI, IoT & Cyber Security',
    description: 'Spotting shady packets and real-time sensor signals fast.',
    accent: 'emerald',
    items: [
      { name: 'Cybersecurity Fundamentals', tag: 'Defense' },
      { name: 'AI Threat Detection', tag: 'IEEE' },
      { name: 'Security Log Analysis', tag: 'Alerts' },
      { name: 'Network Monitoring', tag: 'Traffic' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Where important data lives without magically disappearing.',
    accent: 'amber',
    items: [{ name: 'MySQL', tag: 'SQL' }],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'So I never have to name a file final_final_v3.py.',
    accent: 'rose',
    items: [
      { name: 'Git', tag: 'History' },
      { name: 'GitHub', tag: 'Repos' },
    ],
  },
];

export const projects = [
  {
    id: 'ai-cyber-threat-detection',
    title: 'AI-Driven Cyber Threat Detection and Log Analysis',
    category: 'Cyber Security & AI',
    year: '2025',
    venue: 'IEEE Xplore · ICICT-2025, Nepal',
    image: '/images/project-cyber-ai.jpg',
    summary:
      'Catches shady network traffic and noisy security logs before attackers get too comfortable. Presented at ICICT-2025 in Nepal and published on IEEE Xplore.',
    details: [
      'Monitors network traffic and analyzes security logs to spot suspicious behavior early.',
      'Triggers automated security alerts to help teams respond before threats escalate.',
      'Presented at ICICT-2025 (Tribhuvan University, Nepal) and published on IEEE Xplore.',
    ],
    technologies: [
      'Cyber Security',
      'AI Threat Detection',
      'Log Analysis',
      'Network Monitoring',
      'Alerting',
    ],
    githubUrl: 'https://github.com/MadhuMohanRao-Gorige',
    publicationUrl: 'https://ieeexplore.ieee.org/document/11004938',
    publicationLabel: 'Read IEEE Paper',
  },
  {
    id: 'iot-smart-gardening',
    title: 'IoT-Enabled Smart Gardening with Precise Soil Type Monitoring for Horticultural Crops',
    category: 'IoT & Data Systems',
    year: '2024',
    venue: 'ScienceDirect · Graphic Era Hill University',
    image: '/images/project-iot-gardening.jpg',
    summary:
      'Tracks soil moisture, temperature, and pH in real time so crops thrive without wasting water. Published in ScienceDirect—zero plants harmed.',
    details: [
      'Streams real-time soil moisture, temperature, and pH telemetry for horticultural crops.',
      'Turns sensor readings into practical crop-suitability and smart watering recommendations.',
      'Presented at Graphic Era Hill University (2024) and published in ScienceDirect.',
    ],
    technologies: [
      'IoT Sensors',
      'Real-Time Telemetry',
      'Soil pH & Moisture',
      'Smart Watering',
    ],
    githubUrl: 'https://github.com/MadhuMohanRao-Gorige',
    publicationUrl: 'https://www.sciencedirect.com/science/article/pii/S1877050925012025',
    publicationLabel: 'Read ScienceDirect Paper',
  },
];

export const experiences = [
  {
    id: 'codegnan-training',
    role: 'Python Full Stack Training',
    organization: 'Codegnan',
    period: 'Sep 2026 – Present',
    type: 'Practical Training',
    highlights: [
      'Practiced Python OOP, exception handling, file handling, and data structures in daily builds.',
      'Built full-stack assignments using HTML5, CSS3, JavaScript, ReactJS, and MySQL.',
      'Debugged stubborn code until the error messages finally surrendered.',
    ],
    stack: ['Python', 'OOP', 'HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'MySQL'],
  },
];

export const education = [
  {
    id: 'btech',
    institution: 'Kalasalingam Academy of Research and Education',
    degree: 'B.Tech in CSE (Cyber Security)',
    period: '2021 – 2025',
    scoreLabel: 'CGPA',
    scoreValue: '8.25 / 10.0',
    current: false,
  },
  {
    id: 'intermediate',
    institution: 'Narayana Junior College',
    degree: 'Intermediate (MPC)',
    period: '2019 – 2021',
    scoreLabel: 'Score',
    scoreValue: '725 / 1000 (72.5%)',
    current: false,
  },
  {
    id: 'ssc',
    institution: 'Vignan Vihar English Medium High School',
    degree: 'Secondary School Certificate (SSC)',
    period: '2018 – 2019',
    scoreLabel: 'CGPA',
    scoreValue: '9.2 / 10.0',
    current: false,
  },
];

export const certifications = [
  {
    id: 'oci-architect',
    title: 'Oracle Cloud Infrastructure 2023 Certified Architect Associate',
    issuer: 'Oracle',
    year: '2023',
    category: 'Cloud Architecture',
  },
  {
    id: 'cisco-cyber',
    title: 'Cyber Security Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2023',
    category: 'Cyber Security',
  },
];

export const achievementsAndPublications = [
  {
    id: 'icict-2025',
    title: 'AI-Driven Cyber Threat Detection and Log Analysis',
    type: 'ICICT-2025 · IEEE Publication',
    year: '2025',
    venue:
      '8th International Conference on Inventive Computation Technologies, Tribhuvan University, Nepal (Apr 2025)',
    url: 'https://ieeexplore.ieee.org/document/11004938',
    linkLabel: 'View on IEEE Xplore',
  },
  {
    id: 'graphic-era-2024',
    title: 'IoT-Enabled Smart Gardening with Precise Soil Type Monitoring for Horticultural Crops',
    type: 'Conference & ScienceDirect Paper',
    year: '2024',
    venue: 'Graphic Era Hill University, Haldwani Campus, India',
    url: 'https://www.sciencedirect.com/science/article/pii/S1877050925012025',
    linkLabel: 'View on ScienceDirect',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Publications', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];
