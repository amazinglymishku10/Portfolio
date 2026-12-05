export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const profile = {
  logo: '~/mishanth.dev',
  name: 'Mishanth H',
  title: 'B.E. Computer Science and Engineering (AI & ML) Student & Developer',
  institution: 'Sri Sairam Engineering College, Chennai, Tamil Nadu (Expected Graduation: 2029 | CGPA: 8.73 / 10)',
  liveStatus: 'Intern @ Prolync Infotech',
  availability: 'Open to internships & collaborations',
  tagline: 'Building intelligent software, machine learning models, and low-cost hardware solutions.',
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
  heroHighlights: [
    { icon: 'graduation', text: 'Sri Sairam Engineering College · Class of 2029' },
    { icon: 'briefcase', text: 'Software Development Intern at Prolync Infotech' },
    { icon: 'cpu', text: 'AI/ML, full-stack systems & GPU architecture' },
  ],
  heroStats: [
    { value: '8.73', label: 'CGPA / 10' },
    { value: '11', label: 'Certificates' },
    { value: '2', label: 'Projects' },
    { value: '2', label: 'IEEEXtreme' },
  ],
  nowCard: [
    { key: 'internship', value: 'Prolync Infotech' },
    { key: 'studying', value: 'B.E. CSE (AI & ML)' },
    { key: 'aiming for', value: 'NVIDIA · AMD' },
  ],
  tickerItems: ['AWS', 'PYTHON', 'JAVA', 'REACT', 'AI/ML', 'GPU COMPUTING'],
  aboutHeadline: {
    prefix: 'Learning as I go, building as I',
    accent: 'grow.',
  },
  aboutHighlights: [
    {
      icon: 'brain',
      text: 'AI and Machine Learning student at Sri Sairam Engineering College.',
    },
    {
      icon: 'code',
      text: 'Building full-stack software and experimenting with practical ideas.',
    },
    {
      icon: 'cpu',
      text: 'Fascinated by GPUs and hardware — aiming to work at NVIDIA or AMD.',
    },
    {
      icon: 'sparkles',
      text: 'Driven by consistency, curiosity, and hard work beyond the classroom.',
    },
  ],
  aboutFacts: [
    { label: 'Degree', value: 'B.E. CSE (AI & ML)' },
    { label: 'College', value: 'Sri Sairam Engineering College' },
    { label: 'Graduation', value: 'Class of 2029' },
  ],
  profileObject: {
    institution: 'Sri Sairam Engineering College',
    track: 'B.E. CSE (AI & Machine Learning)',
    coreInterests: [
      'AI & Model Training',
      'Full-Stack Software Development',
      'Computer Architecture & GPU Computing',
    ],
    dreamTargets: ['NVIDIA', 'AMD'],
    mindset: 'Learning as I go, building as I grow.',
    languagesSpoken: ['English', 'Tamil', 'Hindi'],
  },
  contact: {
    phone: '+91 9445050361',
    phoneHref: 'tel:+919445050361',
    email: 'harimishant@gmail.com',
    github: 'https://github.com/amazinglymishku10',
    linkedin: 'https://linkedin.com/in/mishanth-h-b1180a254',
    skillrack:
      'https://www.skillrack.com/faces/resume.xhtml?id=544793&key=188abbb233e7590a49189214a0460b5987bd92dc',
    resumeUrl: `${import.meta.env.BASE_URL}Mishanth_H_Resume.pdf`,
    resumeFileName: 'Mishanth_H_Resume.pdf',
  },
  footerText: '© 2026 Mishanth H · Built with React + Vite · Hosted on AWS S3',
};
