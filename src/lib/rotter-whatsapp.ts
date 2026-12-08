import { z } from "zod";

export const ROTTER_WHATSAPP_NUMBER = "972557756660";
export const ROTTER_INTRO = "שלום, הגעתי דרך הפרסום שלכם ברוטר ואשמח לקבל הצעה לחופשה";

export const rotterLeadSchema = z.object({
  destination: z.string().trim().min(2, "נא למלא יעד").max(100),
  dates: z.string().trim().min(2, "נא למלא תאריכים משוערים").max(100),
  travelers: z.string().trim().min(1, "נא למלא הרכב נוסעים").max(100),
  tripType: z.string().trim().min(1, "נא לבחור סוג חופשה").max(60),
  budget: z.string().trim().max(60).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
});
export type RotterLead = z.infer<typeof rotterLeadSchema>;

export function buildRotterMessage(l: RotterLead): string {
  const lines = [
    ROTTER_INTRO,
    "",
    `יעד מבוקש: ${l.destination}`,
    `תאריכים משוערים: ${l.dates}`,
    `הרכב הנוסעים: ${l.travelers}`,
    `סוג החופשה: ${l.tripType}`,
  ];
  if (l.budget) lines.push(`תקציב משוער: ${l.budget}`);
  if (l.notes) lines.push(`הערות: ${l.notes}`);
  return lines.join("\n");
}

export function rotterWhatsAppUrl(message: string = ROTTER_INTRO): string {
  return `https://wa.me/${ROTTER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
