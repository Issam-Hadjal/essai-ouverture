import type { Site } from "./legal";

// The site and its publisher, as the legal pages show them (app/legal, app/privacy and,
// with accounts, app/terms). kickoff wrote it from the owner's record of the publisher
// ("yazem"): a correction comes through an issue that gives the new values.
export const site: Site = {
  name: "Essai d’ouverture",
  updated: "3 décembre 2026",
  terms: true,
  publisher: {
    name: "ESSAI OUVERTURE",
    status: "individual",
    legalName: "John Doe",
    form: "",
    capital: "",
    registry: "",
    rna: "",
    siren: "",
    vat: "",
    address: ["test d'adresse", "13004 MARSEILLE", "France"],
    phone: "0606060606",
    email: "issam.hadjal@gmail.com",
    director: "John Doe",
  },
  maker: "",
  host: {
    name: "Vercel Inc.",
    address: ["440 N Barranca Avenue #4133", "Covina, CA 91723", "États-Unis"],
    website: "https://vercel.com",
  },
};
