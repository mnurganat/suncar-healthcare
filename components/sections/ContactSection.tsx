import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import LeadForm from "@/components/forms/LeadForm";
import { EMAIL, MAP_URL, PHONE, PHONE_HREF } from "@/data/contacts";

export default function ContactSection() {
  const t = useTranslations();
  const rows = [
    { icon: MapPin, text: t("contact_section.address"), href: MAP_URL },
    { icon: Phone, text: PHONE, href: PHONE_HREF },
    { icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Clock, text: t("contact_section.hours"), href: "" },
  ];

  return (
    <section className="section dark">
      <div className="wrap grid-contact">
        <div>
          <h2 className="h2">{t("contact_section.title")}</h2>
          <p className="lead">{t("contact_section.subtitle")}</p>
          <ul className="contact-list">
            {rows.map(({ icon: Icon, text, href }) => (
              <li key={text}>
                <Icon size={18} aria-hidden="true" />
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{text}</a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="form-card">
          <h3>{t("lead_form.title")}</h3>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
