
/**
 * Endereço público do Portal do Sócio.
 * Pode ser definido através da variável VITE_PORTAL_URL
 * no ambiente de publicação.
 */
export const PORTAL_URL =
  import.meta.env.VITE_PORTAL_URL || "https://portal.aomontemorense.pt";

export const NAVIGATION = [
  { label: "Início", href: "#/" },
  { label: "A Associação", href: "#/associacao" },
  { label: "Atividades", href: "#/atividades" },
  { label: "Exposições", href: "#/exposicoes" },
  { label: "Anilhas e Documentos", href: "#/anilhas" },
  { label: "Contactos", href: "#/contactos" },
] as const;
