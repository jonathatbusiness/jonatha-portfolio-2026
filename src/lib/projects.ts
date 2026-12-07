import type { AreaId, Project } from "./content";

const areas = {
  instructional: "instructional-design" as AreaId,
  visual: "visual-design" as AreaId,
  digital: "digital-products" as AreaId,
};

const mediaAltPt = {
  canteiro:
    "Tela introdutória do curso Canteiro de Ideias com identidade visual verde inspirada em cultivo e crescimento.",
  jornada:
    "Tela do curso Jornada do Pós-venda para equipes de montagem da Todeschini.",
  diversidade:
    "Tela do curso gamificado sobre diversidade desenvolvido para a Cotrijal.",
  evoluir:
    "Thumbnail do vídeo de apresentação da plataforma de aprendizagem EvoluIR Cotrijal.",
  cc: "Thumbnail do vídeo institucional sobre transformação e experiência do cliente da C&C.",
  classic:
    "Capa do guia essencial de identidade visual da Classic Administrações e Participações.",
  social:
    "Peça gráfica para redes sociais com composição visual, hierarquia tipográfica e tratamento de imagem.",
  h2: "Dashboard do JonJobs H2 com busca e filtros para vagas sazonais nos Estados Unidos.",
  canada:
    "Interface do JonJobs Canada com filtros para vagas abertas a candidatos internacionais.",
  discere:
    "Interface do DiscereNow mostrando o fluxo de documentos Word para cursos SCORM ou Web.",
};

const mediaAltEn = {
  canteiro:
    "Introductory screen for the Canteiro de Ideias course with a green visual identity inspired by cultivation and growth.",
  jornada:
    "Screen from the Jornada do Pós-venda course for Todeschini assembly teams.",
  diversidade:
    "Screen from the gamified diversity course developed for Cotrijal.",
  evoluir:
    "Thumbnail for the EvoluIR Cotrijal learning platform presentation video.",
  cc: "Thumbnail for the institutional video about transformation and customer experience at C&C.",
  classic:
    "Cover of the essential visual identity guidelines for Classic Administrações e Participações.",
  social:
    "Social media design piece with visual composition, typographic hierarchy and image treatment.",
  h2: "JonJobs H2 dashboard with search and filters for seasonal jobs in the United States.",
  canada:
    "JonJobs Canada interface with filters for jobs open to international candidates.",
  discere:
    "DiscereNow interface showing the flow from Word documents to SCORM or Web courses.",
};

