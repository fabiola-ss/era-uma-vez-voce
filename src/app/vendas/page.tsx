import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenText,
  Check,
  DeviceMobile,
  Dog,
  Heart,
  Moon,
  MoonStars,
  Palette,
  Plus,
  Rocket,
  ShieldCheck,
  Smiley,
  Sparkle,
  Star,
} from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/Logo";
import { historiaExemplo } from "@/lib/exemplo";
import { LINK_COMPRA, PRECO_ANUAL } from "@/lib/oferta";
import s from "./vendas.module.css";

export const metadata: Metadata = {
  title: "Era Uma Vez Você | Histórias de dormir em que seu filho é o herói",
  description:
    "Uma história nova por noite, feita para a idade da criança, com o nome, os gostos e as pessoas queridas dela. Para crianças de 2 a 8 anos.",
};

// Paleta da marca (Noite Estrelada).
// noite #121638 · noite clara #1E2452 · ouro #F5C86A · lavanda #AEABDB · lua #EEEAFF

function BotaoComprar({ escuro = false, largo = false }: { escuro?: boolean; largo?: boolean }) {
  return (
    <a
      href={LINK_COMPRA}
      className={`group inline-flex h-14 items-center justify-between gap-4 rounded-full pl-6 pr-2 text-lg font-extrabold transition-transform hover:-translate-y-0.5 active:scale-[0.98] ${
        escuro ? "bg-[#121638] text-[#EEEAFF]" : "bg-[#F5C86A] text-[#121638]"
      } ${largo ? "w-full" : ""}`}
    >
      Quero começar
      <span
        className={`grid size-10 place-items-center rounded-full transition-transform group-hover:rotate-45 ${
          escuro ? "bg-[#F5C86A] text-[#121638]" : "bg-[#121638] text-[#F5C86A]"
        }`}
      >
        <ArrowUpRight size={20} weight="bold" aria-hidden />
      </span>
    </a>
  );
}

/** Prévia real da tela de leitura do app, com a história de exemplo. */
function CelularLeitura({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative mx-auto w-[248px] rounded-[42px] border-[7px] border-[#0B0E26] bg-[#121638] p-4 pt-7 shadow-[0_30px_80px_-20px_rgb(5_7_25/0.8)] ${className}`}
    >
      <span className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0B0E26]" aria-hidden />
      <div className="h-24 overflow-hidden rounded-3xl bg-gradient-to-b from-[#1E2452] to-[#2B3170]">
        <div className="flex h-full items-start justify-end p-4">
          <MoonStars size={34} weight="fill" className="text-[#F5C86A]" aria-hidden />
        </div>
      </div>
      <p className="mt-4 font-titulo text-xl font-extrabold leading-tight text-[#EEEAFF]">{historiaExemplo.titulo}</p>
      <p className="mt-1 text-[11px] text-[#AEABDB]">{historiaExemplo.minutos} min de leitura, para Pedro, 5 anos</p>
      <div className="relative mt-3 max-h-40 space-y-2 overflow-hidden text-[12.5px] leading-relaxed text-[#EEEAFF]/90">
        <p>{historiaExemplo.paragrafos[0]}</p>
        <p>{historiaExemplo.paragrafos[1]}</p>
        <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121638]" aria-hidden />
      </div>
    </div>
  );
}

/** Prévia real da tela inicial do app: escolher a criança e criar a história. */
function CelularInicio({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative mx-auto w-[248px] rounded-[42px] border-[7px] border-[#0B0E26] bg-[#121638] p-4 pt-8 shadow-[0_30px_80px_-20px_rgb(5_7_25/0.8)] ${className}`}
    >
      <span className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0B0E26]" aria-hidden />
      <div className="rounded-3xl bg-[#1E2452] p-4">
        <p className="font-titulo text-xl font-extrabold text-[#EEEAFF]">Hora da história</p>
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
        <p className="mt-3 grid h-10 place-items-center rounded-full bg-[#F5C86A] text-[13px] font-extrabold text-[#121638]">
          Criar a história de Pedro
        </p>
      </div>
      <p className="mt-4 px-1 text-[11px] font-bold text-[#AEABDB]">Histórias de vocês</p>
      <div className="mt-2 space-y-1.5 px-1 text-[11px] text-[#EEEAFF]">
        <p className="truncate rounded-xl bg-[#1E2452] px-2.5 py-2">Pedro e o Foguete de Estrelas</p>
        <p className="truncate rounded-xl bg-[#1E2452] px-2.5 py-2">Alice e a Tartaruga que Brilhava</p>
      </div>
    </div>
  );
}

