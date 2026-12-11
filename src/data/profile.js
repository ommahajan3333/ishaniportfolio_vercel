// =============================================================
//  PROFILE DATA  -  edit this file to change personal details.
//  Anything written as [ADD: ...] or using "your-" in a link is a
//  placeholder that needs your real information.
//  Search the whole project for  "[ADD"  and  "your-"  to find them all.
// =============================================================
import profileImage from '../assets/profile/profile.jpg'

export const profile = {
  name: 'Ishani Mahajan',
  firstName: 'Ishani',
  lastName: 'Mahajan',
  initials: 'IM',
  image: profileImage,

  role: 'ML & People Analytics Analyst',
  organisation: 'Bajaj Finserv, People Analytics & Reporting Team',
  headline: 'I turn people data and repetitive workflows into decisions and automation.',

  // Short intro shown on the landing page.
  intro:
    'I build attrition prediction models, leadership dashboards and automation tools that help HR and business teams work faster and decide with better information. I hold an MBA in Business Analytics and a B.Tech in Biotechnology.',

  // ---------- Content of the Background section ----------
  panel: {
    about:
      'Analyst on the People Analytics & Reporting team at Bajaj Finserv. I work where machine learning, reporting and process automation meet real HR and business problems.',
    expertise: [
      'Attrition prediction (Early Warning System)',
      'Leadership reporting and dashboards',
      'Process and workflow automation',
    ],
    // Verify this list - keep only what you are confident presenting.
    technicalSkills: ['Python', 'Machine learning', 'Power BI', 'Playwright automation', 'Excel', 'Desktop UI tools'],
    businessSkills: ['People analytics', 'Business requirement analysis', 'Reporting and storytelling', 'Process improvement'],
    interests: ['Applied machine learning', 'Workforce analytics', 'Automation that removes manual work'],
  },

  // ---------- Links (replace the placeholders) ----------
  // Placeholders contain "your" so the dev build can flag them.
  links: {
    email: 'ishanimahajan2000@gmail.com',
    phone: '7347648560',
    linkedin: 'https://www.linkedin.com/in/ishani-mahajan',
    github: 'https://github.com/ishanimahajan20',
    // Optional extras: add more objects here, they appear automatically.
    // { label: 'Resume', href: '/resume.pdf', icon: 'file' }
    extra: [],
  },

  copyrightYear: 2026,
}

// Section ids used by the navigation. Do not rename unless you update Home.jsx too.
export const navItems = [
  { id: 'projects', label: 'Work' },
  { id: 'background', label: 'Background' },
  { id: 'value', label: 'How I work' },
  { id: 'connect', label: 'Contact' },
]

// Dev-only helper: marks values that still need your real information.
export const isPlaceholder = (value) =>
  typeof value === 'string' && (value.includes('your-') || value.includes('your.') || value.includes('[ADD'))
