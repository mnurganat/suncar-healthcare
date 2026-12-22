"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MessageSquare } from "lucide-react";
import Modal from "@/components/ui/Modal";
import LeadForm from "@/components/forms/LeadForm";

export default function FloatingContact() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="fab" onClick={() => setOpen(true)} aria-label={t("contact_section.title")}>
        <MessageSquare size={18} />
        <span>{t("contact_section.title")}</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={t("lead_form.title")}>
        <LeadForm />
      </Modal>
    </>
  );
}
