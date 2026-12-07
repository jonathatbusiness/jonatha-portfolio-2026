import { projectsEn, projectsEs, projectsPtAll } from "./projects";

export type Locale = "en" | "pt-br" | "es";
export type AreaId = "instructional-design" | "visual-design" | "digital-products";
export type ProfessionalPillarId =
  | "business-analysis"
  | "change-enablement"
  | "process-improvement";

export const locales = ["en", "pt-br", "es"] as const;

export const localeNames: Record<Locale, string> = {
  en: "EN",
  "pt-br": "PT-BR",
  es: "ES",
};

export const areaColors: Record<AreaId, string> = {
  "instructional-design": "#6E8F3D",
  "visual-design": "#6B3C44",
  "digital-products": "#23395B",
};

export const professionalPillarColors: Record<ProfessionalPillarId, string> = {
  "business-analysis": areaColors["digital-products"],
  "change-enablement": areaColors["instructional-design"],
  "process-improvement": areaColors["visual-design"],
};

type ProfessionalPillar = {
  id: ProfessionalPillarId;
  title: string;
  short: string;
  description: string;
};

type NavItem = {
  label: string;
  href: string;
};

type Expertise = {
  id: AreaId;
  title: string;
  short: string;
  description: string;
  skills: string[];
  cta: string;
  process: string[];
  seoTerms?: string[];
  aiNote?: string;
};

export type ProjectMediaType = "image" | "video" | "carousel" | "external-demo" | "website" | "gallery" | "case-evidence";

export type ProjectMedia = {
  type: ProjectMediaType;
  src?: string;
  href?: string;
  thumbnail?: string;
  alt: string;
  caption?: string;
  provider?: "youtube" | "external" | "local";
  videoId?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  type: "live-project" | "course-demo" | "watch-video" | "visit-website";
  external: boolean;
};

export type ProjectContent = {
  overview: string[];
  challenge: string[];
  role: string[];
  approach: string[];
  solution: string[];
  outcome: string[];
  note?: string[];
};

export type Project = {
  slug: string;
  area: AreaId;
  title: string;
  shortTitle?: string;
  client?: string;
  subtitle?: string;
  status: string;
  summary: string;
  cardSummary?: string;
  featured?: boolean;
  role: string | string[];
  services?: string[];
  tools?: string[];
  tags?: string[];
  coverImage?: string;
  media?: ProjectMedia[];
  links?: ProjectLink[];
  content?: ProjectContent;
  outcome?: string;
  relevanceToBusinessAnalysis?: string;
  seo?: {
    title: string;
    description: string;
  };
};

export const featuredProjectSlugs = [
  "discerenow",
  "jonjobs-h2",
  "ai-at-work-think-before-you-prompt",
  "canteiro-de-ideias",
] as const;

type Content = {
  lang: string;
  basePath: string;
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  ui: {
    menu: string;
    close: string;
    language: string;
    letsTalk: string;
    viewProjects: string;
    viewExperience: string;
    allProjects: string;
    all: string;
    caseStudy: string;
    interactiveMicrolearning: string;
    relatedProjects: string;
    responseTime: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      text: string;
      availability: string;
    };
    featured: SectionCopy;
    expertise: SectionCopy;
    selected: SectionCopy;
    about: SectionCopy & { paragraphs: string[]; cta: string };
    skills: SectionCopy & { groups: { title: string; items: string[] }[] };
    tools: SectionCopy & { groups: { title: string; items: string[] }[] };
    experience: SectionCopy & { items: { company: string; role: string; period: string }[]; cta: string };
    contact: {
      title: string;
      text: string;
      primary: string;
      secondary: string;
    };
  };
  pages: {
    work: PageCopy;
    expertise: PageCopy;
    about: PageCopy & {
      paragraphs: string[];
      education: string[];
      principles: { title: string; text: string }[];
      experience: { company: string; role: string; period: string; text: string; tools: string[] }[];
      languages: string[];
      cta: string;
    };
    contact: PageCopy & {
      channels: string[];
      fields: string[];
      subjects: string[];
    };
  };
  footer: {
    title: string;
    text: string;
    button: string;
    signature: string;
    location: string;
    availability: string;
    columns: { title: string; links: NavItem[] }[];
  };
  professionalPillars: ProfessionalPillar[];
  expertise: Expertise[];
  projects: Project[];
};

type SectionCopy = {
  eyebrow: string;
  title: string;
  text: string;
  cta?: string;
};

type PageCopy = {
  eyebrow: string;
  title: string;
  text: string;
};

const enPath = (path: string) => path;
const ptPath = (path: string) => `/pt-br${path === "/" ? "" : path}`;

