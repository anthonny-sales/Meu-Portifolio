/**
 * CONTEÚDO DO PORTFÓLIO
 * Todas as informações pessoais, textos e projetos ficam neste arquivo.
 * Campos vazios ("") aparecem no site como "Em breve" e passam a funcionar
 * assim que forem preenchidos. Em títulos, palavras entre *asteriscos* ficam em vermelho.
 */

export const profile = {
  name: "Anthonny Sales",
  giantName: "ANTHONNY",
  tag: "TI Iniciante",
  role: "Estudante de Informática | Desenvolvedor em formação",
  tagline: "Desenvolvendo ideias. Construindo possibilidades.",
  /** URL da foto do topo do site. Vazio = espaço reservado. */
  heroPhoto: "",
  /** URL da foto da seção "Sobre mim". Vazio = espaço reservado. */
  aboutPhoto: "",
  /** URL do currículo em PDF. Vazio = botão desativado. */
  resumeUrl: "",
};

export const contact = {
  email: "",
  /** Número com DDI e DDD, ex.: "+55 11 90000-0000". */
  whatsapp: "",
  /** Endereços completos dos perfis, começando com https:// */
  github: "",
  linkedin: "",
  instagram: "",
};

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre mim", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Contato", href: "#contato" },
];

export const hero = {
  eyebrow: "ESTUDANTE DE INFORMÁTICA | DESENVOLVEDOR EM FORMAÇÃO",
  title: "TRANSFORMANDO *IDEIAS* EM EXPERIÊNCIAS *DIGITAIS.*",
  subtitle:
    "Olá, sou Anthonny Sales. Tenho interesse em tecnologia, programação e desenvolvimento de soluções digitais. Estou sempre buscando aprender, experimentar novas ferramentas e transformar ideias em projetos.",
  primaryCta: "CONHECER MEUS PROJETOS",
  secondaryCta: "SOBRE MIM",
  badge: "EM CONSTANTE APRENDIZADO",
  focus: ["web", "sistemas", "banco de dados"],
};

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  /** Status editável, ex.: "Em desenvolvimento", "Concluído". */
  status: string;
  description: string;
  technologies: string[];
  featuresLabel: string;
  features: string[];
  /** URL de uma imagem real do projeto. Vazio = prévia ilustrativa. */
  image: string;
  mockup: "frequencia" | "barbearia";
  /** Preencha somente quando existirem de verdade. */
  links: { demo: string; repo: string };
  flow: string[];
  caseStudy: { context: string; challenge: string; development: string; learning: string };
};

export const projectsSection = {
  title: "PROJETOS QUE TRANSFORMAM *IDEIAS* EM *REALIDADE.*",
  subtitle: "Conheça alguns dos projetos que fazem parte da minha jornada na tecnologia.",
};

export const projects: Project[] = [
  {
    id: "sistema-de-frequencia",
    number: "01",
    name: "Escola Organizada",
    category: "Projeto pessoal / acadêmico",
    status: "Em desenvolvimento",
    description:
      "Um aplicativo para auxiliar estudantes na organização de atividades, trabalhos, projetos e estudos, oferecendo recursos para gerenciamento de tarefas, acompanhamento de prazos e monitoramento do progresso acadêmico.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    featuresLabel: "Funcionalidades planejadas",
    features: [
      "Cadastro de usuários",
      "Confirmação de e-mail",
      "Recuperação de senha",
      "Armazenamento de históricos de frequência",
      "Área de acesso aos registros",
    ],
    image: "",
    mockup: "frequencia",
    links: { demo: "", repo: "" },
    flow: ["Cadastro", "Confirmação de e-mail", "Acesso", "Registros", "Histórico"],
    caseStudy: {
      context:
        "A proposta é reunir registros e históricos de frequência em um sistema web, de forma organizada e fácil de consultar.",
      challenge:
        "Guardar as informações de frequência com organização e segurança, com acesso por cadastro, confirmação de e-mail e recuperação de senha.",
      development:
        "PHP na lógica do sistema, HTML, CSS e JavaScript na interface e um banco de dados para armazenar usuários e registros.",
      learning:
        "Planejar um sistema com contas de usuário, organizar os dados em tabelas e pensar no caminho completo, do cadastro à consulta do histórico.",
    },
  },
  {
    id: "website-barbearia",
    number: "02",
    name: "Website para Barbearia",
    category: "Projeto de estudo",
    status: "Em desenvolvimento",
    description:
      "Desenvolvimento de uma experiência digital para uma barbearia, com identidade visual moderna, apresentação dos serviços e direcionamento para agendamento.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Banco de dados"],
    featuresLabel: "Elementos do projeto",
    features: [
      "Página inicial moderna",
      "Apresentação dos serviços",
      "Área de agendamento",
      "Estudo de painel administrativo",
      "Organização e segurança do sistema",
    ],
    image: "",
    mockup: "barbearia",
    links: { demo: "", repo: "" },
    flow: ["Página inicial", "Serviços", "Agendamento", "Painel administrativo"],
    caseStudy: {
      context:
        "Criar uma presença digital para uma barbearia, com visual moderno e os serviços apresentados de forma clara.",
      challenge:
        "Levar o visitante da apresentação dos serviços até o agendamento, mantendo o sistema organizado e seguro.",
      development:
        "HTML, CSS e JavaScript na construção das páginas, com estudo de PHP e banco de dados para o agendamento e o painel administrativo.",
      learning:
        "Cuidar da identidade visual de um site, estruturar páginas pensando no visitante e estudar como um painel administrativo se conecta ao restante do sistema.",
    },
  },
];

