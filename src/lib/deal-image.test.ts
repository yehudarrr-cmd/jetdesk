import { describe, expect, it } from "vitest";
import amsterdamAsset from "@/assets/destination-amsterdam.jpg.asset.json";
import ayiaNapaAsset from "@/assets/destination-ayia-napa.jpg.asset.json";
import berlinAsset from "@/assets/destination-berlin.jpg.asset.json";
import bucharestAsset from "@/assets/destination-bucharest.jpg.asset.json";
import budapestAsset from "@/assets/destination-budapest.jpg.asset.json";
import creteAsset from "@/assets/destination-crete.jpg.asset.json";
import heraklionAsset from "@/assets/destination-heraklion.jpg.asset.json";
import hersonissosAsset from "@/assets/destination-hersonissos.jpg.asset.json";
import limassolAsset from "@/assets/destination-limassol.jpg.asset.json";
import paphosAsset from "@/assets/destination-paphos.jpg.asset.json";
import rhodesAsset from "@/assets/destination-rhodes.jpg.asset.json";
import romeAsset from "@/assets/destination-rome.jpg.asset.json";
import tiranaAsset from "@/assets/destination-tirana.jpg.asset.json";
import warsawAsset from "@/assets/destination-warsaw.jpg.asset.json";
import batumiImage from "@/assets/deals-batumi.jpg";
import { generatedDestinationImageUrl, safeDealImageUrl } from "./deal-image";

describe("deal destination images", () => {
  it.each([
    ["Amsterdam", "הולנד", amsterdamAsset.url],
    ["Berlin", "גרמניה", berlinAsset.url],
    ["Bucharest", "רומניה", bucharestAsset.url],
    ["Budapest", "הונגריה", budapestAsset.url],
    ["Rome", "איטליה", romeAsset.url],
    ["Warsaw", "פולין", warsawAsset.url],
    ["Batumi", "גאורגיה", batumiImage],
    ["איה נאפה", null, ayiaNapaAsset.url],
    ["כרתים", "יוון", creteAsset.url],
    ["הרָקְלִיוֹן", null, heraklionAsset.url],
    ["הרסוניסוס", null, hersonissosAsset.url],
    ["לימסול", null, limassolAsset.url],
    ["פאפוס", "קפריסין", paphosAsset.url],
    ["רודוס", "יוון", rhodesAsset.url],
    ["טירנה", null, tiranaAsset.url],
  ])("uses the dedicated photo for %s", (destination, country, expected) => {
    expect(safeDealImageUrl(null, destination, country)).toBe(expected);
  });

  it("matches Hebrew and English spellings of the same destination", () => {
    expect(generatedDestinationImageUrl("בודפשט", "הונגריה")).toBe(
      generatedDestinationImageUrl("Budapest", "הונגריה"),
    );
    expect(generatedDestinationImageUrl("באטומי", "גאורגיה")).toBe(
      generatedDestinationImageUrl("Batumi", "גאורגיה"),
    );
  });

  it("keeps a real supplier hotel photo instead of replacing it with a destination photo", () => {
    const supplierUrl = "https://cf.bstatic.com/xdata/images/hotel/max1024x768/373985702.jpg?x=1";
    expect(safeDealImageUrl(supplierUrl, "אתונה", "יוון")).toBe(
      `/api/public/deal-image?url=${encodeURIComponent(supplierUrl)}`,
    );
  });

  it("replaces an old generated image URL with the permanent destination photo", () => {
    expect(safeDealImageUrl("https://image.pollinations.ai/prompt/rome", "Rome", "איטליה")).toBe(
      romeAsset.url,
    );
  });

  it("allows a direct custom image URL without sending it through the restricted proxy", () => {
    const customUrl = "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200";
    expect(safeDealImageUrl(customUrl, "Amsterdam", "הולנד")).toBe(customUrl);
  });
});
