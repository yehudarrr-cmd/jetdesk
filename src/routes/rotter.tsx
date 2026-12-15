import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  BadgePercent,
  MessageCircle,
  Palmtree,
  Phone,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";
import logoImage from "@/assets/goldtus-logo-transparent.png";
import {
  buildRotterMessage,
  leadValuesSchema,
  ROTTER_FORM_FIELDS,
  ROTTER_INTRO,
  ROTTER_PHONE_DISPLAY,
  ROTTER_PHONE_TEL,
  rotterWhatsAppUrl,
} from "@/lib/rotter-whatsapp";

const TITLE = "GoldTus | טיסה ומלון במחיר אחד";
const DESC = "חבילות נופש משתלמות בהתאמה אישית לתקציב, עם סוכן נסיעות אמיתי שזמין לכם עד החזרה הביתה.";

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
  try {
    stored = JSON.parse(sessionStorage.getItem("rotter_utm") || "{}");
  } catch {
    // Invalid or unavailable storage must not block contact.
  }
  for (const key of UTM_KEYS) {
    const value = params.get(key) ?? stored[key];
    if (value) out[key] = value.slice(0, 100);
  }
  try {
    sessionStorage.setItem("rotter_utm", JSON.stringify(out));
  } catch {
    // Private browsing can disable storage; UTM parameters still work.
  }
  return out;
}

/** Sends campaign and interaction metadata to GA4, never form contents. */
function track(name: string, extra: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") gtag("event", name, { ...getUtm(), page: "rotter", ...extra });
}

function openWhatsApp(url: string) {
  const opened = window.open(url, "_blank");
  if (opened) opened.opener = null;
  else window.location.assign(url);
}

const BENEFITS = [
  {
    icon: Palmtree,
    title: "חבילות נופש משתלמות",
    text: "טיסה ומלון במחיר אחד.",
  },
  {
    icon: BadgePercent,
    title: "התאמה אישית לתקציב",
    text: "אנחנו מחפשים עבורכם את האפשרויות המתאימות.",
  },
  {
    icon: UserRound,
    title: "סוכן נסיעות אמיתי",
    text: "ליווי אישי מרגע ההזמנה ועד החזרה הביתה.",
  },
  {
    icon: UtensilsCrossed,
    title: "חופשות כשרות",
    text: "פתרונות מותאמים לשומרי כשרות.",
  },
];

const inputCls =
  "w-full rounded-lg border border-foreground/15 bg-navy-deep/70 px-3.5 py-2.5 text-base text-foreground placeholder:text-foreground/45 focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary";

const whatsappButtonCls =
  "flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-base font-bold text-whatsapp-foreground shadow-lg hover:brightness-105";

