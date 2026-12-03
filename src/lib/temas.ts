export type TemaId = "noite" | "aquarela" | "mar" | "sol";

export type Tema = {
  id: TemaId;
  nome: string;
  clima: string;
  tipo: "claro" | "escuro";
  /** Cor da barra do navegador e da tela de abertura. */
  corBarra: string;
  /** Cores para a amostra do seletor (fundo e destaque). */
  amostra: [string, string];
  enfeite: "estrelas" | "nuvens" | "bolhas" | "passaros";
};

export const TEMAS: Tema[] = [
  {
    id: "noite",
    nome: "Noite Estrelada",
    clima: "Aconchegante, a cara da hora de dormir",
    tipo: "escuro",
    corBarra: "#121638",
    amostra: ["#121638", "#f5c86a"],
    enfeite: "estrelas",
  },
  {
    id: "aquarela",
    nome: "Aquarela Pastel",
    clima: "Suave, como um livro ilustrado",
    tipo: "claro",
    corBarra: "#fdf3ec",
    amostra: ["#fdf3ec", "#8a63d2"],
    enfeite: "nuvens",
  },
  {
    id: "mar",
    nome: "Fundo do Mar",
    clima: "Calmo, para quem ama o oceano",
    tipo: "escuro",
    corBarra: "#08303d",
    amostra: ["#08303d", "#ff8f75"],
    enfeite: "bolhas",
  },
  {
    id: "sol",
    nome: "Pôr do Sol",
    clima: "Quente e alegre, para os cheios de energia",
    tipo: "claro",
    corBarra: "#fff4e4",
    amostra: ["#fff4e4", "#d9572b"],
    enfeite: "passaros",
  },
];

export const TEMA_PADRAO: TemaId = "noite";
export const CHAVE_TEMA = "era-uma-vez:tema";

export function acharTema(id: string | null | undefined): Tema {
  return TEMAS.find((t) => t.id === id) ?? TEMAS[0];
}
