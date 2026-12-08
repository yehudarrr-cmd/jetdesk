import { describe, it, expect } from "vitest";
import { buildRotterMessage, rotterWhatsAppUrl, fieldsFor, ROTTER_INTRO } from "./rotter-whatsapp";

describe("rotter whatsapp", () => {
  it("opens WhatsApp to 972557756660 with encoded text", () => {
    const url = rotterWhatsAppUrl("שלום & יום\nשורה");
    expect(url.startsWith("https://wa.me/972557756660?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe("שלום & יום\nשורה");
  });
  it("includes intro, selected services, filled details and campaign source", () => {
    const msg = buildRotterMessage(["flights", "hotels"], { destination: "רומא", dates: "15-20 בפברואר", details: "זוג + 2 ילדים" }, { utm_source: "rotter", utm_medium: "banner" });
    expect(msg.startsWith(ROTTER_INTRO)).toBe(true);
    expect(msg).toContain("שירות מבוקש: טיסות ומלונות");
    expect(msg).toContain("יעד: רומא");
    expect(msg).toContain("rotter / banner");
  });
  it("leaves empty fields out of the message", () => {
    const msg = buildRotterMessage(["flights"], { destination: "רומא", origin: "", travelers: "  " });
    expect(msg).not.toContain("מוצא:");
    expect(msg).not.toContain("הרכב נוסעים:");
  });
  it("shows the field set of the chosen service, general form for several", () => {
    expect(fieldsFor(["car"]).map((f) => f.key)).toContain("carType");
    expect(fieldsFor(["flights"]).map((f) => f.key)).toContain("origin");
    expect(fieldsFor(["flights", "car"]).map((f) => f.key)).toContain("details");
  });
});
