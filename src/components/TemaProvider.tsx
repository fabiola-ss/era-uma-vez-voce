"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { acharTema, CHAVE_TEMA, TEMA_PADRAO, type Tema, type TemaId } from "@/lib/temas";

type ContextoTema = { tema: Tema; trocarTema: (id: TemaId) => void };

const Contexto = createContext<ContextoTema | null>(null);

export function TemaProvider({ children }: { children: React.ReactNode }) {
  const [temaId, setTemaId] = useState<TemaId>(TEMA_PADRAO);

  // O script no <head> já aplicou o tema salvo antes da pintura;
  // aqui só sincronizamos o estado do React com ele.
  useEffect(() => {
    const atual = document.documentElement.dataset.tema;
    setTemaId(acharTema(atual).id);
  }, []);

  const trocarTema = useCallback((id: TemaId) => {
    const tema = acharTema(id);
    document.documentElement.dataset.tema = tema.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tema.corBarra);
    try {
      localStorage.setItem(CHAVE_TEMA, tema.id);
    } catch {
      // Sem armazenamento (aba anônima): o tema vale só nesta visita.
    }
    setTemaId(tema.id);
  }, []);

  return (
    <Contexto.Provider value={{ tema: acharTema(temaId), trocarTema }}>
      {children}
    </Contexto.Provider>
  );
}

export function useTema() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useTema precisa estar dentro de <TemaProvider>");
  return ctx;
}

/** Roda antes da pintura para evitar o "pisca" de tema errado. */
export const scriptTemaInicial = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  CHAVE_TEMA,
)});if(t)document.documentElement.dataset.tema=t;}catch(e){}})();`;
