"use client";

import { useEffect, useState } from "react";

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const CHAVE_FECHADO = "era-uma-vez:aviso-instalar-fechado";

/**
 * Convida a instalar o app na tela inicial.
 * Android/Chrome: botão que abre o pedido de instalação.
 * iPhone: o Safari não tem botão, então mostramos o passo a passo.
 */
export function AvisoInstalar() {
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [iphone, setIphone] = useState(false);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const instalado =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    let fechado = false;
    try {
      fechado = localStorage.getItem(CHAVE_FECHADO) === "1";
    } catch {}
    if (instalado || fechado) return;

    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      setIphone(true);
      setVisivel(true);
    }
    const aoPedir = (e: Event) => {
      e.preventDefault();
      setEvento(e as EventoInstalar);
      setVisivel(true);
    };
    window.addEventListener("beforeinstallprompt", aoPedir);
    return () => window.removeEventListener("beforeinstallprompt", aoPedir);
  }, []);

  function fechar() {
    setVisivel(false);
    try {
      localStorage.setItem(CHAVE_FECHADO, "1");
    } catch {}
  }

  async function instalar() {
    if (!evento) return;
    await evento.prompt();
    await evento.userChoice;
    setEvento(null);
    setVisivel(false);
  }

  if (!visivel) return null;

  return (
    <div className="rounded-3xl bg-superficie p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold">Coloque o app na tela inicial</p>
          {iphone ? (
            <p className="mt-1 text-sm text-suave">
              No Safari, toque em <strong className="text-tinta">Compartilhar</strong> (o quadrado com a seta) e
              depois em <strong className="text-tinta">Adicionar à Tela de Início</strong>.
            </p>
          ) : (
            <p className="mt-1 text-sm text-suave">Abra as histórias com um toque, como um aplicativo.</p>
          )}
        </div>
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar aviso"
          className="-m-2 grid size-11 shrink-0 place-items-center rounded-full text-suave"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      {evento && (
        <button
          type="button"
          onClick={instalar}
          className="mt-3 h-11 w-full rounded-full bg-destaque font-bold text-sobre-destaque"
        >
          Instalar
        </button>
      )}
    </div>
  );
}
