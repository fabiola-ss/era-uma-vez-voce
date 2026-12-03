import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Playfair_Display } from "next/font/google";
import {
  ArrowUpRight,
  BookOpenText,
  ChatsCircle,
  Check,
  DeviceMobile,
  Dog,
  Heart,
  MoonStars,
  NotePencil,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkle,
  Star,
  Student,
  Sun,
  TextAa,
} from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/Logo";
import { historiaExemplo } from "@/lib/exemplo";
import { LINK_COMPRA, PRECO_ANUAL } from "@/lib/oferta";
import s from "./vendas.module.css";

const elegante = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--fonte-elegante",
});

export const metadata: Metadata = {
  title: "Era Uma Vez Você | Histórias de dormir em que seu filho é o herói",
  description:
    "Uma história nova por noite, feita para a idade da criança, com o nome, os gostos e as pessoas queridas dela. Para crianças de 2 a 8 anos.",
};

// Paleta clara da página de vendas (o app mantém o modo noturno).
// fundo #FBFAFF · lavanda clara #F1EEFF · tinta #121638 · texto suave #55587E
// blocos: lavanda #C9C4F2 · céu #A9D4F5 · pêssego #F8B99F · ouro #F5C86A · menta #A6DEC6

/** Variáveis de animação (ordem e lado) passadas pelo estilo. */
const v = (o: Record<string, number>) => o as CSSProperties;

const titulo = "font-[family-name:var(--fonte-elegante)] font-medium tracking-[-0.01em]";

