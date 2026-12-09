import {
  Project,
  Service,
  ValueBenefit,
  ApproachStep,
  PartnershipOption,
  Testimonial,
} from './types';

export const TRANSLATED_SERVICES: Record<'en' | 'it', Service[]> = {
  en: [
    {
      id: '1',
      title: 'Web Development',
      icon: 'Globe',
      description:
        'Professional, custom-built websites designed to strengthen your online presence and turn visitors into potential customers.',
      capabilities: [
        'Business websites',
        'Landing pages',
        'E-commerce websites',
        'Website redesign',
        'Responsive design',
        'Maintenance and support',
      ],
    },
    {
      id: '2',
      title: 'AI Chatbots & Virtual Assistants',
      icon: 'Bot',
      description:
        'Intelligent virtual assistants that help businesses respond to customer inquiries, provide information and collect potential customer requests, even outside business hours.',
      capabilities: [
        'AI-powered chatbots',
        'Automated customer assistance',
        'Business-specific knowledge',
        'Lead collection',
        'Multilingual support',
        'Website integration',
      ],
      hasChatbotCta: true,
    },
    {
      id: '3',
      title: 'Business Automation',
      icon: 'Workflow',
      description:
        'Custom automated solutions designed to reduce repetitive tasks, simplify customer management and improve everyday business operations.',
      capabilities: [
        'Automated quote requests',
        'Customer management workflows',
        'CRM integrations',
        'Appointment management',
        'Automated notifications and follow-ups',
        'Integration between existing business tools',
      ],
    },
  ],
  it: [
    {
      id: '1',
      title: 'Sviluppo Web',
      icon: 'Globe',
      description:
        'Siti web professionali e personalizzati, progettati per valorizzare la tua presenza online e trasformare i visitatori in potenziali clienti.',
      capabilities: [
        'Siti web aziendali',
        'Landing page',
        'Siti e-commerce',
        'Restyling siti web',
        'Design responsive',
        'Manutenzione e supporto',
      ],
    },
    {
      id: '2',
      title: 'Chatbot AI e Assistenti Virtuali',
      icon: 'Bot',
      description:
        'Assistenti virtuali intelligenti che aiutano le aziende a rispondere alle richieste dei clienti, fornire informazioni e raccogliere nuovi contatti, anche fuori dagli orari lavorativi.',
      capabilities: [
        'Chatbot basati su AI',
        'Assistenza clienti automatizzata',
        'Conoscenza specifica del business',
        'Raccolta contatti (lead)',
        'Supporto multilingua',
        'Integrazione sul sito web',
      ],
      hasChatbotCta: true,
    },
    {
      id: '3',
      title: 'Automazione Aziendale',
      icon: 'Workflow',
      description:
        'Soluzioni automatizzate personalizzate per ridurre le attività ripetitive, semplificare la gestione dei clienti e migliorare i processi aziendali quotidiani.',
      capabilities: [
        'Richieste di preventivo automatizzate',
        'Flussi di gestione clienti',
        'Integrazioni CRM',
        'Gestione appuntamenti',
        'Notifiche e follow-up automatici',
        'Integrazione tra strumenti aziendali esistenti',
      ],
    },
  ],
};

export const TRANSLATED_VALUE_BENEFITS: Record<'en' | 'it', ValueBenefit[]> = {
  en: [
    {
      id: '1',
      title: 'Save Time',
      description: 'Reduce repetitive manual tasks through intelligent automation.',
      icon: 'Clock',
    },
    {
      id: '2',
      title: 'Generate Opportunities',
      description:
        'Create a professional digital presence designed to encourage potential customers to get in touch.',
      icon: 'Target',
    },
    {
      id: '3',
      title: 'Improve Customer Experience',
      description:
        'Provide accessible information and automated assistance, even outside business hours.',
      icon: 'MessageSquareHeart',
    },
    {
      id: '4',
      title: 'Simplify Business Operations',
      description:
        'Connect digital tools and streamline everyday customer management processes.',
      icon: 'Layers',
    },
  ],
  it: [
    {
      id: '1',
      title: 'Risparmia tempo',
      description:
        'Riduci le attività manuali e ripetitive attraverso automazioni intelligenti.',
      icon: 'Clock',
    },
    {
      id: '2',
      title: 'Genera nuove opportunità',
      description:
        'Costruisci una presenza digitale professionale progettata per favorire il contatto con potenziali clienti.',
      icon: 'Target',
    },
    {
      id: '3',
      title: 'Migliora l\'esperienza dei clienti',
      description:
        'Offri informazioni accessibili e assistenza automatizzata, anche fuori dagli orari lavorativi.',
      icon: 'MessageSquareHeart',
    },
    {
      id: '4',
      title: 'Semplifica la gestione aziendale',
      description:
        'Collega gli strumenti digitali e semplifica i processi quotidiani di gestione dei clienti.',
      icon: 'Layers',
    },
  ],
};

