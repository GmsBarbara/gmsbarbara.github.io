export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  status: "publicado" | "em construção";
  links: Link[];
};

export type Role = {
  company: string;
  title: string;
  period: string;
  description: string;
};

export const profile = {
  name: "Barbara Gomes",
  role: "Desenvolvedora Full Stack",
  location: "Santos, SP",
  intro:
    "Construo back-end em Node.js e PHP, interfaces em React e apps em React Native. Hoje trabalho com web scraping em larga escala, automação e IA aplicada numa empresa de inteligência de preços para o varejo.",
  email: "barbara.gogomezxv@gmail.com",
  github: "https://github.com/GmsBarbara",
  linkedin: "https://www.linkedin.com/in/devbarbara/",
};

/** Itens do cupom do topo: a stack, agrupada por área. */
export const receipt: { item: string; detail: string }[] = [
  { item: "Node.js / Express", detail: "back-end" },
  { item: "TypeScript", detail: "back e front" },
  { item: "PHP 8", detail: "APIs REST" },
  { item: "React", detail: "web" },
  { item: "React Native / Expo", detail: "mobile" },
  { item: "PostgreSQL / MySQL", detail: "dados" },
  { item: "Redis / filas", detail: "escala" },
  { item: "Puppeteer", detail: "web scraping" },
  { item: "Docker / AWS", detail: "infra" },
  { item: "IA aplicada", detail: "automação" },
];

export const projects: Project[] = [
  {
    slug: "racha-conta-api",
    name: "Racha Conta API",
    summary:
      "API para dividir despesas entre amigos. Calcula o saldo de cada pessoa e sugere o menor número de pagamentos para zerar o grupo, com proteção contra pagamento duplicado.",
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Redis", "Docker"],
    status: "publicado",
    links: [{ label: "Código no GitHub", href: "https://github.com/GmsBarbara/racha-conta-api" }],
  },
  {
    slug: "pomodoro",
    name: "App Pomodoro com lofi",
    summary: "App mobile de foco pelo método Pomodoro, com player de lofi integrado.",
    stack: ["React Native", "Expo", "TypeScript"],
    status: "em construção",
    links: [],
  },
  {
    slug: "assistente-documentos",
    name: "Assistente de documentos",
    summary: "Responde perguntas sobre PDFs e mostra o trecho de onde tirou cada resposta.",
    stack: ["TypeScript", "IA", "RAG"],
    status: "em construção",
    links: [],
  },
  {
    slug: "analise-varejo",
    name: "Análise de dados de varejo",
    summary: "Análise de uma base pública de vendas com Python e SQL, apresentada num dashboard.",
    stack: ["Python", "SQL", "Dashboard"],
    status: "em construção",
    links: [],
  },
];

export const experience: Role[] = [
  {
    company: "Zukkin",
    title: "Software Engineer II",
    period: "2025 – hoje",
    description:
      "Responsável por um sistema de web scraping de preços e pelo app de pesquisa de campo. Crio APIs REST, microsserviços com filas, automações com IA e conduzo a reunião semanal de roadmap.",
  },
  {
    company: "Zukkin",
    title: "Desenvolvedora Full Stack Júnior",
    period: "2023 – 2025",
    description:
      "Assumi dois produtos da empresa e passei a responder por eles. Sistemas em PHP e JavaScript, APIs REST, otimização de SQL e Docker.",
  },
  {
    company: "Zukkin",
    title: "Analista de Operações",
    period: "2023",
    description:
      "Coordenei uma equipe de pesquisadores de campo e criei o manual usado até hoje no treinamento de novos analistas.",
  },
  {
    company: "Zukkin e Show de Cadeiras",
    title: "Estágios em qualidade e dados",
    period: "2022 – 2023",
    description: "Auditoria de pesquisas de preços, dashboards em Power BI e automação de processos.",
  },
];
