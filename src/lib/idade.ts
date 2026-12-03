// Regras de escrita por faixa de idade.
// O gerador de histórias usa estas regras para que cada história
// combine com a fase da criança e traga palavras novas na medida certa.

export type Faixa = {
  id: "2-3" | "4-5" | "6-8";
  nome: string;
  idades: number[];
  /** Durações de leitura (em minutos) que fazem sentido para a faixa. */
  duracoes: number[];
  /** Quantas palavras novas cada história ensina. */
  palavrasNovas: number;
  /** Tamanho máximo de frase, em palavras. */
  fraseMaxima: number;
  /** Orientações de escrita para o gerador. */
  regras: string[];
  /** Que tipo de palavra nova ensinar. */
  tipoDePalavra: string;
};

export const FAIXAS: Faixa[] = [
  {
    id: "2-3",
    nome: "2 e 3 anos",
    idades: [2, 3],
    duracoes: [5, 8],
    palavrasNovas: 1,
    fraseMaxima: 8,
    regras: [
      "Frases bem curtas e diretas, no presente ou passado simples.",
      "Repetição de frases e de sons (onomatopeias como plim, au-au, splash) para a criança acompanhar.",
      "Enredo simples, com uma situação do dia a dia e sem conflito ou perigo.",
      "Coisas concretas que a criança vê e toca: cores, animais, comida, brinquedos, a casa.",
      "Ritmo calmo que vai desacelerando até o final, com a personagem adormecendo.",
    ],
    tipoDePalavra: "palavra concreta do cotidiano, fácil de mostrar ou apontar (ex.: travesseiro, girassol, nuvem)",
  },
  {
    id: "4-5",
    nome: "4 e 5 anos",
    idades: [4, 5],
    duracoes: [5, 8, 10],
    palavrasNovas: 2,
    fraseMaxima: 12,
    regras: [
      "Frases curtas, com alguns diálogos simples entre personagens.",
      "Um pequeno problema que a criança resolve com uma qualidade dela (coragem, gentileza, criatividade).",
      "Nomear sentimentos com clareza: alegria, medo, saudade, vergonha, orgulho.",
      "Um toque de humor e de imaginação, sem sustos e sem vilões assustadores.",
      "Final tranquilo e acolhedor, que ajuda a dormir.",
    ],
    tipoDePalavra: "palavra um pouco mais rica, de natureza, sentimentos ou ações (ex.: constelação, sussurrar, corajoso)",
  },
  {
    id: "6-8",
    nome: "6 a 8 anos",
    idades: [6, 7, 8],
    duracoes: [5, 10, 15],
    palavrasNovas: 3,
    fraseMaxima: 18,
    regras: [
      "Frases mais elaboradas, com diálogos e descrições que puxam a imaginação.",
      "Uma pequena aventura com desafio, pistas ou mistério leve, sempre com final seguro.",
      "A criança toma decisões, erra, tenta de novo e aprende algo.",
      "Humor e curiosidades do mundo real (ciência, natureza, lugares) dentro da história.",
      "Sem violência, sem perigo real e sem finais tristes; o último trecho desacelera para o sono.",
    ],
    tipoDePalavra: "palavra que amplia o vocabulário, incluindo ideias e sentimentos mais finos (ex.: persistente, horizonte, cauteloso)",
  },
];

export const IDADES = [2, 3, 4, 5, 6, 7, 8];

export function faixaDaIdade(idade: number): Faixa {
  return FAIXAS.find((f) => f.idades.includes(idade)) ?? FAIXAS[1];
}

/** Leitura em voz alta, calma, de hora de dormir: cerca de 100 palavras por minuto. */
export const PALAVRAS_POR_MINUTO = 100;
