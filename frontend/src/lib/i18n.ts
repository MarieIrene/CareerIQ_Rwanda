export type Lang = "en" | "rw" | "fr";

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "rw", label: "Ikinyarwanda", short: "RW" },
  { code: "fr", label: "Français", short: "FR" },
];

/**
 * Interface strings (RW-01). Kinyarwanda and French strings should be
 * reviewed by a native speaker before production.
 */
const dict = {
  dashboard: { en: "Dashboard", rw: "Ikibaho", fr: "Tableau de bord" },
  profile: { en: "My Profile", rw: "Umwirondoro wanjye", fr: "Mon profil" },
  cv: { en: "CV Builder", rw: "Gukora CV", fr: "Créateur de CV" },
  careers: { en: "Career Matches", rw: "Imyuga ikubereye", fr: "Carrières suggérées" },
  skills: { en: "Skills Gap", rw: "Ubumenyi bukenewe", fr: "Écart de compétences" },
  training: { en: "Training", rw: "Amahugurwa", fr: "Formations" },
  jobs: { en: "Jobs", rw: "Akazi", fr: "Emplois" },
  applications: { en: "Applications", rw: "Ubusabe bw'akazi", fr: "Candidatures" },
  assistant: { en: "AI Assistant", rw: "Umufasha wa AI", fr: "Assistant IA" },
  labour: { en: "Labour Market", rw: "Isoko ry'umurimo", fr: "Marché du travail" },
  economy: { en: "Economic Trends", rw: "Imigendekere y'ubukungu", fr: "Tendances économiques" },
  forecasts: { en: "Forecasts & Scenarios", rw: "Iteganyamigambi", fr: "Prévisions & scénarios" },
  opportunities: { en: "Opportunities", rw: "Amahirwe", fr: "Opportunités" },
  business: { en: "Business Hub", rw: "Ubucuruzi", fr: "Espace entreprise" },
  funding: { en: "Funding", rw: "Inkunga n'inguzanyo", fr: "Financement" },
  employer: { en: "Employer Portal", rw: "Abakoresha", fr: "Espace employeur" },
  institution: { en: "Institution Portal", rw: "Ibigo by'amashuri", fr: "Espace institution" },
  reports: { en: "Reports", rw: "Raporo", fr: "Rapports" },
  notifications: { en: "Notifications", rw: "Ubutumwa", fr: "Notifications" },
  admin: { en: "Administration", rw: "Ubuyobozi", fr: "Administration" },
  settings: { en: "Settings", rw: "Igenamiterere", fr: "Paramètres" },
  ussd: { en: "USSD & SMS", rw: "USSD na SMS", fr: "USSD & SMS" },
  help: { en: "Help Centre", rw: "Ubufasha", fr: "Centre d'aide" },
  search: { en: "Search jobs, careers, skills…", rw: "Shakisha akazi, imyuga, ubumenyi…", fr: "Rechercher emplois, métiers…" },
  welcome: { en: "Welcome back", rw: "Murakaza neza", fr: "Bon retour" },
  logout: { en: "Sign out", rw: "Sohoka", fr: "Se déconnecter" },
  overview: { en: "Overview", rw: "Incamake", fr: "Aperçu" },
  career: { en: "Career", rw: "Umwuga", fr: "Carrière" },
  intelligence: { en: "Intelligence", rw: "Isesengura", fr: "Intelligence" },
  enterprise: { en: "Enterprise", rw: "Ubucuruzi", fr: "Entreprise" },
  partners: { en: "Partners", rw: "Abafatanyabikorwa", fr: "Partenaires" },
  system: { en: "System", rw: "Sisitemu", fr: "Système" },
} as const;

export type DictKey = keyof typeof dict;

export function translate(key: DictKey, lang: Lang) {
  return dict[key][lang];
}
