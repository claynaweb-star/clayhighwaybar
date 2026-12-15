import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEventById } from "@/lib/events";
import { SITE, ogImageForBanner } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Galeria de fotos dos shows | Clay Highway Bar" },
  description:
    "Fotos do Clay Highway Bar em Curitiba: público lotado, bandas no palco, o ambiente da casa na Linha Verde e os petiscos. Veja as noites de rock.",
  alternates: { canonical: "/galeria" },
  openGraph: {
    title: "Galeria de fotos dos shows | Clay Highway Bar",
    description:
      "Público, bandas ao vivo e o clima das noites de rock no Clay Highway Bar, Curitiba.",
    url: `${SITE.url}/galeria`,
  },
};

export default function GaleriaPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <header className="border-b border-border pb-8">
        <p className="text-sm font-semibold tracking-widest text-accent">
          GALERIA
        </p>
        <h1 className="font-display mt-2 text-4xl text-white sm:text-5xl">
          As noites no Clay
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Público na energia, banda no palco, a casa cheia na Linha Verde e o
          melhor da cozinha e do bar. Um gostinho do que rola em cada show.
        </p>
      </header>

      <div className="mt-10 flex justify-center">
        <Link
          href="/fotos-11-anos"
          className="glow-accent rounded-xl bg-accent px-8 py-4 text-lg font-bold text-ink transition-colors hover:bg-accent-strong"
        >
          Fotos dos 11 anos
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link
          href="/fotos/halloween-2026"
          className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-accent/50 bg-surface p-3 transition-colors hover:border-accent sm:p-4"
        >
          <Image
            src={ogImageForBanner(getEventById("halloween-no-clay")?.banner)}
            alt="Fotos do Halloween 2026 no Clay Highway Bar"
            width={160}
            height={100}
            sizes="160px"
            className="h-20 w-32 shrink-0 rounded-lg border border-border object-cover sm:h-24 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-widest text-accent">
              ÁLBUM
            </p>
            <h2 className="font-display mt-1 text-2xl text-white transition-colors group-hover:text-accent">
              Fotos do Halloween 2026
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Veja e baixe as fotos da festa.
            </p>
          </div>
          <span
            aria-hidden
            className="hidden shrink-0 text-accent transition-transform group-hover:translate-x-1 sm:block"
          >
            →
          </span>
        </Link>

        <Link
          href="/fotos/baile-do-hawaii-2026"
          className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-accent/50 bg-surface p-3 transition-colors hover:border-accent sm:p-4"
        >
          <Image
            src={ogImageForBanner(getEventById("baile-do-hawaii")?.banner)}
            alt="Fotos do Baile do Hawaii 2026 no Clay Highway Bar"
            width={160}
            height={100}
            sizes="160px"
            className="h-20 w-32 shrink-0 rounded-lg border border-border object-cover sm:h-24 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-widest text-accent">
              ÁLBUM
            </p>
            <h2 className="font-display mt-1 text-2xl text-white transition-colors group-hover:text-accent">
              Fotos do Baile do Hawaii 2026
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Veja e baixe as fotos da festa.
            </p>
          </div>
          <span
            aria-hidden
            className="hidden shrink-0 text-accent transition-transform group-hover:translate-x-1 sm:block"
          >
            →
          </span>
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {SITE.galleryPhotos.map((photo, i) => (
          <figure
            key={photo.src}
            className={`group relative aspect-square overflow-hidden rounded-xl border border-border ${
              i % 5 === 0 ? "col-span-2 row-span-2" : ""
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-3 pb-2 pt-8 text-xs font-medium text-fog">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/agenda"
          className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
        >
          Ver agenda de shows
        </Link>
        <Link
          href="/cardapio"
          className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
        >
          Ver o cardápio
        </Link>
      </div>
    </section>
  );
}