export const projectsPt: Project[] = [
  {
    slug: "irish-cv-builder",
    area: areas.digital,
    title: "Irish CV Builder — Gerador de Currículos para a Irlanda",
    subtitle: "Da pesquisa sobre recrutamento ao desenho de uma solução digital guiada",
    summary: "Pesquisa de práticas de recrutamento na Irlanda e tradução de orientações dispersas em requisitos, regras de negócio e um wizard adaptativo para criar currículos em inglês, considerando a compatibilidade com sistemas ATS e a legibilidade para recrutadores.",
    cardSummary: "Pesquisa de práticas de recrutamento na Irlanda e tradução de orientações dispersas em requisitos, regras de negócio e um wizard adaptativo para criar currículos em inglês, considerando a compatibilidade com sistemas ATS e a legibilidade para recrutadores.",
    status: "Projeto independente — Plano Irlanda",
    role: ["Pesquisa de domínio", "Análise de requisitos", "Desenho de soluções", "Design de interface", "Desenvolvimento da solução"],
    services: ["Pesquisa de negócio", "Análise de requisitos", "Regras de negócio", "Arquitetura da informação", "Experiência do usuário", "Melhoria de processos"],
    tags: ["Business Analysis", "Product Development", "UX Design", "Process Improvement"],
    coverImage: "/images/projects/irish-cv-builder.webp",
    media: [{ type: "image", src: "/images/projects/irish-cv-builder.webp", alt: "Interface do Irish CV Builder, ferramenta guiada de criação de currículos para o mercado irlandês." }],
    content: {
      overview: ["O Irish CV Builder é uma ferramenta independente desenvolvida como parte do Plano Irlanda, projeto voltado a orientar pessoas interessadas em trabalhar e viver no país. A iniciativa surgiu da necessidade de compreender as particularidades do mercado de trabalho irlandês e facilitar a elaboração de currículos adequados a esse contexto."],
      challenge: ["Candidatos internacionais precisam interpretar orientações de recrutamento provenientes de diferentes fontes, identificar quais informações são relevantes para a vaga e compreender como apresentá-las de maneira adequada. Modelos genéricos nem sempre contemplam as diferenças entre perfis profissionais, a necessidade de adaptar o conteúdo à oportunidade e os requisitos de legibilidade para sistemas de triagem e recrutadores."],
      role: ["Realizei uma pesquisa em diferentes fontes sobre práticas de elaboração de currículos para o mercado irlandês. Consolidei as recomendações, identifiquei padrões recorrentes e traduzi esse conhecimento em requisitos funcionais, regras de preenchimento, critérios de apresentação e orientações contextuais. A análise considerou a relevância das informações para a vaga, a organização do conteúdo, a clareza da linguagem e a redução de dados pessoais desnecessários."],
      approach: ["Estruturei um wizard adaptativo que orienta o usuário desde a definição da vaga desejada até a revisão do currículo e da carta de apresentação. O fluxo contempla dados pessoais, perfil profissional, competências, experiências, formação, certificações e informações adicionais. As regras de negócio diferenciam candidaturas operacionais ou de entrada de candidaturas profissionais qualificadas, ajustando os campos e as orientações à finalidade do documento."],
      solution: ["A interface em português brasileiro facilita o preenchimento, enquanto os documentos são estruturados em inglês. A solução prioriza conteúdo relevante, hierarquia textual clara e formatação simples em A4, buscando favorecer tanto a leitura automatizada por ATS quanto a avaliação humana. Também contempla orientações para evitar a inclusão de informações fictícias, como endereços ou qualificações inexistentes."],
      outcome: ["O projeto materializa a pesquisa de domínio em uma ferramenta prática e reutilizável. Em vez de exigir que cada candidato interprete isoladamente todas as recomendações, a solução incorpora essas orientações ao próprio fluxo de preenchimento, oferecendo uma estrutura consistente para preparar documentos de candidatura. A compatibilidade com ATS é um objetivo de design, não uma garantia de aprovação ou de classificação em processos seletivos."],
    },
    relevanceToBusinessAnalysis: "Este projeto demonstra pesquisa de domínio, análise de requisitos, definição de regras de negócio, desenho de solução e melhoria de processos aplicados à criação de uma ferramenta digital guiada.",
    seo: { title: "Irish CV Builder | Business Analysis e Design de Soluções | Jonatha Teixeira", description: "Case de Business Analysis sobre pesquisa de recrutamento na Irlanda, análise de requisitos e desenvolvimento de um gerador guiado de currículos com foco em ATS e legibilidade." },
  },
  {
    slug: "ai-at-work-think-before-you-prompt",
    area: areas.instructional,
    title: "AI at Work: Think Before You Prompt",
    subtitle:
      "Uma experiência de microlearning corporativo sobre o uso responsável de ferramentas de inteligência artificial generativa no trabalho.",
    summary:
      "Aprendizagem baseada em cenários, vídeo instrucional gerado com IA e orientações práticas para o ambiente profissional.",
    cardSummary:
      "Microlearning interativo sobre riscos de compartilhar informações sensíveis com ferramentas de IA generativa.",
    featured: true,
    status: "completed",
    role: [
      "Design instrucional",
      "Learning Experience Design",
      "Roteiro e storyboard",
      "Desenvolvimento interativo",
      "Produção audiovisual",
    ],
    services: [
      "Instructional Design",
      "Scenario-Based Learning",
      "Microlearning",
      "Produção de vídeo com IA",
      "QA de conteúdo",
    ],
    tools: [
      "DiscereNow Add-in",
      "DiscereNow Studio",
      "Microsoft Word",
      "Synthesia",
      "React-based Web Learning",
    ],
    tags: [
      "Design instrucional",
      "Learning technology",
      "Generative AI",
      "Microlearning",
    ],
    coverImage: "/projects/ai-at-work/cover.webp",
    media: [
      {
        type: "case-evidence",
        src: "/projects/ai-at-work/cover.webp",
        alt: "AI at Work: Think Before You Prompt",
      },
    ],
    links: [],
    content: {
      overview: [
        "Desenvolvi um microlearning corporativo interativo sobre o uso responsável de IA generativa no trabalho. A experiência utiliza um cenário realista para apresentar os riscos de compartilhar informações confidenciais com ferramentas não autorizadas, incentivando a tomada de decisões mais seguras.",
      ],
      challenge: [
        "A proposta foi transformar um tema de segurança da informação em uma experiência curta e envolvente. Estruturei a aprendizagem em torno de um vídeo produzido com Synthesia, seguido por uma avaliação interativa com feedback e cards de reforço. Fui responsável pelo design instrucional, roteiro, storyboard, produção audiovisual e desenvolvimento das interações.",
      ],
      solution: [
        "O curso foi construído com o DiscereNow, solução de autoria que desenvolvi, composta pelo DiscereNow Add-in para Microsoft Word e pelo DiscereNow Studio, responsável pela geração de cursos interativos para Web e SCORM. O resultado é uma experiência de aproximadamente cinco minutos, acompanhada de roteiros instrucional e audiovisual que documentam seu processo de criação.",
      ],
      role: [],
      approach: [],
      outcome: [],
    },
    seo: {
      title: "AI at Work: Think Before You Prompt | Jonatha Teixeira",
      description:
        "An interactive corporate microlearning project combining instructional design, AI-generated video, scenario-based learning, and the custom-built DiscereNow authoring solution.",
    },
  },
  {
    slug: "canteiro-de-ideias",
    area: areas.instructional,
    title: "Canteiro de Ideias",
    client: "Cotrijal",
    subtitle:
      "Uma experiência de aprendizagem construída a partir da metáfora de ideias que são semeadas, cuidadas e transformadas em resultados.",
    summary:
      "Experiência interativa criada para apresentar um programa interno de inovação e incentivar colaboradores a desenvolver e compartilhar ideias.",
    cardSummary:
      "Experiência interativa para apresentar um programa interno de inovação e incentivar colaboradores a compartilhar ideias.",
    featured: true,
    status: "completed",
    role: [
      "Desenvolvedor Storyline",
      "Designer visual",
      "Suporte em design instrucional",
    ],
    services: [
      "Desenvolvimento em Storyline",
      "Identidade visual",
      "Design de interface",
      "Criação de ativos",
      "Adaptação de conteúdo",
      "Suporte instrucional",
    ],
    tools: ["Articulate Storyline 360", "Adobe Photoshop", "Adobe Illustrator"],
    tags: ["Storyline 360", "Identidade visual", "Experiência de aprendizagem"],
    coverImage: "/images/projects/canteiro-de-ideias/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/canteiro-de-ideias/course-introduction.webp",
        alt: mediaAltPt.canteiro,
      },
    ],
    links: [
      {
        label: "Abrir demonstração",
        href: "https://storyline-demos-jonatha-teixeira.netlify.app/#/player/Canteiro-de-Ideias-(Cotrijal)",
        type: "course-demo",
        external: true,
      },
    ],
    content: {
      overview: [
        "O Canteiro de Ideias é um programa da Cotrijal por meio do qual colaboradores podem registrar sugestões de melhoria e acompanhar um processo interno de análise e desenvolvimento dessas propostas.",
        "A ligação da cooperativa com o campo serviu como ponto de partida para construir uma experiência visual conectada à identidade e ao contexto da organização.",
      ],
      challenge: [
        "O projeto precisava explicar o funcionamento do programa de maneira simples, envolvente e coerente com o nome Canteiro de Ideias e com o slogan Onde ideias são semeadas.",
        "A experiência precisava ajudar o colaborador a perceber a ideia como algo que passa por etapas, recebe contribuições e amadurece até gerar resultados.",
      ],
      role: [
        "Atuei no desenvolvimento da experiência em Storyline, na criação integral da identidade visual e como suporte ao trabalho de design instrucional.",
      ],
      approach: [
        "A direção visual foi construída a partir da metáfora do cultivo: assim como um broto precisa ser semeado, alimentado e cuidado para crescer, uma ideia também passa por etapas e ganha forma.",
        "Formas orgânicas, elementos associados ao solo, crescimento e vegetação, além de uma paleta alinhada à organização, reforçaram essa narrativa.",
      ],
      solution: [
        "A experiência foi estruturada como uma jornada visual na qual o usuário conhece o programa, compreende como uma ideia é registrada e acompanha sua evolução dentro da organização.",
      ],
      outcome: [
        "O projeto resultou em uma experiência integrada ao programa e ao contexto da Cotrijal. O protótipo inicial foi aprovado na primeira apresentação e orientou a produção do restante da experiência.",
      ],
    },
    seo: {
      title:
        "Canteiro de Ideias — Storyline e Design de Aprendizagem | Jonatha Teixeira",
      description:
        "Estudo de caso de uma experiência interativa desenvolvida para o programa Canteiro de Ideias da Cotrijal, com identidade visual, Storyline e suporte em design instrucional.",
    },
  },
  {
    slug: "evoluir-cotrijal",
    area: areas.visual,
    title: "EvoluIR Cotrijal",
    client: "Cotrijal",
    subtitle:
      "Roteiro, narrativa, direção visual e edição desenvolvidos em uma semana para uma apresentação de alto impacto.",
    summary:
      "Vídeo de apresentação da plataforma de aprendizagem da Cotrijal, criado com linguagem de trailer para um grande evento.",
    cardSummary:
      "Vídeo de apresentação da plataforma de aprendizagem da Cotrijal, criado com linguagem de trailer.",
    featured: true,
    status: "completed",
    role: [
      "Editor de vídeo",
      "Designer de motion",
      "Narrativa visual",
      "Adaptação de roteiro",
    ],
    services: [
      "Narrativa audiovisual",
      "Adaptação de roteiro",
      "Edição de vídeo",
      "Direção visual",
      "Seleção de ativos",
      "Motion design",
    ],
    tools: ["Adobe After Effects", "Adobe Photoshop"],
    tags: ["Narrativa", "Edição de vídeo", "Motion design"],
    coverImage: "/images/projects/evoluir-cotrijal/cover.webp",
    media: [
      {
        type: "video",
        href: "https://youtu.be/7LTbuE3VbNM",
        videoId: "7LTbuE3VbNM",
        thumbnail: "/images/projects/evoluir-cotrijal/video-thumbnail.webp",
        alt: mediaAltPt.evoluir,
      },
    ],
    links: [
      {
        label: "Assistir ao vídeo",
        href: "https://youtu.be/7LTbuE3VbNM",
        type: "watch-video",
        external: true,
      },
    ],
    content: {
      overview: [
        "A Cotrijal precisava apresentar sua plataforma de aprendizagem, EvoluIR, durante um evento de grande porte.",
        "O vídeo deveria comunicar relevância, transmitir energia e criar expectativa, com uma linguagem próxima de trailer.",
      ],
      challenge: [
        "O prazo total era de aproximadamente uma semana, incluindo roteiro, narrativa, ativos, imagens, música, edição e finalização.",
        "Também era necessário preservar a coerência narrativa durante revisões internas.",
      ],
      role: [
        "Fui responsável pela adaptação e reescrita do roteiro, construção da narrativa, seleção de ativos, direção visual, edição, montagem e escolha das músicas.",
      ],
      approach: [
        "O texto inicial foi reorganizado para criar progressão dramática: contexto, transformação, apresentação da plataforma e fechamento de impacto.",
        "Durante as revisões, articulei a lógica narrativa para avaliar mudanças segundo impacto em ritmo, continuidade e experiência do público.",
      ],
      solution: [
        "O resultado foi um vídeo com aparência de trailer institucional, usando ritmo crescente, música, imagens, animações, textos e transições.",
      ],
      outcome: [
        "O vídeo foi aprovado pelo cliente na primeira versão, exigindo apenas pequenos ajustes pontuais antes da apresentação.",
      ],
    },
    seo: {
      title: "EvoluIR Cotrijal — Vídeo de Apresentação | Jonatha Teixeira",
      description:
        "Estudo de caso de vídeo institucional com narrativa, direção visual, edição e motion design para a plataforma EvoluIR Cotrijal.",
    },
  },
  {
    slug: "jonjobs-h2",
    area: areas.digital,
    title: "JonJobs H2",
    subtitle:
      "Um produto digital que transforma listas extensas e fragmentadas de vagas sazonais em um fluxo de candidatura mais claro e executável.",
    summary:
      "Plataforma para encontrar, filtrar e organizar candidaturas a vagas sazonais H-2B nos Estados Unidos.",
    cardSummary:
      "Plataforma para encontrar, filtrar e organizar candidaturas a vagas sazonais H-2B nos Estados Unidos.",
    featured: true,
    status: "active",
    role: [
      "Designer de produto",
      "Arquiteto de solução",
      "Designer UX/UI",
      "Construção assistida por IA",
      "Responsável pelo produto",
    ],
    services: [
      "Estratégia de produto",
      "Arquitetura de solução",
      "UX",
      "Design de UI",
      "Organização de dados",
      "Automação",
      "Monetização",
      "Implementação assistida por IA",
    ],
    tools: [
      "React",
      "Supabase",
      "Firebase",
      "Vercel",
      "GitHub",
      "Kiwify",
      "Gmail",
      "ChatGPT",
      "Codex",
    ],
    tags: ["Design de produto", "UX/UI", "Desenvolvimento com IA"],
    coverImage: "/images/projects/jonjobs-h2/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/jonjobs-h2/screen-filters.webp",
        alt: mediaAltPt.h2,
      },
      {
        type: "image",
        src: "/images/projects/jonjobs-h2/screen-jobs.webp",
        alt: "Tela de listagem de vagas do JonJobs H2.",
      },
      {
        type: "image",
        src: "/images/projects/jonjobs-h2/screen-resume-builder.webp",
        alt: "Tela do gerador de currículo do JonJobs H2.",
      },
    ],
    links: [
      {
        label: "Visitar produto",
        href: "https://www.jonjobsh2.com.br/",
        type: "visit-website",
        external: true,
      },
    ],
    content: {
      overview: [
        "Pessoas interessadas em vagas H-2B normalmente precisam pesquisar oportunidades em grandes listas, interpretar períodos sazonais, localizar contatos e organizar manualmente candidaturas.",
        "O JonJobs H2 centraliza esse processo em uma interface criada para quem deseja encontrar e se candidatar a vagas sazonais nos Estados Unidos.",
      ],
      challenge: [
        "A fonte oficial concentra milhares de oportunidades, mas a experiência de busca e organização não foi projetada para o fluxo específico de candidatos.",
        "Isso exige tempo, repetição e controle manual, especialmente ao consultar vagas de diferentes anos e temporadas.",
      ],
      role: [
        "Idealizei e arquitetei o produto, incluindo proposta de valor, estrutura, fluxos, regras, organização dos dados, UX, interface, funcionalidades, conteúdo e modelo de acesso.",
        "Utilizei ferramentas de inteligência artificial, incluindo ChatGPT e Codex, para transformar decisões de produto e arquitetura em uma aplicação funcional.",
      ],
      approach: [
        "O produto foi estruturado a partir do fluxo real de um candidato: localizar vagas, filtrar oportunidades, revisar informações, preparar currículo, enviar candidatura e registrar o que já foi feito.",
      ],
      solution: [
        "O dashboard reúne listas por temporada e ano, busca, filtros, registro de vagas utilizadas, fluxo de candidatura por e-mail, upload de currículo e gerador de currículo H-2B em inglês.",
      ],
      outcome: [
        "O produto está ativo e disponível publicamente, com modelo gratuito e pago, múltiplas listas de vagas, ferramentas de candidatura e geração de currículo.",
      ],
      note: [
        "Não há métricas comerciais ou depoimentos públicos apresentados neste estudo de caso.",
      ],
    },
    seo: {
      title: "JonJobs H2 — Produto Digital para Vagas H-2B | Jonatha Teixeira",
      description:
        "Estudo de caso de produto digital com UX/UI, arquitetura de solução e desenvolvimento assistido por IA para candidaturas H-2B.",
    },
  },
];

