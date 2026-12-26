/** @vitest-environment jsdom */
/**
 * La barra, la cabecera y el cuerpo de pantalla comparten el ancho máximo
 * --rm-page-max (1280 px hasta 1535 px; crece en pantallas grandes).
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { Page, PageHeader } from "./PageHeader.js";
import { Navbar } from "./Navbar.js";

const css = readFileSync(join(__dirname, "../css/components.css"), "utf8");

describe("ancho de página", () => {
  it("la cabecera y la barra usan --rm-page-max, con 1280 px de respaldo", () => {
    render(
      <>
        <Navbar sections={[{ label: "Inicio", href: "/" }]} />
        <PageHeader title="Normas" />
      </>,
    );
    const header = screen.getByRole("heading", { name: "Normas" }).closest("section")!;
    expect(header.className).toContain("max-w-[var(--rm-page-max,1280px)]");
    const bar = screen.getAllByRole("navigation", { name: "Principal" })[0].parentElement!;
    expect(bar.className).toContain("max-w-[var(--rm-page-max,1280px)]");
  });

  it("el cuerpo de pantalla usa la misma variable; width sigue fijando un ancho propio", () => {
    expect(css).toMatch(/:where\(\.rm-page\) \{[^}]*max-width: var\(--rm-page-max, 1280px\);/);
    const { container } = render(<Page width={1040}>x</Page>);
    expect((container.firstChild as HTMLElement).style.maxWidth).toBe("1040px");
  });

  it("1280 px hasta 1535 px y más ancho en pantallas grandes", () => {
    const steps = [...css.matchAll(/(?:min-width: (\d+)px\) \{\s*:root \{\s*)?--rm-page-max: (\d+)px/g)].map(
      ([, from, width]) => [from ? Number(from) : 0, Number(width)],
    );
    expect(steps).toEqual([
      [0, 1280],
      [1536, 1520],
      [1920, 1800],
      [2560, 2240],
    ]);
  });
});
