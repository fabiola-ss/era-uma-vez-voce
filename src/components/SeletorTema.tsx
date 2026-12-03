"use client";

import { TEMAS } from "@/lib/temas";
import { useTema } from "./TemaProvider";

export function SeletorTema({ rotulo = "Tema da noite" }: { rotulo?: string }) {
  const { tema, trocarTema } = useTema();

  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-bold text-suave">{rotulo}</span>
      <div className="flex gap-2" role="radiogroup" aria-label={rotulo}>
        {TEMAS.map((t) => {
          const ativo = t.id === tema.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={ativo}
              aria-label={t.nome}
              title={t.nome}
              onClick={() => trocarTema(t.id)}
              className={`size-9 rounded-full border-[3px] transition-transform active:scale-90 ${
                ativo ? "border-tinta" : "border-transparent"
              }`}
              style={{
                background: `linear-gradient(135deg, ${t.amostra[0]} 50%, ${t.amostra[1]} 50%)`,
                boxShadow: ativo ? "inset 0 0 0 3px var(--t-fundo)" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
