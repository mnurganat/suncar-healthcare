import { useLocale, useTranslations } from "next-intl";
import { PARTNERS } from "@/data/partners";

export default function PartnerGrid() {
  const t = useTranslations("partners");
  const locale = useLocale();

  return (
    <ul className="partner-grid">
      {PARTNERS.map((p) => {
        const name = locale === "en" && "latin" in p ? p.latin : p.name;
        return (
        <li key={p.name}>
          <div className="partner-logo">
            {p.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logo} alt={p.name} />
            ) : (
              <span>{name}</span>
            )}
          </div>
          <strong>
            {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{name}</a> : name}
          </strong>
          <span>{t(`country_${p.country}`)}</span>
          <span>{t(`area_${p.area}`)}</span>
        </li>
        );
      })}
    </ul>
  );
}