export const TRANSLATED_PROJECTS: Record<'en' | 'it', Project[]> = {
  en: [
    {
      id: '1',
      title: 'Fonda Mentis',
      description:
        'A custom website developed for Fonda Mentis to present its initiatives, promote events and communicate its identity through a professional digital experience.',
      image: '/images/fondamentis.png',
      highlights: [
        'Professional digital presence',
        'Event presentation',
        'Responsive design',
        'Custom development',
      ],
      categories: ['Web Development'],
      problemSolved:
        'Need for a clear, dedicated digital space to present initiatives, share event information and communicate the organization’s identity.',
      results:
        'Delivered a custom responsive website tailored to the event identity, making program details and initiatives clearly accessible to visitors.',
      links: { demo: 'https://fondamentis.netlify.app/', caseStudy: '#' },
    },
    {
      id: '2',
      title: 'Effe Catering',
      description:
        'A custom website for a catering and events business, featuring multimedia galleries, service presentations and an integrated automated quote request system.',
      image: '/images/effe.png',
      highlights: [
        'Professional business website',
        'Multimedia galleries',
        'Customer inquiry collection',
        'Automated quote request workflow',
        'Email integration',
      ],
      categories: ['Web Development', 'Business Automation'],
      problemSolved:
        'Need to establish a professional online showcase for catering services and streamline how incoming customer quote requests are collected and forwarded.',
      results:
        'Built a custom responsive site with photo and video galleries paired with an automated email workflow that collects and forwards structured quote requests.',
      links: { demo: 'https://effevents.it/', caseStudy: '#' },
    },
  ],
  it: [
    {
      id: '1',
      title: 'Fonda Mentis',
      description:
        'Un sito web personalizzato sviluppato per Fonda Mentis, progettato per presentare le sue iniziative, promuovere gli eventi e comunicare la sua identità attraverso un\'esperienza digitale professionale.',
      image: '/images/fondamentis.png',
      highlights: [
        'Presenza digitale professionale',
        'Presentazione eventi',
        'Design responsive',
        'Sviluppo su misura',
      ],
      categories: ['Web Development'],
      problemSolved:
        'Necessità di uno spazio digitale chiaro e dedicato per presentare le iniziative, condividere le informazioni sugli eventi e comunicare l\'identità del progetto.',
      results:
        'Realizzato un sito web responsive su misura in linea con l\'identità dell\'evento, rendendo programma e iniziative facilmente consultabili dai visitatori.',
      links: { demo: 'https://fondamentis.netlify.app/', caseStudy: '#' },
    },
    {
      id: '2',
      title: 'Effe Catering',
      description:
        'Un sito web personalizzato per un\'attività di catering ed eventi, con gallerie multimediali, presentazione dei servizi e un sistema integrato di gestione automatizzata delle richieste di preventivo.',
      image: '/images/effe.png',
      highlights: [
        'Sito web aziendale professionale',
        'Gallerie multimediali',
        'Raccolta richieste clienti',
        'Flusso automatizzato richieste preventivo',
        'Integrazione email',
      ],
      categories: ['Web Development', 'Business Automation'],
      problemSolved:
        'Necessità di costruire una vetrina digitale professionale per i servizi di catering e semplificare la raccolta e l\'inoltro delle richieste di preventivo dei clienti.',
      results:
        'Realizzato un sito responsive su misura con gallerie foto e video, integrato con un flusso automatizzato via email per raccogliere e inoltrare le richieste di preventivo.',
      links: { demo: 'https://effevents.it/', caseStudy: '#' },
    },
  ],
};

