import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/site";

const PASTA =
  "https://drive.google.com/drive/folders/1xPpaiW89En8RfpGOK0rUu3BQA-doGz1p?usp=sharing";

const TITULO = "Fotos 11 Anos Clay Highway Bar | Bar de Rock em Curitiba";
const DESCRICAO =
  "Veja as fotos da festa de 11 anos do Clay Highway Bar, o bar de rock de Curitiba. Shows, público e muito rock na Linha Verde.";

export const metadata: Metadata = {
  // `absolute` evita o nome duplicado do template do layout ("%s · Clay Highway Bar").
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: "/fotos-11-anos" },
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: `${SITE.url}/fotos-11-anos`,
    images: [
      {
        url: "/og/aniversario-11-anos-clay-highway-bar-12-12.jpg",
        alt: "Aniversário de 11 anos do Clay Highway Bar, Curitiba",
      },
    ],
  },
};

export default function Fotos11AnosPage() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <Image
        src="/ambiente-casa-cheia-clay-highway-bar-curitiba.jpg"
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(13,13,14,0.95) 0%, rgba(13,13,14,0.75) 50%, rgba(13,13,14,0.65) 100%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-3xl px-5 py-16 text-center">
        <Image
          src="/logo-clay-highway.webp"
          alt="Clay Highway Bar"
          width={220}
          height={220}
          priority
          className="mx-auto h-auto w-40 sm:w-52"
        />
        <h1 className="font-display mt-6 text-4xl text-white drop-shadow-lg sm:text-5xl">
          Fotos do Aniversário de 11 Anos do Clay Highway Bar
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-fog">
          Foi lindo, foi irado, foi histórico! Confira as fotos da festa de 11
          anos do Clay Highway Bar, o bar de rock de Curitiba. Valeu, Curitiba!
        </p>
        <a
          href={PASTA}
          target="_blank"
          rel="noopener"
          className="glow-accent mt-8 inline-block rounded-xl bg-accent px-10 py-5 text-xl font-bold text-ink transition-colors hover:bg-accent-strong"
        >
          Ver as fotos
        </a>
      </div>
    </section>
  );
}
