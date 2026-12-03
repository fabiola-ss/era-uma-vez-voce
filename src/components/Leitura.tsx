"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Crianca, Historia } from "@/lib/exemplo";
import { supabaseNavegador } from "@/lib/supabase/cliente";
import { Cena } from "./Cena";
import { SeletorTema } from "./SeletorTema";

const TAMANHOS = [17, 19, 22, 25];
const CHAVE_TAMANHO = "era-uma-vez:tamanho-letra";

type Props = {
  historia: Historia;
  crianca: Crianca;
  /** Histórias reais guardam diário e favorito no banco; o exemplo guarda só no aparelho. */
  salvarNoBanco?: boolean;
  diarioInicial?: string;
  favoritaInicial?: boolean;
};

type EstadoDiario = "" | "salvando" | "salvo" | "erro";

export function Leitura({ historia, crianca, salvarNoBanco = false, diarioInicial = "", favoritaInicial = false }: Props) {
  const [tamanho, setTamanho] = useState(1);
  const [anotacao, setAnotacao] = useState(diarioInicial);
  const [estadoDiario, setEstadoDiario] = useState<EstadoDiario>("");
  const [favorita, setFavorita] = useState(favoritaInicial);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const chaveDiario = `era-uma-vez:diario:${historia.id}`;

  useEffect(() => {
    try {
      const t = Number(localStorage.getItem(CHAVE_TAMANHO));
      if (t >= 0 && t < TAMANHOS.length) setTamanho(t);
      if (!salvarNoBanco) setAnotacao(localStorage.getItem(chaveDiario) ?? "");
    } catch {}
  }, [chaveDiario, salvarNoBanco]);

  useEffect(() => () => clearTimeout(espera.current), []);

  function mudarTamanho(passo: number) {
    const novo = Math.min(TAMANHOS.length - 1, Math.max(0, tamanho + passo));
    setTamanho(novo);
    try {
      localStorage.setItem(CHAVE_TAMANHO, String(novo));
    } catch {}
  }

  function salvarAnotacao(texto: string) {
    setAnotacao(texto);
    if (!salvarNoBanco) {
      try {
        localStorage.setItem(chaveDiario, texto);
      } catch {}
      return;
    }
    // Espera a pessoa parar de digitar um pouquinho antes de guardar.
    setEstadoDiario("salvando");
    clearTimeout(espera.current);
    espera.current = setTimeout(async () => {
      const { error } = await supabaseNavegador()
        .from("diario")
        .upsert({ historia_id: historia.id, texto: texto.slice(0, 2000) });
      setEstadoDiario(error ? "erro" : "salvo");
    }, 800);
  }

  async function trocarFavorita() {
    const nova = !favorita;
    setFavorita(nova);
    const { error } = await supabaseNavegador().from("historias").update({ favorita: nova }).eq("id", historia.id);
    if (error) setFavorita(!nova);
  }

  return (
    <main className="mx-auto w-full max-w-xl pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-fundo/90 px-2 pt-[env(safe-area-inset-top)] backdrop-blur">
        <Link href="/" aria-label="Voltar para o início" className="grid size-11 place-items-center rounded-full">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </Link>
        <div className="flex items-center gap-1" role="group" aria-label="Tamanho da letra">
          {salvarNoBanco && (
            <button
              type="button"
              onClick={trocarFavorita}
              aria-pressed={favorita}
              aria-label={favorita ? "Tirar dos favoritos" : "Guardar nos favoritos"}
              className="grid size-11 place-items-center rounded-full text-destaque"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill={favorita ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
            </button>
          )}
          <button type="button" onClick={() => mudarTamanho(-1)} disabled={tamanho === 0} aria-label="Diminuir letra" className="grid size-11 place-items-center rounded-full font-bold disabled:opacity-30">
            A−
          </button>
          <button type="button" onClick={() => mudarTamanho(1)} disabled={tamanho === TAMANHOS.length - 1} aria-label="Aumentar letra" className="grid size-11 place-items-center rounded-full text-lg font-bold disabled:opacity-30">
            A+
          </button>
        </div>
      </div>

      <div className="mx-4 h-44 overflow-hidden rounded-[28px]">
        <Cena semente={11} />
      </div>

      <article className="px-5 pt-6">
        <h1 className="text-[2rem] font-extrabold">{historia.titulo}</h1>
        <p className="mt-2 text-sm text-suave">
          {historia.minutos} min de leitura · para {crianca.nome}, {crianca.idade} anos
        </p>
        <div className="mt-6 space-y-5 leading-[1.7]" style={{ fontSize: TAMANHOS[tamanho] }}>
          {historia.paragrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-8 text-center font-titulo text-2xl font-bold text-destaque">Fim</p>
      </article>

      <section className="mt-10 space-y-4 px-4" aria-labelledby="fechamento">
        <h2 id="fechamento" className="px-1 text-2xl font-extrabold">
          Antes de dormir
        </h2>

        <div className="rounded-3xl bg-superficie p-5">
          <p className="text-sm font-extrabold text-destaque">O que aprendemos hoje</p>
          <p className="mt-2 text-lg leading-relaxed">{historia.licao}</p>
        </div>

        <div className="rounded-3xl bg-superficie p-5">
          <p className="text-sm font-extrabold text-destaque">
            {historia.palavras.length === 1 ? "Palavra nova de hoje" : "Palavras novas de hoje"}
          </p>
          <ul className="mt-1 divide-y divide-tinta/10">
            {historia.palavras.map((p) => (
              <li key={p.termo} className="py-3 first:pt-1 last:pb-0">
                <p className="font-titulo text-3xl font-extrabold">{p.termo}</p>
                <p className="mt-1 text-lg leading-relaxed">{p.significado}</p>
                <p className="mt-2 text-[15px] italic text-suave">Para usar amanhã: “{p.exemplo}”</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-superficie p-5">
          <p className="text-sm font-extrabold text-destaque">Para conversar com {crianca.nome}</p>
          <ol className="mt-3 space-y-3">
            {historia.perguntas.map((q, i) => (
              <li key={i} className="flex gap-3 text-lg leading-snug">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-destaque text-sm font-extrabold text-sobre-destaque">
                  {i + 1}
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl bg-superficie p-5">
          <label htmlFor="diario" className="text-sm font-extrabold text-destaque">
            Diário de memórias
          </label>
          <p className="mt-1 text-sm text-suave">Anote o que {crianca.nome} respondeu. Daqui a uns anos, vai ser um tesouro.</p>
          <textarea
            id="diario"
            value={anotacao}
            onChange={(e) => salvarAnotacao(e.target.value)}
            rows={4}
            maxLength={2000}
            placeholder={`Ex.: ${crianca.nome} disse que a estrelinha ia se chamar Brilhinho.`}
            className="mt-3 w-full resize-y rounded-2xl border-2 border-tinta/15 bg-fundo p-3 text-base outline-none placeholder:text-suave/70 focus:border-destaque"
          />
          <p className="mt-1 h-5 text-sm text-suave" aria-live="polite">
            {estadoDiario === "salvando" && "Guardando..."}
            {estadoDiario === "salvo" && "Guardado no diário"}
            {estadoDiario === "erro" && "Não conseguimos guardar. Confira a internet."}
          </p>
        </div>

        <div className="rounded-3xl bg-superficie p-4">
          <SeletorTema />
        </div>
      </section>
    </main>
  );
}
