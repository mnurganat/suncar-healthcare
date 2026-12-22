import { useTranslations } from "next-intl";
import { PARTNERS } from "@/data/partners";

export default function PartnerGrid() {
  const t = useTranslations("partners");

  return (
    <ul className="partner-grid">
      {PARTNERS.map((p) => (
        <li key={p.name}>
          <div className="partner-logo">
            {p.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logo} alt={p.name} />
            ) : (
              <span>{p.name}</span>
            )}
          </div>
          <strong>
            {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}
          </strong>
          <span>{t(`country_${p.country}`)}</span>
          <span>{t(`area_${p.area}`)}</span>
        </li>
      ))}
    </ul>
  );
}
