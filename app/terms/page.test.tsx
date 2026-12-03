import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/lib/site";
import TermsPage from "./page";

describe("TermsPage", () => {
  it("sets out the rules of the accounts, dated", () => {
    render(<TermsPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Conditions d’utilisation");
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Objet",
      "Votre compte",
      "Utilisation du service",
      "Disponibilité",
      "Responsabilité",
      "Propriété intellectuelle",
      "Données personnelles",
      "Fermeture du compte",
      "Évolution des conditions",
      "Droit applicable",
    ]);
    expect(screen.getByText(`Version du ${site.updated}.`)).toBeTruthy();
  });

  it("links to the legal notice, the privacy page and the publisher's email", () => {
    render(<TermsPage />);
    expect(screen.getByRole("link", { name: "mentions légales" }).getAttribute("href")).toBe("/legal");
    expect(screen.getByRole("link", { name: "Confidentialité" }).getAttribute("href")).toBe("/privacy");
    expect(screen.getByRole("link", { name: site.publisher.email }).getAttribute("href")).toBe(
      `mailto:${site.publisher.email}`,
    );
  });
});
