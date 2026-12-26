/** @vitest-environment jsdom */
/**
 * La barra sin opciones nuevas queda como siempre; `collapseBelow` y
 * `compact` solo cambian el ancho de corte y el relleno.
 */
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar, type NavSection } from "./Navbar.js";

const SECTIONS: NavSection[] = [
  { label: "Dashboard", href: "/dashboard", icon: <svg data-testid="icono-dashboard" /> },
  {
    label: "Diseño",
    icon: <svg data-testid="icono-diseño" />,
    items: [{ label: "Plantillas", href: "/templates" }],
  },
];

const desktopNav = () => screen.getAllByRole("navigation", { name: "Principal" })[0];
const burger = () => screen.getByRole("button", { name: "Abrir menú" });
const sectionButton = () => screen.getByRole("button", { name: /Diseño/ });

describe("Navbar", () => {
  it("por omisión corta en lg, con relleno normal e iconos siempre visibles", () => {
    render(<Navbar sections={SECTIONS} user={{ name: "ana" }} />);
    expect(desktopNav().className).toBe("hidden flex-1 items-center gap-1 lg:flex");
    expect(burger().className).toContain("lg:hidden");
    expect(burger().className).not.toContain("xl:hidden");
    expect(sectionButton().className).toContain("px-4");
    expect(screen.getByTestId("icono-diseño").parentElement).toBe(sectionButton());
    expect(screen.getByTestId("icono-dashboard").parentElement?.tagName).toBe("A");
    expect(desktopNav().parentElement!.className).toContain("gap-8");
  });

  it("collapseBelow=xl pasa el corte a xl", () => {
    render(<Navbar sections={SECTIONS} user={{ name: "ana" }} collapseBelow="xl" />);
    expect(desktopNav().className).toContain("xl:flex");
    expect(desktopNav().className).not.toContain("lg:flex");
    expect(burger().className).toContain("xl:hidden");
  });

  it("compact aprieta el relleno y muestra los iconos de sección solo desde 2xl", () => {
    render(<Navbar sections={SECTIONS} user={{ name: "ana" }} compact />);
    expect(sectionButton().className).toContain("px-3");
    expect(sectionButton().className).not.toContain("px-4");
    expect(screen.getByTestId("icono-diseño").parentElement!.className).toBe("hidden 2xl:flex");
    expect(screen.getByTestId("icono-dashboard").parentElement!.className).toBe("hidden 2xl:flex");
    expect(desktopNav().parentElement!.className).toContain("gap-6");
  });
});
