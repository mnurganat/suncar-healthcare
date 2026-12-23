"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle } from "lucide-react";
import { leadSchema, type LeadData } from "@/lib/leadSchema";

interface LeadFormProps {
  productId?: string;
  productName?: string;
  /** Короткая форма «Заказать звонок»: имя, телефон, согласие. */
  short?: boolean;
}

export default function LeadForm({ productId, productName, short }: LeadFormProps) {
  const t = useTranslations(short ? "callback_form" : "lead_form");
  const tf = useTranslations("lead_form");
  const locale = useLocale();
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LeadData>({
    resolver: zodResolver(leadSchema),
  });

  async function onSubmit(data: LeadData) {
    setFailed(false);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, product_id: productId, product_name: productName }),
      });
      if (!res.ok) throw new Error();
      setSuccess(true);
    } catch {
      setFailed(true);
    }
  }

  if (success) {
    return (
      <div className="form-done" role="status">
        <CheckCircle size={40} aria-hidden="true" />
        <p>{short ? t("success") : `${tf("success_title")}. ${tf("success_text")}`}</p>
      </div>
    );
  }

  const field = (
    name: "name" | "phone" | "email" | "company" | "end_user",
    label: string,
    type = "text",
    error?: string
  ) => (
    <label className="field">
      <span>{t(`${label}_label`)}</span>
      <input {...register(name)} type={type} placeholder={t(`${label}_placeholder`)} aria-invalid={!!errors[name]} />
      {errors[name] && <em>{error}</em>}
    </label>
  );

  return (
    <form className="lead-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <p>{t("subtitle")}</p>
      {productName && <p className="form-product"><strong>{tf("product")}:</strong> {productName}</p>}
      {field("name", "name", "text", tf("required"))}
      {field("phone", "phone", "tel", tf("phone_invalid"))}
      {!short && (
        <>
          {field("email", "email", "email", tf("email_invalid"))}
          {field("company", "company")}
          {field("end_user", "end_user")}
          <label className="field">
            <span>{tf("message_label")}</span>
            <textarea {...register("message")} rows={3} placeholder={tf("message_placeholder")} />
          </label>
        </>
      )}
      <input {...register("website")} className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="consent">
        <input type="checkbox" {...register("consent")} />
        <span>
          {tf("consent")}. <Link href={`/${locale}/privacy`} target="_blank">{tf("consent_link")}</Link>
        </span>
      </label>
      {errors.consent && <em className="form-error">{tf("consent_required")}</em>}
      {failed && <em className="form-error" role="alert">{tf("error")}</em>}
      <button type="submit" className="btn-primary" disabled={isSubmitting}>
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
