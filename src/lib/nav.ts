export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Horários", href: "#horarios" },
  { label: "Professores", href: "#professores" },
  { label: "Contato", href: "#contato" },
] as const;

export const CTA = { label: "Aula experimental", href: "#agendar" } as const;

export const SCHOOL = {
  name: "Yume Escola de Lutas",
  city: "Osasco · SP",
  address: "R. Dr. Bento Vidal, 102 · Novo Osasco",
  instagram: "@yumejiujitsu",
  instagramUrl: "https://www.instagram.com/yumejiujitsu/",
} as const;

/** Opening hours. TO CONFIRM with the client (source: Instagram post "06:00 às 22:00"). */
export const HOURS = {
  timeZone: "America/Sao_Paulo",
  openHour: 6,
  closeHour: 22,
  openDays: [1, 2, 3, 4, 5, 6], // 0 = Sunday
} as const;

/** Digits only, with country code (e.g. "5511999999999"). Leave empty until the client provides it. */
export const WHATSAPP_NUMBER = "";

/** Student portal (Treino Aliado). Not live yet at the time of writing. */
export const STUDENT_AREA = {
  label: "Área do aluno",
  href: "https://yume.treinoaliado.com.br/",
} as const;
