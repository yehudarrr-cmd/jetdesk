import { describe, it, expect } from "vitest";
import { buildRotterMessage, rotterWhatsAppUrl, rotterLeadSchema, ROTTER_INTRO } from "./rotter-whatsapp";

describe("rotter whatsapp", () => {
  it("sends to 972557756660 with encoded text", () => {
    const url = rotterWhatsAppUrl("שלום & יום");
    expect(url.startsWith("https://wa.me/972557756660?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe("שלום & יום");
    expect(url).not.toContain("&");
  });
  it("message includes the Rotter sentence and all details", () => {
    const lead = rotterLeadSchema.parse({ destination: "רומא", dates: "מאי", travelers: "2 מבוגרים", tripType: "זוגית", budget: "5000", notes: "כשר" });
    const msg = buildRotterMessage(lead);
    expect(msg.startsWith(ROTTER_INTRO)).toBe(true);
    for (const v of ["רומא", "מאי", "2 מבוגרים", "זוגית", "5000", "כשר"]) expect(msg).toContain(v);
  });
  it("rejects missing destination", () => {
    expect(rotterLeadSchema.safeParse({ destination: "", dates: "x1", travelers: "2", tripType: "a" }).success).toBe(false);
  });
});