const englishExpertise: Expertise[] = [
  {
    id: "instructional-design",
    title: "Instructional Design",
    short: "Learning experiences that organize complex content and support practical application.",
    description:
      "I design digital learning experiences that turn complex information into structured journeys. The work combines instructional strategy, content architecture, interaction design and visual production.",
    skills: [
      "Needs analysis",
      "Learning architecture",
      "Scripting",
      "Storyboarding",
      "Storyline 360",
      "Rise 360",
      "SCORM",
      "Learning Experience Design",
    ],
    cta: "Explore Instructional Design",
    process: [
      "Understand the audience, context and need",
      "Organize content and learning goals",
      "Define the learning experience",
      "Create the script, storyboard and prototype",
      "Develop and validate",
      "Publish, review and improve",
    ],
  },
  {
    id: "visual-design",
    title: "Visual Design",
    short: "Visual systems that make messages clearer, more consistent and memorable.",
    description:
      "I create visual solutions for brands, content, interfaces and digital communication, combining hierarchy, composition, typography, color and context.",
    skills: [
      "Art direction",
      "Graphic design",
      "Visual identity",
      "Editorial layouts",
      "Presentations",
      "Digital content",
      "Image treatment",
      "Interface design",
    ],
    cta: "Explore Visual Design",
    process: [
      "Understand the message and context",
      "Identify the audience and intent",
      "Define the visual direction",
      "Explore composition, typography and color",
      "Create and refine the system",
      "Adapt it to different formats",
    ],
  },
  {
    id: "digital-products",
    title: "Digital Products",
    short: "Websites and applications that connect strategy, experience and technology.",
    description:
      "I design and build digital experiences that solve real needs, from product definition and UX to interface, prototyping, front-end development and service integration.",
    skills: [
      "Product strategy",
      "UX",
      "UI Design",
      "Web Design",
      "Prototyping",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Applied AI",
    ],
    cta: "Explore Digital Products",
    aiNote:
      "I use artificial intelligence as part of research, exploration, prototyping, development and automation. It accelerates execution, while product, experience, content and design decisions remain guided by the problem and the user.",
    process: [
      "Understand the problem and audience",
      "Define scope and priorities",
      "Organize flows and content",
      "Prototype the experience",
      "Build the interface and integrations",
      "Validate, publish and evolve",
    ],
  },
];

const portugueseExpertise: Expertise[] = [
  {
    id: "instructional-design",
    title: "Design Instrucional",
    short: "Experiências de aprendizagem que organizam conteúdos complexos e facilitam a aplicação prática.",
    description:
      "Projeto experiências de aprendizagem digitais que transformam informações complexas em jornadas estruturadas. Combino estratégia instrucional, arquitetura de conteúdo, design de interação e produção visual.",
    skills: [
      "Análise de necessidades",
      "Arquitetura de aprendizagem",
      "Roteirização",
      "Storyboarding",
      "Storyline 360",
      "Rise 360",
      "SCORM",
      "Design de experiências de aprendizagem",
    ],
    cta: "Explorar Design Instrucional",
    process: [
      "Entender o público, o contexto e a necessidade",
      "Organizar o conteúdo e os objetivos",
      "Definir a experiência de aprendizagem",
      "Criar roteiro, storyboard e protótipo",
      "Desenvolver e validar",
      "Publicar, revisar e aprimorar",
    ],
  },
  {
    id: "visual-design",
    title: "Design Visual",
    short: "Sistemas visuais que tornam mensagens mais claras, consistentes e memoráveis.",
    description:
      "Crio soluções visuais para marcas, conteúdos, interfaces e comunicações digitais. Meu trabalho combina hierarquia, composição, tipografia, cor e contexto.",
    skills: [
      "Direção visual",
      "Design gráfico",
      "Identidade visual",
      "Layouts editoriais",
      "Apresentações",
      "Conteúdo digital",
      "Tratamento de imagens",
      "Design de interfaces",
    ],
    cta: "Explorar Design Visual",
    process: [
      "Compreender a mensagem e o contexto",
      "Identificar o público e a intenção",
      "Definir direção visual",
      "Explorar composição, tipografia e cor",
      "Criar e refinar o sistema",
      "Adaptar para diferentes formatos",
    ],
  },
  {
    id: "digital-products",
    title: "Produtos Digitais",
    short: "Sites e aplicações que conectam estratégia, experiência e tecnologia.",
    description:
      "Projeto e construo experiências digitais que resolvem necessidades reais, combinando definição de produto, UX, interface, prototipação, desenvolvimento front-end, integrações e IA aplicada.",
    skills: [
      "Estratégia de produto",
      "UX",
      "Design de UI",
      "Web design",
      "Prototipação",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "IA aplicada",
    ],
    cta: "Explorar Produtos Digitais",
    aiNote:
      "Utilizo inteligência artificial como parte do processo de pesquisa, exploração, prototipação, desenvolvimento e automação. A ferramenta acelera a execução, mas as decisões permanecem orientadas pelo problema e pelo usuário.",
    process: [
      "Compreender o problema e o público",
      "Definir escopo e prioridades",
      "Organizar fluxos e conteúdo",
      "Prototipar a experiência",
      "Construir a interface e as integrações",
      "Validar, publicar e evoluir",
    ],
  },
];

