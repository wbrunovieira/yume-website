/** Canonical origin. Set NEXT_PUBLIC_SITE_URL once the final domain is decided. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Preview hosts (temporary subdomain, Vercel URLs, local) must stay out of search engines.
 *  Indexing switches on by itself once NEXT_PUBLIC_SITE_URL points at the client's own domain. */
export const IS_PREVIEW = /wbdigitalsolutions\.com|vercel\.app|localhost/.test(SITE_URL);

export const SITE = {
  name: "Yume Escola de Lutas",
  title: "Escola de Lutas em Osasco: Jiu-Jitsu, Muay Thai, MMA, Taekwondo e Hapkido | Yume",
  description:
    "Escola de lutas em Novo Osasco: Jiu-Jitsu, Muay Thai, MMA, Taekwondo e Hapkido para crianças e adultos. Aulas coletivas e particulares. Agende sua aula experimental pelo WhatsApp.",
  phone: "+5511937414446",
  /** Source: Instagram profile. TO CONFIRM with the client. */
  address: {
    street: "R. Dr. Bento Vidal, 102 - Subsolo",
    district: "Novo Osasco",
    city: "Osasco",
    region: "SP",
    postalCode: "06142-100",
    country: "BR",
  },
  instagram: "https://www.instagram.com/yumejiujitsu/",
} as const;
