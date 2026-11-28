/*
 * English dictionary. Keep the key structure IDENTICAL in en.js, ru.js and kk.js
 * (checked by tests/check.mjs). Text in [square brackets] must be replaced with
 * your own, truthful information before release.
 */
window.I18N = window.I18N || {};
window.I18N.en = {
  meta: {
    home:       { title: '[Your Name] — Student at KBTU', description: 'Personal website of [Your Name], a [Major] student at Kazakh-British Technical University.' },
    education:  { title: 'Education — [Your Name]', description: 'Education of [Your Name]: KBTU and previous high school.' },
    subjects:   { title: 'Subjects & Portfolio — [Your Name]', description: 'Completed university subjects and what I learned in them.' },
    activities: { title: 'Activities — [Your Name]', description: 'Hobbies, achievements and extracurricular activities of [Your Name].' },
    projects:   { title: 'Projects — [Your Name]', description: 'Projects and evidence of skills by [Your Name].' },
    plans:      { title: 'Future Plans — [Your Name]', description: 'Study and career plans of [Your Name].' },
    contact:    { title: 'Contact & Privacy — [Your Name]', description: 'How to contact [Your Name] and the privacy statement of this website.' },
    notFound:   { title: 'Page not found — [Your Name]', description: 'The page you are looking for does not exist.' }
  },

  ui: {
    skip: 'Skip to main content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    navLabel: 'Main navigation',
    langLabel: 'Choose language',
    newTab: '(opens in a new tab)',
    footerBuilt: 'Built by hand with HTML, CSS and JavaScript.',
    privacyLink: 'Privacy'
  },

  nav: {
    home: 'Home',
    education: 'Education',
    subjects: 'Subjects',
    activities: 'Activities',
    projects: 'Projects',
    plans: 'Plans',
    contact: 'Contact'
  },

  profile: {
    name: '[Your Name]',
    role: '[Major] student at KBTU',
    avatarAlt: 'Illustrated avatar of [Your Name]'
  },

  home: {
    eyebrow: 'Hello, I am',
    intro: '[Write 2–4 sentences about yourself: what you study at KBTU, what you enjoy building or learning, and what you are looking for, for example an internship.]',
    ctaProjects: 'See my projects',
    ctaContact: 'Contact me',
    exploreTitle: 'Explore',
    cardEducation: 'KBTU, my major and my school.',
    cardSubjects: 'Courses I have completed.',
    cardActivities: 'Hobbies, achievements and clubs.',
    cardProjects: 'Things I have built.',
    cardPlans: 'Where I am heading next.',
    cardContact: 'How to reach me.'
  },

  education: {
    eyebrow: 'Education',
    title: 'Where I study',
    lead: 'My path from school to university.',
    items: [
      {
        period: '[20XX] – present',
        title: 'Kazakh-British Technical University (KBTU)',
        place: 'Almaty, Kazakhstan',
        text: '[School / Faculty] · [Major] · [N]-year student.'
      },
      {
        period: '[20XX] – [20XX]',
        title: '[Name of your previous high school]',
        place: '[City]',
        text: '[One sentence about your school, for example its profile: physics and mathematics.]'
      }
    ]
  },

  subjects: {
    eyebrow: 'Subjects & Portfolio',
    title: 'What I have studied',
    lead: 'A selection of university courses and what I learned in each of them.',
    items: [
      { tag: 'Current semester', title: 'Software Engineering', text: 'Requirements, design and UML, testing, Agile planning and AI-assisted development. This website is the course project.' },
      { tag: '[Semester]', title: '[Subject name]', text: '[1–2 sentences: what you learned or built in this course.]' },
      { tag: '[Semester]', title: '[Subject name]', text: '[1–2 sentences: what you learned or built in this course.]' },
      { tag: '[Semester]', title: '[Subject name]', text: '[1–2 sentences: what you learned or built in this course.]' }
    ]
  },

  activities: {
    eyebrow: 'Activities',
    title: 'Beyond the classroom',
    lead: 'What I do in my free time and what I am proud of.',
    groups: [
      {
        id: 'hobbies',
        title: 'Hobbies',
        items: [
          { title: '[Hobby]', year: '', text: '[One sentence about it.]' },
          { title: '[Hobby]', year: '', text: '[One sentence about it.]' }
        ]
      },
      {
        id: 'achievements',
        title: 'Achievements',
        items: [
          { title: '[Achievement, e.g. olympiad or competition]', year: '[Year]', text: '[What you did and the result. Only real, verifiable facts.]' }
        ]
      },
      {
        id: 'extracurricular',
        title: 'Extracurricular activities',
        items: [
          { title: '[Club, volunteering or sport]', year: '[Year]', text: '[Your role and what you did.]' }
        ]
      }
    ]
  },

  projects: {
    eyebrow: 'Projects',
    title: 'Things I have built',
    lead: 'Projects that show my skills. Links are shown only when they are safe to publish.',
    techLabel: 'Technologies used',
    open: 'Open project',
    items: [
      {
        title: 'Trilingual personal website',
        text: 'This website. I wrote the requirements, design and tests, generated the first version with an AI coding assistant, reviewed every file, and deployed it on InfinityFree with HTTPS. It works in Kazakh, Russian and English.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Mermaid UML', 'InfinityFree'],
        link: '',
        linkLabel: 'Source code'
      },
      {
        title: '[Project name]',
        text: '[2–3 sentences: the problem, what you built and your role.]',
        tech: ['[Technology]', '[Technology]'],
        link: '',
        linkLabel: 'Open project'
      }
    ]
  },

  plans: {
    eyebrow: 'Future Plans',
    title: 'Where I am heading',
    lead: 'My goals for the next few years.',
    items: [
      { tag: 'Study', title: '[Short-term study goal]', text: '[For example: improve in a specific area, finish a course or certificate.]' },
      { tag: 'Career', title: '[Career goal]', text: '[For example: the kind of internship or role you are looking for.]' },
      { tag: 'Personal', title: '[Personal goal]', text: '[Optional: a language, skill or habit you want to develop.]' }
    ]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    lead: 'The best way to contact me is by e-mail. I usually reply within a few days.',
    emailLabel: 'E-mail',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    privacyTitle: 'Privacy',
    privacyText: 'This is a personal portfolio website. It does not use cookies, analytics or tracking, and it does not collect any personal data from visitors. Your browser only stores your chosen language (in local storage) so that the site opens in the same language next time. All information on this site is published by me voluntarily. If you would like something about you removed, please contact me by e-mail.'
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to Home'
  }
};
