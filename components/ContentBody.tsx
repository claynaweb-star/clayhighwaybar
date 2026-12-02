import Link from "next/link";
import type { Block } from "@/lib/blog";

/**
 * Renderiza texto com marcação inline simples: **negrito** e [texto](/rota).
 * Todos os links do conteúdo são internos, então usam next/link.
 */
function Inline({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      nodes.push(
        <Link key={key++} href={m[2]} className="text-accent hover:underline">
          {m[1]}
        </Link>,
      );
    } else {
      nodes.push(
        <strong key={key++} className="font-semibold text-white">
          {m[3]}
        </strong>,
      );
    }
    last = regex.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

/** Renderiza o corpo de um artigo (blocos) com o visual do site. */
export function ContentBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                className="font-display pt-2 text-2xl text-white sm:text-3xl"
              >
                <Inline text={b.text} />
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1.5 pl-5">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-1.5 pl-5">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "faq":
            return (
              <div key={i} className="space-y-4">
                <h2 className="font-display pt-2 text-2xl text-white sm:text-3xl">
                  Perguntas frequentes
                </h2>
                <dl className="space-y-4">
                  {b.items.map((it, j) => (
                    <div key={j}>
                      <dt className="font-semibold text-white">
                        <Inline text={it.q} />
                      </dt>
                      <dd className="mt-1 text-fog">
                        <Inline text={it.a} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
