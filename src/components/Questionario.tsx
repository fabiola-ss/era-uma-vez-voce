"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { faixaDaIdade, IDADES } from "@/lib/idade";
import {
  buscarPerfil,
  CORES,
  GENEROS,
  MOMENTOS,
  PERSONALIDADES,
  perfilVazio,
  RELACOES,
  salvarPerfil,
  TEMAS_HISTORIA,
  type Genero,
  type PerfilCrianca,
} from "@/lib/perfis";

const PASSOS = ["Sobre", "Jeito de ser", "Gostos", "Pessoas", "Momento", "Leitura"];

const MASCULINO: Record<string, string> = {
  Curiosa: "Curioso",
  Corajosa: "Corajoso",
  Tímida: "Tímido",
  Agitada: "Agitado",
  Carinhosa: "Carinhoso",
  Engraçada: "Engraçado",
  Sonhadora: "Sonhador",
  Criativa: "Criativo",
  Calma: "Calmo",
  Observadora: "Observador",
  Teimosa: "Teimoso",
};

function flexionar(palavra: string, genero: Genero) {
  const masc = MASCULINO[palavra];
  if (!masc || genero === "menina") return palavra;
  return genero === "menino" ? masc : `${masc}(a)`;
}

function alternar(lista: string[], item: string, limite: number) {
  if (lista.includes(item)) return lista.filter((i) => i !== item);
  return lista.length >= limite ? lista : [...lista, item];
}

function Chip({
  ativo,
  onClick,
  esgotado = false,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  /** Limite de escolhas atingido: as opções não marcadas ficam apagadas. */
  esgotado?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      disabled={esgotado && !ativo}
      onClick={onClick}
      className={`min-h-11 rounded-full border-2 px-4 py-2 font-semibold transition-colors active:scale-95 disabled:opacity-35 ${
        ativo ? "border-destaque bg-destaque text-sobre-destaque" : "border-tinta/15 bg-superficie"
      }`}
    >
      {children}
    </button>
  );
}

function Campo({ id, rotulo, dica, children }: { id?: string; rotulo: string; dica?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold">
        {rotulo}
      </label>
      {dica && <p className="mt-0.5 text-sm text-suave">{dica}</p>}
      <div className="mt-2">{children}</div>
    </div>
  );
}

const estiloInput =
  "h-12 w-full rounded-2xl border-2 border-tinta/15 bg-superficie px-4 text-base outline-none placeholder:text-suave/70 focus:border-destaque";

