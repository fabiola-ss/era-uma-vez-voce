import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Cena } from "@/components/Cena";
import { SeletorTema } from "@/components/SeletorTema";
import { AvisoInstalar } from "@/components/AvisoInstalar";
import { criancasExemplo, historiasRecentes } from "@/lib/exemplo";

export default function Inicio() {
  const nomeDe = (id: string) => criancasExemplo.find((c) => c.id === id)?.nome ?? "";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="flex items-center gap-3">
        <Logo tamanho={40} />
        <div>
          <p className="font-titulo text-lg font-bold leading-none">Era Uma Vez Você</p>
          <p className="text-sm text-suave">Boa noite, família</p>
        </div>
      </header>

      <section className="overflow-hidden rounded-[28px] bg-superficie">
        <div className="h-36">
          <Cena />
        </div>
        <div className="p-5">
          <h1 className="text-3xl font-extrabold">Hora da história</h1>
          <p className="mt-1 text-suave">Para quem vai ser a história de hoje?</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {criancasExemplo.map((c) => (
              <Link
                key={c.id}
                href="/historia/exemplo"
                className="flex items-center gap-3 rounded-2xl bg-fundo p-3 transition-transform active:scale-95"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-destaque font-titulo text-xl font-extrabold text-sobre-destaque">
                  {c.nome[0]}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-bold">{c.nome}</span>
                  <span className="block text-sm text-suave">{c.idade} anos</span>
                </span>
              </Link>
            ))}
          </div>
          <Link
            href="/historia/exemplo"
            className="mt-4 flex h-14 items-center justify-center rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque transition-transform active:scale-95"
          >
            Criar a história de hoje
          </Link>
        </div>
      </section>

      <AvisoInstalar />

      <section>
        <h2 className="text-xl font-bold">Histórias recentes</h2>
        <ul className="mt-3 divide-y divide-tinta/10 rounded-3xl bg-superficie">
          {historiasRecentes.map((h, i) => (
            <li key={i}>
              <Link href={`/historia/${h.id}`} className="flex items-center justify-between gap-3 px-4 py-3.5">
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{h.titulo}</span>
                  <span className="block text-sm text-suave">
                    {nomeDe(h.criancaId)} · {h.quando}
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-suave" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-superficie p-4">
        <SeletorTema rotulo="Tema do app" />
      </section>

      <p className="text-center text-xs text-suave">Tela de exemplo: crianças e histórias fictícias.</p>
    </main>
  );
}
