export const clinic = {
  name: "Jarimara Pires",
  registration: "CRP 03/32071",
  email: "jarimarapires.psi@gmail.com",
  instagram: "https://www.instagram.com/jarimarapires.psi/",
  whatsappNumber: "",
};

export const contactMessage =
  "Olá, Jarimara! Vim pelo seu site e gostaria de saber mais informações sobre o atendimento psicológico.";

export function whatsappUrl(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (!/^55\d{10,11}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(contactMessage)}`;
}
