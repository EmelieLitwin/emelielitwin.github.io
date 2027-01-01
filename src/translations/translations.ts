export const translations = {
  en: {
    sunset: {
      unlocked: 'Hidden sunset theme on. Use the theme button to leave.'
    },

    a11y: {
      skip: 'Skip to main content',
      mainNav: 'Main navigation',
      mobileNav: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      backToTop: 'Back to top',
      lightMode: 'Switch to light mode',
      darkMode: 'Switch to dark mode',
      pauseMotion: 'Pause animations',
      playMotion: 'Play animations',
      newTab: '(opens in a new tab)',
      pageTitle: 'Emelie Litwin - Design Technologist | Design Systems & Accessibility'
    },

    nav: {
      work: 'Work',
      skills: 'Skills',
      education: 'Education',
      about: 'About',
      contact: 'Contact',
      home: 'Home'
    },
    
    hero: {
      greeting: 'Hi, I\'m Emelie',
      title: 'Design Technologist',
     subtitle: 'From concept to working interface.',
description: {
        before: 'I am a',
        role: 'design technologist',
        after: 'working across UX and frontend implementation, translating design thinking into accessible, production-ready code.'
      },
animatedTitles: ['Developer', 'Designer', 'Design Technologist'],
      cta: {
        work: 'View My Work',
        contact: 'Let\'s Talk'
      }
    },
    
    work: {
      title: 'Work Experience',
      intro: 'My journey bridging design and development',
      current: 'Current',
      present: 'Present',
      readMore: 'Read More',
      close: 'Close',
      closeDialog: 'Close dialog',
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
          description: 'Part of the team starting up Orbit, the design system at Svea. Building components in React with React Aria and Vanilla Extract.',
          myRole: 'I work as a frontend developer in a team of developers and designers. My focus areas are accessibility and AI integration, so that both developers and AI tools use the components correctly.',
          achievements: [
            'Build components in React with React Aria and Vanilla Extract',
            'Work with design tokens and component APIs',
            'Created context files that tell AI tools how to use the design system',
            'Write documentation in Storybook'
          ],
          process: [
            'Define component APIs and naming',
            'Build components in code',
            'Document usage guidelines',
            'Release versions with Changesets'
          ],
          tools: ['React', 'TypeScript', 'React Aria', 'Vanilla Extract', 'Storybook', 'Figma', 'GitHub Copilot']
        },
        scania: {
          role: 'Design Technologist',
          company: 'Scania Group',
          imageAlt: 'Scania Tegel Design System',
          imageCaption: 'Working with the Tegel Design System at Scania',
          period: '2022 - 2026',
          description: 'Led the Tegel Design System development with StencilJS and TypeScript. Created reusable web components used across 50+ applications globally.',
          myRole: 'As Design Technologist, I bridged the gap between design and development, building and maintaining the Tegel Design System. I worked cross-functionally with designers, developers, and stakeholders to create a cohesive component library.',
          achievements: [
            'Built 30+ web components for Tegel Design System using StencilJS',
            'Created CSS-only component library as lightweight alternative',
            'Developed demo pages showcasing design system in Angular and React',
            'Built Power Apps component library for internal tools',
            'Wrote comprehensive documentation for designers and developers'
          ],
          process: [
            'Designed and prototyped components in Figma',
            'Coded web components using StencilJS and CSS',
            'Structured design tokens and variable architecture',
            'Conducted user interviews to validate solutions',
            'Stepped in as Product Owner during vacations'
          ],
          tools: ['StencilJS', 'TypeScript', 'Figma', 'CSS', 'Angular', 'React', 'Power Apps', 'AWS'],
          links: [
            {
              url: 'https://tegel.scania.com',
              label: 'Visit Tegel Design System'
            }
          ]
        },
        arbetsformedlingen: {
          role: 'Design Technologist',
          company: 'Arbetsförmedlingen',
          imageAlt: 'Arbetsförmedlingen Design System',
          imageCaption: 'The design system at Arbetsförmedlingen',
          period: '2021 - 2022',
          description: 'Developed and maintained the government design system. Led workshops and created accessible components following WCAG 2.1 guidelines.',
          myRole: 'As Design Technologist, I owned the complete lifecycle of components in the government design system, from research and design to implementation and documentation. I ensured WCAG AAA compliance and facilitated cross-agency collaboration.',
          achievements: [
            'Achieved WCAG AAA compliance across all components',
            'Owned full component lifecycle from research to documentation',
            'Created comprehensive design system documentation'
          ],
          process: [
            'Conduct research and user needs analysis',
            'Design and prototype accessible components',
            'Code components with semantic HTML and ARIA',
            'Test with screen readers and accessibility tools',
            'Document patterns and best practices'
          ],
          tools: ['Web Components', 'JavaScript', 'Sketch', 'WCAG AAA', 'Figma', 'ARIA'],
          links: [
            {
              url: 'https://designsystem.arbetsformedlingen.se/',
              label: 'Visit Arbetsförmedlingen Design System'
            }
          ]
        },
        frisq: {
          role: 'UX Designer',
          company: 'FRISQ',
          imageAlt: 'FRISQ Healthcare Patient Portal',
          imageCaption: 'Patient portal design for healthcare application',
          period: '2020',
          description: 'Designed healthcare patient portal experiences. Conducted user research and improved user flows through iterative UX and UI design.',
          myRole: 'UX/UI Designer',
          achievements: [
            'Designed patient portal interface',
            'Conducted user interviews with patients',
            'Improved flows and clarity through user-centered design'
          ],
          process: [
            'User research synthesis',
            'Ideation',
            'Wireframing',
            'Prototyping',
            'Creative direction'
          ],
          tools: ['Figma']
        },
        bluemedia: {
          role: 'Product Designer',
          company: 'Blue Media AB',
          period: '2019',
          description: 'Created meditation app interfaces in collaboration with physicians. Designed complete user journey from onboarding to daily practice.',
          myRole: 'As a Product Designer, I designed the complete user experience for a meditation app concept, working closely with physicians to ensure content aligned with therapeutic goals. I created the full user journey from onboarding through daily practice.',
          achievements: [
            'Designed meditation app concept',
            'Collaborated with physicians on content'
          ],
          process: [
            'Research meditation apps',
            'Design app interface and user flows'
          ],
          tools: ['Adobe Creative Suite']
        },
        knitwear: {
          role: 'Knitwear Designer',
          company: 'Litwins Knitwins',
          period: '2019 - Present',
          description: 'Independent knitwear design business selling patterns on international platforms. Creating visually appealing designs and pattern sheets.',
          myRole: 'As an independent Knitwear Designer, I manage my own design business from concept to publication. I design patterns, create professional product sheets, and maintain an international customer base through digital platforms.',
          achievements: [
            'Sell knitwear patterns on Ravelry.com internationally',
            'Create product sheets and pattern designs',
            'Building portfolio for future pattern book publication'
          ],
          process: [
            'Design knitwear patterns',
            'Create product sheets in InDesign',
            'Edit visuals in Photoshop and Illustrator'
          ],
          tools: ['Adobe InDesign', 'Photoshop', 'Illustrator'],
          links: [
            {
              url: 'https://www.ravelry.com/designers/emelie-litwin',
              label: 'View My Patterns on Ravelry'
            }
          ]
        }
      }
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
      contactNav: '📡 CONTACT',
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
      degree: '🎓 DEGREE',
      input: '⌨️ INPUT',
      linkedin: '💼 LINKEDIN',
      github: '🐙 GITHUB',
      email: '📧 EMAIL',
      home: '🏠 HOME'
    },
    
    skills: {
      title: 'Skills & Expertise',
      categories: {
        design: 'Design & UX',
        code: 'Code',
        process: 'Process'
      },
      designSkills: [
        'Design Systems',
        'Product UX',
        'Interaction Design',
        'Prototyping',
        'User Insights'
      ],
      codeSkills: [
        'React',
        'TypeScript',
        'UI Architecture',
        'AI-assisted Development',
        'AI Integration in Design Systems',
        'Accessibility'
      ],
      processSkills: [
        'Stakeholder Alignment',
        'Cross-functional Teams',
        'Facilitation',
        'Agile Delivery',
        'Documentation'
      ]
    },
    
    education: {
      title: 'Education',
      additionalCourses: 'Additional Courses',
      degrees: [
        {
          degree: 'Frontend Development',
          school: 'Jensen Yrkeshögskola',
          period: '2020 - 2021',
          description: 'Intensive vocational program focused on modern frontend development with TypeScript, frameworks, security and web accessibility standards.'
        },
        {
          degree: 'B.Sc in Interaction Design',
          school: 'Stockholm University',
          period: '2015 - 2018',
          description: 'Bachelor\'s degree combining UX design, human-computer interaction, and user research methodologies.'
        },
        {
          degree: 'B.Sc in Clinical Nutrition',
          school: 'Uppsala University',
          period: '2010 - 2013',
          description: 'Bachelor\'s degree in nutrition science with focus on health, metabolism, and evidence-based practices.'
        }
      ],
      courses: [
        'Programming and problem solving with Python',
        'Introduction to Java'
      ]
    },
    
    about: {
      title: 'About Me',
      imageAlt: 'Illustrated portrait of Emelie Litwin',
      introFull: 'I\'m a design technologist who bridges the gap between design and development. With expertise in both UX/UI design and frontend development, I create beautiful, functional experiences that solve real problems.',
      introMobile: 'I\'m a design technologist who loves bridging the gap between design and development. I enjoy creating things that look good and work well.',
      paragraph1Full: 'My path to tech wasn\'t traditional. I started as a dietitian, working with patients to solve complex health challenges. When I discovered UX design, I realized the skills were the same: understand the problem, empathize with users, and create solutions that actually work. That foundation still drives how I approach product development today.',
      paragraph1Mobile: 'I started as a dietitian before discovering UX design. That background taught me to understand problems deeply and create solutions that actually help people.',
      paragraph2Full: 'I enjoy building products that are intuitive, well considered, and hold up in real use. Whether coding components, prototyping in Figma, or exploring AI tools, I focus on creating solutions where design and engineering work seamlessly together. Accessibility is always built in from the start, not added as an afterthought.',
      paragraph2Mobile: 'I like building products that feel natural to use. Whether I\'m coding components or prototyping in Figma, I make sure accessibility is part of the process from the start.'
    },
    
    contact: {
      title: 'Let\'s Connect',
      introFull: 'Want to bridge design and development? Whether it is building design systems, crafting web components, or exploring innovative solutions, let us create something amazing together.',
      introMobile: 'Let\'s create something amazing together.',
      email: 'Email',
      linkedin: 'LinkedIn',
      resume: 'Resume',
      downloadCV: 'Download my CV (PDF)'
    },
    
    footer: {
      madeWith: 'Made with',
      coffee: 'coffee',
      sparkles: 'sparkles',
      and: 'and a dash of',
      by: 'by'
    }
  },
  
  sv: {
    sunset: {
      unlocked: 'Dolt solnedgångstema på. Använd temaknappen för att lämna det.'
    },

    a11y: {
      skip: 'Hoppa till innehållet',
      mainNav: 'Huvudmeny',
      mobileNav: 'Mobilmeny',
      openMenu: 'Öppna menyn',
      closeMenu: 'Stäng menyn',
      backToTop: 'Till toppen',
      lightMode: 'Byt till ljust läge',
      darkMode: 'Byt till mörkt läge',
      pauseMotion: 'Pausa animationer',
      playMotion: 'Starta animationer',
      newTab: '(öppnas i ny flik)',
      pageTitle: 'Emelie Litwin - Designteknolog | Designsystem & tillgänglighet'
    },

    nav: {
      work: 'Erfarenhet',
      skills: 'Kompetenser',
      education: 'Utbildning',
      about: 'Om',
      contact: 'Kontakt',
      home: 'Hem'
    },
    
    hero: {
      greeting: 'Hej, jag är Emelie',
      title: 'Designteknolog',
     subtitle: 'Från koncept till fungerande gränssnitt.',
description: {
        before: 'Jag är en',
        role: 'designteknolog',
        after: 'som arbetar i mötet mellan UX och frontendutveckling, med fokus på tillgänglighet, struktur och lösningar som håller över tid.'
      },
animatedTitles: ['Utvecklare', 'Designer', 'Designteknolog'],
      cta: {
        work: 'Se Projekt',
        contact: 'Kontakta Mig'
      }
    },
    
    work: {
      title: 'Arbetslivserfarenhet',
      intro: 'Min resa mellan design och utveckling',
      current: 'Nuvarande',
      present: 'Nuvarande',
      readMore: 'Läs Mer',
      close: 'Stäng',
      closeDialog: 'Stäng dialog',
      myRole: 'Min Roll',
      achievements: 'Prestationer',
      process: 'Process & Tillvägagångssätt',
      tools: 'Verktyg & Teknologier',
      links: 'Länkar',
      jobs: {
  svea: {
    role: 'Systemutvecklare',
    company: 'Svea Bank',
    period: '2026 - nuvarande',
    description: 'Med i teamet som startar upp Orbit, designsystemet på Svea. Bygger komponenter i React med React Aria och Vanilla Extract.',
    myRole: 'Jag jobbar som frontendutvecklare i ett team med utvecklare och designers. Mina fokusområden är accessibility och AI-integrering, så att både utvecklare och AI-verktyg använder komponenterna rätt.',
    achievements: [
      'Bygger komponenter i React med React Aria och Vanilla Extract',
      'Jobbar med design tokens och komponenternas API:er',
      'Har tagit fram kontextfiler så att AI-verktyg vet hur designsystemet ska användas',
      'Skriver dokumentation i Storybook'
    ],
    process: [
      'Bestämmer komponenternas API:er och namn',
      'Bygger komponenterna i kod',
      'Dokumenterar hur de ska användas',
      'Släpper versioner med Changesets'
    ],
    tools: ['React', 'TypeScript', 'React Aria', 'Vanilla Extract', 'Storybook', 'Figma', 'GitHub Copilot']
  },
  scania: {
    role: 'Designteknolog',
    company: 'Scania',
    imageAlt: 'Scanias designsystem Tegel',
    imageCaption: 'Arbete med designsystemet Tegel på Scania',
    period: '2022 - 2026',
    description: 'Drev utveckling och förvaltning av Tegel designsystem i StencilJS och TypeScript. Skapade återanvändbara webbkomponenter som användes i över 50 applikationer inom koncernen.',
    myRole: 'Som designteknolog arbetade jag i skärningspunkten mellan design och utveckling och utvecklade och förvaltade Tegel designsystem. Jag samarbetade tvärfunktionellt med designers, utvecklare och intressenter för att bygga ett sammanhållet och skalbart komponentbibliotek.',
    achievements: [
      'Byggde över 30 webbkomponenter i Tegel designsystem med StencilJS',
      'Skapade ett CSS baserat komponentbibliotek som lättviktsalternativ',
      'Utvecklade demosidor som visar designsystemet i Angular och React',
      'Byggde ett komponentbibliotek i Power Apps för interna verktyg',
      'Skrev dokumentation för både designers och utvecklare'
    ],
    process: [
      'Designade och prototypade komponenter i Figma',
      'Utvecklade webbkomponenter i StencilJS och CSS',
      'Strukturerade designtokens och variabelarkitektur',
      'Genomförde användarintervjuer för att validera lösningar',
      'Klev in som produktägare vid semesterperioder'
    ],
    tools: ['StencilJS', 'TypeScript', 'Figma', 'CSS', 'Angular', 'React', 'Power Apps', 'AWS'],
    links: [
      {
        url: 'https://tegel.scania.com',
        label: 'Besök Tegel designsystem'
      }
    ]
  },
  arbetsformedlingen: {
    role: 'Designteknolog',
    company: 'Arbetsförmedlingen',
    imageAlt: 'Arbetsförmedlingens designsystem',
    imageCaption: 'Arbetsförmedlingens designsystem',
    period: '2021 - 2022',
    description: 'Utvecklade och förvaltade myndighetens designsystem med fokus på tillgänglighet och robust implementation enligt WCAG 2.1.',
    myRole: 'Ansvarade för hela komponentlivscykeln från research och UX-design till implementation och dokumentation. Drev tillgänglighetsarbetet och säkerställde hög kvalitet i leveranser.',
    achievements: [
      'Säkerställde hög nivå av tillgänglighet enligt WCAG 2.1 med AAA där det var möjligt',
      'Ansvarade för komponentlivscykeln från research till dokumentation',
      'Skapade och förbättrade dokumentation för designsystemet'
    ],
    process: [
      'Research och behovsanalys',
      'Design och prototyp av tillgängliga komponenter',
      'Utveckling med semantisk HTML och ARIA',
      'Testning med skärmläsare och tillgänglighetsverktyg',
      'Dokumentation av mönster och riktlinjer'
    ],
    tools: ['Web Components', 'JavaScript', 'Figma', 'Sketch', 'WCAG 2.1', 'ARIA'],
    links: [
      {
        url: 'https://designsystem.arbetsformedlingen.se/',
        label: 'Besök Arbetsförmedlingens designsystem'
      }
    ]
  },
  frisq: {
    role: 'UX-designer',
    company: 'FRISQ',
    imageAlt: 'Patientportal från FRISQ',
    imageCaption: 'Design av patientportal inom vården',
    period: '2020',
    description: 'Designade upplevelser för patientportaler inom vården. Genomförde användarforskning och förbättrade användarflöden genom iterativ UX och UI design.',
    myRole: 'UX- och UI-designer',
    achievements: [
      'Designade gränssnitt för patientportaler',
      'Genomförde användarintervjuer med patienter',
      'Förbättrade flöden och tydlighet genom användarcentrerad design'
    ],
    process: [
      'Syntes av användarforskning',
      'Idégenerering',
      'Wireframes',
      'Prototyper',
      'Visuell design'
    ],
    tools: ['Figma']
  },
  bluemedia: {
    role: 'Produktdesigner',
    company: 'Blue Media AB',
    period: '2019',
    description: 'Tog fram ett koncept för en meditationsapp i samarbete med läkare. Designade användarresan från onboarding till daglig användning.',
    myRole: 'Som produktdesigner ansvarade jag för användarupplevelsen i ett meditationsappkoncept och arbetade nära läkare för att säkerställa att innehållet stödde terapeutiska mål. Jag designade användarresan från onboarding till daglig användning.',
    achievements: [
      'Tog fram koncept och gränssnitt för en meditationsapp',
      'Samarbetade med läkare kring innehåll och mål'
    ],
    process: [
      'Research och omvärldsanalys',
      'Design av appgränssnitt och användarflöden'
    ],
    tools: ['Adobe Creative Suite']
  },
  knitwear: {
    role: 'Stickmönsterdesigner',
    company: 'Litwins Knitwins',
    period: '2019 - nuvarande',
    description: 'Driver en egen verksamhet inom stickmönsterdesign och säljer mönster på internationella plattformar. Skapar design, produktmaterial och mönsterblad.',
    myRole: 'Som oberoende stickmönsterdesigner driver jag min verksamhet från idé till publicering. Jag tar fram mönster, producerar produktblad och bygger en internationell kundbas via digitala plattformar.',
    achievements: [
      'Säljer stickmönster internationellt på Ravelry',
      'Producerar mönsterblad och produktmaterial',
      'Bygger portfölj inför framtida mönsterbok'
    ],
    process: [
      'Designar stickmönster',
      'Skapar produktblad i InDesign',
      'Redigerar visuellt material i Photoshop och Illustrator'
    ],
    tools: ['Adobe InDesign', 'Photoshop', 'Illustrator'],
    links: [
      {
        url: 'https://www.ravelry.com/designers/emelie-litwin',
        label: 'Visa mina mönster på Ravelry'
      }
    ]
  }
      }
    },

    hud: {
      targetLock: 'MÅL LÅST',
      scanning: 'SKANNAR...',
      user: 'ANVÄNDARE',
      clicks: 'Klick:',
      session: 'Session:',
      sections: 'Sektioner:',
      sector: 'SEKTOR',
      coordinates: 'KOORDINATER',
      hero: 'START',
      work: 'ARBETE',
      skills: 'KOMPETENSER',
      education: 'UTBILDNING',
      about: 'OM',
      contact: 'KONTAKT',
      footer: 'SIDFOT',
      resume: '🚀 CV',
      sayHello: '📡 SÄGA HEJ',
      contactTarget: '💬 KONTAKT',
      workTarget: '💼 ARBETE',
      skillsTarget: '🛠️ KOMPETENSER',
      eduTarget: '🎓 UTBILDNING',
      aboutTarget: '👤 OM',
      contactNav: '📡 KONTAKT',
      unicorn: '🦄 UX-ENHÖRNING',
      hello: '👋 HEJ HEJ',
      highFive: '👋 HIGH FIVE',
      theme: '🌓 TEMA',
      design: '🎨 DESIGN',
      code: '💻 KOD',
      tools: '🔧 VERKTYG',
      frontend: '💻 FRONTEND',
      ux: '🎨 UX',
      nutrition: '🥗 NUTRITION',
      degree: '🎓 EXAMEN',
      input: '⌨️ INMATNING',
      linkedin: '💼 LINKEDIN',
      github: '🐙 GITHUB',
      email: '📧 E-POST',
      home: '🏠 HEM'
    },
    
    skills: {
      title: 'Kompetenser & Expertis',
      categories: {
        design: 'Design & UX',
        code: 'Kod',
        process: 'Process'
      },
      designSkills: [
        'Designsystem',
        'Produkt UX',
        'Interaktionsdesign',
        'Prototyping',
        'Användarinsikter'
      ],
      codeSkills: [
        'React',
        'TypeScript',
        'UI-arkitektur',
        'AI-assisterad Utveckling',
        'AI-integrering i Designsystem',
        'Tillgänglighet'
      ],
      processSkills: [
        'Intressentsamordning',
        'Tvärfunktionella Team',
        'Facilitering',
        'Agil Leverans',
        'Dokumentation'
      ]
    },
    
    education: {
      title: 'Utbildning',
      additionalCourses: 'Ytterligare Kurser',
      degrees: [
        {
          degree: 'Frontendutveckling',
          school: 'Jensen Yrkeshögskola',
          period: '2020 - 2021',
          description: 'Intensivt yrkeshögskolaprogram fokuserat på modern frontendutveckling med TypeScript, olika ramverk, säkerhet och webbtillgänglighetsstandarder.'
        },
        {
          degree: 'Kandidat i Interaktionsdesign',
          school: 'Stockholms Universitet',
          period: '2015 - 2018',
          description: 'Kandidatexamen som kombinerar UX-design, människa-datorinteraktion och användarforskningsmetodik.'
        },
        {
          degree: 'Kandidat i Klinisk Nutrition',
          school: 'Uppsala Universitet',
          period: '2010 - 2013',
          description: 'Kandidatexamen i nutritionsvetenskap med fokus på hälsa, metabolism och evidensbaserad praxis.'
        }
      ],
      courses: [
        'Programmering och problemlösning med Python',
        'Introduktion till Java'
      ]
    },
    
  about: {
  title: 'Om Mig',
  imageAlt: 'Illustrerat porträtt av Emelie Litwin',
  introFull: 'Jag är designteknolog och arbetar i skärningspunkten mellan design och utveckling. Med erfarenhet inom både UX-design och frontendutveckling bygger jag skalbara system och robusta gränssnitt som fungerar i praktiken.',
  introMobile: 'Jag är designteknolog med fokus på att förena design och utveckling. Jag bygger lösningar som är genomtänkta, tillgängliga och tekniskt hållbara.',
  paragraph1Full: 'Min väg in i tech var inte traditionell. Jag började som dietist och arbetade med patienter för att lösa komplexa problem. När jag upptäckte UX-design insåg jag att kärnan var densamma: förstå behov på djupet, visa empati och skapa lösningar som gör verklig skillnad. Den grunden präglar fortfarande hur jag arbetar med produktutveckling idag.',
  paragraph1Mobile: 'Jag började som dietist innan jag gick vidare till UX-design. Den erfarenheten lärde mig att analysera problem grundligt och skapa lösningar som gör verklig skillnad.',
  paragraph2Full: 'Jag utvecklar robusta komponenter och strukturerar skalbara designsystem som håller över tid. Oavsett om jag kodar komponenter, bygger designsystem eller prototypar i Figma ser jag till att design och teknik samverkar från start. Tillgänglighet är alltid en integrerad del av arbetet – inte ett tillägg i efterhand.',
  paragraph2Mobile: 'Jag bygger tydliga och hållbara lösningar där design och teknik samverkar från början. Tillgänglighet är alltid en integrerad del av arbetet.'
},

    
contact: {
  title: 'Kontakta mig',
  introFull: 'Söker du en designteknolog som kan bygga skalbara system och robust frontend i praktiken? Jag är öppen för nya möjligheter och samarbeten. Hör gärna av dig så tar vi nästa steg tillsammans.',
  introMobile: 'Låt oss ta idéer hela vägen till färdig produkt.',
  email: 'E-post',
  linkedin: 'LinkedIn',
  resume: 'CV',
  downloadCV: 'Ladda ner mitt CV (PDF)'
},

    footer: {
      madeWith: 'Gjord med',
      coffee: 'kaffe',
      sparkles: 'glitter',
      and: 'och en nypa',
      by: 'av'
    }
  }
} as const;

export type Language = 'en' | 'sv';
export type TranslationKey = typeof translations.en;
