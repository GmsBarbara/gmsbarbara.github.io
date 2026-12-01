import type { Metadata } from "next";
import "@fontsource/familjen-grotesk/400.css";
import "@fontsource/familjen-grotesk/600.css";
import "@fontsource/familjen-grotesk/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbara Gomes · Desenvolvedora Full Stack",
  description:
    "Desenvolvedora Full Stack: Node.js, TypeScript, PHP, React e React Native. Web scraping, automação e IA aplicada.",
  openGraph: {
    title: "Barbara Gomes · Desenvolvedora Full Stack",
    description: "Projetos, experiência e contato.",
    url: "https://gmsbarbara.github.io",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
