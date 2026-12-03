"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EscrevendoHistoria } from "./EscrevendoHistoria";
import { listarPerfis, type PerfilCrianca } from "@/lib/perfis";

export function HoraDaHistoria() {
  const [criancas, setCriancas] = useState<PerfilCrianca[] | null>(null);
  const [escolhida, setEscolhida] = useState<string>("");
  const [falhou, setFalhou] = useState(false);
  const [tema, setTema] = useState("");
  const [escrevendo, setEscrevendo] = useState(false);
  const [erro, setErro] = useState("");
  const router = useRouter();

  async function criarHistoria(criancaId: string) {
    setErro("");
    setEscrevendo(true);
    try {
      const resposta = await fetch("/api/historias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ criancaId, tema }),
      });
      const dados = await resposta.json().catch(() => ({}));
      if (!resposta.ok || !dados.id) throw new Error(dados.erro || "Não conseguimos escrever a história agora. Tente de novo.");
      router.push(`/historia/${dados.id}`);
    } catch (e) {
      setEscrevendo(false);
      setErro(e instanceof TypeError ? "Sem internet agora. Confira a conexão e tente de novo." : (e as Error).message);
    }
  }

  useEffect(() => {
    listarPerfis()
      .then((lista) => {
        setCriancas(lista);
        const nova = new URLSearchParams(window.location.search).get("nova");
        setEscolhida(lista.find((c) => c.id === nova)?.id ?? lista[0]?.id ?? "");
      })
      .catch(() => setFalhou(true));
  }, []);

  if (falhou) {
    return (
      <div role="alert">
        <h1 className="text-2xl font-extrabold">Sem conexão agora</h1>
        <p className="mt-1 text-suave">Não conseguimos carregar as crianças. Confira a internet e abra o app de novo.</p>
      </div>
    );
  }

  // Enquanto lê o aparelho, reserva o espaço para a tela não "pular".
  if (criancas === null) return <div className="h-48" />;

  if (criancas.length === 0) {
    return (
      <>
        <h1 className="text-3xl font-extrabold">Vamos começar?</h1>
        <p className="mt-1 text-suave">
          Conte um pouco sobre a criança. Leva uns 2 minutos, e cada história vai ser feita para ela.
        </p>
        <Link
          href="/crianca"
          className="mt-5 flex h-14 items-center justify-center rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque active:scale-95"
        >
          Criar o perfil da criança
        </Link>
        <Link href="/historia/exemplo" className="mt-2 flex h-11 items-center justify-center font-semibold text-suave underline underline-offset-4">
          Ver uma história de exemplo
        </Link>
      </>
    );
  }

  const atual = criancas.find((c) => c.id === escolhida) ?? criancas[0];

  return (
    <>
      <h1 className="text-3xl font-extrabold">Hora da história</h1>
      <p className="mt-1 text-suave">Para quem vai ser a história de hoje?</p>
      <div className="mt-4 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Criança">
        {criancas.map((c) => {
          const ativa = c.id === atual.id;
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={ativa}
              onClick={() => setEscolhida(c.id)}
              className={`flex items-center gap-3 rounded-2xl border-2 bg-fundo p-3 text-left transition-transform active:scale-95 ${
                ativa ? "border-destaque" : "border-transparent"
              }`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-destaque font-titulo text-xl font-extrabold text-sobre-destaque">
                {(c.apelido || c.nome)[0]?.toUpperCase()}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-bold">{c.apelido || c.nome}</span>
                <span className="block text-sm text-suave">{c.idade} anos</span>
              </span>
            </button>
          );
        })}
        <Link
          href="/crianca"
          className="flex min-h-[68px] items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-tinta/20 p-3 font-semibold text-suave"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Adicionar
        </Link>
      </div>
      <label htmlFor="tema" className="mt-4 block font-bold">
        Sobre o que vai ser hoje? <span className="font-normal text-suave">(opcional)</span>
      </label>
      <input
        id="tema"
        value={tema}
        onChange={(e) => setTema(e.target.value)}
        maxLength={120}
        placeholder="Ex.: um dinossauro que tinha medo do escuro"
        className="mt-2 h-12 w-full rounded-2xl border-2 border-tinta/15 bg-fundo px-4 outline-none placeholder:text-suave/70 focus:border-destaque"
      />
      {erro && (
        <p role="alert" className="mt-3 font-semibold text-destaque">
          {erro}
        </p>
      )}
      <button
        type="button"
        onClick={() => criarHistoria(atual.id)}
        disabled={escrevendo}
        className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque active:scale-95 disabled:opacity-60"
      >
        Criar a história de {atual.apelido || atual.nome}
      </button>
      {escrevendo && <EscrevendoHistoria nome={atual.apelido || atual.nome} />}
      <Link href={`/crianca?id=${atual.id}`} className="mt-1 flex h-11 items-center justify-center text-sm font-semibold text-suave">
        Editar perfil de {atual.apelido || atual.nome}
      </Link>
    </>
  );
}