export const TRANSLATED_APPROACH: Record<'en' | 'it', ApproachStep[]> = {
  en: [
    {
      step: '01',
      title: 'Discovery',
      description:
        'Understand the client\'s business, requirements and existing challenges.',
      icon: 'Search',
    },
    {
      step: '02',
      title: 'Planning',
      description:
        'Identify the most suitable digital solution and define the project scope.',
      icon: 'Compass',
    },
    {
      step: '03',
      title: 'Development',
      description:
        'Build, integrate and test the solution according to the agreed requirements.',
      icon: 'Code2',
    },
    {
      step: '04',
      title: 'Delivery & Support',
      description:
        'Deliver the completed solution and provide ongoing support when agreed.',
      icon: 'ShieldCheck',
    },
  ],
  it: [
    {
      step: '01',
      title: 'Analisi',
      description:
        'Comprendere l\'attività del cliente, le esigenze specifiche e le sfide esistenti.',
      icon: 'Search',
    },
    {
      step: '02',
      title: 'Progettazione',
      description:
        'Individuare la soluzione digitale più adatta e definire l\'ambito del progetto.',
      icon: 'Compass',
    },
    {
      step: '03',
      title: 'Sviluppo',
      description:
        'Realizzare, integrare e testare la soluzione in base ai requisiti concordati.',
      icon: 'Code2',
    },
    {
      step: '04',
      title: 'Consegna e assistenza',
      description:
        'Consegnare la soluzione completata e fornire supporto continuativo quando concordato.',
      icon: 'ShieldCheck',
    },
  ],
};

export const TRANSLATED_PARTNERSHIPS: Record<'en' | 'it', PartnershipOption[]> = {
  en: [
    {
      id: '1',
      title: 'Referral Partners',
      description:
        'For professionals who already work with businesses and want to earn commissions by referring potential clients.',
      icon: 'Handshake',
    },
    {
      id: '2',
      title: 'Sales Partners',
      description:
        'For independent sales professionals interested in promoting digital services through commission-based collaborations.',
      icon: 'Briefcase',
    },
    {
      id: '3',
      title: 'Agency Partnerships',
      description:
        'For digital agencies and consultants looking for a reliable technical partner to provide web development, AI integrations and business automation services, including white-label collaborations.',
      icon: 'Building2',
    },
  ],
  it: [
    {
      id: '1',
      title: 'Segnalatori commerciali',
      description:
        'Per professionisti che lavorano già a contatto con le aziende e desiderano guadagnare commissioni segnalando potenziali clienti.',
      icon: 'Handshake',
    },
    {
      id: '2',
      title: 'Partner commerciali',
      description:
        'Per professionisti commerciali indipendenti interessati a promuovere servizi digitali attraverso collaborazioni su base provvigionale.',
      icon: 'Briefcase',
    },
    {
      id: '3',
      title: 'Collaborazioni con agenzie',
      description:
        'Per agenzie digitali e consulenti alla ricerca di un partner tecnico affidabile per sviluppo web, integrazioni AI e automazione aziendale, incluse collaborazioni white-label.',
      icon: 'Building2',
    },
  ],
};

export const COMPACT_SKILLS: string[] = [
  'React',
  'Next.js',
  'Vue.js',
  'TypeScript',
  'Python',
  'Java',
  'Node.js',
  'MySQL',
];

export const TRANSLATED_TESTIMONIALS: Record<'en' | 'it', Testimonial[]> = {
  en: [
    {
      id: 'effe-events',
      client: 'EFFE Events',
      quote:
        'He understood our ideas and transformed them into a modern, elegant website aligned with our brand identity. Professionalism, responsiveness and attention to detail. We are very satisfied with the final result.',
      services: 'Web Development & Business Automation',
      projectUrl: 'https://effevents.it/',
    },
    {
      id: 'fonda-mentis',
      client: 'Fonda Mentis',
      quote:
        'A professional, intuitive website consistent with our identity. Christian understood our needs and delivered a solution well suited to presenting our initiatives and events.',
      services: 'Web Development',
      projectUrl: 'https://fondamentis.netlify.app/',
    },
  ],
  it: [
    {
      id: 'effe-events',
      client: 'EFFE Events',
      quote:
        'Ha saputo interpretare le nostre idee e trasformarle in un sito moderno, elegante e in linea con l’identità del nostro brand. Professionalità, disponibilità e attenzione ai dettagli. Siamo molto soddisfatti del risultato finale.',
      services: 'Sviluppo Web e Automazione Aziendale',
      projectUrl: 'https://effevents.it/',
    },
    {
      id: 'fonda-mentis',
      client: 'Fonda Mentis',
      quote:
        'Un sito professionale, intuitivo e coerente con la nostra identità. Christian ha compreso le nostre esigenze e realizzato una soluzione adatta alla presentazione delle nostre iniziative e dei nostri eventi.',
      services: 'Sviluppo Web',
      projectUrl: 'https://fondamentis.netlify.app/',
    },
  ],
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/christian-saccani-a9445a208/',
  github: 'https://github.com/christiansaccani',
  email: 'info@christiansaccani.com',
};