function Benefits({ mobile = false }: { mobile?: boolean }) {
  return (
    <ul className={mobile ? "grid gap-3 sm:grid-cols-2" : "mt-6 space-y-4"}>
      {BENEFITS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3 text-foreground/90">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
            <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden strokeWidth={1.6} />
          </span>
          <p className="text-sm leading-snug lg:text-base">
            <strong className="block font-semibold text-foreground">{title}</strong>
            <span className="mt-0.5 block text-foreground/75">{text}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function RotterPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const started = useRef(false);
  const trackedScrollDepths = useRef(new Set<number>());
  const directUrl = rotterWhatsAppUrl(ROTTER_INTRO);

  useEffect(() => {
    track("rotter_landing_view");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (available <= 0) return;
      const depth = (window.scrollY / available) * 100;
      for (const threshold of [50, 90]) {
        if (depth >= threshold && !trackedScrollDepths.current.has(threshold)) {
          trackedScrollDepths.current.add(threshold);
          track(`rotter_scroll_${threshold}`, { depth: String(threshold) });
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const startForm = () => {
    if (started.current) return;
    started.current = true;
    track("rotter_form_start");
  };

  const onField = (key: string, value: string) => {
    startForm();
    setValues((previous) => ({ ...previous, [key]: value.slice(0, 120) }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = leadValuesSchema.safeParse(values);
    const clean = parsed.success ? parsed.data : {};
    const filledFields = ROTTER_FORM_FIELDS.filter((field) => clean[field.key]?.trim())
      .map((field) => field.key)
      .join(",");
    track("rotter_form_submit_whatsapp_open", { filled_fields: filledFields || "none" });
    openWhatsApp(rotterWhatsAppUrl(buildRotterMessage(clean, getUtm())));
  };

  const trackDirect = (location: string) => {
    track("rotter_whatsapp_direct_click", { location });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-clip bg-navy pb-20 text-foreground lg:pb-0"
      style={{
        backgroundImage:
          "radial-gradient(60rem 30rem at 85% -10%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%), linear-gradient(180deg, var(--navy) 0%, var(--navy-deep) 100%)",
      }}
    >
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 lg:px-10 lg:py-3">
        <img
          src={logoImage}
          alt="GoldTus"
          width={180}
          height={72}
          className="h-10 w-auto md:h-24"
          fetchPriority="high"
        />
        <a
          href={`tel:${ROTTER_PHONE_TEL}`}
          onClick={() => track("rotter_phone_click", { location: "header" })}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-primary/50 px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/10 lg:gap-2 lg:px-4 lg:py-2 lg:text-base"
        >
          <Phone className="h-4 w-4" aria-hidden strokeWidth={1.75} />
          <span dir="ltr">{ROTTER_PHONE_DISPLAY}</span>
        </a>
      </header>

      <main className="mx-auto grid max-w-7xl gap-4 px-4 pb-6 pt-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-start lg:gap-14 lg:px-10 lg:pb-8 lg:pt-6">
        <section className="text-center lg:pt-6 lg:text-start">
          <h1 className="text-[clamp(1.75rem,7.4vw,2rem)] font-extrabold leading-[1.16] tracking-tight md:text-5xl lg:leading-[1.15] xl:text-[3.5rem]">
            טיסה ומלון במחיר אחד.
            <span className="mt-0.5 block text-gold-metallic rotter-gold-mobile lg:mt-1">
              ראש שקט עד החזרה הביתה.
            </span>
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm font-medium leading-relaxed text-foreground/90 lg:mx-0 lg:mt-5 lg:text-xl">
            ספרו לנו לאן אתם רוצים לטוס, ואנחנו נמצא לכם חבילת נופש משתלמת בהתאמה לתקציב שלכם, עם סוכן אישי שזמין לכם גם אחרי ההזמנה.
          </p>
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackDirect("hero")}
            className={`${whatsappButtonCls} mx-auto mt-3 max-w-md lg:mx-0 lg:mt-6 lg:px-6 lg:py-3.5 lg:text-lg`}
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
            בדקו כמה תעלה החופשה שלכם
          </a>
          <p className="mt-1.5 text-xs font-medium text-foreground/75 lg:text-sm">
            הצעת מחיר ללא עלות וללא התחייבות
          </p>
          <div className="hidden lg:block">
            <Benefits />
          </div>
        </section>

        <section
          aria-labelledby="quote-title"
          className="rounded-2xl border border-primary/30 bg-navy-deep/80 p-4 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.7)] md:p-7"
        >
          <h2 id="quote-title" className="text-center text-xl font-bold lg:text-start lg:text-2xl">
            בואו נמצא לכם חופשה משתלמת
          </h2>
          <p className="mt-1 text-center text-xs text-foreground/70 lg:text-start lg:text-sm">
            כל השדות אופציונליים — אפשר לפנות גם בלי למלא.
          </p>

          <form onSubmit={onSubmit} onFocusCapture={startForm} className="mt-3 lg:mt-5">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {ROTTER_FORM_FIELDS.map((field, index) => (
                <label key={field.key} className={index === 2 ? "block sm:col-span-2" : "block"}>
                  <span className="mb-1 block text-sm font-medium text-foreground/85">{field.label}</span>
                  <input
                    name={field.key}
                    maxLength={120}
                    value={values[field.key] ?? ""}
                    onChange={(event) => onField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className={inputCls}
                  />
                </label>
              ))}
            </div>

            <button type="submit" className={`${whatsappButtonCls} mt-3 lg:mt-4 lg:px-6 lg:py-3.5 lg:text-lg`}>
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
              קבלו הצעת מחיר בוואטסאפ
            </button>
            <p className="mt-1.5 text-center text-xs text-foreground/70">ללא עלות וללא התחייבות</p>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-foreground/10 pt-3 text-sm">
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirect("form")}
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden strokeWidth={1.6} />
              מעדיפים לדבר ישר בוואטסאפ
            </a>
            <a
              href={`tel:${ROTTER_PHONE_TEL}`}
              onClick={() => track("rotter_phone_click", { location: "form" })}
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden strokeWidth={1.6} />
              חייגו <span dir="ltr">{ROTTER_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>

        <section aria-label="למה GoldTus" className="pt-1 lg:hidden">
          <Benefits mobile />
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-navy-deep/95 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 lg:hidden">
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackDirect("sticky")}
          className={whatsappButtonCls}
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
          בדקו כמה תעלה החופשה שלכם
        </a>
      </div>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 pb-6 text-xs text-foreground/55">
        <span>© GoldTus</span>
        <Link to="/privacy" className="hover:text-primary">מדיניות פרטיות</Link>
        <Link to="/terms" className="hover:text-primary">תנאי שימוש</Link>
      </footer>
    </div>
  );
}