export function Questionario() {
  const router = useRouter();
  const params = useSearchParams();
  const editandoId = params.get("id");
  const [perfil, setPerfil] = useState<PerfilCrianca>(perfilVazio);
  const [passo, setPasso] = useState(0);
  const [erro, setErro] = useState("");
  const [novaPessoa, setNovaPessoa] = useState({ nome: "", relacao: "Avó" });
  const [salvando, setSalvando] = useState(false);
  const topo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!editandoId) return;
    buscarPerfil(editandoId)
      .then((existente) => existente && setPerfil(existente))
      .catch(() => setErro("Não conseguimos abrir o perfil. Confira a internet e tente de novo."));
  }, [editandoId]);

  const muda = <K extends keyof PerfilCrianca>(campo: K, valor: PerfilCrianca[K]) => {
    setErro("");
    setPerfil((p) => ({ ...p, [campo]: valor }));
  };

  const nome = perfil.apelido || perfil.nome || "a criança";
  const faixa = perfil.idade ? faixaDaIdade(perfil.idade) : null;

  function irPara(novo: number) {
    setErro("");
    setPasso(novo);
    topo.current?.scrollIntoView({ block: "start" });
  }

  async function avancar() {
    if (passo === 0) {
      if (!perfil.nome.trim()) return setErro("Escreva o nome da criança.");
      if (!perfil.idade) return setErro("Escolha a idade.");
      // Ajusta a duração se a escolhida não serve para a nova idade.
      const f = faixaDaIdade(perfil.idade);
      if (!f.duracoes.includes(perfil.duracao)) muda("duracao", f.duracoes[0]);
    }
    if (passo < PASSOS.length - 1) return irPara(passo + 1);
    setSalvando(true);
    try {
      const salvo = await salvarPerfil(perfil);
      router.push(`/?nova=${salvo.id}`);
    } catch {
      setSalvando(false);
      setErro("Não conseguimos salvar agora. Confira a internet e tente de novo.");
    }
  }

  function adicionarPessoa() {
    if (!novaPessoa.nome.trim() || perfil.pessoas.length >= 6) return;
    muda("pessoas", [...perfil.pessoas, { nome: novaPessoa.nome.trim(), relacao: novaPessoa.relacao }]);
    setNovaPessoa({ nome: "", relacao: novaPessoa.relacao });
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div ref={topo} className="flex items-center justify-between gap-2">
        {passo === 0 ? (
          <Link href="/" aria-label="Cancelar" className="-ml-2 grid size-11 place-items-center rounded-full">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        ) : (
          <button type="button" onClick={() => irPara(passo - 1)} aria-label="Voltar" className="-ml-2 grid size-11 place-items-center rounded-full">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
        )}
        <span className="text-sm font-bold text-suave">
          {passo + 1} de {PASSOS.length} · {PASSOS[passo]}
        </span>
        <span className="size-11" />
      </div>

      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {PASSOS.map((p, i) => (
          <span key={p} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= passo ? "bg-destaque" : "bg-tinta/15"}`} />
        ))}
      </div>

      <form
        className="mt-6 flex flex-1 flex-col gap-7"
        onSubmit={(e) => {
          e.preventDefault();
          avancar();
        }}
      >
        {passo === 0 && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">{editandoId ? "Editar perfil" : "Quem vai ser o herói?"}</h1>
              <p className="mt-1 text-suave">Com estas respostas, cada história fica com a cara da criança.</p>
            </div>
            <Campo id="nome" rotulo="Nome">
              <input id="nome" className={estiloInput} value={perfil.nome} onChange={(e) => muda("nome", e.target.value)} placeholder="Ex.: Pedro" autoComplete="off" maxLength={30} />
            </Campo>
            <Campo id="apelido" rotulo="Apelido (opcional)" dica="Se em casa chamam de outro jeito, a história usa o apelido.">
              <input id="apelido" className={estiloInput} value={perfil.apelido} onChange={(e) => muda("apelido", e.target.value)} placeholder="Ex.: Pepê" autoComplete="off" maxLength={20} />
            </Campo>
            <Campo rotulo="Idade" dica="A história se adapta: frases, enredo e palavras novas mudam com a idade.">
              <div className="grid grid-cols-7 gap-2">
                {IDADES.map((i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={perfil.idade === i}
                    aria-label={`${i} anos`}
                    onClick={() => muda("idade", i)}
                    className={`grid h-12 place-items-center rounded-2xl border-2 font-titulo text-xl font-extrabold ${
                      perfil.idade === i ? "border-destaque bg-destaque text-sobre-destaque" : "border-tinta/15 bg-superficie"
                    }`}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </Campo>
            <Campo rotulo="A história deve tratar como" dica="Para escrever certinho: ele ou ela, corajoso ou corajosa.">
              <div className="flex flex-wrap gap-2">
                {GENEROS.map((g) => (
                  <Chip key={g.id} ativo={perfil.genero === g.id} onClick={() => muda("genero", g.id)}>
                    {g.rotulo}
                  </Chip>
                ))}
              </div>
            </Campo>
          </>
        )}

        {passo === 1 && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">Como é {nome}?</h1>
              <p className="mt-1 text-suave">Escolha até 4. A história vai mostrar essas qualidades em ação.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PERSONALIDADES.map((p) => (
                <Chip key={p} ativo={perfil.personalidade.includes(p)} esgotado={perfil.personalidade.length >= 4} onClick={() => muda("personalidade", alternar(perfil.personalidade, p, 4))}>
                  {flexionar(p, perfil.genero)}
                </Chip>
              ))}
            </div>
          </>
        )}

        {passo === 2 && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">Do que {nome} gosta?</h1>
              <p className="mt-1 text-suave">Esses detalhes aparecem nas histórias.</p>
            </div>
            <Campo rotulo="Cores favoritas" dica="Até 3.">
              <div className="flex flex-wrap gap-2">
                {CORES.map((c) => (
                  <Chip key={c.nome} ativo={perfil.cores.includes(c.nome)} esgotado={perfil.cores.length >= 3} onClick={() => muda("cores", alternar(perfil.cores, c.nome, 3))}>
                    <span className="flex items-center gap-2">
                      <span className="size-4 rounded-full border border-black/15" style={{ background: c.hex }} />
                      {c.nome}
                    </span>
                  </Chip>
                ))}
              </div>
            </Campo>
            <Campo rotulo="Temas preferidos" dica="Até 4. Eles viram cenário das aventuras.">
              <div className="flex flex-wrap gap-2">
                {TEMAS_HISTORIA.map((t) => (
                  <Chip key={t} ativo={perfil.temas.includes(t)} esgotado={perfil.temas.length >= 4} onClick={() => muda("temas", alternar(perfil.temas, t, 4))}>
                    {t}
                  </Chip>
                ))}
              </div>
            </Campo>
            <Campo id="animal" rotulo="Animal favorito (opcional)">
              <input id="animal" className={estiloInput} value={perfil.animalFavorito} onChange={(e) => muda("animalFavorito", e.target.value)} placeholder="Ex.: tartaruga" maxLength={30} />
            </Campo>
            <Campo id="objeto" rotulo="Brinquedo ou objeto querido (opcional)" dica="Aquele que vai junto para a cama.">
              <input id="objeto" className={estiloInput} value={perfil.objetoQuerido} onChange={(e) => muda("objetoQuerido", e.target.value)} placeholder="Ex.: cobertor azul, ursinho Bento" maxLength={40} />
            </Campo>
          </>
        )}

        {passo === 3 && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">Quem faz parte da vida de {nome}?</h1>
              <p className="mt-1 text-suave">Opcional. Irmãos, avós, amigos e pets podem aparecer nas histórias. Até 6.</p>
            </div>
            {perfil.pessoas.length > 0 && (
              <ul className="space-y-2">
                {perfil.pessoas.map((p, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 rounded-2xl bg-superficie py-2 pl-4 pr-1">
                    <span className="min-w-0">
                      <span className="font-bold">{p.nome}</span> <span className="text-suave">· {p.relacao}</span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Remover ${p.nome}`}
                      onClick={() => muda("pessoas", perfil.pessoas.filter((_, j) => j !== i))}
                      className="grid size-11 shrink-0 place-items-center rounded-full text-suave"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {perfil.pessoas.length < 6 && (
              <div className="space-y-3 rounded-3xl bg-superficie p-4">
                <Campo id="pessoa-nome" rotulo="Nome">
                  <input
                    id="pessoa-nome"
                    className={`${estiloInput} bg-fundo`}
                    value={novaPessoa.nome}
                    onChange={(e) => setNovaPessoa({ ...novaPessoa, nome: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        adicionarPessoa();
                      }
                    }}
                    placeholder="Ex.: Vó Lúcia, Thor"
                    maxLength={30}
                  />
                </Campo>
                <Campo id="pessoa-relacao" rotulo="Quem é">
                  <select
                    id="pessoa-relacao"
                    className={`${estiloInput} bg-fundo`}
                    value={novaPessoa.relacao}
                    onChange={(e) => setNovaPessoa({ ...novaPessoa, relacao: e.target.value })}
                  >
                    {RELACOES.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Campo>
                <button
                  type="button"
                  onClick={adicionarPessoa}
                  disabled={!novaPessoa.nome.trim()}
                  className="h-11 w-full rounded-full border-2 border-destaque font-bold text-tinta disabled:opacity-40"
                >
                  Adicionar
                </button>
              </div>
            )}
          </>
        )}

        {passo === 4 && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">{nome} está passando por algo?</h1>
              <p className="mt-1 text-suave">
                Opcional, até 2. As histórias podem ajudar com delicadeza, sem sermão. Dá para mudar quando quiser.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {MOMENTOS.map((m) => (
                <Chip key={m} ativo={perfil.momentos.includes(m)} esgotado={perfil.momentos.length >= 2} onClick={() => muda("momentos", alternar(perfil.momentos, m, 2))}>
                  {m}
                </Chip>
              ))}
            </div>
            <Campo id="momento-livre" rotulo="Outra coisa? (opcional)">
              <textarea
                id="momento-livre"
                rows={3}
                className="w-full rounded-2xl border-2 border-tinta/15 bg-superficie p-4 text-base outline-none placeholder:text-suave/70 focus:border-destaque"
                value={perfil.momentoLivre}
                onChange={(e) => muda("momentoLivre", e.target.value)}
                placeholder="Ex.: está com ciúmes da priminha que nasceu"
                maxLength={200}
              />
            </Campo>
          </>
        )}

        {passo === 5 && faixa && (
          <>
            <div>
              <h1 className="text-3xl font-extrabold">Tudo pronto para a primeira história</h1>
              <p className="mt-1 text-suave">Quanto tempo vocês costumam ter para ler?</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {faixa.duracoes.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={perfil.duracao === d}
                  onClick={() => muda("duracao", d)}
                  className={`rounded-2xl border-2 py-3 ${
                    perfil.duracao === d ? "border-destaque bg-destaque text-sobre-destaque" : "border-tinta/15 bg-superficie"
                  }`}
                >
                  <span className="block font-titulo text-2xl font-extrabold">{d}</span>
                  <span className="text-sm font-semibold">minutos</span>
                </button>
              ))}
            </div>

            <div className="rounded-3xl bg-superficie p-5">
              <p className="text-sm font-extrabold text-destaque">Histórias para {faixa.nome}</p>
              <ul className="mt-2 space-y-1.5 text-[15px] leading-snug">
                <li>Frases de até {faixa.fraseMaxima} palavras, no ritmo da idade.</li>
                <li>
                  {faixa.palavrasNovas === 1 ? "1 palavra nova" : `${faixa.palavrasNovas} palavras novas`} por história,
                  explicadas no fim.
                </li>
                <li>{faixa.regras[2]}</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-superficie p-5">
              <p className="text-sm font-extrabold text-destaque">Resumo</p>
              <dl className="mt-2 space-y-1.5 text-[15px]">
                <Linha t="Nome" v={[perfil.nome, perfil.apelido && `(${perfil.apelido})`].filter(Boolean).join(" ")} />
                <Linha t="Idade" v={`${perfil.idade} anos`} />
                <Linha t="Jeito" v={perfil.personalidade.map((p) => flexionar(p, perfil.genero)).join(", ")} />
                <Linha t="Cores" v={perfil.cores.join(", ")} />
                <Linha t="Temas" v={perfil.temas.join(", ")} />
                <Linha t="Pessoas" v={perfil.pessoas.map((p) => p.nome).join(", ")} />
                <Linha t="Momento" v={[...perfil.momentos, perfil.momentoLivre].filter(Boolean).join("; ")} />
              </dl>
            </div>
          </>
        )}

        {erro && (
          <p role="alert" className="rounded-2xl bg-superficie px-4 py-3 font-semibold text-destaque">
            {erro}
          </p>
        )}

        <div className="sticky bottom-0 mt-auto bg-fundo pt-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <button
            type="submit"
            disabled={salvando}
            className="h-14 w-full rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque active:scale-95 disabled:opacity-60"
          >
            {passo < PASSOS.length - 1
              ? "Continuar"
              : salvando
                ? "Salvando..."
                : editandoId
                  ? "Salvar alterações"
                  : "Salvar perfil"}
          </button>
          {passo > 0 && passo < PASSOS.length - 1 && (
            <button type="button" onClick={() => irPara(passo + 1)} className="mt-1 h-11 w-full font-semibold text-suave">
              Pular esta parte
            </button>
          )}
        </div>
      </form>
    </main>
  );
}

function Linha({ t, v }: { t: string; v: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 text-suave">{t}</dt>
      <dd className="min-w-0 font-semibold">{v || "—"}</dd>
    </div>
  );
}
