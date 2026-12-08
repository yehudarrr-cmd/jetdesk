import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Plane, BedDouble, Palmtree, Car, ShieldCheck, UtensilsCrossed, Sparkles,
  Phone, MessageCircle, UserRound, BadgePercent, LifeBuoy, Check,
} from "lucide-react";
import logoImage from "@/assets/goldtus-logo-transparent.png";
import {
  SERVICES, fieldsFor, buildRotterMessage, rotterWhatsAppUrl, leadValuesSchema,
  ROTTER_PHONE_DISPLAY, ROTTER_PHONE_TEL, type ServiceId,
} from "@/lib/rotter-whatsapp";

const TITLE = "GoldTus | כל שירותי התיירות במקום אחד";
const DESC = "טיסות, מלונות, חבילות נופש, השכרת רכב וביטוח נסיעות. מחירים תחרותיים, התאמה אישית ושירות אנושי גם אחרי ההזמנה.";

export const Route = createFileRoute("/rotter")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RotterPage,
});

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  let stored: Record<string, string> = {};
  try { stored = JSON.parse(sessionStorage.getItem("rotter_utm") || "{}"); } catch { /* ignore */ }
  for (const k of UTM_KEYS) {
    const v = params.get(k) ?? stored[k];
    if (v) out[k] = v.slice(0, 100);
  }
  try { sessionStorage.setItem("rotter_utm", JSON.stringify(out)); } catch { /* ignore */ }
  return out;
}

/** Sends only campaign/service metadata to GA4 — never form contents. */
function track(name: string, extra: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (typeof gtag === "function") gtag("event", name, { ...getUtm(), page: "rotter", ...extra });
}

const ICONS: Record<ServiceId, typeof Plane> = {
  flights: Plane, hotels: BedDouble, packages: Palmtree, car: Car,
  insurance: ShieldCheck, kosher: UtensilsCrossed, other: Sparkles,
};

const BENEFITS = [
  { icon: UserRound, text: "שירות אישי וליווי לאחר ההזמנה" },
  { icon: BadgePercent, text: "מחירים תחרותיים וחבילות נופש משתלמות" },
  { icon: LifeBuoy, text: "סיוע במקרה של שינויים וביטולים" },
];

const inputCls =
  "w-full rounded-lg border border-foreground/15 bg-navy-deep/70 px-3.5 py-2.5 text-base text-foreground placeholder:text-foreground/45 focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary";

