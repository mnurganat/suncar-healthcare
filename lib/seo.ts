export const SITE = "https://suncarhealthcare.kz";

/** canonical и hreflang для страницы. path начинается с "/" или пустой для главной. */
export function alternates(locale: string, path = "") {
  return {
    canonical: `${SITE}/${locale}${path}`,
    languages: {
      "ru-KZ": `${SITE}/ru${path}`,
      "kk-KZ": `${SITE}/kz${path}`,
      en: `${SITE}/en${path}`,
      "x-default": `${SITE}/ru${path}`,
    },
  };
}