const remainingPt: Project[] = [
  {
    slug: "jornada-pos-venda-trilha-montagem",
    area: areas.instructional,
    title: "Jornada do Pós-venda — Trilha Montagem",
    client: "Todeschini",
    subtitle:
      "Uma direção visual criada sob prazo crítico e transformada em sistema para uma série de cursos do pós-venda.",
    summary:
      "Curso interativo para equipes de montagem, desenvolvido a partir de uma identidade visual criada e aprovada em cinco dias.",
    cardSummary:
      "Curso interativo para equipes de montagem, com identidade visual criada e aprovada em cinco dias.",
    featured: false,
    status: "completed",
    role: ["Desenvolvedor Storyline", "Designer visual", "Designer de ativos"],
    services: [
      "Desenvolvimento em Storyline",
      "Direção visual",
      "Sistema visual para cursos",
      "Design de interface",
      "Criação de ativos",
      "Prototipação",
    ],
    tools: ["Articulate Storyline 360", "Adobe Photoshop", "Adobe Illustrator"],
    tags: ["Storyline 360", "Sistema visual", "Prototipação rápida"],
    coverImage: "/images/projects/jornada-pos-venda-montagem/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/jornada-pos-venda-montagem/course-introduction.webp",
        alt: mediaAltPt.jornada,
      },
    ],
    links: [
      {
        label: "Abrir demonstração",
        href: "https://storyline-demos-jonatha-teixeira.netlify.app/#/player/01-Jornada-do-p%C3%B3s-venda-Trilha-Montagem-(Todeschini)",
        type: "course-demo",
        external: true,
      },
    ],
    content: {
      overview: [
        "Projeto de uma trilha de aprendizagem destinada às equipes responsáveis pela montagem de produtos Todeschini.",
      ],
      challenge: [
        "O cliente precisava aprovar rapidamente uma identidade visual para o protótipo inicial. Recebi o desafio com prazo de cinco dias e sem acesso direto ao briefing original.",
      ],
      role: [
        "Atuei como desenvolvedor Storyline e designer visual, com foco em transformar o material fornecido em uma experiência digital visualmente consistente e tecnicamente funcional.",
      ],
      approach: [
        "Tratei o protótipo como a base de um sistema visual reutilizável para diferentes cursos da trilha, alinhando marca, clareza de conteúdo e viabilidade de produção.",
      ],
      solution: [
        "O protótipo foi apresentado dentro do prazo e aprovado pelo cliente, passando a orientar layouts, navegação, recursos gráficos, interações e ativos dos demais cursos.",
      ],
      outcome: [
        "A aprovação recuperou o andamento do projeto e estabeleceu uma direção visual reutilizável para toda a série.",
      ],
      note: [
        "Este estudo de caso descreve desenvolvimento em Storyline, design visual, interface de curso e criação de ativos, sem apresentar Jonatha como designer instrucional principal.",
      ],
    },
    seo: {
      title:
        "Jornada do Pós-venda — Storyline e Sistema Visual | Jonatha Teixeira",
      description:
        "Estudo de caso de curso interativo em Storyline para Todeschini, com direção visual e sistema de interface para trilha de pós-venda.",
    },
  },
  {
    slug: "mini-miv-classic",
    area: areas.visual,
    title: "Mini MIV Classic",
    client: "Classic Administrações e Participações Ltda.",
    subtitle:
      "Um símbolo arquitetônico construído a partir das iniciais da marca e de uma trajetória visual ascendente.",
    summary:
      "Identidade visual criada para representar solidez, crescimento e presença corporativa, acompanhada por diretrizes essenciais de aplicação.",
    cardSummary:
      "Identidade visual para representar solidez, crescimento e presença corporativa, com diretrizes essenciais.",
    featured: false,
    status: "completed",
    role: ["Designer de marca", "Designer visual", "Designer de identidade"],
    services: [
      "Conceito de marca",
      "Design de logotipo",
      "Sistema visual",
      "Paleta cromática",
      "Tipografia",
      "Diretrizes essenciais",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    tags: ["Identidade visual", "Design de logo", "Diretrizes de marca"],
    coverImage: "/images/projects/mini-miv-classic/01.webp",
    media: [
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/02.webp",
        alt: mediaAltPt.classic,
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/03.webp",
        alt: "Prancha do Mini MIV Classic com construção e uso da marca.",
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/04.webp",
        alt: "Prancha do Mini MIV Classic com diretrizes visuais.",
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/05.webp",
        alt: "Prancha do Mini MIV Classic com aplicações da identidade.",
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/06.webp",
        alt: "Prancha do Mini MIV Classic com sistema visual.",
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/07.webp",
        alt: "Prancha do Mini MIV Classic com variações da marca.",
      },
      {
        type: "gallery",
        src: "/images/projects/mini-miv-classic/08.webp",
        alt: "Prancha final do Mini MIV Classic.",
      },
    ],
    content: {
      overview: [
        "A Classic precisava de uma identidade visual capaz de transmitir presença corporativa sólida e contemporânea.",
        "O escopo era objetivo: desenvolver a marca e organizar as principais regras para aplicação consistente.",
      ],
      challenge: [
        "O projeto partiu de poucas informações iniciais e precisava transformar uma solicitação ampla por uma logo em uma solução com conceito, coerência e regras mínimas de uso.",
      ],
      role: [
        "Fui responsável pela criação do conceito, desenho do símbolo, composição da assinatura visual, definição cromática, seleção tipográfica e organização das diretrizes essenciais.",
      ],
      approach: [
        "O símbolo foi construído a partir de duas letras S presentes no nome Classic, organizadas verticalmente para sugerir edifícios, estrutura, administração e patrimônio.",
      ],
      solution: [
        "A entrega foi organizada em um Mini MIV com assinatura principal, conceito, paleta, tipografia, área de proteção, aplicações básicas e orientações essenciais.",
      ],
      outcome: [
        "A entrega transformou uma demanda inicial pouco estruturada em uma identidade com conceito definido e regras práticas de aplicação.",
      ],
    },
    seo: {
      title: "Mini MIV Classic — Identidade Visual | Jonatha Teixeira",
      description:
        "Estudo de caso de identidade visual e diretrizes essenciais para Classic Administrações e Participações.",
    },
  },
  {
    slug: "jonjobs-canada",
    area: areas.digital,
    title: "JonJobs Canada",
    subtitle:
      "Busca de vagas, sinais de elegibilidade internacional e preparação de currículo em um único produto.",
    summary:
      "Ferramenta de busca de empregos no Canadá com filtros para candidatos internacionais e gerador de currículo otimizado para ATS.",
    cardSummary:
      "Busca de empregos no Canadá com filtros para candidatos internacionais e gerador de currículo ATS.",
    featured: false,
    status: "active",
    role: [
      "Designer de produto",
      "Designer UX/UI",
      "Arquiteto de solução",
      "Construção assistida por IA",
      "Estrategista de conteúdo",
    ],
    services: [
      "Estratégia de produto",
      "Pesquisa de requisitos",
      "UX",
      "Design de UI",
      "Filtros e taxonomia",
      "Gerador de currículo",
      "Internacionalização",
      "Implementação assistida por IA",
    ],
    tools: [
      "React",
      "Vite",
      "JavaScript",
      "CSS",
      "i18next",
      "Upstash Redis",
      "PDF.js",
      "Vercel",
      "ChatGPT",
      "Codex",
    ],
    tags: ["Busca de emprego", "Currículo ATS", "UX/UI"],
    coverImage: "/images/projects/jonjobs-canada/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/jonjobs-canada/resume-builder.webp",
        alt: "Tela do gerador de currículo ATS do JonJobs Canada.",
      },
      {
        type: "image",
        src: "/images/projects/jonjobs-canada/blog.webp",
        alt: "Página de blog do JonJobs Canada.",
      },
    ],
    links: [
      {
        label: "Visitar produto",
        href: "https://www.jonjobscanada.com/",
        type: "visit-website",
        external: true,
      },
    ],
    content: {
      overview: [
        "Candidatos internacionais que procuram oportunidades no Canadá precisam interpretar informações como LMIA, NOC, província, contrato e abertura para pessoas fora do país.",
      ],
      challenge: [
        "Plataformas generalistas não priorizam necessariamente os sinais mais relevantes para candidatos internacionais e muitos usuários também precisam adaptar o currículo aos padrões canadenses.",
      ],
      role: [
        "Idealizei a proposta do produto, defini experiência, filtros, arquitetura das páginas, direção visual, conteúdo e ferramentas de apoio ao candidato.",
      ],
      approach: [
        "O produto foi estruturado em duas necessidades: encontrar oportunidades mais relevantes e preparar uma candidatura mais adequada.",
      ],
      solution: [
        "A busca destaca província, NOC, recência, LMIA e abertura internacional; o gerador orienta a criação de currículo compatível com ATS e exportação em PDF.",
      ],
      outcome: [
        "A aplicação está ativa e disponível publicamente, sem métricas de usuários, candidaturas ou contratações apresentadas.",
      ],
    },
    seo: {
      title:
        "JonJobs Canada — Produto Digital para Busca de Empregos | Jonatha Teixeira",
      description:
        "Estudo de caso de produto digital com UX/UI, filtros para candidatos internacionais e gerador de currículo ATS.",
    },
  },
  {
    slug: "diversidade-cotrijal",
    area: areas.instructional,
    title: "Diversidade",
    client: "Cotrijal",
    subtitle:
      "Uma experiência gamificada criada dentro das limitações técnicas do Genially.",
    summary:
      "Curso gamificado sobre diversidade no ambiente corporativo, desenvolvido no Genially com linguagem visual inspirada em jogos mobile.",
    cardSummary:
      "Curso gamificado sobre diversidade, desenvolvido no Genially com linguagem inspirada em jogos mobile.",
    featured: false,
    status: "completed",
    role: [
      "Desenvolvedor Genially",
      "Suporte em Design Instrucional",
      "Designer visual",
    ],
    services: [
      "Desenvolvimento no Genially",
      "Gamificação",
      "Design visual",
      "Criação de ativos",
      "Adaptação instrucional",
      "Design de interação",
    ],
    tools: ["Genially", "Adobe Photoshop", "Adobe Illustrator"],
    tags: ["Genially", "Gamificação", "Design instrucional"],
    coverImage: "/images/projects/diversidade-cotrijal/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/diversidade-cotrijal/course-introduction.webp",
        alt: mediaAltPt.diversidade,
      },
    ],
    links: [
      {
        label: "Abrir demonstração",
        href: "https://storyline-demos-jonatha-teixeira.netlify.app/#/player-g/Diversidade-(Cotrijal)",
        type: "course-demo",
        external: true,
      },
    ],
    content: {
      overview: [
        "O projeto abordou diversidade no ambiente corporativo por meio de uma experiência mais participativa do que um curso linear convencional.",
      ],
      challenge: [
        "O curso precisava transmitir sensação de jogo, mas seria desenvolvido no Genially, com limitações de lógica, controle e personalização.",
      ],
      role: [
        "Atuei como desenvolvedor no Genially e como suporte de Design Instrucional, adaptando propostas de conteúdo e interação aos limites técnicos da plataforma.",
      ],
      approach: [
        "A experiência foi inspirada em jogos mobile, com etapas reconhecíveis, feedback, pontuação e sensação de avanço.",
      ],
      solution: [
        "O curso foi estruturado como uma jornada gamificada com personagens, telas de progressão, estímulos sonoros, feedback visual e linguagem próxima de jogos digitais acessíveis.",
      ],
      outcome: [
        "A solução demonstrou que era possível construir uma experiência coerente e envolvente mesmo dentro das limitações do Genially.",
      ],
    },
    seo: {
      title: "Diversidade Cotrijal — Genially e Gamificação | Jonatha Teixeira",
      description:
        "Estudo de caso de curso gamificado sobre diversidade desenvolvido no Genially com suporte instrucional e design visual.",
    },
  },
  {
    slug: "transformacao-experiencia-cliente-cc",
    area: areas.visual,
    title: "Transformação e Experiência do Cliente",
    client: "C&C",
    subtitle:
      "Uma narrativa institucional construída sem briefing formal, a partir da leitura estratégica do material fornecido.",
    summary:
      "Vídeo institucional criado a partir de um texto-base, transformando palavras-chave e informações dispersas em uma narrativa visual coerente.",
    cardSummary:
      "Vídeo institucional que transforma texto-base e informações dispersas em narrativa visual coerente.",
    featured: false,
    status: "completed",
    role: [
      "Editor de vídeo",
      "Narrativa visual",
      "Adaptação de roteiro",
      "Motion design",
    ],
    services: [
      "Adaptação de conteúdo",
      "Narrativa audiovisual",
      "Direção visual",
      "Edição",
      "Seleção de imagens",
      "Motion design",
    ],
    tools: ["Adobe After Effects", "Adobe Photoshop"],
    tags: ["Vídeo institucional", "Narrativa visual", "Edição de vídeo"],
    coverImage:
      "/images/projects/transformacao-experiencia-cliente-cc/cover.webp",
    media: [
      {
        type: "video",
        href: "https://youtu.be/JHFsD6k5rcc",
        videoId: "JHFsD6k5rcc",
        thumbnail:
          "/images/projects/transformacao-experiencia-cliente-cc/video-thumbnail.webp",
        alt: mediaAltPt.cc,
      },
    ],
    links: [
      {
        label: "Assistir ao vídeo",
        href: "https://youtu.be/JHFsD6k5rcc",
        type: "watch-video",
        external: true,
      },
    ],
    content: {
      overview: [
        "O projeto apresentava mudanças realizadas pela C&C, aspectos da experiência do cliente e momentos de um encontro promovido pela organização.",
      ],
      challenge: [
        "O cliente não disponibilizou briefing completo, e não havia direção clara para linguagem, ritmo, estética ou estrutura narrativa.",
      ],
      role: [
        "Atuei na adaptação do texto, estruturação da narrativa, direção visual, seleção de imagens, composição das cenas, edição e finalização.",
      ],
      approach: [
        "Identifiquei palavras e ideias recorrentes relacionadas a transformação, pessoas, experiência, colaboração e evolução, usando esses elementos como eixo narrativo.",
      ],
      solution: [
        "O vídeo combinou imagens, textos, música e elementos gráficos para representar a transformação apresentada pelo cliente.",
      ],
      outcome: [
        "O projeto transformou um conteúdo inicialmente textual e pouco direcionado em uma comunicação audiovisual estruturada.",
      ],
    },
    seo: {
      title:
        "Transformação e Experiência do Cliente — Vídeo Institucional | Jonatha Teixeira",
      description:
        "Estudo de caso de vídeo institucional para C&C com narrativa audiovisual, direção visual e edição.",
    },
  },
  {
    slug: "discerenow",
    area: areas.digital,
    title: "DiscereNow",
    subtitle:
      "Um add-in para Word e uma aplicação Studio projetados para simplificar a produção de cursos digitais.",
    summary:
      "Pipeline de produção que transforma documentos Word estruturados em cursos publicáveis em SCORM ou Web.",
    cardSummary:
      "Pipeline que transforma documentos Word estruturados em cursos publicáveis em SCORM ou Web.",
    featured: false,
    status: "beta",
    role: [
      "Designer de produto",
      "Designer de tecnologia educacional",
      "Arquiteto de solução",
      "Designer UX/UI",
      "Construção assistida por IA",
    ],
    services: [
      "Estratégia de produto",
      "Tecnologia educacional",
      "Arquitetura de solução",
      "UX",
      "Design de UI",
      "Modelagem de conteúdo",
      "Fluxo Word para SCORM",
      "Implementação assistida por IA",
    ],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Microsoft Word Add-in",
      "Vercel",
      "GitHub",
      "ChatGPT",
      "Codex",
    ],
    tags: ["Tecnologia educacional", "Next.js", "SCORM"],
    coverImage: "/images/projects/discerenow/cover.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/discerenow/word-addin.webp",
        alt: "Tela do add-in do DiscereNow para Microsoft Word.",
      },
      {
        type: "image",
        src: "/images/projects/discerenow/studio-home.webp",
        alt: "Página principal do DiscereNow Studio.",
      },
      {
        type: "image",
        src: "/images/projects/discerenow/exported-course.webp",
        alt: "Curso exportado pelo DiscereNow.",
      },
    ],
    links: [
      {
        label: "Visitar produto",
        href: "https://discerenow.vercel.app/",
        type: "visit-website",
        external: true,
      },
    ],
    content: {
      overview: [
        "A produção de cursos de e-learning frequentemente começa em documentos de texto, roteiros e storyboards que precisam ser reinterpretados manualmente no desenvolvimento.",
      ],
      challenge: [
        "Equipes precisam padronizar conteúdos e transformá-los em experiências digitais publicáveis sem perder estrutura entre roteiro e produção.",
      ],
      role: [
        "Idealizei o produto, defini o fluxo entre Word e Studio, tipos de blocos, regras de transformação, interface e proposta de exportação.",
      ],
      approach: [
        "O DiscereNow foi dividido em Template Builder para Word e DiscereNow Studio, conectando documento estruturado, revisão, temas e exportação.",
      ],
      solution: [
        "O produto cria um pipeline que começa em uma ferramenta familiar e termina em um pacote digital publicável em SCORM ou Web.",
      ],
      outcome: [
        "O site, o Template Builder e a proposta do Studio foram desenvolvidos como um produto em evolução. O Studio deve ser identificado como beta.",
      ],
    },
    seo: {
      title: "DiscereNow — Tecnologia Educacional e SCORM | Jonatha Teixeira",
      description:
        "Estudo de caso de produto digital para transformar documentos Word estruturados em cursos SCORM ou Web.",
    },
  },
  {
    slug: "selected-social-media-work",
    area: areas.visual,
    title: "Trabalhos selecionados para redes sociais",
    subtitle:
      "Seis peças, diferentes identidades e um mesmo princípio: adaptar a comunicação ao contexto de cada marca.",
    summary:
      "Seleção de peças criadas para diferentes marcas, objetivos e públicos, reunidas para demonstrar variedade visual e capacidade de adaptação.",
    cardSummary:
      "Seleção de peças criadas para diferentes marcas, objetivos e públicos, demonstrando variedade visual.",
    featured: false,
    status: "completed",
    role: ["Designer visual", "Designer gráfico", "Editor de imagem"],
    services: [
      "Design para redes sociais",
      "Composição visual",
      "Hierarquia",
      "Tratamento de imagem",
      "Adaptação de identidade",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    tags: ["Redes sociais", "Design gráfico", "Comunicação visual"],
    coverImage: "/images/projects/selected-social-media-work/cover.webp",
    media: [
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/01.webp",
        alt: "Peça promocional para redes sociais com composição de produto e chamada principal.",
      },
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/02.webp",
        alt: "Arte institucional para redes sociais com fotografia tratada e hierarquia tipográfica.",
      },
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/03.webp",
        alt: "Peça de divulgação digital com contraste cromático e layout editorial.",
      },
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/04.webp",
        alt: "Arte para campanha em redes sociais com imagem de destaque e texto curto.",
      },
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/05.webp",
        alt: "Peça visual com tratamento de imagem e composição orientada à leitura rápida.",
      },
      {
        type: "carousel",
        src: "/images/projects/selected-social-media-work/06.webp",
        alt: "Layout para redes sociais com identidade adaptada ao contexto da marca.",
      },
    ],
    content: {
      overview: [
        "Esta seleção reúne seis peças desenvolvidas para diferentes marcas e necessidades de comunicação em redes sociais.",
      ],
      challenge: [
        "Trabalhos para redes sociais precisam comunicar rapidamente, respeitar identidades existentes e funcionar em ambientes com grande competição visual.",
      ],
      role: [
        "Atuei na composição visual, hierarquia da informação, tratamento e seleção de imagens, adaptação de identidades e preparação das peças para publicação digital.",
      ],
      approach: [
        "Cada peça foi tratada a partir do contexto da marca, da mensagem principal e do canal em que seria publicada.",
      ],
      solution: [
        "O estudo de caso é apresentado como uma seleção visual, sem criar histórias específicas ou responsabilidades não confirmadas para cada peça.",
      ],
      outcome: [
        "O conjunto demonstra flexibilidade visual e capacidade de trabalhar com diferentes linguagens, mantendo clareza e intenção em cada composição.",
      ],
    },
    seo: {
      title:
        "Trabalhos Selecionados para Redes Sociais — Design Visual | Jonatha Teixeira",
      description:
        "Seleção de peças para redes sociais com composição visual, hierarquia, tratamento de imagem e adaptação de identidade.",
    },
  },
];

