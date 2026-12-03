import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Cena } from "@/components/Cena";
import { SeletorTema } from "@/components/SeletorTema";
import { AvisoInstalar } from "@/components/AvisoInstalar";
import { HoraDaHistoria } from "@/components/HoraDaHistoria";
import { BotaoSair } from "@/components/BotaoSair";
import { historiasRecentes } from "@/lib/exemplo";

export default function Inicio() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="flex items-center gap-3">
        <Logo tamanho={40} />
        <div>
          <p className="font-titulo text-lg font-bold leading-none">Era Uma Vez Você</p>
          <p className="text-sm text-suave">Boa noite, família</p>
        </div>
        <div className="ml-auto">
          <BotaoSair />
        </div>
      </header>

      <section className="overflow-hidden rounded-[28px] bg-superficie">
        <div className="h-36">
          <Cena />
        </div>
        <div className="p-5">
          <HoraDaHistoria />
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
                    {h.nome} · {h.quando}
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-suave" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 px-1 text-xs text-suave">Histórias de exemplo, até o gerador ficar pronto.</p>
      </section>

      <section className="rounded-3xl bg-superficie p-4">
        <SeletorTema rotulo="Tema do app" />
      </section>
    </main>
  );
}
