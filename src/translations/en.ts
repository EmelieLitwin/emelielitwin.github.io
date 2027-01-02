export const en = {
  themePicker: {
    open: 'Choose a theme or less motion',
    title: 'Choose a theme',
    lessMotion: 'Less motion',
    lessMotionHint: 'Stops the rain, the lines and everything else that moves by itself.',
    lessMotionOnDevice: 'Your device already asks for it.',
    random: 'Random theme',
    surprise: 'Surprise me',
    names: {
      dark: 'Dark',
      light: 'Light',
      space: 'Space',
      sushi: 'Sushi',
      icecream: 'Ice cream',
      beach: 'Beach',
      bricks: 'Building bricks',
      easter: 'Easter',
      midsummer: 'Midsummer',
      halloween: 'Halloween',
      christmas: 'Christmas',
      newyear: 'New Year',
      ski: 'Ski slope',
      sunset: 'Sunset',
      boba: 'Bubble tea',
      arcade: 'Arcade',
      funfair: 'Funfair',
      trek: 'Star Trek',
      valentine: 'Valentine',
    },
    /** Said to screen readers when a hidden theme comes on. */
    unlocked: {
      space: 'Hidden space theme on. Use the theme button to leave.',
      sushi: 'Hidden sushi theme on. Use the theme button to leave.',
      icecream: 'Hidden ice cream theme on. Use the theme button to leave.',
      beach: 'Hidden beach theme on. Use the theme button to leave.',
      bricks: 'Hidden brick theme on. Use the theme button to leave.',
      easter: 'Hidden Easter theme on. Use the theme button to leave.',
      midsummer: 'Hidden midsummer theme on. Use the theme button to leave.',
      halloween: 'Hidden Halloween theme on. Use the theme button to leave.',
      christmas: 'Hidden Christmas theme on. Use the theme button to leave.',
      newyear: 'Hidden New Year theme on. Use the theme button to leave.',
      ski: 'Hidden ski theme on. Use the theme button to leave.',
      sunset: 'Hidden sunset theme on. Use the theme button to leave.',
      boba: 'Hidden bubble tea theme on. Use the theme button to leave.',
      arcade: 'Hidden arcade theme on. Use the theme button to leave.',
      funfair: 'Hidden funfair theme on. Use the theme button to leave.',
      trek: 'Hidden Star Trek theme on. Use the theme button to leave.',
      valentine: 'Hidden Valentine theme on. Use the theme button to leave.',
    },
  },

  a11y: {
    skip: 'Skip to main content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    closeDialog: 'Close dialog',
    backToTop: 'Back to top',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
    to: 'to',
    unicorn: 'What a unicorn is made of',
    languageOn: 'The page is now in English.',
    themeOn: { dark: 'Dark mode on.', light: 'Light mode on.' },
    newTab: '(opens in a new tab)',
    pageTitle: 'Emelie Litwin - Design Technologist | Design Systems & Accessibility',
  },

  nav: {
    work: 'Work',
    skills: 'Skills',
    education: 'Education',
    about: 'About',
    contact: 'Contact',
    home: 'Home',
  },

  hero: {
    greeting: "Hi, I'm Emelie",
    title: 'Design Technologist',
    subtitle: 'From concept to working interface.',
    description: {
      before: 'I am a',
      role: 'design technologist',
      after:
        'working across UX and frontend implementation, translating design thinking into accessible, production-ready code.',
    },
    titlePrefix: 'A',
    animatedTitles: ['developer', 'designer', 'design technologist'],
    callouts: {
      design: { label: 'Design', explanation: 'The head is full of ideas' },
      code: { label: 'Code', explanation: 'The legs hold it all up' },
      accessibility: { label: 'Accessibility', explanation: 'The web should be for everyone' },
    },
    cta: {
      work: 'View My Work',
      contact: "Let's Talk",
    },
  },

  work: {
    title: 'Work Experience',
    intro: 'My journey bridging design and development',
    readMore: 'Read More',
    myRole: 'My Role',
    achievements: 'Key Achievements',
    process: 'Process & Approach',
    tools: 'Tools & Technologies',
    links: 'Links',
    jobs: {
      svea: {
        role: 'Frontend Developer',
        company: 'Svea Bank',
        period: '2026 - Present',
        description:
          'Part of the team starting up Orbit, the design system at Svea. Building components in React with React Aria and Vanilla Extract.',
        myRole:
          'I work as a frontend developer in a team of developers and designers. My focus areas are accessibility and AI integration, so that both developers and AI tools use the components correctly.',
        achievements: [
          'Build components in React with React Aria and Vanilla Extract',
          'Work with design tokens and component APIs',
          'Created context files that tell AI tools how to use the design system',
          'Write documentation in Storybook',
        ],
        process: [
          'Define component APIs and naming',
          'Build components in code',
          'Document usage guidelines',
          'Release versions with Changesets',
        ],
        tools: [
          'React',
          'TypeScript',
          'React Aria',
          'Vanilla Extract',
          'Storybook',
          'Figma',
          'GitHub Copilot',
        ],
      },
      scania: {
        role: 'Design Technologist',
        company: 'Scania Group',
        imageCaption: 'Working with the Tegel Design System at Scania',
        period: '2022 - 2026',
        description:
          'Led the Tegel Design System development with StencilJS and TypeScript. Created reusable web components used across 50+ applications globally.',
        myRole:
          'As Design Technologist, I bridged the gap between design and development, building and maintaining the Tegel Design System. I worked cross-functionally with designers, developers, and stakeholders to create a cohesive component library.',
        achievements: [
          'Built 30+ web components for Tegel Design System using StencilJS',
          'Created CSS-only component library as lightweight alternative',
          'Developed demo pages showcasing design system in Angular and React',
          'Built Power Apps component library for internal tools',
          'Wrote comprehensive documentation for designers and developers',
        ],
        process: [
          'Designed and prototyped components in Figma',
          'Coded web components using StencilJS and CSS',
          'Structured design tokens and variable architecture',
          'Conducted user interviews to validate solutions',
          'Stepped in as Product Owner during vacations',
        ],
        tools: ['StencilJS', 'TypeScript', 'Figma', 'CSS', 'Angular', 'React', 'Power Apps', 'AWS'],
        links: [
          {
            url: 'https://tegel.scania.com',
            label: 'Visit Tegel Design System',
          },
        ],
      },
      arbetsformedlingen: {
        role: 'Design Technologist',
        company: 'Arbetsförmedlingen',
        imageCaption: 'The design system at Arbetsförmedlingen',
        period: '2021 - 2022',
        description:
          'Developed and maintained the government design system. Led workshops and created accessible components following WCAG 2.1 guidelines.',
        myRole:
          'As Design Technologist, I owned the complete lifecycle of components in the government design system, from research and design to implementation and documentation. I ensured WCAG AAA compliance and facilitated cross-agency collaboration.',
        achievements: [
          'Achieved WCAG AAA compliance across all components',
          'Owned full component lifecycle from research to documentation',
          'Created comprehensive design system documentation',
        ],
        process: [
          'Conduct research and user needs analysis',
          'Design and prototype accessible components',
          'Code components with semantic HTML and ARIA',
          'Test with screen readers and accessibility tools',
          'Document patterns and best practices',
        ],
        tools: ['Web Components', 'JavaScript', 'Sketch', 'WCAG AAA', 'Figma', 'ARIA'],
        links: [
          {
            url: 'https://designsystem.arbetsformedlingen.se/',
            label: 'Visit Arbetsförmedlingen Design System',
          },
        ],
      },
      frisq: {
        role: 'UX Designer',
        company: 'FRISQ',
        imageCaption: 'Patient portal design for healthcare application',
        period: '2020',
        description:
          'Designed healthcare patient portal experiences. Conducted user research and improved user flows through iterative UX and UI design.',
        myRole: 'UX/UI Designer',
        achievements: [
          'Designed patient portal interface',
          'Conducted user interviews with patients',
          'Improved flows and clarity through user-centered design',
        ],
        process: ['User research synthesis', 'Ideation', 'Wireframing', 'Prototyping', 'Creative direction'],
        tools: ['Figma'],
      },
      bluemedia: {
        role: 'Product Designer',
        company: 'Blue Media AB',
        period: '2019',
        description:
          'Created meditation app interfaces in collaboration with physicians. Designed complete user journey from onboarding to daily practice.',
        myRole:
          'As a Product Designer, I designed the complete user experience for a meditation app concept, working closely with physicians to ensure content aligned with therapeutic goals. I created the full user journey from onboarding through daily practice.',
        achievements: ['Designed meditation app concept', 'Collaborated with physicians on content'],
        process: ['Research meditation apps', 'Design app interface and user flows'],
        tools: ['Adobe Creative Suite'],
      },
      knitwear: {
        role: 'Knitwear Designer',
        company: 'Litwins Knitwins',
        period: '2019 - Present',
        description:
          'Independent knitwear design business selling patterns on international platforms. Creating visually appealing designs and pattern sheets.',
        myRole:
          'As an independent Knitwear Designer, I manage my own design business from concept to publication. I design patterns, create professional product sheets, and maintain an international customer base through digital platforms.',
        achievements: [
          'Sell knitwear patterns on Ravelry.com internationally',
          'Create product sheets and pattern designs',
          'Building portfolio for future pattern book publication',
        ],
        process: [
          'Design knitwear patterns',
          'Create product sheets in InDesign',
          'Edit visuals in Photoshop and Illustrator',
        ],
        tools: ['Adobe InDesign', 'Photoshop', 'Illustrator'],
        links: [
          {
            url: 'https://www.ravelry.com/designers/emelie-litwin',
            label: 'View My Patterns on Ravelry',
          },
        ],
      },
    },
  },

  hud: {
    targetLock: 'TARGET LOCK',
    scanning: 'SCANNING...',
    user: 'USER',
    clicks: 'Clicks:',
    session: 'Session:',
    sections: 'Sections:',
    sector: 'SECTOR',
    coordinates: 'COORDINATES',
    hero: 'HERO',
    work: 'WORK',
    skills: 'SKILLS',
    education: 'EDUCATION',
    about: 'ABOUT',
    contact: 'CONTACT',
    footer: 'FOOTER',
    resume: '🚀 RESUME',
    sayHello: '📡 SAY HELLO',
    contactTarget: '💬 CONTACT',
    workTarget: '💼 WORK',
    skillsTarget: '🛠️ SKILLS',
    eduTarget: '🎓 EDU',
    aboutTarget: '👤 ABOUT',
    unicorn: '🦄 UX UNICORN',
    hello: '👋 HELLO',
    highFive: '👋 HIGH FIVE',
    theme: '🌓 THEME',
    design: '🎨 DESIGN',
    code: '💻 CODE',
    tools: '🔧 TOOLS',
    frontend: '💻 FRONTEND',
    ux: '🎨 UX',
    nutrition: '🥗 NUTRITION',
    linkedin: '💼 LINKEDIN',
    email: '📧 EMAIL',
    home: '🏠 HOME',
  },

  skills: {
    title: 'Skills & Expertise',
    categories: {
      design: 'Design & UX',
      code: 'Code',
      process: 'Process',
    },
    designSkills: ['Design Systems', 'Product UX', 'Interaction Design', 'Prototyping', 'User Insights'],
    codeSkills: [
      'React',
      'TypeScript',
      'UI Architecture',
      'AI-assisted Development',
      'AI Integration in Design Systems',
      'Accessibility',
    ],
    processSkills: [
      'Stakeholder Alignment',
      'Cross-functional Teams',
      'Facilitation',
      'Agile Delivery',
      'Documentation',
    ],
  },

  education: {
    title: 'Education',
    degrees: [
      {
        degree: 'Frontend Development',
        school: 'Jensen Yrkeshögskola',
        period: '2020 - 2021',
        description:
          'Intensive vocational program focused on modern frontend development with TypeScript, frameworks, security and web accessibility standards.',
      },
      {
        degree: 'B.Sc in Interaction Design',
        school: 'Stockholm University',
        period: '2015 - 2018',
        description:
          "Bachelor's degree combining UX design, human-computer interaction, and user research methodologies.",
      },
      {
        degree: 'B.Sc in Clinical Nutrition',
        school: 'Uppsala University',
        period: '2010 - 2013',
        description:
          "Bachelor's degree in nutrition science with focus on health, metabolism, and evidence-based practices.",
      },
    ],
  },

  about: {
    title: 'About Me',
    introFull:
      "I'm a design technologist who bridges the gap between design and development. With expertise in both UX/UI design and frontend development, I create beautiful, functional experiences that solve real problems.",
    introMobile:
      "I'm a design technologist who loves bridging the gap between design and development. I enjoy creating things that look good and work well.",
    paragraph1Full:
      "My path to tech wasn't traditional. I started as a dietitian, working with patients to solve complex health challenges. When I discovered UX design, I realized the skills were the same: understand the problem, empathize with users, and create solutions that actually work. That foundation still drives how I approach product development today.",
    paragraph1Mobile:
      'I started as a dietitian before discovering UX design. That background taught me to understand problems deeply and create solutions that actually help people.',
    paragraph2Full:
      'I enjoy building products that are intuitive, well considered, and hold up in real use. Whether coding components, prototyping in Figma, or exploring AI tools, I focus on creating solutions where design and engineering work seamlessly together. Accessibility is always built in from the start, not added as an afterthought.',
    paragraph2Mobile:
      "I like building products that feel natural to use. Whether I'm coding components or prototyping in Figma, I make sure accessibility is part of the process from the start.",
  },

  contact: {
    title: "Let's Connect",
    intro:
      'I am happy to talk about design systems, accessibility and AI. Send me an email or contact me on LinkedIn.',
    email: 'Email',
    linkedin: 'LinkedIn',
    resume: 'Resume',
    downloadCV: 'Download my CV (PDF)',
  },

  footer: {
    madeWith: 'Made with',
    coffee: 'coffee',
    and: 'and a dash of',
    by: 'by',
  },
}

/** Swedish has to have exactly the same keys. */
export type Translation = typeof en
