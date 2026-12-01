import type { Metadata } from "next";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/mrs-saint-delafield/400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gmsbarbara.github.io"),
  title: "Barbara Gomes · Desenvolvedora Full Stack",
  description:
    "Desenvolvedora Full Stack: Node.js, TypeScript, PHP, React e React Native. Web scraping, automação e IA aplicada.",
  openGraph: {
    title: "Barbara Gomes · Desenvolvedora Full Stack",
    description: "Projetos, processo e contato.",
    url: "https://gmsbarbara.github.io",
    type: "website",
    locale: "pt_BR",
    images: ["/barbara.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
