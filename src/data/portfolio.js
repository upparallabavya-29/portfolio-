// All site content lives here, so text can be updated without touching the layout.
import plantDisease from '../assets/plant-disease-demo.jpg';
import taskManager from '../assets/projects/task-manager-1280.webp';
import taskManagerSmall from '../assets/projects/task-manager-720.webp';

const stockPhoto = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=720&h=450`;

export const profile = {
  name: 'Upparalla Bavya',
  role: 'Full-stack software engineer',
  email: 'bavyaupparalla@gmail.com',
  phone: '8309274468',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/upparallabavya-29',
  linkedin: 'https://www.linkedin.com/in/upparalla-bavya-503936258/',
  resume: 'https://drive.google.com/file/d/1WTw3OH96Hw1acqjLM-ej_glYgBIv2CNO/view?usp=drive_link',
};

export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

// Set demoUrl or codeUrl to show a button. "status" explains a missing demo.
export const projects = [
  {
    title: 'Plant Disease Detection App',
    category: 'AI/ML',
    description: 'Leaf disease classification with Vision Transformer (ViT) and Swin Transformer models in PyTorch, including training and evaluation scripts. The linked web app is a UI prototype that shows sample results, not live model predictions.',
    image: plantDisease,
    alt: 'Home page of the plant disease detection web prototype.',
    features: [
      'ViT and Swin Transformer training scripts',
      'Image preprocessing and augmentation',
      '38 leaf classes from the PlantVillage dataset',
      'Streamlit app for running predictions locally',
    ],
    stack: ['Python', 'PyTorch', 'ViT', 'Swin Transformer', 'scikit-learn', 'NumPy', 'Pandas'],
    demoUrl: 'https://updated-code-six.vercel.app/',
    demoLabel: 'UI prototype',
    codeUrl: 'https://github.com/upparallabavya-29/plant-disease-detection',
  },
  {
    title: 'Personal Finance Dashboard',
    category: 'Full stack',
    description: 'A personal finance dashboard for tracking income, expenses, budgets, debts and savings goals, with a React frontend and a Node.js and Express API on Supabase.',
    image: stockPhoto('photo-1579621970563-ebec7560ff3e'),
    alt: '',
    features: [
      'User registration, login and protected routes',
      'Transactions, budgets, debts and savings goals',
      'Interactive dashboard charts',
      'Responsive layout',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase', 'PostgreSQL'],
    // Database is offline. When it is back, remove status and add:
    // demoUrl: 'https://finance-management-frontend-omega.vercel.app/login',
    status: 'Demo offline at the moment',
    codeUrl: 'https://github.com/upparallabavya-29/finance_management_frontend',
  },
  {
    title: 'Event Management System',
    category: 'Full stack',
    description: 'A full-stack web application for creating events, registering for tickets and viewing host dashboard analytics.',
    image: stockPhoto('photo-1501281668745-f7f57925c3b4'),
    alt: '',
    features: [
      'Event catalogue with search',
      'Ticket bookings',
      'Host dashboard with event metrics',
      'Email registration',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'No public demo or code yet',
  },
  {
    title: 'MERN Task Manager App',
    category: 'Full stack',
    description: 'A task management system with separate user and admin roles, task priorities, activity logs and an admin analytics dashboard.',
    image: taskManager,
    imageSmall: taskManagerSmall,
    alt: 'Task Manager analytics page with user totals, task totals, a status chart and a priority chart.',
    features: [
      'JWT authentication',
      'Role-based access for users and admins',
      'Activity logs and admin analytics',
      'Automated backend tests',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST APIs'],
    // Server is not responding. When it is back, remove status and add:
    // demoUrl: 'https://upparalla-bavya-software-engineer-r.vercel.app/tasks',
    status: 'Demo offline at the moment',
    codeUrl: 'https://github.com/upparallabavya-29/upparalla-bavya---Software-Engineer---Round-1',
  },
  {
    title: 'Health Habits Tracker',
    category: 'Frontend',
    description: 'A responsive JavaScript application for tracking daily routines, with charts that show progress over time.',
    image: stockPhoto('photo-1476480862126-209bfaa8edc8'),
    alt: '',
    features: [
      'Data saved in the browser for offline use',
      'Task checklists and streak counters',
      'Interactive monthly progress charts',
      'Responsive layout',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Local Storage', 'Chart.js'],
    status: 'No public demo or code yet',
  },
];

export const experience = [
  {
    role: 'AI Data Quality Analyst Intern',
    company: 'Rooman Technologies',
    period: 'May 2025 – July 2025',
    points: [
      'Cleaned, validated and preprocessed datasets for AI model training using Python.',
      'Automated data preprocessing tasks to improve data readiness.',
      'Labelled data while maintaining a quality standard of approximately 98%.',
      'Worked with team members to improve the data pipeline.',
    ],
  },
];

export const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'Java', 'SQL'] },
  { title: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Vite'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { title: 'Data and cloud', items: ['MongoDB', 'PostgreSQL', 'Supabase', 'AWS EC2', 'S3', 'Lambda', 'API Gateway'] },
  { title: 'Machine learning', items: ['PyTorch', 'Vision Transformers', 'scikit-learn', 'NumPy', 'Pandas'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
];

export const education = [
  {
    title: 'Web Development with Generative AI',
    place: 'Masai School, Bengaluru',
    period: 'Oct 2025 – Mar 2026',
  },
  {
    title: 'B.Tech, Computer Science (Artificial Intelligence)',
    place: 'Ravindra College of Engineering for Women, Kurnool',
    period: '2022 – 2026',
    grade: 'CGPA 8.4 / 10',
  },
  {
    title: 'Intermediate (MPC)',
    place: 'Sri Medha Junior College, Kurnool',
    period: '2019 – 2021',
    grade: 'CGPA 9.4 / 10',
  },
  {
    title: 'Secondary School Certificate',
    place: 'Z.P High School, Kurnool',
    period: '2018 – 2019',
    grade: 'GPA 8.0 / 10',
  },
];

export const highlights = [
  { title: 'Research paper accepted', detail: 'ICICNDA-SERS 2026 conference' },
  { title: '200+ LeetCode problems solved', detail: 'Data structures and algorithms practice' },
];

export const certifications = [
  { title: 'JavaScript and Web Development', issuer: 'ExcelR' },
  { title: 'Python Basics', issuer: 'HackerRank' },
  { title: 'Data Engineering Virtual Internship', issuer: 'EduSkills, AWS Academy' },
  { title: 'Cybersecurity Virtual Internship', issuer: 'EduSkills, Palo Alto Networks' },
];
