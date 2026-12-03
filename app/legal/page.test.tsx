import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { publisherLine } from "@/lib/legal";
import { site } from "@/lib/site";
import LegalPage from "./page";

describe("LegalPage", () => {
  it("names the publisher, the publication director and the host", () => {
    render(<LegalPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Mentions légales");
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Éditeur",
      "Directeur de la publication",
      "Hébergeur",
      "Propriété intellectuelle",
      "Données personnelles",
      ...(site.maker ? ["Réalisation"] : []),
    ]);
    expect(screen.getByText(publisherLine(site.publisher))).toBeTruthy();
    expect(screen.getByText(site.publisher.director)).toBeTruthy();
    expect(screen.getByText(site.host.name, { exact: false })).toBeTruthy();
  });

  it("links to the publisher's email and to the privacy page", () => {
    render(<LegalPage />);
    const email = screen.getByRole("link", { name: site.publisher.email });
    expect(email.getAttribute("href")).toBe(`mailto:${site.publisher.email}`);
    expect(screen.getByRole("link", { name: "Confidentialité" }).getAttribute("href")).toBe("/privacy");
  });
});
