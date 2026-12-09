export type Modality = {
  slug: string;
  name: string;
  /** One line: what it is. */
  tagline: string;
  description: string;
  benefits: string[];
  /** Classes listed on the school's current site ("Nossas turmas"). */
  audiences: string[];
  /** Placeholder stills (current site / Instagram). Replace with client originals. */
  photo?: { src: string; alt: string };
};

/**
 * Sources: the "Nossas turmas" list on yumejiujitsu.app.br (modalities and Adulto/Kids classes) and the
 * school's own "Benefícios de treinar" posts (Jiu-Jitsu and Muay Thai benefits).
 * Descriptions and the benefits for MMA, Taekwondo and Hapkido are general facts about each
 * art, written for the site. TO REVIEW with the client.
 */
export const MODALITY_LIST: Modality[] = [
  {
    slug: "jiu-jitsu",
    name: "Jiu-Jitsu",
    tagline: "A arte suave: técnica acima da força",
    description:
      "Luta de solo baseada em alavancas, quedas e finalizações. No tatame você aprende a controlar um oponente maior usando técnica, e leva essa calma para fora dele.",
    benefits: [
      "Defesa pessoal",
      "Condicionamento físico",
      "Controle emocional",
      "Técnica e estratégia",
      "Aumento de confiança",
      "Socialização",
    ],
    audiences: ["Adulto", "Kids"],
    photo: { src: "/modalities/jiu-jitsu.jpg", alt: "Treino de jiu-jitsu no tatame" },
  },
  {
    slug: "muay-thai",
    name: "Muay Thai",
    tagline: "A arte das oito armas",
    description:
      "Luta em pé de origem tailandesa que combina socos, chutes, joelhadas e cotoveladas. Treino intenso, que queima energia e constrói resistência a cada round.",
    benefits: ["Resistência", "Força", "Agilidade", "Coordenação", "Foco", "Redução do estresse"],
    audiences: ["Adulto", "Kids"],
    photo: { src: "/modalities/muay-thai.jpg", alt: "Aula de muay thai com aparadores na Yume" },
  },
  {
    slug: "mma",
    name: "MMA",
    tagline: "Artes marciais mistas",
    description:
      "Une a trocação em pé, as quedas e a luta de solo em um só treino. Para quem quer um repertório completo e gosta de variar o estímulo a cada aula.",
    benefits: ["Condicionamento completo", "Versatilidade", "Estratégia", "Explosão"],
    audiences: [],
  },
  {
    slug: "taekwondo",
    name: "Taekwondo",
    tagline: "Arte marcial coreana e esporte olímpico",
    description:
      "Conhecido pelos chutes rápidos, altos e giratórios. Desenvolve flexibilidade e equilíbrio enquanto ensina respeito e autocontrole.",
    benefits: ["Flexibilidade", "Equilíbrio", "Velocidade", "Disciplina"],
    audiences: ["Adulto", "Kids"],
  },
  {
    slug: "hapkido",
    name: "Hapkido",
    tagline: "Defesa pessoal coreana",
    description:
      "Usa a força do adversário contra ele, com torções, projeções e chaves articulares. Uma arte voltada para situações reais de defesa.",
    benefits: ["Defesa pessoal", "Coordenação", "Controle", "Autoconfiança"],
    audiences: ["Adulto", "Kids"],
  },
];

/** Fired by a class card so the booking composer starts with that class selected. */
export const TURMA_EVENT = "yume:turma";
export type TurmaChoice = { slug: string; audience: string | null };

export type Turma = TurmaChoice & {
  modality: string;
  /** Instagram stills, placeholders until the client sends originals. */
  photo?: { src: string; alt: string };
};

const TURMA_PHOTOS: Record<string, { src: string; alt: string }> = {
  "jiu-jitsu/Adulto": { src: "/turmas/jiu-jitsu-adulto.jpg", alt: "Dois professores de kimono preto no tatame da Yume" },
  "jiu-jitsu/Kids": { src: "/turmas/jiu-jitsu-kids.jpg", alt: "Crianças de kimono sentadas em roda no tatame" },
  "muay-thai/Adulto": { src: "/turmas/muay-thai-adulto.jpg", alt: "Alunas treinando com aparadores na aula de muay thai" },
};

/** The nine classes listed under "Nossas turmas" on the client's current site. */
export const TURMAS: Turma[] = MODALITY_LIST.flatMap((m) =>
  (m.audiences.length > 0 ? m.audiences : [null]).map((audience) => ({
    slug: m.slug,
    modality: m.name,
    audience,
    photo: TURMA_PHOTOS[`${m.slug}/${audience}`],
  })),
);
