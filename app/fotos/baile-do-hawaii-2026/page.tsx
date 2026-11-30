import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEventById } from "@/lib/events";
import { SITE, ogImageForBanner } from "@/lib/site";

// Galeria externa (wfolio). O site bloqueia iframe (X-Frame-Options SAMEORIGIN
// e CSP frame-ancestors), então a página mostra só o botão, sem área embutida.
const GALERIA = "https://samcasttroo.wfolio.pro/disk/festahawai";

const capa = ogImageForBanner(getEventById("baile-do-hawaii")?.banner);

export const metadata: Metadata = {
  // `absolute` evita o nome duplicado do template do layout ("%s · Clay Highway Bar").
  title: {
    absolute: "Fotos do Baile do Hawaii 2026 no Clay Highway Bar, Curitiba",
  },
  description:
    "Veja e baixe as fotos do Baile do Hawaii no Clay Highway Bar, Curitiba. Encontre você e a sua galera na festa de flashbacks!",
  alternates: { canonical: "/fotos/baile-do-hawaii-2026" },
  openGraph: {
    title: "Fotos do Baile do Hawaii 2026 no Clay Highway Bar",
    description:
      "Veja e baixe as fotos do Baile do Hawaii no Clay Highway Bar, Curitiba.",
    url: `${SITE.url}/fotos/baile-do-hawaii-2026`,
    images: [{ url: capa, alt: "Baile do Hawaii no Clay Highway Bar, Curitiba" }],
  },
};

export default function FotosBaileDoHawaii2026Page() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-14">
      <header className="pb-6">
        <p className="text-sm font-semibold tracking-widest text-accent">
          FOTOS DA FESTA
        </p>
        <h1 className="font-display mt-2 text-4xl text-white sm:text-5xl">
          Fotos do Baile do Hawaii
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          A noite mais tropical do Clay ficou registrada! Encontre você e a sua
          galera, baixe as fotos e marque o @clayhighway no Instagram.
        </p>
      </header>

      <Image
        src={capa}
        alt="Baile do Hawaii no Clay Highway Bar, Curitiba"
        width={1200}
        height={675}
        priority
        sizes="(min-width: 1024px) 896px, 100vw"
        className="aspect-video w-full rounded-2xl border border-border object-cover"
      />

      <a
        href={GALERIA}
        target="_blank"
        rel="noopener noreferrer"
        className="glow-accent mt-6 block w-full rounded-xl bg-accent px-6 py-4 text-center text-lg font-bold text-ink transition-colors hover:bg-accent-strong"
      >
        Ver e baixar as fotos
      </a>

      <div className="mt-8">
        <Link
          href="/galeria"
          className="text-sm font-semibold text-accent hover:underline"
        >
          Ver mais fotos do Clay →
        </Link>
      </div>
    </section>
  );
}