// Estrelas do céu: posição (em %), tamanho, cor e atraso do piscar.
type Estrela = [number, number, number, string, number, "estrela" | "brilho"];
const ESTRELAS: Estrela[] = [
  [6, 13, 14, "#F5C86A", 0, "estrela"],
  [21, 17, 10, "#EEEAFF", 1.2, "brilho"],
  [36, 12, 18, "#EEEAFF", 2.1, "brilho"],
  [50, 12, 10, "#AEABDB", 1.8, "estrela"],
  [63, 15, 16, "#F5C86A", 2.6, "brilho"],
  [78, 13, 12, "#EEEAFF", 0.3, "estrela"],
  [95, 34, 12, "#F5C86A", 2.9, "estrela"],
  [97, 60, 18, "#EEEAFF", 1.5, "brilho"],
  [93, 88, 10, "#AEABDB", 0.9, "brilho"],
  [2, 70, 9, "#AEABDB", 2.3, "estrela"],
  [1, 40, 12, "#EEEAFF", 0.6, "brilho"],
  [44, 96, 12, "#F5C86A", 3.2, "estrela"],
];

/** Estrelas que piscam devagar. Ficam atrás do conteúdo. */
function CeuEstrelado({ poucas = false }: { poucas?: boolean }) {
  const lista = poucas ? ESTRELAS.filter((_, i) => i % 2 === 0) : ESTRELAS;
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {lista.map(([x, y, tam, cor, atraso, tipo], i) => {
        const Icone = tipo === "estrela" ? Star : Sparkle;
        return (
          <Icone
            key={i}
            size={tam}
            weight="fill"
            className={`${s.pisca} absolute`}
            style={{ left: `${x}%`, top: `${y}%`, color: cor, animationDelay: `${atraso}s` }}
          />
        );
      })}
    </div>
  );
}

const TEMAS_DA_VIDA = [
  { texto: "Medo do escuro", estilo: "bg-[#121638] text-[#EEEAFF] -rotate-6" },
  { texto: "Palavras novas", estilo: "bg-[#EEEAFF] text-[#121638] rotate-3" },
  { texto: "Coragem", estilo: "bg-[#EEEAFF] text-[#121638] -rotate-3" },
  { texto: "Escola nova", estilo: "bg-[#121638] text-[#EEEAFF] rotate-6" },
  { texto: "Irmãozinho chegando", estilo: "bg-[#EEEAFF] text-[#121638] rotate-2" },
  { texto: "Gentileza", estilo: "bg-[#4A4F8C] text-[#EEEAFF] -rotate-2" },
];

const RESPOSTAS = [
  { texto: "Pedro, 5 anos", Icone: Smiley, lado: "md:col-start-1 md:row-start-1 md:justify-self-end", destaque: false },
  { texto: "Ama foguetes e estrelas", Icone: Rocket, lado: "md:col-start-3 md:row-start-1", destaque: true },
  { texto: "Tem um cachorro, o Thor", Icone: Dog, lado: "md:col-start-1 md:row-start-2 md:justify-self-end", destaque: true },
  { texto: "Cor favorita: azul", Icone: Palette, lado: "md:col-start-3 md:row-start-2", destaque: false },
  { texto: "Anda com medo do escuro", Icone: Moon, lado: "md:col-start-1 md:row-start-3 md:justify-self-end", destaque: false },
];