const professionalPillarsEn: ProfessionalPillar[] = [
  { id: "business-analysis", title: "Business Analysis", short: "Understanding business needs, clarifying requirements and aligning stakeholders around practical solutions.", description: "Understanding business needs, clarifying requirements and aligning stakeholders around practical solutions." },
  { id: "change-enablement", title: "Digital Transformation & Change Enablement", short: "Supporting organisational change and helping users adopt enterprise systems and new processes.", description: "Supporting organisational change and helping users adopt enterprise systems and new processes." },
  { id: "process-improvement", title: "Process Improvement & Innovation", short: "Identifying operational challenges and exploring more efficient workflows, automation and digital solutions.", description: "Identifying operational challenges and exploring more efficient workflows, automation and digital solutions." },
];

const professionalPillarsPtBr: ProfessionalPillar[] = [
  { id: "business-analysis", title: "Análise de Negócios", short: "Compreensão de necessidades de negócio, esclarecimento de requisitos e alinhamento de stakeholders em torno de soluções práticas.", description: "Compreensão de necessidades de negócio, esclarecimento de requisitos e alinhamento de stakeholders em torno de soluções práticas." },
  { id: "change-enablement", title: "Transformação Digital e Gestão de Mudanças", short: "Apoio à mudança organizacional e à adoção de sistemas corporativos e novos processos pelos usuários.", description: "Apoio à mudança organizacional e à adoção de sistemas corporativos e novos processos pelos usuários." },
  { id: "process-improvement", title: "Melhoria de Processos e Inovação", short: "Identificação de desafios operacionais e desenvolvimento de alternativas para fluxos mais eficientes, automação e soluções digitais.", description: "Identificação de desafios operacionais e desenvolvimento de alternativas para fluxos mais eficientes, automação e soluções digitais." },
];

