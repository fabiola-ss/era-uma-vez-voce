"use client";

import { useEffect, useState } from "react";
import { Cena } from "./Cena";

const FRASES = [
  "Acendendo as estrelas...",
  "Escolhendo as palavras novas...",
  "Chamando os personagens...",
  "Arrumando o cenário...",
  "Deixando o final bem quentinho...",
];

/** Tela cheia enquanto a história é escrita (de 30 segundos a 2 minutos). */
export function EscrevendoHistoria({ nome }: { nome: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % FRASES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-50 flex flex-col bg-fundo">
      <div className="h-[45dvh]">
        <Cena semente={7} />
      </div>
      <div className="mx-auto w-full max-w-md flex-1 px-6 pt-8 text-center">
        <h2 className="text-3xl font-extrabold">Escrevendo a história de {nome}</h2>
        <p className="mt-3 text-lg text-suave">{FRASES[i]}</p>
        <div className="mx-auto mt-8 flex justify-center gap-2" aria-hidden="true">
          {[0, 1, 2].map((n) => (
            <span key={n} className="size-3 animate-bounce rounded-full bg-destaque" style={{ animationDelay: `${n * 150}ms` }} />
          ))}
        </div>
        <p className="mt-8 text-sm text-suave">Leva por volta de um minuto. Deixe o app aberto.</p>
      </div>
    </div>
  );
}
