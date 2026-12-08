import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Headphones, Wallet, SlidersHorizontal, UtensilsCrossed } from "lucide-react";
import logoImage from "@/assets/goldtus-logo-transparent.png";
import { buildRotterMessage, rotterLeadSchema, rotterWhatsAppUrl } from "@/lib/rotter-whatsapp";

const TITLE = "GoldTus | חבילות נופש וחופשות בהתאמה אישית";
const DESC = "חבילות נופש במחירים תחרותיים, חופשות בהתאמה אישית וסוכן נסיעות שנמצא בשבילכם גם אחרי ההזמנה.";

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

function track(name: string, extra: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (typeof gtag === "function") gtag("event", name, { ...getUtm(), page: "rotter", ...extra });
}

const BENEFITS = [
  { icon: Headphones, title: "יש עם מי לדבר", text: "שירות אישי וליווי במקרה של שינויים וביטולים." },
  { icon: Wallet, title: "חבילות נופש משתלמות", text: "מחירים תחרותיים לחבילות טיסה ומלון." },
  { icon: SlidersHorizontal, title: "חופשות בהתאמה אישית", text: "לפי התקציב, היעד והרכב הנוסעים." },
  { icon: UtensilsCrossed, title: "חופשות כשרות", text: "פתרונות מותאמים לשומרי כשרות." },
];

const TRIP_TYPES = ["חופשה זוגית", "חופשה משפחתית", "חופשה כשרה", "סיטי ברייק", "חופשת בטן-גב", "אחר"];

const inputCls =
  "w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

function RotterPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => { track("rotter_landing_view"); }, []);

  const openDirect = (location: string) => {
    track("whatsapp_click", { location });
    window.open(rotterWhatsAppUrl(), "_blank", "noopener");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = rotterLeadSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    track("rotter_form_submit_whatsapp_open", { trip_type: parsed.data.tripType });
    window.open(rotterWhatsAppUrl(buildRotterMessage(parsed.data)), "_blank", "noopener");
  };

  const field = (name: string, label: string, el: React.ReactNode) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {el}
      {errors[name] && <span className="mt-1 block text-sm text-destructive">{errors[name]}</span>}
    </label>
  );

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60 bg-navy/40">
        <div className="mx-auto flex max-w-5xl items-center justify-center px-5 py-4 md:justify-start">
          <img src={logoImage} alt="GoldTus" className="h-10 w-auto md:h-12" />
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-navy/70 to-background px-5 pb-14 pt-12 md:pb-20 md:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              להזמין טיסה באינטרנט כולם יודעים.
              <span className="mt-2 block text-gold-metallic">למי מתקשרים כשהיא מתבטלת?</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              חבילות נופש במחירים תחרותיים, חופשות בהתאמה אישית וסוכן נסיעות שנמצא בשבילכם גם אחרי ההזמנה.
            </p>
            <button
              type="button"
              onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="mt-8 w-full rounded-xl bg-gradient-to-l from-primary to-primary-glow px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] sm:w-auto"
            >
              קבלו הצעה לחופשה שלכם
            </button>
            <p className="mt-3 text-sm text-muted-foreground">ללא עלות וללא התחייבות.</p>
          </div>
        </section>

        <section className="px-5 py-12 md:py-16">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6">
                <Icon className="h-7 w-7 text-primary" aria-hidden />
                <h2 className="mt-4 text-lg font-bold">{title}</h2>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20">
          <div className="mx-auto max-w-2xl rounded-2xl border border-primary/30 bg-card p-6 md:p-10">
            <h2 className="text-center text-2xl font-bold md:text-3xl">קבלו הצעה לחופשה שלכם</h2>
            <p className="mt-2 text-center text-muted-foreground">ממלאים כמה פרטים, ואנחנו חוזרים אליכם בוואטסאפ.</p>
            <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 scroll-mt-6 space-y-4">
              {field("destination", "יעד מבוקש", <input name="destination" maxLength={100} className={inputCls} placeholder="לדוגמה: רומא, יוון, תאילנד" />)}
              {field("dates", "תאריכים משוערים", <input name="dates" maxLength={100} className={inputCls} placeholder="לדוגמה: אמצע יולי, כשבוע" />)}
              {field("travelers", "הרכב הנוסעים", <input name="travelers" maxLength={100} className={inputCls} placeholder="לדוגמה: 2 מבוגרים + 2 ילדים" />)}
              {field("tripType", "סוג החופשה", (
                <select name="tripType" defaultValue="" className={inputCls}>
                  <option value="" disabled>בחרו סוג חופשה</option>
                  {TRIP_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              ))}
              {field("budget", "תקציב משוער (אופציונלי)", <input name="budget" maxLength={60} className={inputCls} />)}
              {field("notes", "הערות נוספות (אופציונלי)", <textarea name="notes" maxLength={500} rows={3} className={inputCls} />)}
              <button type="submit" className="w-full rounded-xl bg-gradient-to-l from-primary to-primary-glow px-6 py-4 text-lg font-bold text-primary-foreground">
                שליחה וקבלת הצעה בוואטסאפ
              </button>
              <p className="text-center text-sm text-muted-foreground">ללא עלות וללא התחייבות.</p>
            </form>
            <div className="mt-8 border-t border-border pt-6 text-center">
              <p className="text-muted-foreground">מעדיפים לדבר ישירות?</p>
              <button type="button" onClick={() => openDirect("direct")} className="mt-3 inline-flex items-center gap-2 rounded-xl border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary/10">
                <MessageCircle className="h-5 w-5" aria-hidden /> כתבו לנו בוואטסאפ
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-6 text-center text-sm text-muted-foreground">© GoldTus</footer>

      <button
        type="button"
        onClick={() => openDirect("floating")}
        aria-label="פנייה בוואטסאפ"
        className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-success text-primary-foreground shadow-xl md:hidden"
      >
        <MessageCircle className="h-7 w-7" aria-hidden />
      </button>
    </div>
  );
}