const businessAnalysisPerspectivesPt: Record<string, string> = {
  discerenow: "Este projeto explora uma oportunidade de melhoria na produção de aprendizagem digital: reduzir a reinterpretação manual de documentos Word estruturados. Minha contribuição conecta definição de produto, regras de transformação de conteúdo, desenho de solução e um fluxo proposto de Word para SCORM/Web. O produto permanece em desenvolvimento.",
  "jonjobs-h2": "Este produto demonstra como traduzo um problema dos usuários em uma solução digital, estruturo a jornada de candidatura e aprimoro o produto a partir de feedback e comportamento observado. Combina definição de requisitos, experiência do usuário e melhoria contínua do produto.",
  "ai-at-work-think-before-you-prompt": "Esta experiência de aprendizagem demonstra como questões técnicas e organizacionais podem ser traduzidas em orientações acessíveis para o uso responsável de tecnologia. O foco está na comunicação, na tomada de decisão prática e na capacitação dos usuários.",
  "canteiro-de-ideias": "Este projeto demonstra como comunicação e aprendizagem podem apoiar uma iniciativa organizacional, tornando seu propósito e o processo de participação mais claros para os colaboradores.",
};

export const projectsPtAll = [...projectsPt, ...remainingPt].map((project) => ({
  ...project,
  relevanceToBusinessAnalysis: businessAnalysisPerspectivesPt[project.slug],
}));

