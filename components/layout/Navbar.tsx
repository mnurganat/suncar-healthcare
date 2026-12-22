"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { PHONE, PHONE_HREF } from "@/data/contacts";

const LOCALES = ["ru", "kz", "en"];

export default function Navbar() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const links = ["catalog", "services", "partners", "about", "news", "contacts"].map((key) => ({
    href: `/${locale}/${key}`,
    label: t(`nav.${key}`),
  }));

  function switchLocale(loc: string) {
    const segments = pathname.split("/");
    segments[1] = loc;
    setOpen(false);
    router.push(segments.join("/") || "/");
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/${locale}/search?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery("");
  }

  const languages = (
    <div className="lang">
      {LOCALES.map((loc) => (
        <button key={loc} onClick={() => switchLocale(loc)} aria-current={locale === loc}>
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <nav className="nav">
      <div className="wrap nav-row">
        <Link href={`/${locale}`}>
          <Logo tagline={t("meta.tagline")} />
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-tools">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label={t("nav.search")}>
            <Search size={18} />
          </button>
          <div className="nav-desktop">{languages}</div>
          <a href={PHONE_HREF} className="nav-phone">
            <Phone size={14} />
            {PHONE}
          </a>
          <button className="icon-btn nav-burger" onClick={() => setOpen(!open)} aria-label={t("nav.menu")} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={handleSearch} className="wrap nav-search">
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("nav.search_placeholder")} />
          <button type="submit" className="btn-primary">{t("nav.search")}</button>
        </form>
      )}

      {open && (
        <div className="nav-menu">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={PHONE_HREF}>{PHONE}</a>
          {languages}
        </div>
      )}
    </nav>
  );
}
