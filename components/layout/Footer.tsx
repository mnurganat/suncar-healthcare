import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import Logo from "@/components/ui/Logo";
import Signal from "@/components/ui/Signal";
import CATEGORIES from "@/data/categoryTree";
import { EMAIL, MAP_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_HREF } from "@/data/contacts";

const FOOTER_CATEGORIES = ["eeg", "emg", "ekg", "uzi", "hirurgiya", "reabilitaciya"];

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const nameKey = locale === "kz" ? "name_kz" : locale === "en" ? "name_en" : "name";

  return (
    <footer className="footer">
      <Signal />
      <div className="wrap footer-grid">
        <div>
          <Logo tagline={t("meta.tagline")} />
          <p>{t("footer.description")}</p>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer">{t("contact_section.address")}</a>
          <a href={PHONE_HREF}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>{t("contact_section.hours")}</span>
        </div>
        <div>
          <h2>{t("footer.catalog")}</h2>
          {FOOTER_CATEGORIES.map((slug) => (
            <Link key={slug} href={`/${locale}/catalog/${slug}`}>
              {CATEGORIES.find((c) => c.slug === slug)?.[nameKey]}
            </Link>
          ))}
        </div>
        <div>
          <h2>{t("footer.company_section")}</h2>
          {["about", "services", "partners", "news", "contacts"].map((key) => (
            <Link key={key} href={`/${locale}/${key}`}>{t(`nav.${key}`)}</Link>
          ))}
        </div>
        <div>
          <h2>{t("footer.socials")}</h2>
          <a href="https://www.instagram.com/suncar_healthcare/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP}</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>{t("footer.copyright")}</span>
        <Link href={`/${locale}/privacy`}>{t("footer.privacy")}</Link>
      </div>
    </footer>
  );
}
