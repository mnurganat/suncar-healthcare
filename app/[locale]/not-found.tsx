import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import PageHead from "@/components/ui/PageHead";

export default function NotFound() {
  const t = useTranslations("not_found");
  const locale = useLocale();

  return (
    <>
      <PageHead title={t("title")} subtitle={t("text")} />
      <section className="section">
        <div className="wrap">
          <Link href={`/${locale}`} className="btn-primary">{t("home")}</Link>
        </div>
      </section>
    </>
  );
}