const INCLUI = [
  "Uma história nova por noite",
  "Um perfil para cada filho",
  "Lição, palavras novas e perguntas",
  "Diário de memórias",
  "4 temas de cores para escolher",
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
  return (
    <div className="min-h-dvh bg-[#121638] font-sans text-[#EEEAFF]">
      {/* Topo */}
      <section className={`${s.ceu} relative overflow-hidden`}>
        <CeuEstrelado />
        <span className={`${s.cadente} pointer-events-none absolute`} aria-hidden />
        <Moon
          size={220}
          weight="fill"
          className="pointer-events-none absolute right-4 top-[76px] size-[84px] text-[#F5C86A] drop-shadow-[0_0_36px_rgba(245,200,106,0.55)] md:right-[7%] md:top-16 md:size-[200px]"
          aria-hidden
        />
        <header className="relative mx-auto flex h-18 max-w-6xl items-center gap-3 px-4 pt-[env(safe-area-inset-top)] md:px-8">
          <Link href="/vendas" className="flex items-center gap-2.5" aria-label="Era Uma Vez Você, início">
            <Logo tamanho={36} />
            <span className="font-titulo text-lg font-extrabold leading-none">
              Era Uma Vez <span className="text-[#F5C86A]">Você</span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-7 text-[15px] font-semibold text-[#AEABDB] md:flex" aria-label="Página">
            <a href="#como-funciona" className="hover:text-[#EEEAFF]">
              Como funciona
            </a>
            <a href="#preco" className="hover:text-[#EEEAFF]">
              Preço
            </a>
            <a href="#duvidas" className="hover:text-[#EEEAFF]">
              Dúvidas
            </a>
          </nav>
          <Link
            href="/entrar"
            className="ml-auto inline-flex h-11 items-center rounded-full bg-[#EEEAFF]/10 px-5 text-[15px] font-bold transition-colors hover:bg-[#EEEAFF]/20 md:ml-6"
          >
            Entrar
          </Link>
        </header>

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-24 pt-24 md:grid-cols-[1.35fr_1fr] md:items-end md:px-8 md:pb-32 md:pt-56">
          <div className={s.entra}>
            <h1 className="font-titulo text-[2.6rem] font-extrabold leading-[1.05] md:text-6xl">
              Histórias de dormir em que <span className="text-[#F5C86A]">seu filho</span> é o herói
            </h1>
            <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-[#AEABDB]">
              Você conta como a criança é. O app escreve uma história nova, feita para a idade dela, toda noite.
            </p>
          </div>

          <div className={`${s.entra2} md:pb-2`}>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3" aria-hidden>
                <span className="grid size-12 place-items-center rounded-full border-[3px] border-[#121638] bg-[#F5C86A] text-[#121638]">
                  <Star size={22} weight="fill" />
                </span>
                <span className="grid size-12 place-items-center rounded-full border-[3px] border-[#121638] bg-[#AEABDB] text-[#121638]">
                  <MoonStars size={22} weight="fill" />
                </span>
                <span className="grid size-12 place-items-center rounded-full border-[3px] border-[#121638] bg-[#EEEAFF] text-[#121638]">
                  <Heart size={22} weight="fill" />
                </span>
              </div>
              <p className="font-titulo text-3xl font-extrabold">2 a 8 anos</p>
            </div>
            <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed text-[#AEABDB]">
              Com o nome, os gostos e as pessoas queridas da criança. E um final calminho, que ajuda a dormir.
            </p>
            <div className="mt-6">
              <BotaoComprar largo />
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* Como é: cartão claro com o selo */}
        <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-6 px-4 md:px-8">
          <div className={`${s.cartao} -mt-12 rounded-[36px] bg-[#EEEAFF] p-4 text-[#121638] md:p-6`}>
            <span className={`${s.selo} grid size-[72px] place-items-center rounded-full border-4 border-[#EEEAFF] bg-[#121638]`}>
              <Logo tamanho={52} rotulo="Era Uma Vez Você" />
            </span>

            <div className="grid gap-6 pt-10 md:grid-cols-2 md:items-center md:gap-10 md:pt-6">
              <div className="rounded-[28px] bg-gradient-to-br from-[#1E2452] to-[#2B3170] py-8 md:py-10">
                <CelularLeitura />
              </div>
              <div className="px-2 pb-2 md:px-0">
                <span className="inline-flex h-8 items-center rounded-full bg-[#F5C86A] px-4 text-sm font-extrabold">Como é</span>
                <h2 className="mt-4 font-titulo text-[2rem] font-extrabold leading-[1.1] md:text-[2.6rem]">
                  Seu filho no centro de cada história
                </h2>
                <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#3E4370]">
                  O nome, o bichinho de estimação, a cor favorita, a vovó, o medo do escuro. Tudo vira parte da aventura, contada
                  do jeito certo para a idade.
                </p>
                <Link
                  href="/historia/exemplo"
                  className="mt-5 inline-flex h-11 items-center gap-2 font-bold text-[#121638] underline decoration-[#F5C86A] decoration-[3px] underline-offset-[6px] transition-colors hover:decoration-[#121638]"
                >
                  <BookOpenText size={20} weight="bold" aria-hidden />
                  Ler uma história de exemplo
                </Link>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2">
              <div className="flex min-h-64 flex-col justify-between rounded-[28px] bg-[#1E2452] p-6 text-[#EEEAFF]">
                <div>
                  <p className="text-sm font-bold text-[#AEABDB]">Depois do Fim</p>
                  <p className="mt-1 font-titulo text-2xl font-extrabold">Um momento só de vocês</p>
                </div>
                <div className="mt-8">
                  <p className="font-titulo text-xl font-extrabold text-[#F5C86A]">Lição, palavras novas e perguntas</p>
                  <p className="mt-1 max-w-[40ch] text-[15px] leading-relaxed text-[#AEABDB]">
                    Para conversar na cama e anotar as respostas no diário de memórias.
                  </p>
                </div>
              </div>

              <div className="relative flex min-h-72 flex-col overflow-hidden rounded-[28px] bg-[#F5C86A] p-6">
                <p className="text-sm font-bold text-[#3E4370]">Feita para a idade</p>
                <p className="mt-1 font-titulo text-2xl font-extrabold">Do jeitinho de 2 a 8 anos</p>
                <ul className="mt-6 flex flex-wrap justify-center gap-x-1 gap-y-3 md:mt-auto" aria-label="Temas que as histórias acolhem">
                  {TEMAS_DA_VIDA.map((t) => (
                    <li key={t.texto} className={`rounded-full px-4 py-2 text-[15px] font-bold shadow-[0_6px_16px_-8px_rgb(18_22_56/0.6)] ${t.estilo}`}>
                      {t.texto}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Do perfil para a história */}
        <section className="relative overflow-hidden">
          <CeuEstrelado poucas />
          <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
          <h2 className="mx-auto max-w-[18ch] text-center font-titulo text-[2rem] font-extrabold leading-[1.1] md:text-5xl">
            Você conta. <span className="text-[#F5C86A]">A história nasce.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[44ch] text-center text-[17px] leading-relaxed text-[#AEABDB]">
            Umas perguntas rápidas sobre a criança, uma vez só. Depois, toda noite, é só tocar em Criar.
          </p>

          <div className="relative mt-12 grid items-center gap-3 md:mt-16 md:grid-cols-[1fr_auto_1fr] md:grid-rows-3 md:gap-x-10 md:gap-y-6">
            {RESPOSTAS.map(({ texto, Icone, lado, destaque }, i) => (
              <p
                key={texto}
                className={`flex w-fit items-center gap-3 rounded-full py-2 pl-2 pr-5 text-[15px] font-bold ${
                  destaque ? "bg-[#F5C86A] text-[#121638]" : "bg-[#EEEAFF] text-[#121638]"
                } ${i % 2 ? "justify-self-end md:justify-self-auto" : ""} ${lado}`}
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#121638] text-[#F5C86A]">
                  <Icone size={18} weight="fill" aria-hidden />
                </span>
                {texto}
              </p>
            ))}

            <div className="order-first mb-6 md:order-none md:col-start-2 md:row-span-3 md:row-start-1 md:mb-0">
              <CelularInicio className={s.flutua} />
            </div>

            <div className="hidden size-36 place-items-center rounded-[28px] bg-[#1E2452] md:col-start-3 md:row-start-3 md:grid" aria-hidden>
              <Sparkle size={64} weight="fill" className="text-[#AEABDB]" />
            </div>
          </div>
          </div>
        </section>

        {/* Preço */}
        <section id="preco" className="scroll-mt-6 rounded-t-[40px] bg-[#1E2452] px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mx-auto max-w-[20ch] text-center font-titulo text-[2rem] font-extrabold leading-[1.1] md:text-5xl">
              <span className="text-[#F5C86A]">Um ano de histórias</span>, com pagamento único
            </h2>

            <div className="mt-12 grid gap-4 md:grid-cols-[1fr_1.2fr_1fr] md:items-center">
              <div className="order-2 rounded-[28px] bg-[#EEEAFF] p-6 text-[#121638] md:order-1">
                <ShieldCheck size={34} weight="fill" className="text-[#4A4F8C]" aria-hidden />
                <p className="mt-4 font-titulo text-2xl font-extrabold">Garantia de 7 dias</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3E4370]">
                  Se não for para a sua família, devolvemos o valor inteiro. Sem perguntas.
                </p>
              </div>

              <div className="relative order-1 rounded-[32px] bg-[#F5C86A] p-6 pt-9 text-[#121638] md:order-2 md:p-8 md:pt-10">
                <span className="absolute -top-4 left-1/2 inline-flex h-8 -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-[#121638] px-4 text-sm font-bold text-[#F5C86A]">
                  Acesso por 12 meses
                </span>
                <p className="text-center font-bold">Plano anual</p>
                <p className="mt-1 text-center font-titulo text-6xl font-extrabold">{PRECO_ANUAL}</p>
                <p className="mt-1 text-center text-[15px] font-semibold text-[#3E4370]">à vista ou parcelado no cartão</p>
                <ul className="mt-6 space-y-3 border-t-2 border-[#121638]/10 pt-6">
                  {INCLUI.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[16px] font-semibold">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#121638] text-[#F5C86A]">
                        <Check size={14} weight="bold" aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <BotaoComprar escuro largo />
                </div>
              </div>

              <div className="order-3 rounded-[28px] bg-[#EEEAFF] p-6 text-[#121638]">
                <DeviceMobile size={34} weight="fill" className="text-[#4A4F8C]" aria-hidden />
                <p className="mt-4 font-titulo text-2xl font-extrabold">Direto no celular</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3E4370]">
                  Sem loja de aplicativos. Você abre o link e coloca o app na tela inicial.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="scroll-mt-6 bg-[#1E2452] px-4 pb-20 md:px-8 md:pb-28">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-titulo text-[2rem] font-extrabold leading-[1.1] md:text-5xl">Dúvidas de mães e pais</h2>
            <div className="mt-10 space-y-3">
              {DUVIDAS.map((d) => (
                <details key={d.p} className={`${s.duvida} group rounded-3xl bg-[#121638] px-5 transition-colors open:bg-[#121638]`}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold">
                    {d.p}
                    <Plus size={22} weight="bold" className={`${s.sinal} shrink-0 text-[#F5C86A] transition-transform`} aria-hidden />
                  </summary>
                  <p className="pb-5 text-[16px] leading-relaxed text-[#AEABDB]">{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Fechamento */}
        <section className={`${s.ceu} relative overflow-hidden px-4 py-20 md:px-8 md:py-28`}>
          <CeuEstrelado />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="inline-block">
              <Logo tamanho={64} />
            </span>
            <h2 className="mx-auto mt-6 max-w-[16ch] font-titulo text-[2rem] font-extrabold leading-[1.1] md:text-5xl">
              A próxima história pode ser <span className="text-[#F5C86A]">hoje à noite</span>
            </h2>
            <div className="mx-auto mt-8 max-w-xs">
              <BotaoComprar largo />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#EEEAFF]/10 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-[#AEABDB] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Era Uma Vez Você</p>
          <Link href="/entrar" className="inline-flex h-11 items-center font-semibold hover:text-[#EEEAFF]">
            Já é cliente? Entrar no app
          </Link>
        </div>
      </footer>
    </div>
  );
}