export const content: Record<Locale, Content> = {
  en: {
    lang: "en",
    basePath: "",
    meta: {
      title: "Jonatha Teixeira — Business Analyst & Digital Transformation",
      description:
        "Business Analyst focused on digital transformation, change enablement, enterprise systems adoption and process improvement. Explore my experience and projects.",
    },
    nav: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/#contact" },
    ],
    ui: {
      menu: "Menu",
      close: "Close",
      language: "Language",
      letsTalk: "Let's talk",
      viewProjects: "Explore my work",
      viewExperience: "Professional background",
      allProjects: "View all projects",
      all: "All",
      caseStudy: "Case study",
      interactiveMicrolearning: "Interactive Microlearning",
      relatedProjects: "Related projects",
      responseTime: "I usually reply within two business days.",
    },
    home: {
      hero: {
        eyebrow: "Business Analyst",
        title: "Bridging business, people and technology.",
        text: "I help organisations translate complex business needs into practical solutions, supporting digital transformation, enterprise systems adoption and continuous process improvement.",
        availability: "Based in Brazil · Open to remote and international opportunities.",
      },
      featured: {
        eyebrow: "Selected case studies",
        title: "From business challenges to practical solutions.",
        text: "Selected projects demonstrating how I understand problems, make decisions and develop solutions across enterprise learning, digital products and communication.",
        cta: "View full portfolio",
      },
      expertise: {
        eyebrow: "Core expertise",
        title: "Analysis, change and technology working together.",
        text: "My approach combines business analysis, change enablement and process improvement, supported by hands-on experience in design and technology.",
      },
      selected: {
        eyebrow: "Additional portfolio",
        title: "A multidisciplinary background in practice.",
        text: "Explore additional work in instructional design, visual communication and digital products.",
      },
      about: {
        eyebrow: "Professional overview",
        title: "Understanding the problem before designing the solution.",
        text: "",
        paragraphs: [
          "I am a Business Analyst working at the intersection of enterprise technology, organisational change and user adoption. My work involves clarifying business needs, defining the scope of enablement solutions, assessing change impacts and aligning stakeholders throughout delivery.",
          "My background in instructional design, visual communication and digital product development helps me connect operational requirements with technical feasibility and user experience. Whether the answer is a clearer process, a learning solution or an automation tool, I focus on what the problem actually requires.",
        ],
        cta: "Explore my professional background",
      },
      skills: {
        eyebrow: "Skills and capabilities",
        title: "Capabilities that connect business needs with delivery.",
        text: "My core capabilities are supported by hands-on experience with enterprise systems, learning technologies, design and software development.",
        groups: [
          { title: "Business Analysis", items: ["Business needs analysis", "Requirements elicitation", "Requirements analysis and validation", "Scope definition and management", "Business process analysis and documentation", "Decision support"] },
          { title: "Stakeholders & Delivery", items: ["Stakeholder alignment", "Cross-functional collaboration", "Negotiation", "Delivery planning and coordination", "Dependency management", "Risk identification", "Quality assurance"] },
          { title: "Digital Transformation & Change Enablement", items: ["Change impact analysis for enablement deliverables", "Enterprise systems adoption", "End-user enablement", "ERP business processes", "Technical communication", "Knowledge transfer"] },
          { title: "Process Improvement & Automation", items: ["Systems thinking", "Workflow analysis", "Process standardisation", "Business rules", "Process automation", "Continuous improvement"] },
          { title: "Product & Technology", items: ["Product discovery", "User journey design", "UX/UI", "Prototyping", "Product analytics", "Software development", "AI-assisted development"] },
          { title: "Learning & Communication", items: ["Instructional design", "Learning experience design", "Process documentation", "Performance support", "Visual communication", "Information architecture"] },
        ],
      },
      tools: {
        eyebrow: "Tools and technologies",
        title: "Practical technical toolkit",
        text: "Tools I use according to the needs of each project.",
        groups: [
          { title: "Learning & Instructional Design", items: ["Storyline 360", "Rise 360", "SCORM", "Enable Now", "Genially", "Scripting", "Content architecture", "Learning Experience Design"] },
          { title: "Visual & Interaction Design", items: ["Figma", "Photoshop", "Illustrator", "After Effects", "Camtasia", "Interface design", "Graphic design", "Prototyping"] },
          { title: "Web & Digital Products", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "JavaScript", "Supabase", "Vercel", "GitHub"] },
          { title: "AI-assisted Workflow", items: ["Accelerated prototyping", "Solution exploration", "Content generation and refinement", "Development support", "Task automation", "Visual asset creation"] },
        ],
      },
      experience: {
        eyebrow: "Professional experience",
        title: "A career connecting business, learning and technology.",
        text: "My experience combines enterprise transformation, corporate learning, visual communication and digital solutions.",
        items: [
          { company: "Tata Consultancy Services", role: "Business Analyst — Digital Transformation & Change Enablement", period: "01/2024 — present" },
          { company: "Plural Desenvolvimento de Web", role: "Graphic Designer & Instructional Designer", period: "03/2021 — 12/2023" },
          { company: "Nova Concursos", role: "Graphic Designer and Marketing Assistant", period: "02/2018 — 03/2020" },
        ],
        cta: "View full experience",
      },
      contact: {
        title: "Let's discuss your next transformation initiative.",
        text: "I am open to professional opportunities in business analysis, digital transformation, change enablement and process improvement, including remote and international roles.",
        primary: "Get in touch",
        secondary: "View LinkedIn",
      },
    },
    pages: {
      work: {
        eyebrow: "Portfolio",
        title: "Selected projects across business, learning and technology.",
        text: "Explore digital products, learning solutions and visual communication projects. Each case presents the context, my contribution, the decisions made and the solution developed.",
      },
      expertise: {
        eyebrow: "Expertise",
        title: "A multidisciplinary approach to solving business challenges.",
        text: "Business analysis, change enablement and process improvement are supported by practical experience in learning, design and digital products.",
      },
      about: {
        eyebrow: "About me",
        title: "A Business Analyst with a multidisciplinary background and a systems-oriented approach.",
        text: "",
        paragraphs: [
          "I work across business analysis, digital transformation and organisational change, translating business needs into practical solutions that support enterprise processes and technology adoption.",
          "In my current role, I collaborate with business stakeholders, product owners and functional specialists to clarify requirements, define the scope of user enablement deliverables, assess the impact of changes, manage dependencies and coordinate delivery. I focus on understanding the operational context before committing to a solution or a timeline.",
          "My experience in instructional design, visual communication and software development allows me to approach problems from different perspectives. I can evaluate how a business decision affects users, documentation, production workflows and technical constraints, and explore ways to reduce rework and improve efficiency.",
          "Alongside my corporate work, I develop digital products and automation tools. These projects give me practical experience in defining business rules, structuring user journeys, prototyping solutions and refining them through feedback and available data.",
        ],
        education: ["Undergraduate technology degree in Systems Analysis and Development — UNINOVE", "Postgraduate qualification in Instructional Design — UNOPAR", "Postgraduate qualification in Project Management (Brazilian MBA programme)", "Bachelor's degree in Software Engineering — expected completion in 2030"],
        principles: [
          { title: "Understand before acting", text: "I investigate needs, constraints and dependencies before committing to a solution." },
          { title: "Think beyond individual tasks", text: "I consider how changes affect people, processes and downstream deliverables." },
          { title: "Make decisions with context", text: "I bring together evidence, stakeholder perspectives and operational constraints to support informed decisions." },
          { title: "Choose the solution after the problem", text: "Format and technology should follow the actual business need." },
          { title: "Improve without compromising quality", text: "I look for ways to reduce rework and simplify workflows while preserving accuracy and consistency." },
          { title: "Use AI with accountability", text: "I use AI to explore, prototype and automate, while remaining responsible for decisions and validation." },
        ],
        experience: [
          {
            company: "Tata Consultancy Services",
            role: "Business Analyst — Digital Transformation & Change Enablement",
            period: "01/2024 — present",
            text: "I support enterprise transformation and organisational change initiatives at Tata Consultancy Services (TCS), working with Petrobras as a client in the context of SAP business processes and end-user enablement. My work includes requirements elicitation and validation for enablement solutions, scope definition, analysis of change impacts on deliverables, stakeholder alignment, delivery planning, dependency management and quality assurance. I collaborate with product owners, business stakeholders and functional specialists to translate operational processes into clear, validated learning and performance support materials. I also identify opportunities for workflow improvement, standardisation and automation to reduce manual effort and improve consistency.",
            tools: ["Adobe Illustrator", "Photoshop", "Premiere", "Figma", "PowerPoint", "Microsoft Office", "Microsoft Teams", "SAP S/4HANA", "Articulate Rise", "ChatGPT", "Claude", "Gemini"],
          },
          {
            company: "Plural Desenvolvimento de Web Ltda",
            role: "Graphic Designer & Instructional Designer",
            period: "03/2021 — 12/2023",
            text: "Developed visual identities, layouts, templates, PDFs, icons, infographics and multimedia assets for e-learning and corporate training projects. Created reusable assets and interface elements for Storyline and Rise courses with a focus on clarity, hierarchy, accessibility and brand consistency.",
            tools: ["Figma", "Adobe Illustrator", "Photoshop", "InDesign", "After Effects", "Articulate Storyline", "Articulate Rise", "PowerPoint"],
          },
          {
            company: "Nova Concursos",
            role: "Graphic Designer and Marketing Assistant",
            period: "02/2018 — 03/2020",
            text: "Created marketing visuals for digital campaigns, marketplaces, e-commerce pages, social media, YouTube, email marketing, banners, product visuals and landing pages in a high-volume online education environment.",
            tools: ["Adobe Illustrator", "Photoshop", "After Effects", "Premiere", "YouTube Studio", "Instagram Analytics"],
          },
        ],
        languages: ["Portuguese: native", "English: B2 / Upper-intermediate", "Spanish: B2"],
        cta: "View my projects",
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's talk about professional opportunities.",
        text: "I welcome conversations about business analysis, enterprise technology adoption and digital transformation, as well as opportunities where my multidisciplinary background can add value.",
        channels: ["WhatsApp: +55 35 99272-0543", "Email: jonatha.teixeira.business@gmail.com", "LinkedIn: linkedin.com/in/jonatha-l-teixeira-jlt"],
        fields: ["Name", "Email", "Company", "Subject", "Message"],
        subjects: ["Professional opportunity", "Business analysis", "Digital transformation", "Process improvement and automation", "Other enquiry"],
      },
    },
    footer: {
      title: "Have a business challenge or professional opportunity in mind?",
      text: "Let's build something useful.",
      button: "Start a conversation",
      signature: "Business Analyst working across digital transformation, change enablement and enterprise systems adoption.",
      location: "Brazil",
      availability: "Open to remote and international opportunities",
      columns: [
        { title: "Navigation", links: [{ label: "Work", href: "/work" }, { label: "About", href: "/about" }, { label: "Contact", href: "/#contact" }] },
        { title: "Connections", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/jonatha-l-teixeira-jlt/" }, { label: "GitHub", href: "https://github.com/jonathatbusiness/" }, { label: "WhatsApp", href: "https://wa.me/5535992720543" }, { label: "Email", href: "mailto:jonatha.teixeira.business@gmail.com" }] },
      ],
    },
    professionalPillars: professionalPillarsEn,
    expertise: englishExpertise,
    projects: projectsEn,
  },
  "pt-br": {
    lang: "pt-BR",
    basePath: "/pt-br",
    meta: {
      title: "Jonatha Teixeira — Analista de Negócios e Transformação Digital",
      description:
        "Analista de Negócios com atuação em transformação digital, gestão de mudanças, adoção de sistemas corporativos e melhoria de processos.",
    },
    nav: [
      { label: "Projetos", href: "/pt-br/work" },
      { label: "Sobre", href: "/pt-br/about" },
      { label: "Contato", href: "/pt-br/#contact" },
    ],
    ui: {
      menu: "Menu",
      close: "Fechar",
      language: "Idioma",
      letsTalk: "Vamos conversar",
      viewProjects: "Explorar meus projetos",
      viewExperience: "Trajetória profissional",
      allProjects: "Ver todos os projetos",
      all: "Todos",
      caseStudy: "Estudo de caso",
      interactiveMicrolearning: "Microlearning Interativo",
      relatedProjects: "Projetos relacionados",
      responseTime: "Costumo responder em até dois dias úteis.",
    },
    home: {
      hero: {
        eyebrow: "Analista de Negócios",
        title: "Conectando negócios, pessoas e tecnologia.",
        text: "Ajudo organizações a transformar necessidades complexas de negócio em soluções práticas, apoiando a transformação digital, a adoção de sistemas corporativos e a melhoria contínua de processos.",
        availability: "No Brasil · Aberto a oportunidades remotas e internacionais.",
      },
      featured: {
        eyebrow: "Estudos de caso em destaque",
        title: "De desafios de negócio a soluções práticas.",
        text: "Projetos selecionados que demonstram como compreendo problemas, tomo decisões e desenvolvo soluções em aprendizagem corporativa, produtos digitais e comunicação.",
        cta: "Ver portfólio completo",
      },
      expertise: {
        eyebrow: "Competências centrais",
        title: "Análise, mudança e tecnologia conectadas.",
        text: "Minha abordagem combina análise de negócios, apoio à gestão de mudanças e melhoria de processos, sustentada pela experiência prática em design e tecnologia.",
      },
      selected: {
        eyebrow: "Outros projetos",
        title: "Uma trajetória multidisciplinar na prática.",
        text: "Explore outros trabalhos em design instrucional, comunicação visual e produtos digitais.",
      },
      about: {
        eyebrow: "Visão profissional",
        title: "Compreender o problema antes de definir a solução.",
        text: "",
        paragraphs: [
          "Sou Analista de Negócios e atuo na interseção entre tecnologia corporativa, gestão de mudanças e adoção de sistemas. Meu trabalho envolve esclarecer necessidades de negócio, definir o escopo de soluções de capacitação, avaliar impactos de mudanças e alinhar stakeholders ao longo das entregas.",
          "Minha experiência em design instrucional, comunicação visual e desenvolvimento de produtos digitais me permite conectar requisitos operacionais à viabilidade técnica e à experiência do usuário. Seja a resposta um processo mais claro, uma solução de aprendizagem ou uma ferramenta de automação, meu foco está no que o problema realmente exige.",
        ],
        cta: "Conhecer minha trajetória profissional",
      },
      skills: {
        eyebrow: "Habilidades e competências",
        title: "Competências que conectam necessidades de negócio às entregas.",
        text: "Minhas competências centrais são sustentadas pela experiência prática com sistemas corporativos, tecnologias de aprendizagem, design e desenvolvimento de software.",
        groups: [
          { title: "Análise de Negócios", items: ["Análise de necessidades de negócio", "Levantamento de requisitos", "Análise e validação de requisitos", "Definição e gestão de escopo", "Análise e documentação de processos de negócio", "Apoio à tomada de decisão"] },
          { title: "Stakeholders e Entregas", items: ["Alinhamento de stakeholders", "Colaboração multidisciplinar", "Negociação", "Planejamento e coordenação de entregas", "Gestão de dependências", "Identificação de riscos", "Garantia da qualidade"] },
          { title: "Transformação Digital e Gestão de Mudanças", items: ["Análise de impactos sobre entregáveis de capacitação", "Adoção de sistemas corporativos", "Capacitação de usuários", "Processos de negócio ERP", "Comunicação técnica", "Transferência de conhecimento"] },
          { title: "Melhoria de Processos e Automação", items: ["Pensamento sistêmico", "Análise de fluxos de trabalho", "Padronização de processos", "Regras de negócio", "Automação de processos", "Melhoria contínua"] },
          { title: "Produtos e Tecnologia", items: ["Descoberta de produto", "Jornadas de usuários", "UX/UI", "Prototipação", "Análise de produto", "Desenvolvimento de software", "Desenvolvimento assistido por IA"] },
          { title: "Aprendizagem e Comunicação", items: ["Design instrucional", "Design de experiências de aprendizagem", "Documentação de processos", "Apoio à execução", "Comunicação visual", "Arquitetura da informação"] },
        ],
      },
      tools: {
        eyebrow: "Ferramentas e tecnologias",
        title: "Repertório técnico na prática",
        text: "Ferramentas que utilizo conforme as necessidades de cada projeto.",
        groups: [
          { title: "Aprendizagem e Design Instrucional", items: ["Storyline 360", "Rise 360", "SCORM", "Enable Now", "Genially", "Roteirização", "Arquitetura de conteúdo", "Design de experiências de aprendizagem"] },
          { title: "Design Visual e Interação", items: ["Figma", "Photoshop", "Illustrator", "After Effects", "Camtasia", "Design de interfaces", "Design gráfico", "Prototipação"] },
          { title: "Sites e Produtos Digitais", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "JavaScript", "Supabase", "Vercel", "GitHub"] },
          { title: "Fluxo de trabalho com IA", items: ["Prototipação acelerada", "Exploração de soluções", "Geração e refinamento de conteúdo", "Apoio ao desenvolvimento", "Automação de tarefas", "Criação de ativos visuais"] },
        ],
      },
      experience: {
        eyebrow: "Experiência profissional",
        title: "Uma trajetória conectando negócios, aprendizagem e tecnologia.",
        text: "Minha experiência combina transformação corporativa, aprendizagem empresarial, comunicação visual e soluções digitais.",
        items: [
          { company: "Tata Consultancy Services", role: "Analista de Negócios — Transformação Digital e Gestão de Mudanças", period: "01/2024 — atual" },
          { company: "Plural Desenvolvimento de Web", role: "Designer Gráfico e Designer Instrucional", period: "03/2021 — 12/2023" },
          { company: "Nova Concursos", role: "Designer Gráfico e Assistente de Marketing", period: "02/2018 — 03/2020" },
        ],
        cta: "Ver experiência completa",
      },
      contact: {
        title: "Vamos conversar sobre sua próxima iniciativa de transformação.",
        text: "Estou aberto a oportunidades profissionais em análise de negócios, transformação digital, gestão de mudanças e melhoria de processos, incluindo posições remotas e internacionais.",
        primary: "Entre em contato",
        secondary: "Ver LinkedIn",
      },
    },
    pages: {
      work: {
        eyebrow: "Portfólio",
        title: "Projetos em negócios, aprendizagem e tecnologia.",
        text: "Explore produtos digitais, soluções de aprendizagem e projetos de comunicação visual. Cada caso apresenta o contexto, minha contribuição, as decisões tomadas e a solução desenvolvida.",
      },
      expertise: {
        eyebrow: "Especialidades",
        title: "Uma abordagem multidisciplinar para resolver desafios de negócio.",
        text: "Análise de negócios, apoio à gestão de mudanças e melhoria de processos são sustentados pela experiência prática em aprendizagem, design e produtos digitais.",
      },
      about: {
        eyebrow: "Sobre mim",
        title: "Um profissional de design que aprendeu a pensar também como alguém de tecnologia.",
        text: "",
        paragraphs: [
          "Minha trajetória começou no design visual e evoluiu para projetos de aprendizagem, tecnologia e produtos digitais. Ao longo dos anos, percebi que as áreas não estavam desconectadas.",
          "Hoje, atuo de forma multidisciplinar. Posso desenvolver uma experiência de aprendizagem, estruturar uma comunicação visual, desenhar uma interface ou construir uma aplicação web. O formato depende da necessidade; a forma de pensar permanece consistente.",
          "Minha formação em Análise e Desenvolvimento de Sistemas, Design Instrucional e Gestão de Projetos complementa a experiência prática que construí trabalhando com design visual, cursos digitais, conteúdos corporativos e soluções digitais.",
        ],
        education: ["Tecnólogo em Análise e Desenvolvimento de Sistemas — UNINOVE", "Pós-graduação em Design Instrucional — UNOPAR", "MBA em Gestão de Projetos (pós-graduação lato sensu)", "Bacharelado em Engenharia de Software — conclusão prevista para 2030"],
        principles: [
          { title: "Compreender antes de agir", text: "Investigo necessidades, restrições e dependências antes de assumir compromissos com uma solução." },
          { title: "Pensar além das tarefas isoladas", text: "Considero como mudanças afetam pessoas, processos e entregáveis subsequentes." },
          { title: "Decidir com contexto", text: "Reúno evidências, perspectivas dos envolvidos e restrições operacionais para apoiar decisões fundamentadas." },
          { title: "Escolher a solução depois do problema", text: "O formato e a tecnologia devem responder à necessidade real de negócio." },
          { title: "Melhorar sem comprometer a qualidade", text: "Busco reduzir retrabalho e simplificar fluxos preservando precisão e consistência." },
          { title: "Utilizar IA com responsabilidade", text: "Utilizo IA para explorar, prototipar e automatizar, mantendo a responsabilidade pelas decisões e validações." },
        ],
        experience: [
          {
            company: "Tata Consultancy Services",
            role: "Analista de Negócios — Transformação Digital e Gestão de Mudanças",
            period: "01/2024 — atual",
            text: "Apoio iniciativas de transformação corporativa e gestão de mudanças na Tata Consultancy Services (TCS), com atuação junto à Petrobras como cliente, no contexto de processos de negócio SAP e capacitação de usuários. Meu trabalho inclui levantamento e validação de requisitos de soluções de capacitação, definição de escopo, análise dos impactos de mudanças sobre os entregáveis, alinhamento de stakeholders, planejamento de entregas, gestão de dependências e garantia da qualidade. Colaboro com product owners, stakeholders de negócio e especialistas funcionais para traduzir processos operacionais em materiais de aprendizagem e apoio à execução claros e validados. Também identifico oportunidades de melhoria de fluxos, padronização e automação para reduzir esforço manual e aumentar a consistência.",
            tools: ["Adobe Illustrator", "Photoshop", "Premiere", "Figma", "PowerPoint", "Microsoft Office", "Microsoft Teams", "SAP S/4HANA", "Articulate Rise", "ChatGPT", "Claude", "Gemini"],
          },
          {
            company: "Plural Desenvolvimento de Web Ltda",
            role: "Designer Gráfico e Designer Instrucional",
            period: "03/2021 — 12/2023",
            text: "Desenvolvimento de identidades visuais, layouts, templates, PDFs, ícones, infográficos e ativos multimídia para projetos de cursos digitais e treinamentos corporativos. Criação de elementos reutilizáveis e interfaces para cursos em Storyline e Rise, com foco em clareza, hierarquia, acessibilidade e consistência de marca.",
            tools: ["Figma", "Adobe Illustrator", "Photoshop", "InDesign", "After Effects", "Articulate Storyline", "Articulate Rise", "PowerPoint"],
          },
          {
            company: "Nova Concursos",
            role: "Designer Gráfico e Assistente de Marketing",
            period: "02/2018 — 03/2020",
            text: "Criação de peças para campanhas digitais, marketplaces, e-commerce, redes sociais, YouTube, e-mail marketing, banners, produtos visuais e landing pages em um ambiente de educação online com alto volume de produção.",
            tools: ["Adobe Illustrator", "Photoshop", "After Effects", "Premiere", "YouTube Studio", "Instagram Analytics"],
          },
        ],
        languages: ["Português: nativo", "Inglês: B2 / Upper-intermediate", "Espanhol: B2"],
        cta: "Ver meus projetos",
      },
      contact: {
        eyebrow: "Contato",
        title: "Vamos conversar sobre oportunidades profissionais.",
        text: "Estou aberto a conversar sobre análise de negócios, adoção de tecnologias corporativas e transformação digital, além de oportunidades em que minha experiência multidisciplinar possa agregar valor.",
        channels: ["WhatsApp: +55 35 99272-0543", "E-mail: jonatha.teixeira.business@gmail.com", "LinkedIn: linkedin.com/in/jonatha-l-teixeira-jlt"],
        fields: ["Nome", "E-mail", "Empresa", "Assunto", "Mensagem"],
        subjects: ["Oportunidade profissional", "Análise de negócios", "Transformação digital", "Melhoria de processos e automação", "Outros assuntos"],
      },
    },
    footer: {
        title: "Tem um desafio de negócio ou uma oportunidade profissional em mente?",
      text: "Vamos construir algo útil.",
      button: "Iniciar uma conversa",
      signature: "Analista de Negócios com atuação em transformação digital, gestão de mudanças e adoção de sistemas corporativos.",
      location: "Brasil",
      availability: "Aberto a oportunidades remotas e internacionais",
      columns: [
        { title: "Navegação", links: [{ label: "Projetos", href: "/pt-br/work" }, { label: "Sobre", href: "/pt-br/about" }, { label: "Contato", href: "/pt-br/#contact" }] },
        { title: "Conexões", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/jonatha-l-teixeira-jlt/" }, { label: "GitHub", href: "https://github.com/jonathatbusiness/" }, { label: "WhatsApp", href: "https://wa.me/5535992720543" }, { label: "E-mail", href: "mailto:jonatha.teixeira.business@gmail.com" }] },
      ],
    },
    professionalPillars: professionalPillarsPtBr,
    expertise: portugueseExpertise,
    projects: projectsPtAll,
  },
  es: {} as Content,
};

content.es = { ...content.en, projects: projectsEs };

export function getContent(locale: Locale) {
  return content[locale];
}

export function localizedPath(locale: Locale, path: string) {
  return locale === "pt-br" ? ptPath(path) : locale === "es" ? `/es${path === "/" ? "" : path}` : enPath(path);
}

export function alternatePath(locale: Locale, path: string) {
  return locale === "pt-br" ? enPath(path) : locale === "es" ? enPath(path) : ptPath(path);
}

export function getExpertise(locale: Locale, id: AreaId) {
  return content[locale].expertise.find((item) => item.id === id);
}

export function getProject(locale: Locale, slug: string) {
  return content[locale].projects.find((project) => project.slug === slug);
}
