/**
 * Google Business Profile of the school, read on 2026-12-09.
 * The figures and quotes are a snapshot: refresh them from the listing from time to time.
 * Quotes are verbatim (typos included); only emojis and trailing promo lines were dropped.
 * Reviews that mention a child's health or name a teacher were left out on purpose.
 */
export const GOOGLE_RATING = {
  value: "4,9",
  count: 44,
  url: "https://www.google.com/maps?cid=14651846587586939749",
} as const;

export type Review = { name: string; text: string };

export const REVIEWS: Review[] = [
  {
    name: "Ana Cristina Freitas",
    text: "Ótima equipe de jiu-jitsu, professores atenciosos, ensinam disciplina no tatame e fora dele, ajuda demais na formação da minha pequena, e ela adora as aulas! Super recomendo",
  },
  {
    name: "Rogério Pinheiro",
    text: "Na Yume encontrei segurança pra treinar. Eu tive três lesões graves no joelho por conta do futebol, que me trouxeram limitações, por isso eu tinha receio de treinar Jiu-Jitsu. Expliquei ao mestre a situação e fiz a aula experimental. Depois comecei a frequentar as aulas e fiquei muito surpreso com cuidado não só do mestre, mas também dos outros alunos […]",
  },
  {
    name: "Familia Mégda Batista",
    text: "Excelente academia de jiu jitsu!!! Lugar onde principalmente mulheres e crianças se sentem acolhidos e respeitados por todos!",
  },
  {
    name: "Natã Lopes",
    text: "Ótima academia professor comprometido com o ensinamento do jiu-jitsu e com o crescimento dos alunos super recomendo tanto para crianças como para adultos.",
  },
  {
    name: "Ana Patricia",
    text: "Uma escola que vai muito além da luta! A Yume é sinônimo de respeito, disciplina, acolhimento e superação. Um ambiente onde todos são incentivados a dar o seu melhor, com os professores incríveis e uma energia que inspira. Orgulho de fazer parte dessa jornada!",
  },
  {
    name: "Eric SantosL",
    text: "Escola muito boa. Ambiente bem agradável, professor excelente, técnico e respeitoso com todos os alunos.",
  },
  {
    name: "Artur Duarte",
    text: "A melhor escola de lutas de Osasco. Professores dedicados, ambiente de muito respeito e aprendizado. Oss.",
  },
  {
    name: "fabiana nunes batista",
    text: "Melhor escolha que eu fiz, foi colocar minha filha para treinar na Yume, professor atencioso, espaço amplo e organizado. Um diferencial em todos os quesitos.",
  },
  {
    name: "Escolhida A prosperar",
    text: "A melhor academia de luta da região, espaço amplo, os professores maravilhosos e acima de tudo respeito e disciplina",
  },
];
