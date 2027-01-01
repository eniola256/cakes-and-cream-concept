// Left empty so WhatsApp asks who to send to. Add the business number
// (country code, no "+" or spaces) once they confirm it takes orders there.
const NUMBER = "";

export const whatsappLink = (message: string) =>
  `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
