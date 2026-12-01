import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { projects, receipt } from "@/data/profile";

describe("página inicial", () => {
  it("mostra nome e cargo no topo", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: "Barbara Gomes" })).toBeInTheDocument();
  });

  it("lista um item do cupom para cada tecnologia", () => {
    render(<Home />);
    const cupom = screen.getByRole("figure", { name: /cupom/i });
    expect(within(cupom).getAllByRole("listitem")).toHaveLength(receipt.length);
    expect(within(cupom).getByText(`QTD. ITENS: ${receipt.length}`)).toBeInTheDocument();
  });

  it("mostra todo projeto publicado com link para o código", () => {
    render(<Home />);
    for (const project of projects.filter((p) => p.status === "publicado")) {
      const heading = screen.getByRole("heading", { name: project.name });
      const item = heading.closest("li") as HTMLElement;
      for (const link of project.links) {
        expect(within(item).getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
      }
    }
  });
});

describe("dados dos projetos", () => {
  it("todo projeto publicado tem ao menos um link", () => {
    for (const project of projects.filter((p) => p.status === "publicado")) {
      expect(project.links.length).toBeGreaterThan(0);
    }
  });
});
