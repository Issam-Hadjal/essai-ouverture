import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Essai d’ouverture</h1>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Un espace membre par email, Google et Microsoft, pour essayer l’ouverture complète d’un projet par kickoff.
      </p>
      <section className="mt-8">
        <h2 className="text-xl font-semibold tracking-tight">Ce que vous pouvez faire ici</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
          <li>créer un compte avec votre adresse e-mail</li>
          <li>vous connecter avec Google ou Microsoft</li>
          <li>retrouver votre compte et vous déconnecter</li>
        </ul>
      </section>
      <nav aria-label="Compte" className="mt-6">
        <ul className="flex flex-wrap gap-4">
          <li>
            <Link href="/sign-up" className="underline">
              Créer un compte
            </Link>
          </li>
          <li>
            <Link href="/sign-in" className="underline">
              Se connecter
            </Link>
          </li>
          <li>
            <Link href="/account" className="underline">
              Votre compte
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
