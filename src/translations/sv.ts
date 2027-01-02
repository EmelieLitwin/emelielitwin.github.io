import type { Translation } from './en'

export const sv: Translation = {
  themePicker: {
    open: 'Välj tema eller mindre rörelse',
    title: 'Välj tema',
    lessMotion: 'Mindre rörelse',
    lessMotionHint: 'Stoppar regnet, linjerna och allt annat som rör sig av sig självt.',
    lessMotionOnDevice: 'Din enhet ber redan om det.',
    random: 'Slumpa tema',
    surprise: 'Överraska mig',
    names: {
      dark: 'Mörkt',
      light: 'Ljust',
      space: 'Rymden',
      sushi: 'Sushi',
      icecream: 'Glass',
      beach: 'Strand',
      bricks: 'Byggklossar',
      easter: 'Påsk',
      midsummer: 'Midsommar',
      halloween: 'Halloween',
      christmas: 'Jul',
      newyear: 'Nyår',
      ski: 'Skidbacke',
      sunset: 'Solnedgång',
      boba: 'Bubble tea',
      arcade: 'Arkad',
      funfair: 'Tivoli',
      trek: 'Star Trek',
      valentine: 'Alla hjärtans dag',
    },
    /** Said to screen readers when a hidden theme comes on. */
    unlocked: {
      space: 'Dolt rymdtema på. Använd temaknappen för att lämna det.',
      sushi: 'Dolt sushitema på. Använd temaknappen för att lämna det.',
      icecream: 'Dolt glasstema på. Använd temaknappen för att lämna det.',
      beach: 'Dolt strandtema på. Använd temaknappen för att lämna det.',
      bricks: 'Dolt klosstema på. Använd temaknappen för att lämna det.',
      easter: 'Dolt påsktema på. Använd temaknappen för att lämna det.',
      midsummer: 'Dolt midsommartema på. Använd temaknappen för att lämna det.',
      halloween: 'Dolt halloweentema på. Använd temaknappen för att lämna det.',
      christmas: 'Dolt jultema på. Använd temaknappen för att lämna det.',
      newyear: 'Dolt nyårstema på. Använd temaknappen för att lämna det.',
      ski: 'Dolt skidtema på. Använd temaknappen för att lämna det.',
      sunset: 'Dolt solnedgångstema på. Använd temaknappen för att lämna det.',
      boba: 'Dolt bubble tea-tema på. Använd temaknappen för att lämna det.',
      arcade: 'Dolt arkadtema på. Använd temaknappen för att lämna det.',
      funfair: 'Dolt tivolitema på. Använd temaknappen för att lämna det.',
      trek: 'Dolt Star Trek-tema på. Använd temaknappen för att lämna det.',
      valentine: 'Dolt tema för alla hjärtans dag på. Använd temaknappen för att lämna det.',
    },
  },

  a11y: {
    skip: 'Hoppa till innehållet',
    mainNav: 'Huvudmeny',
    mobileNav: 'Mobilmeny',
    openMenu: 'Öppna menyn',
    closeMenu: 'Stäng menyn',
    closeDialog: 'Stäng dialog',
    backToTop: 'Till toppen',
    lightMode: 'Byt till ljust läge',
    darkMode: 'Byt till mörkt läge',
    to: 'till',
    unicorn: 'Vad en enhörning består av',
    languageOn: 'Sidan är nu på svenska.',
    themeOn: { dark: 'Mörkt läge på.', light: 'Ljust läge på.' },
    newTab: '(öppnas i ny flik)',
    pageTitle: 'Emelie Litwin - Designteknolog | Designsystem & tillgänglighet',
  },

  nav: {
    work: 'Erfarenhet',
    skills: 'Kompetenser',
    education: 'Utbildning',
    about: 'Om',
    contact: 'Kontakt',
    home: 'Hem',
  },

  hero: {
    greeting: 'Hej, jag är Emelie',
    title: 'Designteknolog',
    subtitle: 'Från koncept till fungerande gränssnitt.',
    description: {
      before: 'Jag är en',
      role: 'designteknolog',
      after:
        'som arbetar i mötet mellan UX och frontendutveckling, med fokus på tillgänglighet, struktur och lösningar som håller över tid.',
    },
    titlePrefix: 'En',
    animatedTitles: ['utvecklare', 'designer', 'designteknolog'],
    callouts: {
      design: { label: 'Design', explanation: 'Huvudet är fullt av idéer' },
      code: { label: 'Kod', explanation: 'Benen håller allt uppe' },
      accessibility: { label: 'Tillgänglighet', explanation: 'Webben ska vara för alla' },
    },
    cta: {
      work: 'Se Projekt',
      contact: 'Kontakta Mig',
    },
  },

  work: {
    title: 'Arbetslivserfarenhet',
    intro: 'Min resa mellan design och utveckling',
    readMore: 'Läs Mer',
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
        description:
          'Med i teamet som startar upp Orbit, designsystemet på Svea. Bygger komponenter i React med React Aria och Vanilla Extract.',
        myRole:
          'Jag jobbar som frontendutvecklare i ett team med utvecklare och designers. Mina fokusområden är accessibility och AI-integrering, så att både utvecklare och AI-verktyg använder komponenterna rätt.',
        achievements: [
          'Bygger komponenter i React med React Aria och Vanilla Extract',
          'Jobbar med design tokens och komponenternas API:er',
          'Har tagit fram kontextfiler så att AI-verktyg vet hur designsystemet ska användas',
          'Skriver dokumentation i Storybook',
        ],
        process: [
          'Bestämmer komponenternas API:er och namn',
          'Bygger komponenterna i kod',
          'Dokumenterar hur de ska användas',
          'Släpper versioner med Changesets',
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
        role: 'Designteknolog',
        company: 'Scania',
        imageCaption: 'Arbete med designsystemet Tegel på Scania',
        period: '2022 - 2026',
        description:
          'Drev utveckling och förvaltning av Tegel designsystem i StencilJS och TypeScript. Skapade återanvändbara webbkomponenter som användes i över 50 applikationer inom koncernen.',
        myRole:
          'Som designteknolog arbetade jag i skärningspunkten mellan design och utveckling och utvecklade och förvaltade Tegel designsystem. Jag samarbetade tvärfunktionellt med designers, utvecklare och intressenter för att bygga ett sammanhållet och skalbart komponentbibliotek.',
        achievements: [
          'Byggde över 30 webbkomponenter i Tegel designsystem med StencilJS',
          'Skapade ett CSS baserat komponentbibliotek som lättviktsalternativ',
          'Utvecklade demosidor som visar designsystemet i Angular och React',
          'Byggde ett komponentbibliotek i Power Apps för interna verktyg',
          'Skrev dokumentation för både designers och utvecklare',
        ],
        process: [
          'Designade och prototypade komponenter i Figma',
          'Utvecklade webbkomponenter i StencilJS och CSS',
          'Strukturerade designtokens och variabelarkitektur',
          'Genomförde användarintervjuer för att validera lösningar',
          'Klev in som produktägare vid semesterperioder',
        ],
        tools: ['StencilJS', 'TypeScript', 'Figma', 'CSS', 'Angular', 'React', 'Power Apps', 'AWS'],
        links: [
          {
            url: 'https://tegel.scania.com',
            label: 'Besök Tegel designsystem',
          },
        ],
      },
      arbetsformedlingen: {
        role: 'Designteknolog',
        company: 'Arbetsförmedlingen',
        imageCaption: 'Arbetsförmedlingens designsystem',
        period: '2021 - 2022',
        description:
          'Utvecklade och förvaltade myndighetens designsystem med fokus på tillgänglighet och robust implementation enligt WCAG 2.1.',
        myRole:
          'Ansvarade för hela komponentlivscykeln från research och UX-design till implementation och dokumentation. Drev tillgänglighetsarbetet och säkerställde hög kvalitet i leveranser.',
        achievements: [
          'Säkerställde hög nivå av tillgänglighet enligt WCAG 2.1 med AAA där det var möjligt',
          'Ansvarade för komponentlivscykeln från research till dokumentation',
          'Skapade och förbättrade dokumentation för designsystemet',
        ],
        process: [
          'Research och behovsanalys',
          'Design och prototyp av tillgängliga komponenter',
          'Utveckling med semantisk HTML och ARIA',
          'Testning med skärmläsare och tillgänglighetsverktyg',
          'Dokumentation av mönster och riktlinjer',
        ],
        tools: ['Web Components', 'JavaScript', 'Figma', 'Sketch', 'WCAG 2.1', 'ARIA'],
        links: [
          {
            url: 'https://designsystem.arbetsformedlingen.se/',
            label: 'Besök Arbetsförmedlingens designsystem',
          },
        ],
      },
      frisq: {
        role: 'UX-designer',
        company: 'FRISQ',
        imageCaption: 'Design av patientportal inom vården',
        period: '2020',
        description:
          'Designade upplevelser för patientportaler inom vården. Genomförde användarforskning och förbättrade användarflöden genom iterativ UX och UI design.',
        myRole: 'UX- och UI-designer',
        achievements: [
          'Designade gränssnitt för patientportaler',
          'Genomförde användarintervjuer med patienter',
          'Förbättrade flöden och tydlighet genom användarcentrerad design',
        ],
        process: [
          'Syntes av användarforskning',
          'Idégenerering',
          'Wireframes',
          'Prototyper',
          'Visuell design',
        ],
        tools: ['Figma'],
      },
      bluemedia: {
        role: 'Produktdesigner',
        company: 'Blue Media AB',
        period: '2019',
        description:
          'Tog fram ett koncept för en meditationsapp i samarbete med läkare. Designade användarresan från onboarding till daglig användning.',
        myRole:
          'Som produktdesigner ansvarade jag för användarupplevelsen i ett meditationsappkoncept och arbetade nära läkare för att säkerställa att innehållet stödde terapeutiska mål. Jag designade användarresan från onboarding till daglig användning.',
        achievements: [
          'Tog fram koncept och gränssnitt för en meditationsapp',
          'Samarbetade med läkare kring innehåll och mål',
        ],
        process: ['Research och omvärldsanalys', 'Design av appgränssnitt och användarflöden'],
        tools: ['Adobe Creative Suite'],
      },
      knitwear: {
        role: 'Stickmönsterdesigner',
        company: 'Litwins Knitwins',
        period: '2019 - nuvarande',
        description:
          'Driver en egen verksamhet inom stickmönsterdesign och säljer mönster på internationella plattformar. Skapar design, produktmaterial och mönsterblad.',
        myRole:
          'Som oberoende stickmönsterdesigner driver jag min verksamhet från idé till publicering. Jag tar fram mönster, producerar produktblad och bygger en internationell kundbas via digitala plattformar.',
        achievements: [
          'Säljer stickmönster internationellt på Ravelry',
          'Producerar mönsterblad och produktmaterial',
          'Bygger portfölj inför framtida mönsterbok',
        ],
        process: [
          'Designar stickmönster',
          'Skapar produktblad i InDesign',
          'Redigerar visuellt material i Photoshop och Illustrator',
        ],
        tools: ['Adobe InDesign', 'Photoshop', 'Illustrator'],
        links: [
          {
            url: 'https://www.ravelry.com/designers/emelie-litwin',
            label: 'Visa mina mönster på Ravelry',
          },
        ],
      },
    },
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
    linkedin: '💼 LINKEDIN',
    email: '📧 E-POST',
    home: '🏠 HEM',
  },

  skills: {
    title: 'Kompetenser & Expertis',
    categories: {
      design: 'Design & UX',
      code: 'Kod',
      process: 'Process',
    },
    designSkills: ['Designsystem', 'Produkt UX', 'Interaktionsdesign', 'Prototyping', 'Användarinsikter'],
    codeSkills: [
      'React',
      'TypeScript',
      'UI-arkitektur',
      'AI-assisterad Utveckling',
      'AI-integrering i Designsystem',
      'Tillgänglighet',
    ],
    processSkills: [
      'Intressentsamordning',
      'Tvärfunktionella Team',
      'Facilitering',
      'Agil Leverans',
      'Dokumentation',
    ],
  },

  education: {
    title: 'Utbildning',
    degrees: [
      {
        degree: 'Frontendutveckling',
        school: 'Jensen Yrkeshögskola',
        period: '2020 - 2021',
        description:
          'Intensivt yrkeshögskolaprogram fokuserat på modern frontendutveckling med TypeScript, olika ramverk, säkerhet och webbtillgänglighetsstandarder.',
      },
      {
        degree: 'Kandidat i Interaktionsdesign',
        school: 'Stockholms Universitet',
        period: '2015 - 2018',
        description:
          'Kandidatexamen som kombinerar UX-design, människa-datorinteraktion och användarforskningsmetodik.',
      },
      {
        degree: 'Kandidat i Klinisk Nutrition',
        school: 'Uppsala Universitet',
        period: '2010 - 2013',
        description:
          'Kandidatexamen i nutritionsvetenskap med fokus på hälsa, metabolism och evidensbaserad praxis.',
      },
    ],
  },

  about: {
    title: 'Om Mig',
    introFull:
      'Jag är designteknolog och arbetar i skärningspunkten mellan design och utveckling. Med erfarenhet inom både UX-design och frontendutveckling bygger jag skalbara system och robusta gränssnitt som fungerar i praktiken.',
    introMobile:
      'Jag är designteknolog med fokus på att förena design och utveckling. Jag bygger lösningar som är genomtänkta, tillgängliga och tekniskt hållbara.',
    paragraph1Full:
      'Min väg in i tech var inte traditionell. Jag började som dietist och arbetade med patienter för att lösa komplexa problem. När jag upptäckte UX-design insåg jag att kärnan var densamma: förstå behov på djupet, visa empati och skapa lösningar som gör verklig skillnad. Den grunden präglar fortfarande hur jag arbetar med produktutveckling idag.',
    paragraph1Mobile:
      'Jag började som dietist innan jag gick vidare till UX-design. Den erfarenheten lärde mig att analysera problem grundligt och skapa lösningar som gör verklig skillnad.',
    paragraph2Full:
      'Jag utvecklar robusta komponenter och strukturerar skalbara designsystem som håller över tid. Oavsett om jag kodar komponenter, bygger designsystem eller prototypar i Figma ser jag till att design och teknik samverkar från start. Tillgänglighet är alltid en integrerad del av arbetet – inte ett tillägg i efterhand.',
    paragraph2Mobile:
      'Jag bygger tydliga och hållbara lösningar där design och teknik samverkar från början. Tillgänglighet är alltid en integrerad del av arbetet.',
  },

  contact: {
    title: 'Kontakta mig',
    intro: 'Jag pratar gärna om designsystem, tillgänglighet och AI. Mejla eller kontakta mig på LinkedIn.',
    email: 'E-post',
    linkedin: 'LinkedIn',
    resume: 'CV',
    downloadCV: 'Ladda ner mitt CV (PDF)',
  },

  footer: {
    madeWith: 'Gjord med',
    coffee: 'kaffe',
    and: 'och en nypa',
    by: 'av',
  },
}
