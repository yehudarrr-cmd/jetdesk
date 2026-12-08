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

  const openDirect = (location = "form") => {
    track("rotter_whatsapp_direct_click", { location });
    window.open(rotterWhatsAppUrl(buildRotterMessage([], {}, getUtm())), "_blank", "noopener");
  };

  const fields = fieldsFor(selected);

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-clip bg-navy pb-20 text-foreground lg:pb-0"
      style={{
        backgroundImage:
          "radial-gradient(60rem 30rem at 85% -10%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%), linear-gradient(180deg, var(--navy) 0%, var(--navy-deep) 100%)",
      }}
    >
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 lg:px-10 lg:py-3">
        <img src={logoImage} alt="GoldTus" width={180} height={72} className="h-12 w-auto md:h-24" />
        <a
          href={`tel:${ROTTER_PHONE_TEL}`}
          onClick={() => track("rotter_phone_click", { location: "header" })}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/50 px-3 py-1.5 text-sm lg:gap-2 lg:px-4 lg:py-2 lg:text-base font-semibold text-primary hover:bg-primary/10"
        >
          <Phone className="h-4 w-4" aria-hidden strokeWidth={1.75} />
          <span dir="ltr">{ROTTER_PHONE_DISPLAY}</span>
        </a>
      </header>

      <main className="mx-auto grid max-w-7xl gap-4 px-4 pb-6 pt-1 lg:gap-8 lg:px-5 lg:pb-8 lg:pt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-start lg:gap-14 lg:px-10 lg:pt-6">
        {/* Right column: message */}
        <section className="text-center lg:pt-6 lg:text-start">
          <h1 className="text-[clamp(1.75rem,7.6vw,2rem)] font-extrabold leading-[1.2] lg:leading-[1.15] tracking-tight md:text-5xl xl:text-[3.5rem]">
            להזמין טיסה באינטרנט כולם יודעים.
            <span className="mt-0.5 block lg:mt-1 text-gold-metallic rotter-gold-mobile">למי מתקשרים כשהיא מתבטלת?</span>
          </h1>
          <p className="mt-2 text-base font-medium text-foreground/90 lg:hidden">מחירים תחרותיים ושירות אישי. גם אחרי ההזמנה.</p>
          <button type="button" onClick={() => openDirect("hero")} className="mx-auto mt-3 flex w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-base font-bold text-whatsapp-foreground shadow-lg lg:hidden">
            <MessageCircle className="h-5 w-5" aria-hidden /> דברו איתנו עכשיו בוואטסאפ
          </button>
          <p className="mt-5 hidden max-w-xl text-lg leading-relaxed text-foreground/85 md:text-xl lg:block">
            כל שירותי התיירות במקום אחד. מחירים תחרותיים, פתרונות בהתאמה אישית ושירות אנושי גם אחרי ההזמנה.
          </p>
          <ul className="mt-6 hidden space-y-3 lg:block">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-base text-foreground/90 md:text-lg">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
                  <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden strokeWidth={1.6} />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-7 hidden border-r-2 lg:block border-primary pr-4 text-lg font-semibold text-primary md:text-xl">
            כל שירותי התיירות. כתובת אחת. בן אדם אמיתי.
          </p>
        </section>

        {/* Left column: services + form */}
        <section aria-labelledby="help-title" className="rounded-2xl border border-primary/30 bg-navy-deep/80 p-4 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.7)] md:p-7">
          <h2 id="help-title" className="text-xl font-bold lg:text-2xl">איך אפשר לעזור לכם?</h2>
          <p className="mt-1 text-sm text-foreground/75 lg:text-base">בחרו את השירות שאתם מחפשים וקבלו הצעת מחיר אישית.</p>

          <div role="group" aria-label="שירותים" className="mt-3 grid grid-cols-3 gap-2 lg:mt-4 lg:flex lg:flex-wrap">
            {SERVICES.map(({ id, label }) => {
              const Icon = ICONS[id];
              const on = selected.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(id)}
                  className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-center text-xs leading-tight lg:inline-flex lg:min-h-10 lg:flex-row lg:gap-1.5 lg:rounded-full lg:px-3.5 lg:text-start lg:text-sm font-medium transition-colors ${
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

          <form onSubmit={onSubmit} className="mt-4 lg:mt-5">
            <div className={`grid gap-3 sm:grid-cols-2 ${selected.length ? "" : "max-lg:hidden"}`}>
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
            <p className={`mt-2 text-xs text-foreground/60 ${selected.length ? "" : "max-lg:hidden"}`}>לא בטוחים בכל הפרטים? אפשר לשלוח גם חלקי.</p>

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
            <button type="button" onClick={() => openDirect("form")} className="inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline">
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

        <section aria-label="למה GoldTus" className="lg:hidden">
          <ul className="space-y-2.5">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-foreground/90">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
                  <Icon className="h-4 w-4" aria-hidden strokeWidth={1.6} />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-r-2 border-primary pr-3 text-base font-semibold text-[#E5C478]">
            כל שירותי התיירות. כתובת אחת. בן אדם אמיתי.
          </p>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-navy-deep/95 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 lg:hidden">
        <button type="button" onClick={() => openDirect("sticky")} className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-base font-bold text-whatsapp-foreground">
          <MessageCircle className="h-5 w-5" aria-hidden /> שלחו לנו הודעה בוואטסאפ
        </button>
      </div>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 pb-6 text-xs text-foreground/55">
        <span>© GoldTus</span>
        <Link to="/privacy" className="hover:text-primary">מדיניות פרטיות</Link>
        <Link to="/terms" className="hover:text-primary">תנאי שימוש</Link>
      </footer>
    </div>
  );
}
