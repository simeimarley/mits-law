// config.js
export const SITE = {
  lawyer: { 
    name: "Dr. Simei Marley", 
    tagline: "Defesa estratégica e preventiva. Protegendo seus direitos com excelência.", 
    subline: "Especialista em Direito Civil e Empresarial com foco em blindagem patrimonial e resoluções de alta complexidade.", 
    photo: "assets/img/hero.png" 
  },
  brand: { 
    primary: "#C5A880", // Dourado corporativo/elegante
    dark: "#12161A",    // Azul escuro/Chumbo imponente
    light: "#F8F9FA",   // Off-white limpo
    font: "'Inter', sans-serif" 
  },
  whatsapp: { 
    phone: "5571999999999", 
    message: "Olá, Dr. Simei Marley. Gostaria de agendar uma consulta jurídica estratégica." 
  },
  chatbot: { 
    enabled: true, 
    greeting: "Olá! Sou o assistente virtual do Dr. Simei Marley. Como posso auxiliar com a sua dúvida jurídica hoje?" 
  },
  stats: [
    { value: "+500", label: "Processos Concluídos" },
    { value: "12+", label: "Anos de Atuação" },
    { value: "98%", label: "Casos de Sucesso" }
  ],
  services: [
    { icon: "scale", title: "Direito Civil", desc: "Resolução de conflitos contratuais, familiares, imobiliários e sucessões com foco estratégico." },
    { icon: "briefcase", title: "Direito Empresarial", desc: "Consultoria preventiva, blindagem patrimonial e estruturação societária para empresas." },
    { icon: "shield", title: "Direito do Consumidor", desc: "Ações indenizatórias, defesa contra práticas abusivas e cumprimento de garantias contratuais." }
  ],
  plans: [
    { name: "Consultoria Preventiva", price: "450", features: ["Análise de até 2 contratos por mês", "Reunião mensal de alinhamento", "Suporte prioritário via WhatsApp"], recommended: false },
    { name: "Assessoria Mensal Integral", price: "1500", features: ["Consultoria jurídica ilimitada", "Defesa em processos ativos", "Blindagem contratual e patrimonial", "Pareceres jurídicos formais"], recommended: true }
  ],
  results: [
    { 
      title: "Blindagem Patrimonial", 
      desafio: "Família com risco de dilapidação de bens por conta de passivos trabalhistas empresariais.", 
      solucao: "Estruturação de Holding Familiar e transição de bens segura dentro das conformidades legais." 
    },
    { 
      title: "Contrato Internacional", 
      desafio: "Startup soteropolitana prestes a assinar parceria com cláusulas abusivas de propriedade intelectual.", 
      solucao: "Revisão jurídica completa, mitigação de riscos e salvaguarda das patentes da empresa." 
    },
    { 
      title: "Disputa Societária", 
      desafio: "Bloqueio operacional de empresa de logística por conta de divergência grave entre sócios.", 
      solucao: "Mediação jurídica preventiva conduzida com acordo extrajudicial célere, evitando o litígio demorado." 
    }
  ],
  
  testimonials: [
    { text: "A atuação preventiva do Dr. Simei Marley mudou a realidade jurídica da minha empresa. Evitamos um litígio comercial complexo.", name: "Mariana Silva, CEO da TechBahia" },
    { text: "Atendimento impecável, humano e de extremo conhecimento técnico. Conduziu meu processo com maestria.", name: "Roberto Vasconcelos, Diretor Comercial" }
  ],
  faq: [
    { q: "Como funciona a primeira consulta jurídica?", a: "A consulta inicial serve para analisar detalhadamente a documentação do seu caso, avaliar os riscos e traçar o melhor plano de ação estratégico." },
    { q: "O escritório realiza atendimento fora de Salvador?", a: "Sim. Com a digitalização dos tribunais, realizamos consultorias e representações em todo o território nacional por videoconferência." }
  ],
  social: { 
    instagram: "https://instagram.com", 
    youtube: "https://youtube.com", 
    tiktok: "" 
  },
  seo: { 
    title: "Dr. Simei Marley | Advocacia Estratégica e Preventiva", 
    description: "Escritório de advocacia especializado em soluções jurídicas complexas, Direito Civil e Empresarial em Salvador-BA.", 
    ogImage: "assets/img/og-image.jpg" 
  }
};