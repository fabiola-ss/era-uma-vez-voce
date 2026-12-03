import type { Metadata } from "next";
import { historiaExemplo, criancasExemplo } from "@/lib/exemplo";
import { Leitura } from "@/components/Leitura";

export const metadata: Metadata = { title: `${historiaExemplo.titulo} · Era Uma Vez Você` };

export default function PaginaHistoriaExemplo() {
  const crianca = criancasExemplo.find((c) => c.id === historiaExemplo.criancaId)!;
  return <Leitura historia={historiaExemplo} crianca={crianca} />;
}