const roleTranslations: Record<string, string> = {
  "Pesquisa de domínio": "Domain research",
  "Análise de requisitos": "Requirements analysis",
  "Desenho de soluções": "Solution design",
  "Design de interface": "Interface design",
  "Desenvolvimento da solução": "Solution development",
  "Desenvolvedor Storyline": "Storyline Developer",
  "Designer Visual": "Visual Designer",
  "Designer visual": "Visual Designer",
  "Designer de produto": "Product Designer",
  "Designer UX/UI": "UX/UI Designer",
  "Suporte em Design Instrucional": "Instructional Design Support",
  "Suporte em design instrucional": "Instructional Design Support",
  "Editor de vídeo": "Video Editor",
  "Designer de motion": "Motion Designer",
  "Narrativa visual": "Visual Storyteller",
  "Adaptação de roteiro": "Script Adaptation",
  "Arquiteto de solução": "Solution Architect",
  "Construção assistida por IA": "AI-assisted Builder",
  "Responsável pelo produto": "Product Owner",
  "Designer de assets": "Asset Designer",
  "Designer de ativos": "Asset Designer",
  "Designer de marca": "Brand Designer",
  "Designer de identidade": "Identity Designer",
  "Estrategista de conteúdo": "Content Strategist",
  "Desenvolvedor Genially": "Genially Developer",
  "Designer de tecnologia educacional": "Learning Technology Designer",
  "Designer gráfico": "Graphic Designer",
  "Editor de imagem": "Image Editor",
};

