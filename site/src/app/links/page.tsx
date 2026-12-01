import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { links } from "@/content/links";
import { LinkButton } from "@/components/ui/LinkButton";

export const metadata: Metadata = pageMeta({
  title: `${site.name} | Links`,
  description:
    "Canais de contato do escritório Flávia Machado Advogados Associados: site, WhatsApp das advogadas, redes sociais e localização em Juiz de Fora.",
  path: "/links",
  rawTitle: true,
  // Página utilitária, feita para o link da bio. Fora da busca orgânica para
  // não competir com a home, que cobre o mesmo assunto com mais profundidade.
  noindex: true,
});

export default function LinksPage() {
  // Item sem url ainda não foi confirmado e não entra na página.
  const itens = links.itens.filter((i) => i.url);

  return (
    <main className="flex min-h-screen flex-col bg-soft px-5 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        <header className="text-center">
          <Image
            src={site.logo}
            alt={site.name}
            width={444}
            height={120}
            priority
            className="mx-auto h-12 w-auto sm:h-14"
          />

          <div className="relative mx-auto mt-7 h-28 w-28 overflow-hidden rounded-full ring-4 ring-white shadow-card sm:h-32 sm:w-32">
            <Image
              src="/equipe/congresso-tratadas/equipe-duas-congresso.jpg"
              alt="Dra. Flávia Vieira Machado e Dra. Marina de Assis Siqueira Brinati"
              fill
              priority
              sizes="128px"
              className="object-cover object-[46%_22%]"
            />
          </div>

          <h1 className="mt-5 font-serif text-[1.65rem] leading-tight text-navy text-balance">
            {links.titulo}
          </h1>
          <p className="mt-2 text-sm font-medium text-brand-gold">
            {links.subtitulo}
          </p>
          <p className="mx-auto mt-4 max-w-[38ch] text-[15px] leading-relaxed text-muted text-pretty">
            {links.descricao}
          </p>
        </header>

        <nav className="mt-9 flex flex-col gap-3" aria-label="Canais de contato">
          {itens.map((item) => (
            <LinkButton key={item.id} item={item} />
          ))}
        </nav>

        <footer className="mt-12 text-center">
          <p className="text-xs leading-relaxed text-muted">
            {site.addressFull}
          </p>
          <p className="mt-1 text-xs text-muted">{site.hours}</p>
          <p className="mx-auto mt-5 max-w-[42ch] text-[11px] leading-relaxed text-muted/80">
            {site.compliance}
          </p>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-muted/80">
            <Link href="/politica-de-privacidade" className="hover:text-navy">
              Política de privacidade
            </Link>
            <span aria-hidden>·</span>
            <Link href="/termos-de-uso" className="hover:text-navy">
              Termos de uso
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
