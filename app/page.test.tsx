import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("shows the project title as the page heading", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Essai d’ouverture");
  });

  it("places the capabilities section under the title and the object sentence", () => {
    render(<Home />);
    const title = screen.getByRole("heading", { level: 1 });
    const objectSentence = screen.getByText(
      "Un espace membre par email, Google et Microsoft, pour essayer l’ouverture complète d’un projet par kickoff.",
    );
    const sectionTitle = screen.getByRole("heading", {
      level: 2,
      name: "Ce que vous pouvez faire ici",
    });

    expect(title.compareDocumentPosition(sectionTitle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      objectSentence.compareDocumentPosition(sectionTitle) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("lists the three actions the site offers", () => {
    render(<Home />);
    const section = screen.getByRole("heading", { level: 2, name: "Ce que vous pouvez faire ici" })
      .closest("section") as HTMLElement;
    expect(section).not.toBeNull();

    const items = within(section)
      .getAllByRole("listitem")
      .map((item) => item.textContent);

    expect(items).toEqual([
      "créer un compte avec votre adresse e-mail",
      "vous connecter avec Google ou Microsoft",
      "retrouver votre compte et vous déconnecter",
    ]);
  });

  it("leads to the account pages", () => {
    render(<Home />);
    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(links).toEqual(["/sign-up", "/sign-in", "/account"]);
  });
});
