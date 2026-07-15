// All content below is sourced strictly from Nidhi Kumari's resume.
// Update contact/social URLs where marked — the resume listed these as
// labels only (LinkedIn / GitHub / HackerRank) without visible URLs.

export const profile = {
  name: 'Nidhi Kumari',
  title: 'Software Engineer / Frontend Developer',
  tagline:
    'Frontend Developer Intern at DFCCIL building enterprise ITSM interfaces with React.js — and an MCA candidate with full-stack experience across React, Node.js, Java and Spring Boot.',
  phone: '+91 6203058639',
  email: 'nidhibhardwaj2810@gmail.com',
  // TODO: replace these with your real profile URLs — the resume
  // listed the platform names but not the actual links.
  // Any value starting with "ADD_YOUR_" is treated as unset and will
  // render as a non-clickable "add link" badge instead of a button.
  social: {
    linkedin: 'ADD_YOUR_LINKEDIN_URL',
    github: 'ADD_YOUR_GITHUB_URL',
    hackerrank: 'ADD_YOUR_HACKERRANK_URL',
  },
  resumeFile: '/Nidhi_Kumari_Resume.pdf',
  languages: ['English', 'Hindi'],
}

export const about = {
  summary: [
    "I'm a Software Engineer and Frontend Developer currently pursuing my Master of Computer Applications (MCA) at Brindavan Group of Institution, Bengaluru, after completing my Bachelor of Computer Applications (BCA) at R.N. College, Hajipur, Bihar.",
    "I'm currently working as a Frontend Developer Intern at Dedicated Freight Corridor Corporation of India (DFCCIL), where I build the frontend for an in-house ITSM (IT Service Management) platform — digitizing organizational processes across Asset Management, Attendance Management, Service Management, and User Issue/Ticket Management using React.js, JavaScript and Material UI.",
    'Before that, I trained as a Full Stack Developer Trainee at KodNest, gaining hands-on experience across the stack — HTML, CSS, JavaScript, React, Node.js, MongoDB, SQL and MySQL.',
    'I care about building responsive, reusable UI components and dynamic forms and dashboards that hold up for real users across different roles.',
  ],
}

export const skills = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Material UI (MUI)'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Java', 'Spring Boot', '.NET Core', 'ASP.NET Core Web API', 'Python'],
  },
  {
    category: 'Database',
    items: ['SQL', 'MySQL'],
  },
  {
    category: 'APIs & Tools',
    items: ['REST APIs', 'Git'],
  },
]

export const professionalSkills = [
  'Problem Solving',
  'Leadership',
  'Time Management',
  'Teamwork',
  'Project Management',
]

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'Dedicated Freight Corridor Corporation of India (DFCCIL)',
    period: 'Jun 2026 – Present',
    current: true,
    bullets: [
      "Developing the frontend for DFCCIL's in-house ITSM (IT Service Management) platform using React.js, JavaScript, and Material UI (MUI) to digitize organizational processes and reduce paperwork across Asset Management, Attendance Management, Service Management, and User Issue/Ticket Management modules.",
      'Building the frontend interface for the No Dues Management module, automating the employee clearance process during inter-unit transfers via a streamlined digital workflow spanning Finance, HR, IT, and Administration approvals.',
      'Designing and implementing responsive, reusable UI components and dynamic forms and dashboards for role-based interfaces serving Employees, Department Admins, and Super Admins.',
      'Integrating frontend components with REST APIs to enable real-time data flow and seamless backend connectivity.',
    ],
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'KodNest',
    period: 'Feb 2024 – Sept 2024',
    current: false,
    bullets: [
      'Completed comprehensive training in full-stack web development across front-end and back-end technologies, gaining hands-on experience with HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
      'Built real-time, responsive web applications with API integration; worked with SQL and MySQL for database management.',
      'Strengthened technical and problem-solving skills through regular coding exercises, assessments, and project-based learning.',
    ],
  },
]

export const projects = [
  {
    name: 'No Dues Management System',
    subtitle: 'DFCCIL ITSM Platform — Enterprise Workflow',
    problem:
      'Employee clearance during inter-unit transfers relied on a manual, paper-based, multi-department approval process — slow and hard to track.',
    solution:
      'Built the frontend for an in-house ITSM module that digitizes the entire no-dues clearance workflow, replacing paper trails with a streamlined digital approval chain across Finance, HR, IT, and Administration.',
    features: [
      'Role-based interfaces for Employees, Department Admins, and Super Admins',
      'Digital multi-department approval workflow (Finance → HR → IT → Administration)',
      'Responsive, reusable UI components with dynamic forms and dashboards',
      'REST API integration for real-time status tracking of clearance requests',
    ],
    tech: ['React.js', 'JavaScript', 'Material UI (MUI)', 'REST API'],
    featured: true,
  },
  {
    name: 'Blood Bank Management System',
    subtitle: 'Full-Stack Web Application',
    problem:
      'Blood banks need reliable tracking of donor records, inventory, expiry, and request workflows — manual tracking risks errors and stock-outs.',
    solution:
      'Developed a full-stack web application to digitize blood bank operations end-to-end, from donor management to real-time inventory and request handling.',
    features: [
      'Donor management and blood request workflows',
      'Automated 42-day blood expiry tracking using Spring Boot scheduled tasks and MySQL generated columns',
      'JWT-based authentication with role-based access control (Admin/User)',
      'Responsive dashboard showing real-time availability across all 8 blood types',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    featured: false,
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Brindavan Group of Institution, Bengaluru',
    period: 'Dec 2024 – Present',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'R.N. College, Hajipur, Bihar',
    period: 'Sept 2020 – Dec 2023',
  },
]

export const certifications = [
  {
    name: 'Geoprocessing using Python',
    issuer: 'Indian Institute of Remote Sensing (IIRS), ISRO',
  },
  {
    name: 'Python Basic Programming',
    issuer: 'Huawei Talent',
  },
  {
    name: 'HTML & CSS',
    issuer: 'LetsUpgrade',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
