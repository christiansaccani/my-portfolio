import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      projects: 'Projects',
      about: 'About',
      partnerships: 'Partnerships',
      contact: 'Contact',
    },
    hero: {
      badge: 'DIGITAL SOLUTIONS FOR BUSINESS',
      headingFirst: 'Christian',
      headingLast: 'Saccani',
      subtitle: 'Web Development & Business Automation',
      description:
        'I create professional websites, intelligent virtual assistants and automated business solutions to help companies improve their digital presence, save time and manage their customers more efficiently.',
      primaryCta: 'Explore My Services',
      secondaryCta: 'Request a Quote',
      scroll: 'Scroll',
    },
    services: {
      subtitle: 'Solutions',
      title: 'Digital Business Solutions',
      quoteCta: 'Request a Quote',
      chatbotCta: 'Try the live chatbot',
    },
    value: {
      subtitle: 'Business Impact',
      title: 'How I Create Value',
    },
    projects: {
      subtitle: 'Selected Works',
      title: 'Selected Works',
      filterLabel: 'Filter',
      all: 'All Projects',
      webDev: 'Web Development',
      automation: 'Business Automation',
      problemLabel: 'Challenge',
      resultLabel: 'Outcome',
      visitWebsite: 'Visit Website',
      empty: 'No projects found in this category',
    },
    approach: {
      subtitle: 'Process',
      title: 'My Approach',
    },
    testimonials: {
      subtitle: 'TESTIMONIALS',
      title: 'What My Clients Say',
      description:
        'Feedback from businesses that have trusted me with their digital projects.',
      viewProject: 'View Project',
    },
    about: {
      subtitle: 'Independent Developer',
      title: 'About Me',
      p1: "I'm Christian Saccani, an independent web developer focused on creating practical digital solutions for businesses.",
      p2: 'My work combines custom web development, artificial intelligence and process automation to help companies improve their online presence and simplify everyday operations.',
      p3: 'I believe technology should solve real problems. Every project is designed around the specific needs of the business, with particular attention to usability, reliability and long-term maintainability.',
      skillsLabel: 'Core Technologies',
    },
    partnerships: {
      subtitle: 'Collaborations',
      title: 'Partner With Me',
      description:
        "Do you work with businesses that could benefit from professional websites, AI assistants or automated digital solutions? Let's create new opportunities through mutually beneficial collaborations.",
      cta: 'Become a Partner',
    },
    contact: {
      subtitle: 'Get in Touch',
      title: "Let's Build Something",
      description:
        'Whether you need a new website, an intelligent virtual assistant, a custom business automation or are interested in a professional partnership, tell me what you have in mind.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      sending: 'Sending...',
      sent: 'Message Sent!',
      error: 'Error! Try again.',
    },
    chatbot: {
      name: 'Bro Assistant',
      subtitle: 'Digital Solutions Assistant',
      welcome:
        "Hi! I'm Christian's virtual assistant. I can help you explore his services, learn about completed projects or find the right digital solution for your business. How can I help you?",
      suggestions: [
        'I need a new website.',
        'How can a chatbot help my business?',
        'What processes can I automate?',
        "I'm interested in becoming a partner.",
      ],
      placeholder: 'Ask about services, projects or partnerships...',
      sendLabel: 'Send message',
      thinking: 'Thinking...',
      errorFallback: 'Something went wrong while contacting the assistant.',
      retry: 'Retry',
      quoteCta: 'Request a Quote',
      openLabel: 'Open Bro Assistant',
      closeLabel: 'Close Bro Assistant',
      aiNotice: 'AI Assistant · Powered by Gemini',
    },
    footer: {
      tagline:
        'Independent web development, AI virtual assistants and practical automation solutions for businesses.',
      navigation: 'Navigation',
      resources: 'Connect',
      linkedinProfile: 'LinkedIn Profile',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      rights: 'All rights reserved.',
    },
  },
  it: {
    nav: {
      home: 'Home',
      services: 'Servizi',
      projects: 'Progetti',
      about: 'Chi sono',
      partnerships: 'Collaborazioni',
      contact: 'Contatti',
    },
    hero: {
      badge: 'SOLUZIONI DIGITALI PER AZIENDE',
      headingFirst: 'Christian',
      headingLast: 'Saccani',
      subtitle: 'Sviluppo Web & Automazione Aziendale',
      description:
        'Realizzo siti web professionali, assistenti virtuali intelligenti e soluzioni automatizzate per aiutare le aziende a migliorare la propria presenza digitale, risparmiare tempo e gestire i clienti in modo più efficiente.',
      primaryCta: 'Scopri i servizi',
      secondaryCta: 'Richiedi un preventivo',
      scroll: 'Scorri',
    },
    services: {
      subtitle: 'Soluzioni',
      title: 'Soluzioni digitali per il tuo business',
      quoteCta: 'Richiedi un preventivo',
      chatbotCta: 'Prova il chatbot',
    },
    value: {
      subtitle: 'Benefici Concreti',
      title: 'Come posso aiutarti',
    },
    projects: {
      subtitle: 'Progetti Realizzati',
      title: 'Lavori Selezionati',
      filterLabel: 'Filtra',
      all: 'Tutti i progetti',
      webDev: 'Sviluppo Web',
      automation: 'Automazione Aziendale',
      problemLabel: 'Esigenza',
      resultLabel: 'Soluzione',
      visitWebsite: 'Visita il sito',
      empty: 'Nessun progetto trovato in questa categoria',
    },
    approach: {
      subtitle: 'Metodo',
      title: 'Come lavoro',
    },
    testimonials: {
      subtitle: 'TESTIMONIANZE',
      title: 'Cosa dicono i miei clienti',
      description:
        'Le testimonianze delle attività che mi hanno affidato i loro progetti digitali.',
      viewProject: 'Vedi progetto',
    },
    about: {
      subtitle: 'Professionista Indipendente',
      title: 'Chi sono',
      p1: 'Sono Christian Saccani, uno sviluppatore web indipendente specializzato nella realizzazione di soluzioni digitali concrete per le aziende.',
      p2: 'Il mio lavoro combina sviluppo web personalizzato, intelligenza artificiale e automazione dei processi per aiutare le imprese a migliorare la propria presenza online e semplificare le attività quotidiane.',
      p3: 'Credo che la tecnologia debba risolvere problemi reali. Ogni progetto viene sviluppato intorno alle esigenze specifiche dell’attività, con particolare attenzione all’usabilità, all’affidabilità e alla manutenibilità nel tempo.',
      skillsLabel: 'Tecnologie Principali',
    },
    partnerships: {
      subtitle: 'Collaborazioni',
      title: 'Collaboriamo insieme',
      description:
        'Lavori con aziende che potrebbero beneficiare di siti web professionali, assistenti AI o soluzioni digitali automatizzate? Creiamo nuove opportunità attraverso collaborazioni vantaggiose per entrambe le parti.',
      cta: 'Diventa partner',
    },
    contact: {
      subtitle: 'Contatti',
      title: 'Parliamo del tuo progetto',
      description:
        'Che tu abbia bisogno di un nuovo sito web, di un assistente virtuale intelligente, di un’automazione aziendale personalizzata o sia interessato a una collaborazione professionale, raccontami il tuo progetto.',
      name: 'Nome',
      email: 'Email',
      message: 'Messaggio',
      send: 'Invia Messaggio',
      sending: 'Invio...',
      sent: 'Messaggio Inviato!',
      error: 'Errore! Riprova.',
    },
    chatbot: {
      name: 'Bro Assistant',
      subtitle: 'Assistente per soluzioni digitali',
      welcome:
        'Ciao! Sono l’assistente virtuale di Christian. Posso aiutarti a scoprire i suoi servizi, conoscere i progetti realizzati o individuare la soluzione digitale più adatta alla tua attività. Come posso aiutarti?',
      suggestions: [
        'Ho bisogno di un nuovo sito web.',
        'Come può un chatbot aiutare la mia attività?',
        'Quali processi posso automatizzare?',
        'Sono interessato a diventare partner.',
      ],
      placeholder: 'Chiedi informazioni su servizi, progetti o collaborazioni...',
      sendLabel: 'Invia messaggio',
      thinking: 'Sto elaborando...',
      errorFallback: "Si è verificato un problema nel contattare l'assistente.",
      retry: 'Riprova',
      quoteCta: 'Richiedi un preventivo',
      openLabel: 'Apri Bro Assistant',
      closeLabel: 'Chiudi Bro Assistant',
      aiNotice: 'Assistente AI · Basato su Gemini',
    },
    footer: {
      tagline:
        'Sviluppo web indipendente, assistenti virtuali AI e soluzioni di automazione pratica per le aziende.',
      navigation: 'Navigazione',
      resources: 'Contatti Diretti',
      linkedinProfile: 'Profilo LinkedIn',
      privacy: 'Privacy Policy',
      terms: 'Termini di Servizio',
      rights: 'Tutti i diritti riservati.',
    },
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (path: string) => {
    const keys = path.split('.');
    let current: any = translations[language];
    for (const key of keys) {
      if (current === undefined || current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
