// Perfis das crianças.
// Por enquanto ficam guardados no próprio aparelho. Quando o Supabase
// estiver conectado, só estas funções mudam; as telas continuam iguais.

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

const CHAVE = "era-uma-vez:criancas";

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

export function listarPerfis(): PerfilCrianca[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as PerfilCrianca[]) : [];
  } catch {
    return [];
  }
}

export function buscarPerfil(id: string): PerfilCrianca | undefined {
  return listarPerfis().find((p) => p.id === id);
}

export function salvarPerfil(perfil: PerfilCrianca): PerfilCrianca {
  const salvo: PerfilCrianca = {
    ...perfil,
    nome: perfil.nome.trim(),
    apelido: perfil.apelido.trim(),
    id: perfil.id || crypto.randomUUID(),
    criadoEm: perfil.criadoEm || new Date().toISOString(),
  };
  const outros = listarPerfis().filter((p) => p.id !== salvo.id);
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...outros, salvo]));
  } catch {
    // Sem armazenamento disponível: o perfil vale só nesta visita.
  }
  return salvo;
}

export function apagarPerfil(id: string) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(listarPerfis().filter((p) => p.id !== id)));
  } catch {}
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
