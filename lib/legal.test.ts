import { describe, expect, it } from "vitest";
import { formatSiren, publisherLine, registrationLine, type Publisher } from "./legal";

const base: Publisher = {
  name: "Atelier Sud",
  status: "individual",
  legalName: "Camille Martin",
  form: "",
  capital: "",
  registry: "",
  rna: "",
  siren: "",
  vat: "",
  address: ["1 rue de la Paix", "13001 Marseille", "France"],
  phone: "04 91 00 00 00",
  email: "contact@example.fr",
  director: "Camille Martin",
};

describe("formatSiren", () => {
  it("groups the nine digits by three", () => {
    expect(formatSiren("123456789")).toBe("123 456 789");
    expect(formatSiren("123 456 789")).toBe("123 456 789");
  });

  it("leaves anything else as it is", () => {
    expect(formatSiren("12345")).toBe("12345");
  });
});

describe("publisherLine", () => {
  it("follows an entrepreneur individuel's name with EI, and names the trade name", () => {
    expect(publisherLine(base)).toBe("Camille Martin EI, nom commercial Atelier Sud");
    expect(publisherLine({ ...base, name: "Camille Martin" })).toBe("Camille Martin EI");
  });

  it("gives a company's form and capital", () => {
    const company = { ...base, status: "company" as const, legalName: "Atelier Sud SAS", name: "Atelier Sud SAS" };
    expect(publisherLine({ ...company, form: "SAS", capital: "1 000 €" })).toBe(
      "Atelier Sud SAS, SAS au capital de 1 000 €",
    );
    expect(publisherLine({ ...company, name: "Sud", form: "SARL" })).toBe("Atelier Sud SAS (Sud), SARL");
    expect(publisherLine(company)).toBe("Atelier Sud SAS");
  });

  it("calls an association by its declared name", () => {
    expect(publisherLine({ ...base, status: "association", legalName: "Les Amis du Port" })).toBe(
      "Les Amis du Port, association déclarée (loi du 1er juillet 1901)",
    );
  });
});

describe("registrationLine", () => {
  it("gives the SIREN number, or says the registration is pending", () => {
    expect(registrationLine({ ...base, siren: "123456789" })).toBe("SIREN 123 456 789");
    expect(registrationLine(base)).toBe("Immatriculation en cours");
  });

  it("gives a company's trade registry", () => {
    const company = { ...base, status: "company" as const, registry: "Marseille" };
    expect(registrationLine({ ...company, siren: "123456789" })).toBe("RCS Marseille 123 456 789");
    expect(registrationLine(company)).toBe("Immatriculation en cours");
  });

  it("gives an association's RNA number", () => {
    const association = { ...base, status: "association" as const };
    expect(registrationLine({ ...association, rna: "W133000000" })).toBe("RNA W133000000");
    expect(registrationLine({ ...association, rna: "W133000000", siren: "123456789" })).toBe(
      "RNA W133000000, SIREN 123 456 789",
    );
    expect(registrationLine(association)).toBe("Déclaration en cours");
  });
});
