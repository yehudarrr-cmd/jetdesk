import { z } from "zod";

export const ROTTER_WHATSAPP_NUMBER = "972557756660";
export const ROTTER_PHONE_DISPLAY = "055-7756660";
export const ROTTER_PHONE_TEL = "+972557756660";
export const ROTTER_INTRO = "שלום, הגעתי דרך הפרסום שלכם ברוטר ואשמח לקבל הצעת מחיר.";

export const SERVICES = [
  { id: "flights", label: "טיסות" },
  { id: "hotels", label: "מלונות" },
  { id: "packages", label: "חבילות נופש" },
  { id: "car", label: "השכרת רכב" },
  { id: "insurance", label: "ביטוח נסיעות" },
  { id: "kosher", label: "חופשות כשרות" },
  { id: "other", label: "שירותים נוספים" },
] as const;
export type ServiceId = (typeof SERVICES)[number]["id"];

export type FieldKey = "origin" | "destination" | "dates" | "travelers" | "carType" | "details" | "budget" | "notes";
export type FieldDef = { key: FieldKey; label: string; placeholder: string; multiline?: boolean };

/** Fields shown for the current selection. Every field is optional. */
export function fieldsFor(selected: readonly ServiceId[]): FieldDef[] {
  const extras: FieldDef[] = [
    { key: "budget", label: "תקציב משוער (לא חובה)", placeholder: "לדוגמה: עד 8,000 ₪" },
    { key: "notes", label: "הערות (לא חובה)", placeholder: "כל מה שחשוב לכם שנדע", multiline: true },
  ];
  const only = selected.length === 1 ? selected[0] : undefined;
  switch (only) {
    case "flights":
      return [
        { key: "origin", label: "מוצא", placeholder: "לדוגמה: תל אביב" },
        { key: "destination", label: "יעד", placeholder: "לדוגמה: רומא" },
        { key: "dates", label: "תאריכי טיסה", placeholder: "לדוגמה: 15-20 בפברואר" },
        { key: "travelers", label: "מספר נוסעים", placeholder: "לדוגמה: 2 מבוגרים + ילד" },
        ...extras,
      ];
    case "hotels":
      return [
        { key: "destination", label: "יעד או שם המלון", placeholder: "לדוגמה: אתונה" },
        { key: "dates", label: "תאריכי שהייה", placeholder: "לדוגמה: 3 לילות במרץ" },
        { key: "travelers", label: "הרכב האורחים", placeholder: "לדוגמה: זוג + 2 ילדים" },
        ...extras,
      ];
    case "packages":
    case "kosher":
      return [
        { key: "destination", label: "יעד מבוקש", placeholder: "לדוגמה: יוון" },
        { key: "dates", label: "תאריכים משוערים", placeholder: "לדוגמה: אוגוסט, כשבוע" },
        { key: "travelers", label: "הרכב הנוסעים", placeholder: "לדוגמה: זוג + 2 ילדים" },
        ...extras,
      ];
    case "car":
      return [
        { key: "destination", label: "מקום איסוף והחזרה", placeholder: "לדוגמה: שדה התעופה במילאנו" },
        { key: "dates", label: "תאריכים", placeholder: "לדוגמה: 10-17 ביוני" },
        { key: "carType", label: "סוג רכב מבוקש", placeholder: "לדוגמה: משפחתי, אוטומט" },
        ...extras,
      ];
    case "insurance":
      return [
        { key: "destination", label: "יעד הנסיעה", placeholder: "לדוגמה: תאילנד" },
        { key: "dates", label: "תאריכי הנסיעה", placeholder: "לדוגמה: 1-14 בינואר" },
        { key: "travelers", label: "מספר נוסעים", placeholder: "לדוגמה: 3" },
        ...extras,
      ];
    default:
      return [
        { key: "destination", label: "יעד", placeholder: "לדוגמה: רומא" },
        { key: "dates", label: "תאריכים", placeholder: "לדוגמה: 15-20 בפברואר" },
        { key: "details", label: "במה נוכל לעזור?", placeholder: "ספרו לנו בקצרה מה אתם מחפשים", multiline: true },
        { key: "budget", label: "תקציב משוער (לא חובה)", placeholder: "לדוגמה: עד 8,000 ₪" },
      ];
  }
}

const LABELS: Record<FieldKey, string> = {
  origin: "מוצא",
  destination: "יעד",
  dates: "תאריכים",
  travelers: "הרכב נוסעים",
  carType: "סוג רכב",
  details: "פרטי הבקשה",
  budget: "תקציב משוער",
  notes: "הערות",
};

export const leadValuesSchema = z.record(z.string(), z.string().trim().max(500));

function joinHe(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ו${items[items.length - 1] ?? ""}`;
}

/** Short campaign tag, e.g. "רוטר / banner". */
export function sourceTag(utm: Record<string, string>): string {
  const parts = [utm["utm_source"], utm["utm_medium"], utm["utm_content"]].filter((v): v is string => !!v);
  return parts.length ? parts.join(" / ") : "rotter";
}

export function buildRotterMessage(
  selected: readonly ServiceId[],
  values: Record<string, string>,
  utm: Record<string, string> = {},
): string {
  const lines = [ROTTER_INTRO, ""];
  const labels = SERVICES.filter((s) => selected.includes(s.id)).map((s) => s.label);
  if (labels.length) lines.push(`שירות מבוקש: ${joinHe(labels)}`);
  for (const f of fieldsFor(selected)) {
    const v = (values[f.key] ?? "").trim().slice(0, 500);
    if (v) lines.push(`${LABELS[f.key]}: ${v}`);
  }
  lines.push("", `מקור: ${sourceTag(utm)}`);
  return lines.join("\n");
}

export function rotterWhatsAppUrl(message: string = ROTTER_INTRO): string {
  return `https://wa.me/${ROTTER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
