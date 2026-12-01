import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import { ContactForm } from "@/components/ContactForm";
import { profile, projects, steps } from "@/data/profile";

describe("página inicial", () => {
  it("mostra o cargo e o título principal", () => {
    render(<Home />);
    expect(screen.getByText(profile.role)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/sistemas que aguentam o dia a dia/);
  });

  it("tem a foto com texto alternativo", () => {
    render(<Home />);
    expect(screen.getByRole("img", { name: `Foto de ${profile.name}` })).toHaveAttribute("src", "/barbara.webp");
  });

  it("lista um cartão por projeto", () => {
    render(<Home />);
    const lista = screen.getByRole("heading", { name: "Projetos" }).nextElementSibling as HTMLElement;
    expect(within(lista).getAllByRole("listitem")).toHaveLength(projects.length);
  });

  it("mostra todo projeto publicado com link para o código", () => {
    render(<Home />);
    for (const project of projects.filter((p) => p.status === "publicado")) {
      const item = screen.getByRole("heading", { name: project.name }).closest("li") as HTMLElement;
      for (const link of project.links) {
        expect(within(item).getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
      }
    }
  });

  it("mostra as etapas do processo na ordem", () => {
    render(<Home />);
    const etapas = screen.getByRole("heading", { name: "Do problema ao deploy" }).nextElementSibling as HTMLElement;
    const titulos = within(etapas)
      .getAllByRole("listitem")
      .map((item) => item.querySelector("strong")?.textContent);
    expect(titulos).toEqual(steps.map((s) => s.title));
  });
});

describe("formulário de contato", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("abre o e-mail com assunto e mensagem preenchidos", () => {
    const location = { href: "" };
    vi.stubGlobal("location", location);

    render(<ContactForm email="contato@exemplo.com" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Seu e-mail"), { target: { value: "ana@exemplo.com" } });
    fireEvent.change(screen.getByLabelText("Mensagem"), { target: { value: "Oi, tudo bem?" } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(location.href).toMatch(/^mailto:contato@exemplo\.com\?/);
    const params = new URLSearchParams(location.href.split("?")[1]);
    expect(params.get("subject")).toBe("Contato pelo portfólio: Ana");
    expect(params.get("body")).toContain("Oi, tudo bem?");
    expect(params.get("body")).toContain("ana@exemplo.com");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});

describe("dados dos projetos", () => {
  it("todo projeto publicado tem ao menos um link", () => {
    for (const project of projects.filter((p) => p.status === "publicado")) {
      expect(project.links.length).toBeGreaterThan(0);
    }
  });
});
