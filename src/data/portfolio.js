// All site content lives here, so text can be updated without touching the layout.
import applytrack from '../assets/projects/applytrack-1280.webp';
import applytrackSmall from '../assets/projects/applytrack-720.webp';
import athena from '../assets/projects/athena-1280.webp';
import athenaSmall from '../assets/projects/athena-720.webp';
import taskManager from '../assets/projects/task-manager-1280.webp';
import taskManagerSmall from '../assets/projects/task-manager-720.webp';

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

export const caseStudies = [
  {
    title: 'ApplyTrack',
    summary: 'A job application tracker with a drag-and-drop pipeline, follow-up reminders and a weekly dashboard.',
    image: { large: applytrack, small: applytrackSmall },
    alt: 'ApplyTrack board with job applications in five columns: Wishlist, Applied, Interview, Offer and Rejected.',
    caption: 'The pipeline board, shown with demo data.',
    problem: 'People applying to many companies at once lose track of details, miss follow-ups and can’t see how the search is going.',
    solution: 'Each application becomes one record that moves from wishlist to offer, in a list or on a board. Every status change is kept in its history, and a dashboard shows overdue follow-ups, response rate and weekly activity.',
    contribution: [
      'A layered Express API with 14 endpoints, where every query is limited to the signed-in user',
      'Logout that ends the session on the server, and password changes that sign out other devices',
      'Search, filters and sorting kept in the page address, built by directing and reviewing an AI coding tool',
    ],
    evidence: '143 automated tests passed in the last documented run. The test files are not in the public repository.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    codeUrl: 'https://github.com/upparallabavya-29/applytrack',
  },
  {
    title: 'Athena',
    summary: 'A SQL workspace that turns questions into queries, then checks that each one is safe before running it.',
    image: { large: athena, small: athenaSmall },
    alt: 'Athena showing the message: Query type Delete is not allowed. Only SELECT queries are permitted.',
    caption: 'A DELETE statement blocked by the validator in the live demo.',
    problem: 'Asking a database a question in plain language is useful, but running generated SQL without checks can change or destroy data.',
    solution: 'Athena shows the SQL in an editor for review, and runs it only if it is a single read-only query. Each uploaded schema gets its own separate SQLite database.',
    contribution: [
      'A validator that parses each query into a syntax tree and rejects anything except one SELECT',
      'A second guard inside SQLite that denies writes, schema changes and attached databases',
      'A 10-second query limit, paged results, query history and CSV export',
    ],
    evidence: '13 passing backend tests cover the validator and the API.',
    note: 'The hosted demo currently uses a basic built-in query generator, not a language model. Edit the SQL yourself to try the full workspace.',
    stack: ['Python', 'FastAPI', 'sqlglot', 'SQLite', 'React', 'TypeScript'],
    demoUrl: 'https://ai-powered-sql-query-builder-data-e.vercel.app',
    codeUrl: 'https://github.com/upparallabavya-29/AI-Powered-SQL-Query-Builder-Data-Explorer',
  },
  {
    title: 'Task Manager',
    summary: 'A task system with separate user and admin roles, activity logs and an analytics dashboard.',
    image: { large: taskManager, small: taskManagerSmall },
    alt: 'Task Manager analytics page with user totals, task totals, a status chart and a priority chart.',
    caption: 'The admin analytics page, run locally with the project’s sample data.',
    problem: 'Admins need to see work across every user, while each user should only see and change their own tasks.',
    solution: 'Users manage their own tasks. Admins get separate pages for analytics, users, tasks and activity, and the server checks permissions on every request.',
    contribution: [
      'JWT sign-in, with role and task-ownership checks enforced by the API',
      'Admin tools to deactivate users, monitor all tasks and review analytics',
      'An activity log that records sign-ins, task changes and account events',
    ],
    evidence: '34 passing backend tests cover sign-in and tasks.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Recharts'],
    // The hosted demo's server is not responding. When it is back, remove the note and add:
    // demoUrl: 'https://upparalla-bavya-software-engineer-r.vercel.app/tasks',
    note: 'The hosted demo is offline at the moment. The code includes setup steps and sample data.',
    codeUrl: 'https://github.com/upparallabavya-29/upparalla-bavya---Software-Engineer---Round-1',
  },
];

export const otherProjects = [
  {
    title: 'Plant disease classification',
    status: 'Model code and UI prototype',
    description: 'ViT and Swin Transformer training scripts in PyTorch for 38 leaf classes from the PlantVillage dataset. The web prototype shows sample results, not live predictions.',
    links: [
      { label: 'Code', url: 'https://github.com/upparallabavya-29/plant-disease-detection' },
      { label: 'UI prototype', url: 'https://updated-code-six.vercel.app/' },
    ],
  },
  {
    title: 'Personal finance dashboard',
    status: 'Demo offline',
    description: 'Income, expenses, budgets, debts and savings goals in one place, with a React frontend and a Node.js and Express API on Supabase.',
    links: [
      { label: 'Code', url: 'https://github.com/upparallabavya-29/finance_management_frontend' },
    ],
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
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'] },
  { title: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Vite'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs'] },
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
