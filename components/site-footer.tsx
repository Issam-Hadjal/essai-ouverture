import Link from "next/link";
import { site } from "@/lib/site";

// The foot of every page (app/layout.tsx): the legal notice, the privacy page and, on a
// site with accounts, the terms of use.
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200 px-4 py-6 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
      <nav aria-label="Informations légales" className="mx-auto w-full max-w-3xl">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href="/legal" className="underline">
              Mentions légales
            </Link>
          </li>
          <li>
            <Link href="/privacy" className="underline">
              Confidentialité
            </Link>
          </li>
          {site.terms ? (
            <li>
              <Link href="/terms" className="underline">
                Conditions d’utilisation
              </Link>
            </li>
          ) : null}
        </ul>
      </nav>
    </footer>
  );
}
