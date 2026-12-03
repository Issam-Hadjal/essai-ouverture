// The identity of the site's publisher, and the sentences the legal pages build from it
// (app/legal, app/privacy and, with accounts, app/terms). The values live in lib/site.ts,
// which kickoff wrote from the owner's record of the publisher.

export type Publisher = {
  // The name shown: a brand or a trade name.
  name: string;
  // An entrepreneur individuel (a micro-entreprise included), a société, or an
  // association loi 1901.
  status: "individual" | "company" | "association";
  // The entrepreneur's first and last name, the company's dénomination sociale, or the
  // association's declared name.
  legalName: string;
  // A company's legal form (SAS, SARL…), its share capital and the city of its trade
  // registry (RCS); empty otherwise.
  form: string;
  capital: string;
  registry: string;
  // An association's RNA number (W and nine digits); empty otherwise.
  rna: string;
  // The SIREN number, nine digits; empty while the registration is pending.
  siren: string;
  // The intra-community VAT number, when there is one.
  vat: string;
  // The postal address, one line per item: home, registered office or domiciliation.
  address: readonly string[];
  // A phone number at the normal rate.
  phone: string;
  email: string;
  // The directeur de la publication.
  director: string;
};

export type Host = { name: string; address: readonly string[]; website: string };

export type Site = {
  // The site's name, as its pages and its emails show it.
  name: string;
  // The date of the legal pages, in words: a change to one of them changes it.
  updated: string;
  // Whether the site has terms of use (app/terms): a site with accounts has them.
  terms: boolean;
  publisher: Publisher;
  // Who made the site, for a client's site; empty for the owner's own sites.
  maker: string;
  host: Host;
};

// A SIREN number in groups of three digits: "123 456 789".
export function formatSiren(siren: string): string {
  const digits = siren.replace(/\D/g, "");
  return digits.length === 9 ? `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}` : siren.trim();
}

// Who publishes the site, in one sentence. An entrepreneur individuel's name is
// followed by "EI", as French law asks of their documents since 2022.
export function publisherLine(p: Publisher): string {
  const tradeName = p.name && p.name !== p.legalName ? p.name : "";
  switch (p.status) {
    case "individual":
      return tradeName ? `${p.legalName} EI, nom commercial ${tradeName}` : `${p.legalName} EI`;
    case "company": {
      const name = tradeName ? `${p.legalName} (${tradeName})` : p.legalName;
      const form = [p.form, p.capital ? `au capital de ${p.capital}` : ""].filter(Boolean).join(" ");
      return form ? `${name}, ${form}` : name;
    }
    case "association":
      return `${p.legalName}, association déclarée (loi du 1er juillet 1901)`;
  }
}

// The registration, or that it is pending.
export function registrationLine(p: Publisher): string {
  const siren = p.siren ? formatSiren(p.siren) : "";
  switch (p.status) {
    case "individual":
      return siren ? `SIREN ${siren}` : "Immatriculation en cours";
    case "company":
      return siren ? ["RCS", p.registry, siren].filter(Boolean).join(" ") : "Immatriculation en cours";
    case "association":
      if (!p.rna) return siren ? `SIREN ${siren}` : "Déclaration en cours";
      return siren ? `RNA ${p.rna}, SIREN ${siren}` : `RNA ${p.rna}`;
  }
}
