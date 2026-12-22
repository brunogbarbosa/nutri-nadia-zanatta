export const site = {
  name: "Nádia Zanatta",
  profession: "Nutricionista",
  title: "Nádia Zanatta | Nutricionista funcional em Caxias do Sul",
  // WhatsApp confirmado no link da bio do Instagram (@nutrinadiapzanatta).
  phone: "5554981069530",
  displayPhone: "+55 54 98106-9530",
  contactUrl: "https://wa.me/5554981069530",
  instagram: "https://www.instagram.com/nutrinadiapzanatta/",
  instagramHandle: "@nutrinadiapzanatta",
  description:
    "Nádia Zanatta, nutricionista funcional em Caxias do Sul (RS). Focos em emagrecimento, bariátrica, saúde metabólica e saúde da mulher — emagrecer sem viver de dieta.",
};

export function bookingLink() {
  const message = encodeURIComponent(
    "Olá, Nádia! Vim pelo seu site e gostaria de informações para agendar uma consulta.",
  );
  return `https://wa.me/${site.phone}?text=${message}`;
}
