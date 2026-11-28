/*
 * English dictionary. Keep the key structure IDENTICAL in en.js, ru.js and kk.js
 * (checked by tests/check.mjs). Text in [square brackets] must be replaced with
 * your own, truthful information before release.
 */
window.I18N = window.I18N || {};
window.I18N.en = {
  meta: {
    home:       { title: 'Asset Nurdilla — Information Systems student at KBTU', description: 'Personal website of Asset Nurdilla, a third-year Information Systems student at Kazakh-British Technical University.' },
    education:  { title: 'Education — Asset Nurdilla', description: 'Education of Asset Nurdilla: KBTU and previous high school.' },
    subjects:   { title: 'Subjects & Portfolio — Asset Nurdilla', description: 'University subjects studied by Asset Nurdilla and what they cover.' },
    activities: { title: 'Activities — Asset Nurdilla', description: 'Hobbies, achievements and extracurricular activities of Asset Nurdilla.' },
    projects:   { title: 'Projects — Asset Nurdilla', description: 'Projects and evidence of skills by Asset Nurdilla.' },
    plans:      { title: 'Future Plans — Asset Nurdilla', description: 'Study and career plans of Asset Nurdilla.' },
    contact:    { title: 'Contact & Privacy — Asset Nurdilla', description: 'How to contact Asset Nurdilla and the privacy statement of this website.' },
    notFound:   { title: 'Page not found — Asset Nurdilla', description: 'The page you are looking for does not exist.' }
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
    name: 'Asset Nurdilla',
    role: 'Information Systems student at KBTU',
    avatarAlt: 'Illustrated avatar of Asset Nurdilla'
  },

  home: {
    eyebrow: 'Hello, I am',
    intro: 'I am a third-year Information Systems student at Kazakh-British Technical University in Almaty. I have built several websites for restaurants and a Russian-language project with an AI chatbot built into it. I am currently looking for an internship or a job.',
    ctaProjects: 'See my projects',
    ctaContact: 'Contact me',
    exploreTitle: 'Explore',
    cardEducation: 'KBTU, my major and my school.',
    cardSubjects: 'Courses I have studied.',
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
        period: '2024 – 2028 (expected)',
        title: 'Kazakh-British Technical University (KBTU)',
        place: 'Almaty, Kazakhstan',
        text: 'Information Systems · 3rd-year student.'
      },
      {
        period: 'Graduated in 2024',
        title: 'School No. 39',
        place: 'Taraz, Kazakhstan',
        text: 'Finished school in 2024 and entered KBTU the same year.'
      }
    ]
  },

  subjects: {
    eyebrow: 'Subjects & Portfolio',
    title: 'What I have studied',
    lead: 'A selection of university courses and what they cover.',
    items: [
      { tag: 'Current semester', title: 'Software Engineering', text: 'Requirements, design and UML, testing, Agile planning and AI-assisted development. This website is the course project.' },
      { tag: 'Completed course', title: 'Algorithms', text: 'Design and analysis of algorithms: sorting, searching, recursion, graph algorithms and time complexity.' },
      { tag: 'Completed course', title: 'Databases', text: 'Relational database design, SQL queries, normalization and working with a database management system.' }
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
          { title: 'Web development', year: '', text: 'Building websites and experimenting with AI chatbots.' }
        ]
      },
      {
        id: 'achievements',
        title: 'Achievements',
        items: [
          { title: 'Admission to KBTU', year: '2024', text: 'Admitted to the Information Systems programme at Kazakh-British Technical University.' },
          { title: 'Websites for restaurants', year: '', text: 'Built several working websites for restaurants.' }
        ]
      },
      {
        id: 'extracurricular',
        title: 'Extracurricular activities',
        items: [
          { title: 'Volleyball', year: '', text: 'Playing volleyball outside of classes.' }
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
        title: 'Multilingual personal website',
        text: 'This website. I wrote the requirements, design and tests, generated the first version with an AI coding assistant, reviewed every file, and deployed it on InfinityFree with HTTPS. It works in Kazakh, Russian, English and Uzbek.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Mermaid UML', 'InfinityFree'],
        link: 'https://github.com/AssetNurdila/tsis01-personal-website',
        linkLabel: 'Source code'
      },
      {
        title: 'Russian-language project with an AI chatbot',
        text: 'A project for the Russian language with an AI chatbot integrated inside it.',
        tech: ['AI chatbot integration'],
        link: '',
        linkLabel: 'Open project'
      },
      {
        title: 'Websites for restaurants',
        text: 'Several websites built for restaurants.',
        tech: ['Web development'],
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
      { tag: 'Study', title: 'Complete my Information Systems degree', text: 'Graduate from KBTU in 2028.' },
      { tag: 'Career', title: 'Internship and job', text: 'Find an internship and then a job. My goal is to work at one of the Big Four companies.' }
    ]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    lead: 'The best way to contact me is by e-mail. I usually reply within a few days.',
    emailLabel: 'E-mail',
    githubLabel: 'GitHub',
    privacyTitle: 'Privacy',
    privacyText: 'This is a personal portfolio website. The site itself does not use analytics, tracking or its own cookies, and it does not collect any personal data from visitors. The hosting provider (InfinityFree) sets one technical security cookie (__test) to block bots; it is not used for tracking. Your browser only stores your chosen language (in local storage) so that the site opens in the same language next time. All information on this site is published by me voluntarily. If you would like something about you removed, please contact me by e-mail.'
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to Home'
  }
};
