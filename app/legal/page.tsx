import type { Metadata } from "next";
import Link from "next/link";
import { publisherLine, registrationLine } from "@/lib/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Mentions légales — ${site.name}` };

// The legal notice that French law asks of every professional site (LCEN, 2004): who
// publishes it and how to reach them, who directs the publication, and who hosts it.
// Every value comes from lib/site.ts.
export default function LegalPage() {
  const p = site.publisher;
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Mentions légales</h1>

      <h2 className="mt-8 text-xl font-semibold">Éditeur</h2>
      <p className="mt-2">{publisherLine(p)}</p>
      <dl className="mt-2 space-y-1">
        <div>
          <dt className="inline font-medium">Adresse : </dt>
          <dd className="inline">{p.address.join(", ")}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Téléphone : </dt>
          <dd className="inline">{p.phone}</dd>
        </div>
        <div>
          <dt className="inline font-medium">E-mail : </dt>
          <dd className="inline">
            <a href={`mailto:${p.email}`} className="underline">
              {p.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="inline font-medium">Immatriculation : </dt>
          <dd className="inline">{registrationLine(p)}</dd>
        </div>
        {p.vat ? (
          <div>
            <dt className="inline font-medium">TVA intracommunautaire : </dt>
            <dd className="inline">{p.vat}</dd>
          </div>
        ) : null}
      </dl>

      <h2 className="mt-8 text-xl font-semibold">Directeur de la publication</h2>
      <p className="mt-2">{p.director}</p>

      <h2 className="mt-8 text-xl font-semibold">Hébergeur</h2>
      <p className="mt-2">
        {site.host.name}, {site.host.address.join(", ")} :{" "}
        <a href={site.host.website} className="underline">
          {site.host.website.replace(/^https:\/\//, "")}
        </a>
        .
      </p>

      <h2 className="mt-8 text-xl font-semibold">Propriété intellectuelle</h2>
      <p className="mt-2">
        Les textes, les images et le code de {site.name} appartiennent à {p.legalName}, sauf mention
        contraire. Les reproduire sans autorisation est interdit.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Données personnelles</h2>
      <p className="mt-2">
        Ce que le site garde sur vous, et vos droits :{" "}
        <Link href="/privacy" className="underline">
          Confidentialité
        </Link>
        .
      </p>

      {site.maker ? (
        <>
          <h2 className="mt-8 text-xl font-semibold">Réalisation</h2>
          <p className="mt-2">Site réalisé par {site.maker}.</p>
        </>
      ) : null}

      <p className="mt-8 text-sm text-zinc-700 dark:text-zinc-300">Dernière mise à jour : {site.updated}.</p>
    </main>
  );
}
