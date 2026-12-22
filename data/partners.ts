// Производители с логотипами старого сайта suncarhealthcare.kz.
const CDN = "https://suncarhealthcare.kz/wp-content/uploads/2021/10";

export const PARTNERS = [
  { name: "Neurosoft", country: "ru", area: "neuro", url: "https://neurosoft.ru", logo: `${CDN}/logo-neurosoft.jpg` },
  { name: "Спектромед", latin: "Spectromed", country: "ru", area: "diagnostic", url: "", logo: "" },
  { name: "Петр Телегин", latin: "Petr Telegin", country: "ru", area: "devices", url: "", logo: "" },
  { name: "FIAB", country: "it", area: "cardio", url: "", logo: `${CDN}/logo-fiab.jpg` },
  { name: "Medicraft", country: "tr", area: "systems", url: "", logo: `${CDN}/logo-medicraft.jpg` },
  { name: "Erenler", country: "tr", area: "devices", url: "", logo: `${CDN}/logo-erenler.jpg` },
  { name: "Geltek", country: "ru", area: "consumables", url: "", logo: `${CDN}/logo-geltek.jpg` },
  { name: "B. Braun", country: "de", area: "surgery", url: "https://bbraun.com", logo: `${CDN}/logo-b-braun.jpg` },
  { name: "Mitsubishi", country: "jp", area: "diagnostic", url: "", logo: `${CDN}/logo-mitsubishi.jpg` },
  { name: "Aurica", country: "kz", area: "devices", url: "", logo: `${CDN}/logo-aurica.jpg` },
] as const;

export default PARTNERS;
