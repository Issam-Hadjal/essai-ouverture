import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/lib/site";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("links to the legal pages", () => {
    render(<SiteFooter />);
    const nav = screen.getByRole("navigation", { name: "Informations légales" });
    const links = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(links).toEqual(["/legal", "/privacy", ...(site.terms ? ["/terms"] : [])]);
  });
});
