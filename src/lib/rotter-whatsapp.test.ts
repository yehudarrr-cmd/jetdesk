import { describe, expect, it } from "vitest";
import {
  buildRotterMessage,
  ROTTER_FORM_FIELDS,
  ROTTER_INTRO,
  rotterWhatsAppUrl,
} from "./rotter-whatsapp";

describe("rotter WhatsApp contact", () => {
  it("opens WhatsApp to the existing number with encoded text", () => {
    const url = rotterWhatsAppUrl("שלום & יום\nשורה");
    expect(url.startsWith("https://wa.me/972557756660?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe("שלום & יום\nשורה");
  });

  it("keeps exactly three optional contact fields", () => {
    expect(ROTTER_FORM_FIELDS.map((field) => field.key)).toEqual([
      "destination",
      "dates",
      "travelers",
    ]);
  });

  it("adds filled values and campaign source to the message", () => {
    const message = buildRotterMessage(
      { destination: "רומא", dates: "15-20 בפברואר", travelers: "2" },
      { utm_source: "rotter", utm_medium: "banner" },
    );
    expect(message).toContain("יעד: רומא");
    expect(message).toContain("תאריכי יציאה: 15-20 בפברואר");
    expect(message).toContain("מספר נוסעים: 2");
    expect(message).toContain("מקור: rotter / banner");
  });

  it("omits every empty or irrelevant field", () => {
    const message = buildRotterMessage({ destination: "", dates: "  ", notes: "לא נכלל" });
    expect(message).not.toContain("יעד:");
    expect(message).not.toContain("תאריכי יציאה:");
    expect(message).not.toContain("מספר נוסעים:");
    expect(message).not.toContain("לא נכלל");
  });

  it("uses the prepared campaign message for direct contact", () => {
    expect(decodeURIComponent(rotterWhatsAppUrl().split("text=")[1] ?? "")).toBe(ROTTER_INTRO);
  });
});
