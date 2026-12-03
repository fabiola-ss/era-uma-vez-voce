// Dados de exemplo para as telas enquanto o login e o banco de dados não existem.
// Serão substituídos pelos dados reais de cada família.

export type Crianca = {
  id: string;
  nome: string;
  idade: number;
  gostos: string[];
};

export type Historia = {
  id: string;
  criancaId: string;
  titulo: string;
  minutos: number;
  data: string;
  paragrafos: string[];
  licao: string;
  /** Palavras novas da história: quantidade definida pela faixa de idade. */
  palavras: { termo: string; significado: string; exemplo: string }[];
  perguntas: string[];
};

export const criancasExemplo: Crianca[] = [
  { id: "pedro", nome: "Pedro", idade: 5, gostos: ["foguetes", "estrelas", "cachorros"] },
  { id: "alice", nome: "Alice", idade: 3, gostos: ["fundo do mar", "cor roxa", "tartarugas"] },
];

export const historiaExemplo: Historia = {
  id: "exemplo",
  criancaId: "pedro",
  titulo: "Pedro e o Foguete de Estrelas",
  minutos: 8,
  data: "Hoje",
  paragrafos: [
    "Naquela noite, quando a casa já estava quietinha, Pedro olhou pela janela e viu uma luz piscando no quintal. Era um foguete! Mas não era um foguete qualquer: ele era todo feito de estrelas, brilhando em amarelo e prata.",
    "Thor, o cachorro do Pedro, abanava o rabo sem parar. \"Au!\", disse Thor, que queria dizer: \"Vamos, Pedro! Vamos ver de perto!\"",
    "Pedro calçou o chinelo, pegou seu cobertor azul e foi bem devagar até o quintal. A porta do foguete se abriu sozinha, fazendo um barulhinho de sino: plim, plim.",
    "Lá dentro, uma estrelinha pequena estava encolhida num cantinho. \"Eu me perdi da minha constelação\", ela sussurrou, bem baixinho, como quem conta um segredo. \"Sem as minhas amigas, eu não consigo voltar para o céu.\"",
    "Pedro pensou um pouquinho. Ele sabia o que era sentir saudade. Então disse, com a voz mais corajosa que tinha: \"Eu te ajudo a voltar. Eu e o Thor.\"",
    "O foguete subiu, subiu, passou pelas nuvens e chegou pertinho da Lua. Lá em cima, Pedro viu um desenho de estrelas com um espaço vazio, do tamanhinho certo. \"É ali!\", gritou a estrelinha.",
    "A estrelinha voou para o seu lugar e o céu inteiro brilhou mais forte. As estrelas piscaram todas juntas, como quem diz obrigado. Thor latiu de alegria.",
    "O foguete trouxe Pedro de volta para casa, devagarinho. Ele deitou na cama, abraçou o cobertor azul e, pela janela, viu a constelação completa brilhando só para ele. E Pedro dormiu sorrindo.",
  ],
  licao: "Ajudar alguém que está com medo ou perdido é um jeito de ser corajoso. Quando ajudamos, o mundo fica um pouquinho mais brilhante.",
  palavras: [
    {
      termo: "Constelação",
      significado: "Um grupo de estrelas que, olhando lá de baixo, forma um desenho no céu.",
      exemplo: "Olha lá em cima: será que aquelas estrelas formam uma constelação?",
    },
    {
      termo: "Sussurrar",
      significado: "Falar bem baixinho, quase sem voz, como um segredo.",
      exemplo: "Vamos sussurrar boa noite para não acordar o ursinho.",
    },
  ],
  perguntas: [
    "Se você ganhasse uma estrelinha, que nome daria para ela?",
    "Que desenho você faria juntando as estrelas do céu?",
    "Você já ajudou alguém que estava triste? Como foi?",
  ],
};

export const historiasRecentes = [
  { id: "exemplo", titulo: "Pedro e o Foguete de Estrelas", nome: "Pedro", quando: "Hoje" },
  { id: "exemplo", titulo: "Alice e a Tartaruga que Brilhava", nome: "Alice", quando: "Ontem" },
  { id: "exemplo", titulo: "Pedro e o Dinossauro Tímido", nome: "Pedro", quando: "2 dias atrás" },
];
