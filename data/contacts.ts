// Единые контакты сайта. Номера и адрес ждут подтверждения клиента.
export const PHONE = "+7 (701) 879-44-44";
export const PHONE_HREF = "tel:+77018794444";
export const WHATSAPP = "+7 (701) 879-69-04";
export const WHATSAPP_HREF = "https://wa.me/77018796904";
export const EMAIL = "suncarhealth@gmail.com";
export const MAP_URL = "https://go.2gis.com/Dfwoj";

export const DEPARTMENTS = [
  { key: "dept1", phones: ["+7 (701) 879-69-02", "+7 (701) 879-69-03"] },
  { key: "dept2", phones: ["+7 (701) 084-07-12", "+7 (701) 879-69-06"] },
  { key: "dept3", phones: ["+7 (701) 309-24-27"] },
  { key: "dept4", phones: ["+7 (701) 053-33-09"] },
] as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
