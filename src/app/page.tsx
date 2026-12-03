import { Logo } from "@/components/Logo";
import { Cena } from "@/components/Cena";
import { SeletorTema } from "@/components/SeletorTema";
import { AvisoInstalar } from "@/components/AvisoInstalar";
import { HoraDaHistoria } from "@/components/HoraDaHistoria";
import { BotaoSair } from "@/components/BotaoSair";
import { HistoriasRecentes } from "@/components/HistoriasRecentes";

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

      <HistoriasRecentes />

      <section className="rounded-3xl bg-superficie p-4">
        <SeletorTema rotulo="Tema do app" />
      </section>
    </main>
  );
}
