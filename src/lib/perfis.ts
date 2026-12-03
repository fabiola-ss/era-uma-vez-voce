// Perfis das crianças, guardados no Supabase.
// Cada família só enxerga as próprias crianças (regras de segurança no banco).

import { supabaseNavegador } from "./supabase/cliente";

export type Genero = "menino" | "menina" | "neutro";

export type PessoaImportante = { nome: string; relacao: string };

export type PerfilCrianca = {
  id: string;
  nome: string;
  apelido: string;
  idade: number;
  genero: Genero;
  personalidade: string[];
  cores: string[];
  temas: string[];
  animalFavorito: string;
  objetoQuerido: string;
  pessoas: PessoaImportante[];
  momentos: string[];
  momentoLivre: string;
  duracao: number;
  criadoEm: string;
};

export type Linha = {
  id: string;
  nome: string;
  apelido: string;
  idade: number;
  genero: Genero;
  personalidade: string[];
  cores: string[];
  temas: string[];
  animal_favorito: string;
  objeto_querido: string;
  pessoas: PessoaImportante[];
  momentos: string[];
  momento_livre: string;
  duracao: number;
  criado_em: string;
};

export const COLUNAS =
  "id, nome, apelido, idade, genero, personalidade, cores, temas, animal_favorito, objeto_querido, pessoas, momentos, momento_livre, duracao, criado_em";

export function deLinha(l: Linha): PerfilCrianca {
  return {
    id: l.id,
    nome: l.nome,
    apelido: l.apelido,
    idade: l.idade,
    genero: l.genero,
    personalidade: l.personalidade,
    cores: l.cores,
    temas: l.temas,
    animalFavorito: l.animal_favorito,
    objetoQuerido: l.objeto_querido,
    pessoas: l.pessoas,
    momentos: l.momentos,
    momentoLivre: l.momento_livre,
    duracao: l.duracao,
    criadoEm: l.criado_em,
  };
}

function paraLinha(p: PerfilCrianca) {
  return {
    nome: p.nome.trim(),
    apelido: p.apelido.trim(),
    idade: p.idade,
    genero: p.genero,
    personalidade: p.personalidade,
    cores: p.cores,
    temas: p.temas,
    animal_favorito: p.animalFavorito.trim(),
    objeto_querido: p.objetoQuerido.trim(),
    pessoas: p.pessoas,
    momentos: p.momentos,
    momento_livre: p.momentoLivre.trim(),
    duracao: p.duracao,
  };
}

export function perfilVazio(): PerfilCrianca {
  return {
    id: "",
    nome: "",
    apelido: "",
    idade: 0,
    genero: "neutro",
    personalidade: [],
    cores: [],
    temas: [],
    animalFavorito: "",
    objetoQuerido: "",
    pessoas: [],
    momentos: [],
    momentoLivre: "",
    duracao: 5,
    criadoEm: "",
  };
}

export async function listarPerfis(): Promise<PerfilCrianca[]> {
  const { data, error } = await supabaseNavegador()
    .from("criancas")
    .select(COLUNAS)
    .order("criado_em", { ascending: true });
  if (error) throw error;
  return (data as Linha[]).map(deLinha);
}

export async function buscarPerfil(id: string): Promise<PerfilCrianca | undefined> {
  const { data, error } = await supabaseNavegador().from("criancas").select(COLUNAS).eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? deLinha(data as Linha) : undefined;
}

export async function salvarPerfil(perfil: PerfilCrianca): Promise<PerfilCrianca> {
  const supabase = supabaseNavegador();
  const consulta = perfil.id
    ? supabase.from("criancas").update(paraLinha(perfil)).eq("id", perfil.id)
    : supabase.from("criancas").insert(paraLinha(perfil));
  const { data, error } = await consulta.select(COLUNAS).single();
  if (error) throw error;
  return deLinha(data as Linha);
}

export async function apagarPerfil(id: string) {
  const { error } = await supabaseNavegador().from("criancas").delete().eq("id", id);
  if (error) throw error;
}

// Opções do questionário.

export const PERSONALIDADES = [
  "Curiosa",
  "Corajosa",
  "Tímida",
  "Agitada",
  "Carinhosa",
  "Engraçada",
  "Sonhadora",
  "Criativa",
  "Falante",
  "Calma",
  "Observadora",
  "Líder",
  "Teimosa",
  "Sensível",
];

export const CORES = [
  { nome: "Azul", hex: "#3b82f6" },
  { nome: "Rosa", hex: "#f472b6" },
  { nome: "Roxo", hex: "#8b5cf6" },
  { nome: "Vermelho", hex: "#ef4444" },
  { nome: "Amarelo", hex: "#facc15" },
  { nome: "Verde", hex: "#22c55e" },
  { nome: "Laranja", hex: "#fb923c" },
  { nome: "Preto", hex: "#1f2937" },
  { nome: "Branco", hex: "#f8fafc" },
  { nome: "Dourado", hex: "#d4a72c" },
];

export const TEMAS_HISTORIA = [
  "Espaço e planetas",
  "Dinossauros",
  "Fundo do mar",
  "Fadas e magia",
  "Super-heróis",
  "Animais da floresta",
  "Princesas e castelos",
  "Carros e máquinas",
  "Piratas",
  "Fazenda",
  "Esportes",
  "Música e dança",
  "Dragões",
  "Robôs",
];

export const RELACOES = ["Mãe", "Pai", "Irmão", "Irmã", "Avó", "Avô", "Tia", "Tio", "Primo(a)", "Amigo(a)", "Pet", "Outro"];

export const MOMENTOS = [
  "Medo do escuro",
  "Dormir na própria cama",
  "Chegada de um irmão",
  "Escola nova",
  "Desfralde",
  "Lidar com a raiva e as birras",
  "Aprender a dividir",
  "Ir ao médico ou dentista",
  "Mudança de casa",
  "Comer melhor",
  "Fazer amigos",
  "Largar a chupeta",
];

/** Concordância em português: "ele/ela", "o/a", "corajoso/corajosa". */
export const GENEROS: { id: Genero; rotulo: string }[] = [
  { id: "menino", rotulo: "Menino" },
  { id: "menina", rotulo: "Menina" },
  { id: "neutro", rotulo: "Prefiro não dizer" },
];
