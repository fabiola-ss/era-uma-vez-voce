import { NextResponse } from "next/server";
import { supabaseServidor } from "@/lib/supabase/servidor";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { COLUNAS, deLinha, type Linha } from "@/lib/perfis";
import { ErroGerador, gerarHistoria, minutosDeLeitura, MODELO } from "@/lib/gerador";

// Escrever uma história leva de 30 segundos a 2 minutos.
export const maxDuration = 300;

/** Histórias por família a cada 24 horas: protege o custo enquanto os planos não existem. */
const LIMITE_POR_DIA = 5;

function erro(mensagem: string, status: number) {
  return NextResponse.json({ erro: mensagem }, { status });
}

export async function POST(request: Request) {
  const corpo = (await request.json().catch(() => null)) as { criancaId?: unknown; tema?: unknown } | null;
  const criancaId = typeof corpo?.criancaId === "string" ? corpo.criancaId : "";
  const tema = typeof corpo?.tema === "string" ? corpo.tema.trim().slice(0, 120) : "";
  if (!criancaId) return erro("Escolha uma criança.", 400);

  // Quem está pedindo, e a criança é mesmo dessa família? (as regras do banco garantem)
  const supabase = await supabaseServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return erro("Entre de novo na sua conta.", 401);

  const { data: linha } = await supabase.from("criancas").select(COLUNAS).eq("id", criancaId).maybeSingle();
  if (!linha) return erro("Não achamos o perfil dessa criança.", 404);
  const perfil = deLinha(linha as Linha);

  const admin = supabaseAdmin();
  const umDiaAtras = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await admin
    .from("historias")
    .select("id", { count: "exact", head: true })
    .eq("familia_id", user.id)
    .gte("criado_em", umDiaAtras);
  if ((count ?? 0) >= LIMITE_POR_DIA)
    return erro(`Vocês já criaram ${LIMITE_POR_DIA} histórias hoje. Amanhã tem mais! Dá para reler as de hoje.`, 429);

  const { data: recentes } = await supabase
    .from("historias")
    .select("titulo")
    .eq("crianca_id", perfil.id)
    .order("criado_em", { ascending: false })
    .limit(8);

  try {
    const h = await gerarHistoria(perfil, tema, (recentes ?? []).map((r) => r.titulo as string));
    const { data: salva, error } = await admin
      .from("historias")
      .insert({
        familia_id: user.id,
        crianca_id: perfil.id,
        titulo: h.titulo,
        minutos: minutosDeLeitura(h.paragrafos),
        paragrafos: h.paragrafos,
        licao: h.licao,
        palavras: h.palavras,
        perguntas: h.perguntas,
        tema_pedido: tema,
        tokens_entrada: h.tokensEntrada,
        tokens_saida: h.tokensSaida,
      })
      .select("id")
      .single();
    if (error) throw error;
    console.info("História criada", { modelo: MODELO, entrada: h.tokensEntrada, saida: h.tokensSaida });
    return NextResponse.json({ id: salva.id });
  } catch (e) {
    if (e instanceof ErroGerador) return erro(e.mensagem, e.status);
    console.error("Erro ao salvar história", e);
    return erro("Não conseguimos guardar a história. Tente de novo.", 500);
  }
}
