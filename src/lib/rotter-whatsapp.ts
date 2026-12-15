import { z } from "zod";

export const ROTTER_WHATSAPP_NUMBER = "972557756660";
export const ROTTER_PHONE_DISPLAY = "055-7756660";
export const ROTTER_PHONE_TEL = "+972557756660";
export const ROTTER_INTRO = "היי, הגעתי דרך רוטר ואשמח לקבל הצעת מחיר לחבילת נופש.";

export const ROTTER_FORM_FIELDS = [
  { key: "destination", label: "לאן תרצו לטוס?", placeholder: "לדוגמה: רומא" },
  { key: "dates", label: "מתי תרצו לצאת?", placeholder: "לדוגמה: 15-20 בפברואר" },
  { key: "travelers", label: "כמה נוסעים?", placeholder: "לדוגמה: זוג + 2 ילדים" },
] as const;

export type RotterFieldKey = (typeof ROTTER_FORM_FIELDS)[number]["key"];

const LABELS: Record<RotterFieldKey, string> = {
  destination: "יעד",
  dates: "תאריכי יציאה",
  travelers: "מספר נוסעים",
};

export const leadValuesSchema = z.record(z.string(), z.string().trim().max(120));

/** Short campaign tag, e.g. "rotter / banner". */
export function sourceTag(utm: Record<string, string>): string {
  const parts = [utm["utm_source"], utm["utm_medium"], utm["utm_content"]].filter((v): v is string => !!v);
  return parts.length ? parts.join(" / ") : "rotter";
}

/** Adds only fields that contain a value; empty fields never reach WhatsApp. */
export function buildRotterMessage(
  values: Record<string, string>,
  utm: Record<string, string> = {},
): string {
  const lines = [ROTTER_INTRO];
  for (const field of ROTTER_FORM_FIELDS) {
    const value = (values[field.key] ?? "").trim().slice(0, 120);
    if (value) lines.push(`${LABELS[field.key]}: ${value}`);
  }
  lines.push("", `מקור: ${sourceTag(utm)}`);
  return lines.join("\n");
}

export function rotterWhatsAppUrl(message: string = ROTTER_INTRO): string {
  return `https://wa.me/${ROTTER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
