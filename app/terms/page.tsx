import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Conditions d’utilisation — ${site.name}` };

// The terms of use of a site with accounts: a general model, written when the project
// opened. A feature that changes the rules of the service (payment, what members publish,
// …) updates this page and the date in lib/site.ts in the same pull request, and asks
// the owner when the rule itself is not given (AGENTS.md, Legal pages).
export default function TermsPage() {
  const p = site.publisher;
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Conditions d’utilisation</h1>

      <h2 className="mt-8 text-xl font-semibold">Objet</h2>
      <p className="mt-2">
        Ces conditions encadrent l’utilisation de {site.name}, publié par {p.legalName} (voir les{" "}
        <Link href="/legal" className="underline">
          mentions légales
        </Link>
        ). Créer un compte, c’est les accepter.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Votre compte</h2>
      <p className="mt-2">
        Vous créez votre compte avec une adresse e-mail que vous confirmez, ou en vous connectant par
        Google ou Microsoft quand le site vous le propose. Vous donnez des informations exactes, gardez
        votre mot de passe pour vous, et nous prévenez si vous pensez que quelqu’un d’autre utilise
        votre compte. Un compte est personnel.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Utilisation du service</h2>
      <p className="mt-2">
        Vous utilisez {site.name} dans le respect de la loi et des autres utilisateurs : pas de tentative
        d’accès au compte d’autrui, pas d’atteinte au fonctionnement du site, pas d’usage automatisé qui
        le surcharge.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Disponibilité</h2>
      <p className="mt-2">
        Nous faisons notre possible pour que le service reste accessible, sans pouvoir le garantir : il
        peut être interrompu, notamment pour une maintenance.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Responsabilité</h2>
      <p className="mt-2">
        {p.legalName} ne répond pas des dommages qui viennent d’un usage du service contraire à ces
        conditions, ni des interruptions dues à un cas de force majeure.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Propriété intellectuelle</h2>
      <p className="mt-2">
        Le site, ses textes et son code appartiennent à {p.legalName}, sauf mention contraire. Vous
        pouvez les utiliser pour vous servir du service, pas les reproduire.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Données personnelles</h2>
      <p className="mt-2">
        Ce que nous gardons sur vous, et vos droits :{" "}
        <Link href="/privacy" className="underline">
          Confidentialité
        </Link>
        .
      </p>

      <h2 className="mt-8 text-xl font-semibold">Fermeture du compte</h2>
      <p className="mt-2">
        Vous pouvez demander la suppression de votre compte à tout moment, en écrivant à{" "}
        <a href={`mailto:${p.email}`} className="underline">
          {p.email}
        </a>
        . Nous pouvons suspendre ou fermer un compte qui ne respecte pas ces conditions, après vous en
        avoir prévenu, sauf urgence.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Évolution des conditions</h2>
      <p className="mt-2">
        Ces conditions peuvent évoluer : leur date change alors, et une modification importante vous est
        signalée par e-mail ou à votre prochaine connexion.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Droit applicable</h2>
      <p className="mt-2">
        Ces conditions relèvent du droit français. En cas de désaccord, écrivez-nous d’abord : nous
        chercherons une solution amiable avant toute autre démarche.
      </p>

      <p className="mt-8 text-sm text-zinc-700 dark:text-zinc-300">Version du {site.updated}.</p>
    </main>
  );
}
