"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseNavegador } from "@/lib/supabase/cliente";

type Item = { id: string; titulo: string; nome: string; quando: string; favorita: boolean };

function quando(data: string) {
  const dias = Math.floor((Date.now() - new Date(data).getTime()) / 86_400_000);
  if (dias <= 0) return "Hoje";
  if (dias === 1) return "Ontem";
  if (dias < 7) return `Há ${dias} dias`;
  return new Date(data).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
}

export function HistoriasRecentes() {
  const [itens, setItens] = useState<Item[] | null>(null);

  useEffect(() => {
    supabaseNavegador()
      .from("historias")
      .select("id, titulo, favorita, criado_em, criancas(nome, apelido)")
      .order("criado_em", { ascending: false })
      .limit(20)
      .then(({ data }) =>
        setItens(
          (data ?? []).map((h) => {
            const c = (Array.isArray(h.criancas) ? h.criancas[0] : h.criancas) as { nome: string; apelido: string } | null;
            return { id: h.id, titulo: h.titulo, nome: c?.apelido || c?.nome || "", quando: quando(h.criado_em), favorita: h.favorita };
          }),
        ),
      );
  }, []);

  if (!itens || itens.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-bold">Histórias de vocês</h2>
      <ul className="mt-3 divide-y divide-tinta/10 rounded-3xl bg-superficie">
        {itens.map((h) => (
          <li key={h.id}>
            <Link href={`/historia/${h.id}`} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <span className="min-w-0">
                <span className="block truncate font-semibold">
                  {h.favorita && <span className="text-destaque" aria-label="Favorita">♥ </span>}
                  {h.titulo}
                </span>
                <span className="block text-sm text-suave">
                  {h.nome} · {h.quando}
                </span>
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-suave" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
