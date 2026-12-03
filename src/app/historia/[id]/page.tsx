import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { supabaseServidor } from "@/lib/supabase/servidor";
import { Leitura } from "@/components/Leitura";
import type { Historia } from "@/lib/exemplo";

type Params = { params: Promise<{ id: string }> };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// As regras do banco garantem que cada família só lê as próprias histórias.
const buscar = cache(async (id: string) => {
  if (!UUID.test(id)) return null;
  const supabase = await supabaseServidor();
  const { data } = await supabase
    .from("historias")
    .select("id, crianca_id, titulo, minutos, paragrafos, licao, palavras, perguntas, favorita, criado_em, criancas(nome, apelido, idade), diario(texto)")
    .eq("id", id)
    .maybeSingle();
  return data;
});

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const h = await buscar((await params).id);
  return { title: h ? `${h.titulo} · Era Uma Vez Você` : "Era Uma Vez Você" };
}

export default async function PaginaHistoria({ params }: Params) {
  const h = await buscar((await params).id);
  if (!h) notFound();

  const c = (Array.isArray(h.criancas) ? h.criancas[0] : h.criancas) as { nome: string; apelido: string; idade: number } | null;
  const d = (Array.isArray(h.diario) ? h.diario[0] : h.diario) as { texto: string } | null;

  const historia: Historia = {
    id: h.id,
    criancaId: h.crianca_id,
    titulo: h.titulo,
    minutos: h.minutos,
    data: h.criado_em,
    paragrafos: h.paragrafos,
    licao: h.licao,
    palavras: h.palavras,
    perguntas: h.perguntas,
  };
  const crianca = { id: h.crianca_id, nome: c?.apelido || c?.nome || "", idade: c?.idade ?? 0, gostos: [] };

  return <Leitura historia={historia} crianca={crianca} salvarNoBanco diarioInicial={d?.texto ?? ""} favoritaInicial={h.favorita} />;
}