const serviceTranslations: Record<string, string> = {
  "Pesquisa de negócio": "Business research",
  "Regras de negócio": "Business rules",
  "Arquitetura da informação": "Information architecture",
  "Experiência do usuário": "User experience",
  "Melhoria de processos": "Process improvement",
  "Desenvolvimento em Storyline": "Storyline development",
  "Identidade visual": "Visual identity",
  "Design de interface": "Interface design",
  "Criação de assets": "Asset creation",
  "Criação de ativos": "Asset creation",
  "Adaptação de conteúdo": "Content adaptation",
  "Suporte instrucional": "Instructional support",
  "Adaptação de roteiro": "Script adaptation",
  "Edição de vídeo": "Video editing",
  "Direção visual": "Visual direction",
  "Seleção de assets": "Asset selection",
  "Seleção de ativos": "Asset selection",
  "Narrativa audiovisual": "Audiovisual storytelling",
  "Estratégia de produto": "Product strategy",
  "Arquitetura de solução": "Solution architecture",
  "Organização de dados": "Data organization",
  Automação: "Automation",
  Monetização: "Monetization",
  "Implementação assistida por IA": "AI-assisted implementation",
  "Sistema visual para cursos": "Visual system for courses",
  "Conceito de marca": "Brand concept",
  "Design de logotipo": "Logo design",
  "Sistema visual": "Visual system",
  "Paleta cromática": "Color palette",
  Tipografia: "Typography",
  "Diretrizes essenciais": "Essential guidelines",
  "Pesquisa de requisitos": "Requirements research",
  "Filtros e taxonomia": "Filters and taxonomy",
  "Gerador de currículo": "Resume builder",
  Internacionalização: "Internationalization",
  "Desenvolvimento no Genially": "Genially development",
  Gamificação: "Gamification",
  "Design visual": "Visual design",
  "Design de UI": "UI Design",
  "Design de interação": "Interaction design",
  "Storytelling audiovisual": "Audiovisual storytelling",
  "Seleção de imagens": "Image selection",
  "Learning technology": "Learning technology",
  "Tecnologia educacional": "Learning technology",
  "Modelagem de conteúdo": "Content modeling",
  "Fluxo Word para SCORM": "Word-to-SCORM workflow",
  "Design para redes sociais": "Social media design",
  "Composição visual": "Visual composition",
  Hierarquia: "Hierarchy",
  "Tratamento de imagem": "Image treatment",
  "Adaptação de identidade": "Identity adaptation",
};

const tagTranslations: Record<string, string> = {
  "Business Analysis": "Business Analysis",
  "Product Development": "Product Development",
  "UX Design": "UX Design",
  "Process Improvement": "Process Improvement",
  "Identidade visual": "Visual identity",
  "Experiência de aprendizagem": "Learning experience",
  "Edição de vídeo": "Video editing",
  Narrativa: "Storytelling",
  "Design de produto": "Product design",
  "Desenvolvimento com IA": "AI-assisted development",
  "Sistema visual": "Visual system",
  "Prototipação rápida": "Rapid prototyping",
  "Design de logo": "Logo design",
  "Diretrizes de marca": "Brand guidelines",
  "Busca de emprego": "Job search",
  "Currículo ATS": "ATS resume",
  Gamificação: "Gamification",
  "Design instrucional": "Instructional design",
  "Vídeo institucional": "Institutional video",
  "Narrativa visual": "Visual storytelling",
  "Tecnologia educacional": "Learning technology",
  "Redes sociais": "Social media",
  "Design gráfico": "Graphic design",
  "Comunicação visual": "Visual communication",
};

