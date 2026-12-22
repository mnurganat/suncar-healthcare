import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { leadSchema, type LeadData } from "@/lib/leadSchema";
import { EMAIL } from "@/data/contacts";

// Ограничение частоты: не больше 5 заявок за 10 минут с одного адреса (в памяти одного инстанса).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

async function saveToDb(lead: LeadData) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const { error } = await createClient(url, key).from("leads").insert({
    name: lead.name,
    phone: lead.phone,
    email: lead.email || null,
    company: lead.company || null,
    end_user: lead.end_user || null,
    message: lead.message || null,
    product_id: lead.product_id || null,
    product_name: lead.product_name || null,
    consent_at: new Date().toISOString(),
    status: "new",
  });
  if (error) console.error("Lead not saved:", error.code);
  return !error;
}

async function sendEmail(lead: LeadData) {
  if (!process.env.RESEND_API_KEY) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "noreply@suncarhealthcare.kz",
      to: process.env.NOTIFICATION_EMAIL ?? EMAIL,
      subject: "Новая заявка с сайта suncarhealthcare.kz",
      text: [
        lead.product_name && `Товар: ${lead.product_name}`,
        `Имя: ${lead.name}`,
        `Телефон: ${lead.phone}`,
        lead.email && `Email: ${lead.email}`,
        lead.company && `Компания: ${lead.company}`,
        lead.end_user && `Конечный потребитель: ${lead.end_user}`,
        lead.message && `Сообщение: ${lead.message}`,
        `Согласие на обработку данных: ${new Date().toISOString()}`,
      ].filter(Boolean).join("\n"),
    }),
  });
  if (!res.ok) console.error("Lead email failed:", res.status);
  return res.ok;
}

export async function POST(request: NextRequest) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ success: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "too_many" }, { status: 429 });

  const results = await Promise.allSettled([saveToDb(parsed.data), sendEmail(parsed.data)]);
  // Успех только если заявка хоть куда-то дошла.
  if (!results.some((r) => r.status === "fulfilled" && r.value)) {
    return NextResponse.json({ error: "not_delivered" }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