export const caseStudySection = {
  title: "COMO CADA PROJETO *GANHA FORMA.*",
  subtitle: "Do primeiro rascunho ao código: o processo por trás de cada projeto.",
  steps: [
    { key: "context", number: "01", label: "CONTEXTO", question: "Qual era a ideia inicial?" },
    { key: "challenge", number: "02", label: "DESAFIO", question: "Qual problema o projeto procura resolver?" },
    { key: "development", number: "03", label: "DESENVOLVIMENTO", question: "Quais tecnologias foram utilizadas ou estudadas?" },
    { key: "learning", number: "04", label: "APRENDIZADO", question: "O que foi aprendido durante o processo?" },
  ] as const,
};

export const about = {
  title: "UM POUCO SOBRE *QUEM SOU.*",
  paragraphs: [
    "Meu nome é Jose Anthonny e tenho interesse pelo universo da informática e da tecnologia.",
    "Minha jornada é marcada pela curiosidade, vontade de aprender e interesse em descobrir como as coisas funcionam.",
    "Tenho buscado desenvolver conhecimentos em programação, desenvolvimento web, banco de dados e criação de sistemas.",
    "Gosto de explorar novas ferramentas, enfrentar desafios e transformar ideias em projetos práticos.",
    "Meu objetivo é continuar evoluindo, adquirir experiência e construir uma trajetória profissional na área de tecnologia.",
  ],
  card: [
    { label: "Nome", value: "Jose Anthonny" },
    { label: "Área", value: "Informática e tecnologia" },
    { label: "Foco", value: "Programação e desenvolvimento web" },
    { label: "Momento", value: "Em formação e em busca de experiência" },
  ],
  evolution: [
    { title: "Curiosidade", text: "Interesse em descobrir como as coisas funcionam." },
    { title: "Primeiros estudos", text: "Informática e fundamentos de programação." },
    { title: "Web e dados", text: "Desenvolvimento web, banco de dados e sistemas." },
    { title: "Projetos práticos", text: "Ideias transformadas em projetos próprios." },
  ],
};

export const skillsSection = {
  title: "HABILIDADES E *TECNOLOGIAS.*",
  subtitle: "Conhecimentos e tecnologias em aprendizado e prática constante.",
  categories: [
    {
      name: "DESENVOLVIMENTO WEB",
      skills: [
        { name: "HTML", icon: "html", text: "Estrutura das páginas" },
        { name: "CSS", icon: "css", text: "Estilo e layout" },
        { name: "JavaScript", icon: "js", text: "Interatividade" },
      ],
    },
    {
      name: "PROGRAMAÇÃO E BACK-END",
      skills: [{ name: "PHP", icon: "php", text: "Lógica do lado do servidor" }],
    },
    {
      name: "BANCO DE DADOS",
      skills: [
        { name: "SQL", icon: "sql", text: "Consultas e organização de dados" },
        { name: "MySQL", icon: "mysql", text: "Armazenamento das informações" },
      ],
    },
    {
      name: "INFORMÁTICA",
      skills: [
        { name: "Informática geral", icon: "computer", text: "Uso e funcionamento do computador" },
        { name: "Pacote Office", icon: "office", text: "Documentos, planilhas e apresentações" },
        { name: "Organização de arquivos e projetos", icon: "folders", text: "Estrutura e cuidado com os arquivos" },
      ],
    },
  ],
};

/** Preencha instituição, período e situação de cada etapa. */
export const journeySection = {
  title: "MINHA EVOLUÇÃO NA *TECNOLOGIA.*",
  subtitle: "As etapas de estudo que constroem a minha formação.",
  items: [
    { title: "Ensino Médio", text: "Formação escolar básica.", institution: "", period: "", status: "" },
    { title: "Formação em Informática", text: "Estudos voltados à área de informática.", institution: "", period: "", status: "" },
    { title: "Cursos de programação", text: "Aprendizado de linguagens e lógica de programação.", institution: "", period: "", status: "" },
    { title: "Pacote Office", text: "Ferramentas de escritório para documentos, planilhas e apresentações.", institution: "", period: "", status: "" },
    { title: "Estudos independentes", text: "Aprendizado por conta própria, explorando novas ferramentas.", institution: "", period: "", status: "" },
    { title: "Projetos pessoais e acadêmicos", text: "Prática do que foi estudado em projetos próprios.", institution: "", period: "", status: "" },
  ],
};

export const goalsSection = {
  title: "SEMPRE EXISTE ALGO NOVO PARA *APRENDER.*",
  text: "Busco evoluir meus conhecimentos, desenvolver minhas habilidades e conquistar experiências que contribuam para minha formação profissional.",
  cards: [
    { icon: "learn", title: "Aprendizado contínuo", text: "Estudar com constância e acompanhar novas ferramentas e tecnologias." },
    { icon: "build", title: "Desenvolvimento de projetos", text: "Colocar o conhecimento em prática criando projetos próprios." },
    { icon: "grow", title: "Crescimento profissional", text: "Construir, passo a passo, uma trajetória na área de tecnologia." },
  ],
  opportunity: {
    title: "Em busca da primeira oportunidade",
    text: "Estou aberto a colaborar em projetos e a oportunidades em que eu possa aprender, contribuir e ganhar experiência na área de tecnologia.",
    cta: "Vamos conversar",
  },
};

export const contactSection = {
  title: "VAMOS CRIAR ALGO *INCRÍVEL?*",
  text: "Tem alguma ideia, projeto ou oportunidade? Entre em contato!",
  primaryCta: "ENTRAR EM CONTATO",
  copyCta: "COPIAR E-MAIL",
  resumeCta: "BAIXAR CURRÍCULO (PDF)",
};