/** Traço dourado à mão sob a palavra em destaque. */
function Sublinhado({ rolagem = false }: { rolagem?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 14"
      preserveAspectRatio="none"
      className={`${rolagem ? s.tracoRolagem : s.traco} absolute -bottom-2 left-0 h-3 w-full`}
      aria-hidden
    >
      <path pathLength={1} d="M3 10 C 50 3, 120 2, 197 7" fill="none" stroke="#F5C86A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function BotaoComprar({ largo = false }: { largo?: boolean }) {
  return (
    <a
      href={LINK_COMPRA}
      className={`group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#121638] pl-7 pr-2 text-[17px] font-bold text-white shadow-[0_12px_30px_-12px_rgb(18_22_56/0.6)] transition-transform hover:-translate-y-0.5 active:scale-[0.98] ${
        largo ? "w-full justify-between" : ""
      }`}
    >
      Quero começar
      <span className="grid size-10 place-items-center rounded-full bg-[#F5C86A] text-[#121638] transition-transform group-hover:rotate-45">
        <ArrowUpRight size={20} weight="bold" className={s.seta} aria-hidden />
      </span>
    </a>
  );
}

/** Bloco colorido com ilustração. Pode receber uma foto real no lugar, depois. */
function Bloco({
  cor,
  Icone,
  iconeCor,
  jeito,
  i,
  className = "",
}: {
  cor: string;
  Icone: typeof Star;
  iconeCor: string;
  jeito: string;
  i: number;
  className?: string;
}) {
  return (
    <div className={`${s.bloco} relative grid place-items-center overflow-hidden rounded-[28px] ${cor} ${className}`} style={v({ "--i": i })}>
      <span className="absolute -right-6 -top-6 size-24 rounded-full bg-white/25" aria-hidden />
      <span className="absolute -bottom-8 -left-4 size-28 rounded-full bg-white/20" aria-hidden />
      <Icone size={84} weight="duotone" className={`${jeito} relative ${iconeCor}`} aria-hidden />
    </div>
  );
}

/** Prévia real da tela inicial do app (modo noturno do app). */
function CelularInicio() {
  return (
    <div className="relative mx-auto w-[236px] rounded-[40px] border-[7px] border-[#121638] bg-[#121638] p-3.5 pt-7 shadow-[0_30px_70px_-24px_rgb(18_22_56/0.55)]">
      <span className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0B0E26]" aria-hidden />
      <div className="rounded-3xl bg-[#1E2452] p-4">
        <p className="font-titulo text-lg font-extrabold text-[#EEEAFF]">Hora da história</p>
        <p className="mt-0.5 text-[11px] text-[#AEABDB]">Para quem vai ser a história de hoje?</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { n: "Pedro", i: 5, ativo: true },
            { n: "Alice", i: 3, ativo: false },
          ].map((c) => (
            <div
              key={c.n}
              className={`flex items-center gap-2 rounded-2xl border-2 bg-[#121638] p-2 ${c.ativo ? "border-[#F5C86A]" : "border-transparent"}`}
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#F5C86A] font-titulo text-sm font-extrabold text-[#121638]">
                {c.n[0]}
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] font-bold text-[#EEEAFF]">{c.n}</span>
                <span className="block whitespace-nowrap text-[10px] text-[#AEABDB]">{c.i} anos</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] font-bold text-[#EEEAFF]">Sobre o que vai ser hoje?</p>
        <p className="mt-1 rounded-xl border-2 border-[#EEEAFF]/15 bg-[#121638] px-2.5 py-2 text-[11px] text-[#AEABDB]">
          um foguete feito de estrelas
        </p>
        <p className={`${s.toque} mt-3 grid h-10 place-items-center rounded-full bg-[#F5C86A] text-[13px] font-extrabold text-[#121638]`}>
          Criar a história de Pedro
        </p>
      </div>
      <p className="mt-3 px-1 text-[11px] font-bold text-[#AEABDB]">Histórias de vocês</p>
      <div className="mt-2 space-y-1.5 px-1 pb-1 text-[11px] text-[#EEEAFF]">
        <p className="truncate rounded-xl bg-[#1E2452] px-2.5 py-2">{historiaExemplo.titulo}</p>
        <p className="truncate rounded-xl bg-[#1E2452] px-2.5 py-2">Alice e a Tartaruga que Brilhava</p>
      </div>
    </div>
  );
}

const VALORES = [
  { Icone: Student, cor: "bg-[#C9C4F2]", titulo: "Feita para a idade", texto: "De 2 a 8 anos" },
  { Icone: TextAa, cor: "bg-[#F8B99F]", titulo: "Palavras novas", texto: "Vocabulário toda noite" },
  { Icone: Heart, cor: "bg-[#A6DEC6]", titulo: "Momento de vocês", texto: "Conversa e diário" },
];

const FASES = ["Medo do escuro", "Escola nova", "Irmãozinho chegando", "Largar a fralda", "Coragem", "Gentileza", "Dormir no próprio quarto"];

const INCLUI = [
  "Uma história nova por noite",
  "Um perfil para cada filho",
  "Lição, palavras novas e perguntas",
  "Diário de memórias",
  "Modo noturno e 4 temas de cores",
];

const DUVIDAS = [
  {
    p: "Para qual idade é?",
    r: "Para crianças de 2 a 8 anos. A história muda de acordo com a idade: frases mais curtas para os pequenos, aventuras com mais detalhes para os maiores.",
  },
  {
    p: "Preciso baixar na loja de aplicativos?",
    r: "Não. Você abre o link no celular e coloca o app na tela inicial, como um ícone. Funciona no Android e no iPhone.",
  },
  {
    p: "Como recebo o acesso?",
    r: "Logo depois da compra chega o link do app no seu e-mail. Você cria a sua senha com o mesmo e-mail da compra e já pode criar a primeira história.",
  },
  {
    p: "As histórias são seguras para criança?",
    r: "Sim. Cada história segue regras de escrita para a idade: nada de sustos, vilões assustadores ou finais tristes. O final é sempre calmo, para ajudar a dormir.",
  },
  {
    p: "Serve para mais de um filho?",
    r: "Serve. Você cria um perfil para cada criança e escolhe para quem é a história de cada noite.",
  },
  {
    p: "E se eu não gostar?",
    r: "Você tem 7 dias de garantia. Se não for para a sua família, devolvemos o valor inteiro.",
  },
];

export default function PaginaVendas() {
  const palavra = historiaExemplo.palavras[0];
  return (
    <div className={`${elegante.variable} min-h-dvh overflow-x-clip bg-[#FBFAFF] font-sans text-[#121638]`}>
      {/* Cabeçalho */}
      <header className="mx-auto flex h-18 max-w-6xl items-center gap-3 px-4 pt-[env(safe-area-inset-top)] md:px-8">
        <Link href="/vendas" className="flex items-center gap-2.5" aria-label="Era Uma Vez Você, início">
          <Logo tamanho={36} />
          <span className={`${titulo} text-[19px] font-semibold leading-none`}>Era Uma Vez Você</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-7 text-[15px] font-semibold text-[#55587E] md:flex" aria-label="Página">
          <a href="#como-funciona" className="hover:text-[#121638]">
            Como funciona
          </a>
          <a href="#preco" className="hover:text-[#121638]">
            Preço
          </a>
          <a href="#duvidas" className="hover:text-[#121638]">
            Dúvidas
          </a>
        </nav>
        <Link
          href="/entrar"
          className="ml-auto inline-flex h-11 items-center rounded-full border border-[#121638]/15 bg-white px-5 text-[15px] font-bold transition-colors hover:border-[#121638]/40 md:ml-6"
        >
          Entrar
        </Link>
      </header>

      <main>
        {/* Topo */}
        <section className="relative overflow-hidden">
          <span
            className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(circle,#EDE9FF_0%,transparent_65%)]"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute -right-40 top-40 size-[480px] rounded-full bg-[radial-gradient(circle,#FFF1D6_0%,transparent_65%)]"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-8 md:grid-cols-[1.05fr_1fr] md:items-center md:px-8 md:pb-24 md:pt-14">
            <div>
              <p style={v({ "--i": 0 })} className={`${s.entra} inline-flex h-9 items-center gap-2 rounded-full border border-[#121638]/10 bg-white px-4 text-sm font-bold text-[#55587E]`}>
                <Star size={16} weight="fill" className="text-[#F5C86A]" aria-hidden />
                Para crianças de 2 a 8 anos
              </p>
              <h1 style={v({ "--i": 1 })} className={`${s.entra} ${titulo} mt-5 text-[2.65rem] leading-[1.08] md:text-[3.6rem]`}>
                Toda noite, uma história em que{" "}
                <span className="relative inline-block pb-1 italic">
                  seu filho
                  <Sublinhado />
                </span>{" "}
                é o herói
              </h1>
              <p style={v({ "--i": 2 })} className={`${s.entra} mt-6 max-w-[40ch] text-lg leading-relaxed text-[#55587E]`}>
                Você conta como a criança é. O app escreve uma história nova, do jeitinho da idade dela.
              </p>
              <div style={v({ "--i": 3 })} className={`${s.entra} mt-8 flex flex-col gap-3 sm:flex-row sm:items-center`}>
                <BotaoComprar />
                <Link
                  href="/historia/exemplo"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-[#121638]/15 bg-white px-6 text-[17px] font-bold transition-colors hover:border-[#121638]/40"
                >
                  <BookOpenText size={22} weight="duotone" className="text-[#F28C6B]" aria-hidden />
                  Ler uma história de exemplo
                </Link>
              </div>
            </div>

            {/* Mosaico colorido: espaços prontos para fotos reais */}
            <div className="relative pb-8">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <Bloco i={0} jeito={s.livro} cor="bg-[#F8B99F]" Icone={BookOpenText} iconeCor="text-[#B4472A]" className="aspect-square" />
                <Bloco i={1} jeito={s.foguete} cor="bg-[#A9D4F5]" Icone={Rocket} iconeCor="text-[#1F5E99]" className="aspect-square translate-y-8" />
                <Bloco i={2} jeito={s.lua} cor="bg-[#C9C4F2]" Icone={MoonStars} iconeCor="text-[#4A43A8]" className="aspect-square" />
                <Bloco i={3} jeito={s.cachorro} cor="bg-[#F5C86A]" Icone={Dog} iconeCor="text-[#8A5A00]" className="aspect-square translate-y-8" />
              </div>
              <Sparkle size={34} weight="fill" className={`${s.flutua} absolute -left-3 top-1/2 text-[#F5C86A]`} aria-hidden />
              <Star size={28} weight="fill" className={`${s.flutua2} absolute -right-2 -top-3 text-[#C9C4F2]`} aria-hidden />
            </div>
          </div>
        </section>

        {/* Faixa de valores */}
        <section className="border-y border-[#121638]/[0.07] bg-white">
          <ul className="mx-auto grid max-w-6xl gap-5 px-4 py-7 sm:grid-cols-3 md:px-8">
            {VALORES.map(({ Icone, cor, titulo: t, texto }, i) => (
              <li key={t} style={v({ "--i": i })} className={`${s.pop} flex items-center gap-4 sm:justify-center`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${cor}`}>
                  <Icone size={26} weight="duotone" className="text-[#121638]" aria-hidden />
                </span>
                <span>
                  <span className={`${titulo} block text-xl`}>{t}</span>
                  <span className="block text-[15px] text-[#55587E]">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-20 md:px-8 md:py-28">
          <h2 className={`${s.revela} ${titulo} max-w-[16ch] text-[2.3rem] leading-[1.1] md:text-5xl`}>
            Três toques e a história <span className="italic">está pronta</span>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.1fr] md:grid-rows-2">
            <div style={v({ "--lado": 1, "--i": 1 })} className={`${s.vem} relative order-2 overflow-hidden rounded-[32px] bg-[#EDE9FF] p-7 pb-0 md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:p-9 md:pb-0`}>
              <p className={`${titulo} text-[1.7rem] leading-tight`}>Escolha a criança e toque em Criar</p>
              <p className="mt-2 max-w-[36ch] text-[16px] leading-relaxed text-[#55587E]">
                Se quiser, diga o tema da noite. Em cerca de um minuto, a história está pronta para ler.
              </p>
              <div className="mt-8 translate-y-6">
                <CelularInicio />
              </div>
            </div>
            <div style={v({ "--lado": -1 })} className={`${s.vem} order-1 rounded-[32px] bg-[#FFE9DF] p-7 md:order-none md:col-start-1 md:row-start-1 md:p-9`}>
              <span className="grid size-12 place-items-center rounded-2xl bg-[#F8B99F]">
                <NotePencil size={26} weight="duotone" aria-hidden />
              </span>
              <p className={`${titulo} mt-5 text-[1.7rem] leading-tight`}>Conte como seu filho é</p>
              <p className="mt-2 text-[16px] leading-relaxed text-[#55587E]">
                Nome, jeito de ser, bichinho, cor favorita, as pessoas queridas e a fase que ele está vivendo. Uma vez só.
              </p>
            </div>
            <div style={v({ "--lado": -1, "--i": 1 })} className={`${s.vem} order-3 rounded-[32px] bg-[#E4F5EC] p-7 md:order-none md:col-start-1 md:row-start-2 md:p-9`}>
              <span className="grid size-12 place-items-center rounded-2xl bg-[#A6DEC6]">
                <MoonStars size={26} weight="duotone" aria-hidden />
              </span>
              <p className={`${titulo} mt-5 text-[1.7rem] leading-tight`}>Leiam juntinhos na cama</p>
              <p className="mt-2 text-[16px] leading-relaxed text-[#55587E]">
                Letra grande, modo noturno para não acordar ninguém e um final calmo que ajuda a dormir.
              </p>
            </div>
          </div>
        </section>

        {/* Depois do Fim */}
        <section className="bg-[#F1EEFF]">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
            <div>
              <h2 className={`${s.revela} ${titulo} text-[2.3rem] leading-[1.1] md:text-5xl`}>
                Depois do Fim, <span className="italic">um momento só de vocês</span>
              </h2>
              <p className={`${s.revela} mt-5 max-w-[44ch] text-[17px] leading-relaxed text-[#55587E]`}>
                Cada história termina com uma lição, palavras novas para aprender e perguntas para conversar. As respostas
                vão para o diário de memórias.
              </p>
              <p className="mt-8 text-sm font-bold text-[#55587E]">Histórias que acolhem cada fase</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {FASES.map((f, i) => (
                  <li key={f} style={v({ "--i": i })} className={`${s.pop} rounded-full border border-[#121638]/10 bg-white px-4 py-2 text-[15px] font-semibold`}>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto grid w-full max-w-md gap-4">
              <div style={v({ "--lado": -1 })} className={`${s.leque} -rotate-2 rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(18_22_56/0.5)]`}>
                <p className="flex items-center gap-2 text-sm font-bold text-[#B4472A]">
                  <TextAa size={18} weight="bold" aria-hidden /> Palavra nova de hoje
                </p>
                <p className={`${titulo} mt-2 text-4xl`}>{palavra.termo}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-[#55587E]">{palavra.significado}</p>
              </div>
              <div style={v({ "--lado": 1, "--i": 1 })} className={`${s.leque} ml-6 rotate-1 rounded-[28px] bg-[#FFF4DA] p-6`}>
                <p className="flex items-center gap-2 text-sm font-bold text-[#8A5A00]">
                  <ChatsCircle size={18} weight="bold" aria-hidden /> Para conversar com Pedro
                </p>
                <p className="mt-2 text-[17px] font-semibold leading-snug">{historiaExemplo.perguntas[0]}</p>
              </div>
              <div style={v({ "--lado": -1, "--i": 2 })} className={`${s.leque} -rotate-1 rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(18_22_56/0.5)]`}>
                <p className="flex items-center gap-2 text-sm font-bold text-[#4A43A8]">
                  <Heart size={18} weight="fill" aria-hidden /> Diário de memórias
                </p>
                <p className="mt-2 text-[16px] italic leading-relaxed text-[#55587E]">
                  Pedro disse que a estrelinha ia se chamar Brilhinho.
                </p>
              </div>
              <Sun size={44} weight="duotone" className={`${s.flutua} absolute -right-4 -top-6 text-[#F5C86A]`} aria-hidden />
            </div>
          </div>
        </section>

        {/* Preço */}
        <section id="preco" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-20 md:px-8 md:py-28">
          <h2 className={`${s.revela} ${titulo} mx-auto max-w-[18ch] text-center text-[2.3rem] leading-[1.1] md:text-5xl`}>
            Um ano de histórias,{" "}
            <span className="relative inline-block pb-1 italic">
              pagamento único
              <Sublinhado rolagem />
            </span>
          </h2>

          <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-[1fr_1.25fr_1fr] md:items-center">
            <div style={v({ "--lado": -1, "--i": 1 })} className={`${s.vem} order-2 rounded-[28px] bg-[#E4F5EC] p-7 md:order-1`}>
              <ShieldCheck size={34} weight="duotone" aria-hidden />
              <p className={`${titulo} mt-4 text-2xl`}>Garantia de 7 dias</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#55587E]">Se não for para a sua família, devolvemos o valor inteiro.</p>
            </div>

            <div className={`${s.destaque} relative order-1 rounded-[32px] border border-[#121638]/10 bg-white p-7 pt-10 shadow-[0_30px_70px_-35px_rgb(18_22_56/0.45)] md:order-2 md:p-9 md:pt-11`}>
              <span className="absolute -top-4 left-1/2 inline-flex h-8 -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-[#F5C86A] px-4 text-sm font-bold">
                Acesso por 12 meses
              </span>
              <p className="text-center font-bold text-[#55587E]">Plano anual</p>
              <p className={`${titulo} mt-1 text-center text-6xl font-semibold`}>{PRECO_ANUAL}</p>
              <p className="mt-1 text-center text-[15px] text-[#55587E]">à vista ou parcelado no cartão</p>
              <ul className="mt-6 space-y-3 border-t border-[#121638]/10 pt-6">
                {INCLUI.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[16px] font-semibold">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDE9FF] text-[#4A43A8]">
                      <Check size={14} weight="bold" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <BotaoComprar largo />
              </div>
            </div>

            <div style={v({ "--lado": 1, "--i": 1 })} className={`${s.vem} order-3 rounded-[28px] bg-[#FFE9DF] p-7`}>
              <DeviceMobile size={34} weight="duotone" aria-hidden />
              <p className={`${titulo} mt-4 text-2xl`}>Direto no celular</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#55587E]">Sem loja de aplicativos. Abra o link e coloque na tela inicial.</p>
            </div>
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="scroll-mt-6 border-t border-[#121638]/[0.07] bg-white px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <h2 className={`${s.revela} ${titulo} text-center text-[2.3rem] leading-[1.1] md:text-5xl`}>Dúvidas de mães e pais</h2>
            <div className="mt-10 divide-y divide-[#121638]/10 border-y border-[#121638]/10">
              {DUVIDAS.map((d, i) => (
                <details key={d.p} style={v({ "--i": i })} className={`${s.duvida} ${s.revela}`}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold">
                    {d.p}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F1EEFF]">
                      <Plus size={18} weight="bold" className={`${s.sinal} transition-transform`} aria-hidden />
                    </span>
                  </summary>
                  <p className={`${s.resposta} pb-5 pr-12 text-[16px] leading-relaxed text-[#55587E]`}>{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Fechamento */}
        <section className="bg-white px-4 pb-16 md:px-8">
          <div className={`${s.destaque} relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-gradient-to-br from-[#EDE9FF] via-[#F6F0FF] to-[#FFF1D6] px-6 py-16 text-center md:py-20`}>
            <MoonStars size={46} weight="duotone" className={`${s.lua} mx-auto text-[#4A43A8]`} aria-hidden />
            <h2 className={`${s.revela} ${titulo} mx-auto mt-5 max-w-[18ch] text-[2.3rem] leading-[1.1] md:text-5xl`}>
              A próxima história pode ser <span className="italic">hoje à noite</span>
            </h2>
            <div className="mt-8">
              <BotaoComprar />
            </div>
            <Star size={26} weight="fill" className={`${s.flutua} absolute left-[8%] top-10 text-[#F5C86A]`} aria-hidden />
            <Sparkle size={30} weight="fill" className={`${s.flutua2} absolute bottom-10 right-[9%] text-[#C9C4F2]`} aria-hidden />
          </div>
        </section>
      </main>

      <footer className="bg-white px-4 pb-28 md:px-8 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-[#121638]/10 pt-6 text-sm text-[#55587E] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Era Uma Vez Você</p>
          <Link href="/entrar" className="inline-flex h-11 items-center font-semibold hover:text-[#121638]">
            Já é cliente? Entrar no app
          </Link>
        </div>
      </footer>

      {/* Barra de compra no celular: sobe quando a pessoa passa do topo */}
      <div
        className={`${s.barra} fixed inset-x-0 bottom-0 z-40 items-center justify-between gap-3 border-t border-[#121638]/10 bg-white/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md`}
      >
        <p className="leading-tight">
          <span className={`${titulo} block text-2xl font-semibold`}>{PRECO_ANUAL}</span>
          <span className="block text-[13px] text-[#55587E]">um ano de histórias</span>
        </p>
        <BotaoComprar />
      </div>
    </div>
  );
}
