import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/lib/site";
import PrivacyPage from "./page";

describe("PrivacyPage", () => {
  it("names what the accounts keep, why, who processes it and for how long", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Confidentialité");
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Qui en est responsable",
      "Ce que nous gardons",
      "Pourquoi",
      "Qui les traite pour nous",
      "Combien de temps",
      "Cookies",
      "Vos droits",
    ]);
    expect(screen.getByText(`Dernière mise à jour : ${site.updated}.`)).toBeTruthy();
  });

  it("gives the publisher's email and the CNIL to reach", () => {
    render(<PrivacyPage />);
    const emails = screen.getAllByRole("link", { name: site.publisher.email });
    expect(emails.length).toBe(2);
    for (const link of emails) expect(link.getAttribute("href")).toBe(`mailto:${site.publisher.email}`);
    expect(screen.getByRole("link", { name: "CNIL" }).getAttribute("href")).toBe("https://www.cnil.fr");
  });
});