export const projectsEn: Project[] = projectsPtAll.map((project) => ({
  ...project,
  title:
    project.slug === "selected-social-media-work"
      ? "Selected Social Media Work"
      : project.slug === "irish-cv-builder"
        ? "Irish CV Builder"
        : project.title,
  area: project.area,
  subtitle: translateSubtitle(project.slug, project.subtitle ?? ""),
  summary: translateSummary(project.slug, project.summary),
  cardSummary: translateCard(
    project.slug,
    project.cardSummary ?? project.summary,
  ),
  role: translateList(project.role, roleTranslations),
  services: project.services
    ? translateList(project.services, serviceTranslations)
    : undefined,
  tags: project.tags ? translateList(project.tags, tagTranslations) : undefined,
  links: project.links?.map((link) => ({
    ...link,
    label:
      link.type === "course-demo"
        ? "Open interactive demo"
        : link.type === "watch-video"
          ? "Watch video"
          : "Visit live product",
  })),
  media: project.media?.map((item) => ({
    ...item,
    alt: translateAlt(project.slug, item.alt),
  })),
  content: translateContent(project.slug),
  relevanceToBusinessAnalysis: translateBusinessAnalysisPerspective(project.slug),
  seo: {
    title: project.slug === "irish-cv-builder" ? "Irish CV Builder | Business Analysis and Solution Design | Jonatha Teixeira" : `${project.title} — Case Study | Jonatha Teixeira`,
    description: translateCard(
      project.slug,
      project.cardSummary ?? project.summary,
    ),
  },
}));

export const projectsEs: Project[] = projectsEn.map((project) =>
  project.slug === "irish-cv-builder"
    ? {
        ...project,
        title: "Irish CV Builder — Generador de currículos para Irlanda",
        subtitle: "De la investigación sobre selección de personal al diseño de una solución digital guiada",
        summary: "Investigación de prácticas de selección en Irlanda y transformación de recomendaciones dispersas en requisitos, reglas de negocio y un asistente adaptativo para crear currículos en inglés, con especial atención a la compatibilidad con ATS y la legibilidad para los reclutadores.",
        cardSummary: "Investigación de prácticas de selección en Irlanda y transformación de recomendaciones dispersas en requisitos, reglas de negocio y un asistente adaptativo para crear currículos en inglés, con especial atención a la compatibilidad con ATS y la legibilidad para los reclutadores.",
        role: ["Investigación del dominio", "Análisis de requisitos", "Diseño de soluciones", "Diseño de interfaz", "Desarrollo de la solución"],
        services: ["Investigación de negocio", "Análisis de requisitos", "Reglas de negocio", "Arquitectura de la información", "Experiencia de usuario", "Mejora de procesos"],
        tags: ["Análisis de negocio", "Desarrollo de productos", "Diseño UX", "Mejora de procesos"],
        media: [{ type: "image", src: "/images/projects/irish-cv-builder.webp", alt: "Interfaz de Irish CV Builder, herramienta guiada para crear currículos destinados al mercado laboral irlandés." }],
        content: {
          overview: ["Irish CV Builder es una herramienta independiente desarrollada como parte de Plano Irlanda, un proyecto destinado a orientar a personas interesadas en trabajar y vivir en el país. La iniciativa surgió de la necesidad de comprender las particularidades del mercado laboral irlandés y facilitar la elaboración de currículos adecuados a ese contexto."],
          challenge: ["Los candidatos internacionales deben interpretar recomendaciones de selección procedentes de distintas fuentes, identificar la información relevante para el puesto y comprender cómo presentarla adecuadamente. Las plantillas genéricas no siempre contemplan las diferencias entre perfiles profesionales, la necesidad de adaptar el contenido a una oferta concreta ni los requisitos de legibilidad para sistemas automatizados de selección y reclutadores."],
          role: ["Investigué en distintas fuentes las prácticas de elaboración de currículos para el mercado laboral irlandés. Consolidé las recomendaciones, identifiqué patrones recurrentes y transformé ese conocimiento en requisitos funcionales, reglas de introducción de datos, criterios de presentación y orientaciones contextuales. El análisis tuvo en cuenta la relevancia de la información para el puesto, la organización del contenido, la claridad del lenguaje y la reducción de datos personales innecesarios."],
          approach: ["Diseñé un asistente adaptativo que guía al usuario desde la definición del puesto deseado hasta la revisión del currículo y la carta de presentación. El flujo incluye datos personales, perfil profesional, competencias, experiencia laboral, formación, certificaciones e información adicional. Las reglas de negocio distinguen entre candidaturas a puestos operativos o de nivel inicial y candidaturas a puestos profesionales cualificados, adaptando los campos y las orientaciones a la finalidad del documento."],
          solution: ["La interfaz en portugués de Brasil facilita la introducción de datos, mientras que los documentos se estructuran en inglés. La solución prioriza el contenido relevante, una jerarquía textual clara y un formato A4 sencillo, con el objetivo de facilitar tanto la lectura automatizada mediante ATS como la evaluación humana. También incluye orientaciones para evitar la incorporación de información ficticia, como direcciones o cualificaciones inexistentes."],
          outcome: ["El proyecto convierte la investigación del dominio en una herramienta práctica y reutilizable. En lugar de exigir que cada candidato interprete todas las recomendaciones por separado, la solución incorpora estas orientaciones directamente al flujo de introducción de datos y proporciona una estructura coherente para preparar documentos de candidatura. La compatibilidad con ATS es un objetivo de diseño, no una garantía de superar filtros o de obtener una determinada clasificación en los procesos de selección."],
        },
        relevanceToBusinessAnalysis: "Este proyecto demuestra investigación del dominio, análisis de requisitos, definición de reglas de negocio, diseño de soluciones y mejora de procesos aplicados a una herramienta digital guiada.",
        seo: { title: "Irish CV Builder | Análisis de negocio y diseño de soluciones | Jonatha Teixeira", description: "Caso de análisis de negocio sobre investigación de selección en Irlanda, análisis de requisitos y diseño de un generador guiado de currículos con enfoque en ATS y legibilidad." },
      }
    : project,
);

function translateBusinessAnalysisPerspective(slug: string) {
  const perspectives: Record<string, string> = {
    "irish-cv-builder": "This project demonstrates domain research, requirements analysis, business rule definition, solution design and process improvement applied to a guided digital tool.",
    discerenow: "This project explores a process improvement opportunity in digital learning production: reducing the manual reinterpretation of structured Word documents. My contribution connects product definition, content transformation rules, solution design and a proposed Word-to-SCORM/Web workflow. The product remains in development.",
    "jonjobs-h2": "This product illustrates how I translate a user problem into a digital solution, structure the application journey and refine the product through feedback and observed behaviour. It combines requirements definition, user experience and ongoing product improvement.",
    "ai-at-work-think-before-you-prompt": "This learning experience demonstrates how technical and organisational concerns can be translated into accessible guidance for responsible technology use. The emphasis is on communication, practical decision-making and user enablement.",
    "canteiro-de-ideias": "This project demonstrates how communication and learning can support an organisational initiative by making its purpose and participation process clearer to employees.",
  };
  return perspectives[slug];
}

function translateList(
  items: string[],
  translations: Record<string, string>,
): string[];
function translateList(
  items: string,
  translations: Record<string, string>,
): string;
function translateList(
  items: string | string[],
  translations: Record<string, string>,
): string | string[];
function translateList(
  items: string | string[],
  translations: Record<string, string>,
) {
  return Array.isArray(items)
    ? items.map((item) => translations[item] ?? item)
    : (translations[items] ?? items);
}

function translateSubtitle(slug: string, fallback: string) {
  const subtitles: Record<string, string> = {
    "irish-cv-builder": "From recruitment research to a guided digital solution",
    "ai-at-work-think-before-you-prompt":
      "An interactive corporate microlearning experience about using generative AI responsibly at work.",
    "canteiro-de-ideias":
      "A learning experience built around the metaphor of ideas being planted, nurtured and transformed into results.",
    "evoluir-cotrijal":
      "Script, storytelling, visual direction and editing developed in one week for a high-impact presentation.",
    "jonjobs-h2":
      "A digital product that turns extensive and fragmented seasonal job lists into a clearer application workflow.",
    "jornada-pos-venda-trilha-montagem":
      "A visual direction created under a critical deadline and transformed into a system for a post-sale course series.",
    "mini-miv-classic":
      "An architectural symbol built from the brand initials and an ascending visual trajectory.",
    "jonjobs-canada":
      "Job search, international eligibility signals and resume preparation in one product.",
    "diversidade-cotrijal":
      "A gamified experience created within Genially's technical constraints.",
    "transformacao-experiencia-cliente-cc":
      "An institutional narrative built without a formal brief, based on a strategic reading of the supplied material.",
    discerenow:
      "A Word add-in and Studio application designed to simplify digital course production.",
    "selected-social-media-work":
      "Six pieces, different identities and one principle: adapt communication to each brand context.",
  };
  return subtitles[slug] ?? fallback;
}

