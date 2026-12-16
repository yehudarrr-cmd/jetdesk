import dealsAthensImage from "@/assets/deals-athens.jpg";
import dealsBatumiImage from "@/assets/deals-batumi.jpg";
import dealsBulgariaImage from "@/assets/deals-bulgaria.jpg";
import dealsCyprusImage from "@/assets/deals-cyprus.jpg";
import dealsGreeceIslandsImage from "@/assets/deals-greece-islands.jpg";
import dealsTbilisiImage from "@/assets/deals-tbilisi.jpg";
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

const DEAL_IMAGE_PROXY = "/api/public/deal-image";

const shouldProxyImage = (hostname: string) => {
  const host = hostname.toLowerCase();
  return (
    host === "quotes.goldtus.com" ||
    host === "goldtus.com" ||
    host === "www.goldtus.com" ||
    host.endsWith(".bstatic.com") ||
    host.endsWith(".tripcdn.com")
  );
};

export const dealImageUrl = (url?: string | null) => {
  const clean = url?.trim();
  if (!clean || clean.startsWith("data:") || clean.startsWith("/")) return clean || "";
  if (clean.startsWith(DEAL_IMAGE_PROXY)) return clean;

  try {
    const parsed = new URL(clean);
    if (shouldProxyImage(parsed.hostname)) {
      return `${DEAL_IMAGE_PROXY}?url=${encodeURIComponent(clean)}`;
    }
  } catch {
    return "";
  }

  return clean;
};

type DestinationKey =
  | "amsterdam"
  | "athens"
  | "ayia-napa"
  | "batumi"
  | "berlin"
  | "bucharest"
  | "budapest"
  | "burgas"
  | "crete"
  | "heraklion"
  | "hersonissos"
  | "limassol"
  | "paphos"
  | "rhodes"
  | "rome"
  | "tbilisi"
  | "tirana"
  | "warsaw";

const DESTINATION_IMAGES: Record<DestinationKey, string> = {
  amsterdam: amsterdamAsset.url,
  athens: dealsAthensImage,
  "ayia-napa": ayiaNapaAsset.url,
  batumi: dealsBatumiImage,
  berlin: berlinAsset.url,
  bucharest: bucharestAsset.url,
  budapest: budapestAsset.url,
  burgas: dealsBulgariaImage,
  crete: creteAsset.url,
  heraklion: heraklionAsset.url,
  hersonissos: hersonissosAsset.url,
  limassol: limassolAsset.url,
  paphos: paphosAsset.url,
  rhodes: rhodesAsset.url,
  rome: romeAsset.url,
  tbilisi: dealsTbilisiImage,
  tirana: tiranaAsset.url,
  warsaw: warsawAsset.url,
};

// Deals arrive from more than one source, so the same destination can be saved
// in Hebrew or English. Keep every spelling pointed at one stable local/CDN image.
const DESTINATION_ALIASES: ReadonlyArray<readonly [string, DestinationKey]> = [
  ["אמסטרדם", "amsterdam"],
  ["amsterdam", "amsterdam"],
  ["אתונה", "athens"],
  ["athens", "athens"],
  ["איה נאפה", "ayia-napa"],
  ["ayia napa", "ayia-napa"],
  ["באטומי", "batumi"],
  ["בטומי", "batumi"],
  ["batumi", "batumi"],
  ["ברלין", "berlin"],
  ["berlin", "berlin"],
  ["בוקרשט", "bucharest"],
  ["bucharest", "bucharest"],
  ["בודפשט", "budapest"],
  ["budapest", "budapest"],
  ["בורגס", "burgas"],
  ["burgas", "burgas"],
  ["כרתים", "crete"],
  ["crete", "crete"],
  ["הרקליון", "heraklion"],
  ["heraklion", "heraklion"],
  ["הרסוניסוס", "hersonissos"],
  ["חרסוניסוס", "hersonissos"],
  ["hersonissos", "hersonissos"],
  ["לימסול", "limassol"],
  ["limassol", "limassol"],
  ["פאפוס", "paphos"],
  ["paphos", "paphos"],
  ["רודוס", "rhodes"],
  ["rhodes", "rhodes"],
  ["רומא", "rome"],
  ["rome", "rome"],
  ["טביליסי", "tbilisi"],
  ["tbilisi", "tbilisi"],
  ["טירנה", "tirana"],
  ["tirana", "tirana"],
  ["ורשה", "warsaw"],
  ["warsaw", "warsaw"],
  ["הולנד", "amsterdam"],
  ["netherlands", "amsterdam"],
  ["רומניה", "bucharest"],
  ["romania", "bucharest"],
  ["הונגריה", "budapest"],
  ["hungary", "budapest"],
  ["בולגריה", "burgas"],
  ["bulgaria", "burgas"],
  ["יוון", "athens"],
  ["greece", "athens"],
  ["איטליה", "rome"],
  ["italy", "rome"],
  ["אלבניה", "tirana"],
  ["albania", "tirana"],
  ["פולין", "warsaw"],
  ["poland", "warsaw"],
  ["גרמניה", "berlin"],
  ["germany", "berlin"],
];

const normalizePlace = (value?: string | null) =>
  (value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0591-\u05c7]/g, "")
    .replace(/[^a-z\u05d0-\u05ea]+/g, " ")
    .trim();

const destinationKey = (value?: string | null) => {
  const place = normalizePlace(value);
  if (!place) return null;
  return DESTINATION_ALIASES.find(([alias]) => place === alias || place.includes(alias))?.[1] ?? null;
};

// Always returns a stable image. No runtime AI generation or third-party image
// service is involved, so cards never depend on a slow generated placeholder.
export const generatedDestinationImageUrl = (destination?: string | null, country?: string | null) => {
  const key = destinationKey(destination) ?? destinationKey(country);
  if (key) return DESTINATION_IMAGES[key];
  if (normalizePlace(country).includes("קפריסין") || normalizePlace(country).includes("cyprus")) {
    return dealsCyprusImage;
  }
  return dealsGreeceIslandsImage;
};

export const safeDealImageUrl = (
  url?: string | null,
  destination?: string | null,
  country?: string | null,
) => {
  const fallback = generatedDestinationImageUrl(destination, country);
  const clean = url?.trim();
  if (!clean) return fallback;

  try {
    const parsed = new URL(clean);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return fallback;
    // Supplier hotlinks and older generated images can fail in the image proxy.
    // Use the permanent destination photo immediately instead of showing an
    // empty card while the browser waits for a third-party response.
    if (
      parsed.hostname.toLowerCase() === "image.pollinations.ai" ||
      shouldProxyImage(parsed.hostname)
    ) {
      return fallback;
    }
  } catch {
    return clean.startsWith("/") || clean.startsWith("data:") ? clean : fallback;
  }

  return dealImageUrl(clean) || fallback;
};