function RotterPage() {
  const [selected, setSelected] = useState<ServiceId[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const started = useRef(false);

  useEffect(() => { track("rotter_landing_view"); }, []);

  const toggle = (id: ServiceId) => {
    setSelected((prev) => {
      const on = prev.includes(id);
      if (!on) track("rotter_service_select", { service: id });
      return on ? prev.filter((s) => s !== id) : [...prev, id];
    });
  };

  const onField = (key: string, v: string) => {
    if (!started.current) { started.current = true; track("rotter_form_start"); }
    setValues((p) => ({ ...p, [key]: v.slice(0, 500) }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = leadValuesSchema.safeParse(values);
    const clean = parsed.success ? parsed.data : {};
    track("rotter_form_submit_whatsapp_open", { services: selected.join(",") || "none" });
    window.open(rotterWhatsAppUrl(buildRotterMessage(selected, clean, getUtm())), "_blank", "noopener");
  };

  const openDirect = () => {
    track("rotter_whatsapp_direct_click");
    window.open(rotterWhatsAppUrl(buildRotterMessage([], {}, getUtm())), "_blank", "noopener");
  };

  const fields = fieldsFor(selected);

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-clip bg-navy text-foreground"
      style={{
        backgroundImage:
          "radial-gradient(60rem 30rem at 85% -10%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%), linear-gradient(180deg, var(--navy) 0%, var(--navy-deep) 100%)",
      }}
    >
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-10">
        <img src={logoImage} alt="GoldTus" width={180} height={72} className="h-20 w-auto md:h-24" />
        <a
          href={`tel:${ROTTER_PHONE_TEL}`}
          onClick={() => track("rotter_phone_click", { location: "header" })}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/50 px-4 py-2 text-base font-semibold text-primary hover:bg-primary/10"
        >
          <Phone className="h-4 w-4" aria-hidden strokeWidth={1.75} />
          <span dir="ltr">{ROTTER_PHONE_DISPLAY}</span>
        </a>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-5 pb-8 pt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-start lg:gap-14 lg:px-10 lg:pt-6">
        {/* Right column: message */}
        <section className="lg:pt-6">
          <h1 className="text-[2rem] font-extrabold leading-[1.15] tracking-tight md:text-5xl xl:text-[3.5rem]">
            להזמין טיסה באינטרנט כולם יודעים.
            <span className="mt-1 block text-gold-metallic">למי מתקשרים כשהיא מתבטלת?</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85 md:text-xl">
            כל שירותי התיירות במקום אחד. מחירים תחרותיים, פתרונות בהתאמה אישית ושירות אנושי גם אחרי ההזמנה.
          </p>
          <ul className="mt-6 space-y-3">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-base text-foreground/90 md:text-lg">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
                  <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden strokeWidth={1.6} />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-7 border-r-2 border-primary pr-4 text-lg font-semibold text-primary md:text-xl">
            כל שירותי התיירות. כתובת אחת. בן אדם אמיתי.
          </p>
        </section>

        {/* Left column: services + form */}
        <section aria-labelledby="help-title" className="rounded-2xl border border-primary/30 bg-navy-deep/80 p-5 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.7)] md:p-7">
          <h2 id="help-title" className="text-2xl font-bold">איך אפשר לעזור לכם?</h2>
          <p className="mt-1 text-foreground/75">בחרו את השירות שאתם מחפשים וקבלו הצעת מחיר אישית.</p>

          <div role="group" aria-label="שירותים" className="mt-4 flex flex-wrap gap-2">
            {SERVICES.map(({ id, label }) => {
              const Icon = ICONS[id];
              const on = selected.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(id)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-foreground/20 text-foreground/90 hover:border-primary/60"
                  }`}
                >
                  {on ? <Check className="h-4 w-4" aria-hidden /> : <Icon className="h-4 w-4" aria-hidden strokeWidth={1.6} />}
                  {label}
                </button>
              );
            })}
          </div>

          <form onSubmit={onSubmit} className="mt-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.key} className={f.multiline ? "block sm:col-span-2" : "block"}>
                  <span className="mb-1 block text-sm font-medium text-foreground/85">{f.label}</span>
                  {f.multiline ? (
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={values[f.key] ?? ""}
                      onChange={(e) => onField(f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className={`${inputCls} resize-none`}
                    />
                  ) : (
                    <input
                      maxLength={120}
                      value={values[f.key] ?? ""}
                      onChange={(e) => onField(f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className={inputCls}
                    />
                  )}
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-foreground/60">לא בטוחים בכל הפרטים? אפשר לשלוח גם חלקי.</p>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-lg font-bold text-whatsapp-foreground shadow-lg hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              קבלו הצעת מחיר בוואטסאפ
            </button>
            <p className="mt-2 text-center text-sm text-foreground/70">ללא עלות וללא התחייבות</p>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-foreground/10 pt-4 text-sm">
            <button type="button" onClick={openDirect} className="inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline">
              <MessageCircle className="h-4 w-4" aria-hidden strokeWidth={1.6} /> מעדיפים לדבר ישר בוואטסאפ
            </button>
            <a
              href={`tel:${ROTTER_PHONE_TEL}`}
              onClick={() => track("rotter_phone_click", { location: "form" })}
              className="inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden strokeWidth={1.6} /> חייגו <span dir="ltr">{ROTTER_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 pb-6 text-xs text-foreground/55">
        <span>© GoldTus</span>
        <Link to="/privacy" className="hover:text-primary">מדיניות פרטיות</Link>
        <Link to="/terms" className="hover:text-primary">תנאי שימוש</Link>
      </footer>
    </div>
  );
}
