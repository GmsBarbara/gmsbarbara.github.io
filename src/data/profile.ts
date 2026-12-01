export type Link = { label: string; href: string };

export type Preview = "api" | "pomodoro" | "chat" | "dados";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  status: "publicado" | "em construção";
  preview: Preview;
  links: Link[];
};

export type Step = { title: string; description: string };

export const profile = {
  name: "Barbara Gomes",
  role: "Desenvolvedora Full Stack",
  location: "Santos, SP",
  intro:
    "Back-end em Node.js e PHP, interfaces em React e apps em React Native, com web scraping, automação e IA aplicada.",
  since: "2015",
  sinceLabel: "quando comecei a programar",
  focus: "Back-end, mobile e IA aplicada",
  email: "barbara.gogomezxv@gmail.com",
  github: "https://github.com/GmsBarbara",
  linkedin: "https://www.linkedin.com/in/devbarbara/",
};

export const projects: Project[] = [
  {
    slug: "racha-conta-api",
    name: "Racha Conta API",
    summary: "Divide despesas entre amigos e sugere o menor número de pagamentos para zerar o grupo.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis"],
    status: "publicado",
    preview: "api",
    links: [{ label: "Ver código", href: "https://github.com/GmsBarbara/racha-conta-api" }],
  },
  {
    slug: "pomodoro",
    name: "App Pomodoro",
    summary: "Timer de foco com player de lofi integrado.",
    stack: ["React Native", "Expo", "TypeScript"],
    status: "em construção",
    preview: "pomodoro",
    links: [],
  },
  {
    slug: "assistente-documentos",
    name: "Assistente de documentos",
    summary: "Responde perguntas sobre PDFs citando o trecho de origem.",
    stack: ["TypeScript", "IA", "RAG"],
    status: "em construção",
    preview: "chat",
    links: [],
  },
];

export const steps: Step[] = [
  { title: "Entender", description: "Quem usa e qual dor resolve." },
  { title: "Modelar", description: "Dados, regras e contratos da API." },
  { title: "Construir", description: "Entregas pequenas e revisadas." },
  { title: "Testar", description: "Testes automatizados e CI." },
  { title: "Acompanhar", description: "Monitoramento em produção." },
];