function translateSummary(slug: string, fallback: string) {
  const summaries: Record<string, string> = {
    "irish-cv-builder": "Research into Irish recruitment practices translated into requirements, business rules and an adaptive wizard for creating English-language CVs, with a focus on ATS compatibility and readability for recruiters.",
    "ai-at-work-think-before-you-prompt":
      "Risks of sharing sensitive information with generative AI tools.",
    "canteiro-de-ideias":
      "Interactive experience created to present an internal innovation program and encourage employees to develop and share ideas.",
    "evoluir-cotrijal":
      "Presentation video for Cotrijal's learning platform, created with a trailer-like language for a large event.",
    "jonjobs-h2":
      "Platform to find, filter and organize applications for H-2B seasonal jobs in the United States.",
    "jornada-pos-venda-trilha-montagem":
      "Interactive course for assembly teams, developed from a visual identity created and approved in five days.",
    "mini-miv-classic":
      "Visual identity created to convey solidity, growth and corporate presence, supported by essential application guidelines.",
    "jonjobs-canada":
      "Job search tool for Canada with filters for international candidates and an ATS-friendly resume builder.",
    "diversidade-cotrijal":
      "Gamified course about diversity in the corporate environment, developed in Genially with a mobile-game-inspired visual language.",
    "transformacao-experiencia-cliente-cc":
      "Institutional video created from a base text, turning keywords and dispersed information into a coherent visual narrative.",
    discerenow:
      "Production pipeline that transforms structured Word documents into courses publishable as SCORM or Web.",
    "selected-social-media-work":
      "Selection of pieces created for different brands, goals and audiences, showing visual variety and adaptability.",
  };
  return summaries[slug] ?? fallback;
}

function translateCard(slug: string, fallback: string) {
  return translateSummary(slug, fallback);
}

function translateAlt(slug: string, fallback: string) {
  const alts: Record<string, string> = {
    "irish-cv-builder": "Irish CV Builder interface, a guided tool for creating CVs for the Irish labour market.",
    "canteiro-de-ideias": mediaAltEn.canteiro,
    "evoluir-cotrijal": mediaAltEn.evoluir,
    "jonjobs-h2": mediaAltEn.h2,
    "jornada-pos-venda-trilha-montagem": mediaAltEn.jornada,
    "mini-miv-classic": mediaAltEn.classic,
    "jonjobs-canada": mediaAltEn.canada,
    "diversidade-cotrijal": mediaAltEn.diversidade,
    "transformacao-experiencia-cliente-cc": mediaAltEn.cc,
    discerenow: mediaAltEn.discere,
    "selected-social-media-work": mediaAltEn.social,
  };
  return alts[slug] ?? fallback;
}

function translateContent(slug: string): Project["content"] {
  const source = projectsPtAll.find((project) => project.slug === slug);
  if (slug === "irish-cv-builder") {
    return {
      overview: ["Irish CV Builder is an independent tool developed as part of Plano Irlanda, a project designed to support people interested in working and living in Ireland. It originated from the need to understand the characteristics of the Irish labour market and help candidates prepare CVs suited to that context."],
      challenge: ["International candidates must interpret recruitment guidance from multiple sources, identify information relevant to their target role and understand how to present it effectively. Generic templates do not always account for differences between candidate profiles, the need to tailor content to a specific opportunity, or readability requirements for automated screening systems and recruiters."],
      role: ["I researched CV-writing practices for the Irish labour market across multiple sources. I consolidated the guidance, identified recurring patterns and translated this knowledge into functional requirements, input rules, presentation criteria and contextual guidance. The analysis considered relevance to the target role, content organisation, clarity of language and the reduction of unnecessary personal information."],
      approach: ["I designed an adaptive wizard that guides users from defining their target role through to reviewing their CV and cover letter. The workflow covers personal details, professional profile, key skills, work experience, education, certifications and additional information. Business rules distinguish between entry-level or operational applications and skilled professional applications, adapting fields and guidance to the purpose of the document."],
      solution: ["The Brazilian Portuguese interface supports data entry, while the documents are structured in English. The solution prioritises relevant content, a clear textual hierarchy and simple A4 formatting, designed to support both automated ATS parsing and human review. It also provides guidance against fabricating information, such as addresses or qualifications."],
      outcome: ["The project translates domain research into a practical, reusable tool. Rather than requiring each candidate to interpret all the guidance independently, the solution embeds these recommendations directly into the data-entry workflow, providing a consistent structure for preparing application documents. ATS compatibility is a design objective, not a guarantee of screening success or ranking in recruitment processes."],
    };
  }
  if (slug === "ai-at-work-think-before-you-prompt") {
    return {
      overview: [
        "I developed an interactive corporate microlearning experience focused on responsible generative AI use in the workplace. Through a realistic scenario, learners explore the risks of sharing confidential information with unauthorized AI tools and practice making safer decisions.",
      ],
      challenge: [
        "The challenge was to transform an information security topic into a short, engaging learning experience. I structured the course around an instructional video produced with Synthesia, followed by an interactive knowledge check with feedback and reinforcement cards. I was responsible for instructional design, scripting, storyboarding, video production, and interaction development.",
      ],
      solution: [
        "The course was built with DiscereNow, a custom authoring solution I developed, consisting of DiscereNow Add-in for Microsoft Word and DiscereNow Studio, which generates interactive Web and SCORM courses. The result is an approximately five-minute learning experience, supported by instructional and audiovisual scripts documenting the development process.",
      ],
      role: [],
      approach: [],
      outcome: [],
    };
  }
  const summary = translateSummary(slug, source?.summary ?? "");
  return {
    overview: [summary],
    challenge: [
      "The project required turning context, constraints and available material into a clear digital experience without overstating responsibilities or unconfirmed results.",
    ],
    role: [translateRole(slug)],
    approach: [
      "The work was structured around clarity, visual consistency, usability and the real constraints of the format, tool or product being developed.",
    ],
    solution: [
      "The final solution connected content, interface, visual direction and implementation decisions into a coherent experience.",
    ],
    outcome: [translateOutcome(slug)],
    note: source?.content?.note?.map(
      () =>
        "This case avoids unconfirmed metrics and describes only the responsibilities and results that can be stated accurately.",
    ),
  };
}

function translateRole(slug: string) {
  const roles: Record<string, string> = {
    "ai-at-work-think-before-you-prompt":
      "I led the instructional design, learning objectives, scripts, storyboard, Synthesia video composition, interactive activities, DiscereNow build, review and quality assurance.",
    "jonjobs-h2":
      "I defined the product strategy, solution architecture, UX/UI, content and requirements, using AI tools such as ChatGPT and Codex to support implementation.",
    "jonjobs-canada":
      "I defined the product proposal, experience, filters, page architecture, visual direction, content organization and AI-assisted implementation.",
    discerenow:
      "I defined the product, Word-to-Studio workflow, content blocks, interface and AI-assisted implementation for an evolving learning technology tool.",
    "jornada-pos-venda-trilha-montagem":
      "I worked on Storyline development, visual design, course interface design and asset creation, without being positioned as the lead Instructional Designer.",
    "diversidade-cotrijal":
      "I worked as a Genially Developer, Visual Designer and Instructional Design support, adapting content and interactions to the platform constraints.",
  };
  return (
    roles[slug] ??
    "I contributed through visual design, experience design, production and implementation decisions aligned with the project scope."
  );
}

function translateOutcome(slug: string) {
  const outcomes: Record<string, string> = {
    "jonjobs-h2":
      "The product is active and publicly available, with free and paid access, organized job lists, application tools and resume generation.",
    "jonjobs-canada":
      "The application is active and publicly available, with no user, application or hiring metrics stated.",
    discerenow:
      "The website, Template Builder and Studio proposal were developed as an evolving product, with the Studio identified as Beta.",
  };
  return (
    outcomes[slug] ??
    "The result is presented through the delivered solution and confirmed project context, without inventing metrics or commercial impact."
  );
}
