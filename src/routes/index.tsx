import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, BarChart3, Database, LineChart, Sparkles, Workflow, Cpu, PieChart,
  TrendingUp, Users, ShieldCheck, Zap, Layers, Activity, Bot, Brain, FileSpreadsheet,
  Gauge, Globe2, Check, ChevronDown, MessageCircle, Send, Phone, Mail,
} from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DataNest — Transform Data Into Smart Business Decisions" },
      { name: "description", content: "DataNest helps businesses organize, analyze, automate and visualize data through premium analytics solutions." },
      { property: "og:title", content: "DataNest — Premium Data Analytics" },
      { property: "og:description", content: "Dashboards, BI, automation and AI-assisted analytics for modern businesses." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

/* ---------- Reusable bits ---------- */

function Reveal({ children, delay = 0, y = 24 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full hairline px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[color:var(--gold-soft)]">
      <span className="size-1.5 rounded-full bg-[color:var(--gold)] animate-pulse-glow" />
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-foreground">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base md:text-lg text-muted-foreground">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now(); const dur = 1600;
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick); obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

/* ---------- Navbar ---------- */

function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const link = (key: string, href: string) => (
    <a href={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
      {t(key)}
    </a>
  );
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-auto max-w-7xl px-4 transition-all ${scrolled ? "" : ""}`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all ${scrolled ? "glass shadow-luxury" : ""}`}>
          <a href="#top" className="flex items-center gap-2">
            <div className="relative">
              <div className="size-8 rounded-lg bg-gradient-gold grid place-items-center text-[color:var(--primary-foreground)]">
                <Database className="size-4" />
              </div>
              <div className="absolute inset-0 rounded-lg blur-md bg-[color:var(--gold)]/40 -z-10" />
            </div>
            <span className="font-display text-xl tracking-tight">Data<span className="text-gradient-gold">Nest</span></span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {link("nav.services", "#services")}
            {link("nav.portfolio", "#portfolio")}
            {link("nav.pricing", "#pricing")}
            {link("nav.about", "#about")}
            {link("nav.contact", "#contact")}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center rounded-full border border-border/80 p-0.5 text-xs">
              {(["uz", "en", "ru"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded-full uppercase tracking-wider transition-all ${lang === l ? "bg-gradient-gold text-[color:var(--primary-foreground)]" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href="#contact" className="hidden sm:inline-flex">
              <Button className="rounded-full bg-gradient-gold text-[color:var(--primary-foreground)] hover:opacity-90 shadow-glow">
                {t("nav.cta")} <ArrowRight className="ml-1 size-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Particles() {
  const dots = Array.from({ length: 22 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const left = (i * 47) % 100;
        const top = (i * 31 + 10) % 100;
        const size = 2 + (i % 4);
        const delay = (i % 7) * 0.6;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-[color:var(--gold)]/40 blur-[1px] animate-float"
            style={{
              left: `${left}%`, top: `${top}%`,
              width: size, height: size, animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function DashboardMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-5xl"
      style={{ perspective: 1200 }}
    >
      <div className="absolute -inset-12 bg-gradient-radial-gold blur-2xl" style={{ background: "radial-gradient(60% 60% at 50% 40%, oklch(0.78 0.13 84 / 0.25), transparent 70%)" }} />
      <div className="relative glass rounded-3xl p-3 md:p-4 shadow-luxury">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-500/70" />
            <span className="size-2.5 rounded-full bg-yellow-500/70" />
            <span className="size-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">datanest / analytics</div>
          <div className="text-[10px] text-[color:var(--gold-soft)]">Live</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3">
          {[
            { label: "Revenue", value: "$284,910", trend: "+18.2%", icon: TrendingUp },
            { label: "Active users", value: "12,408", trend: "+4.1%", icon: Users },
            { label: "Conversion", value: "6.74%", trend: "+0.8%", icon: Gauge },
          ].map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              className="rounded-xl border border-border bg-card/60 p-4"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{k.label}</span>
                <k.icon className="size-3.5 text-[color:var(--gold-soft)]" />
              </div>
              <div className="mt-1 font-display text-2xl">{k.value}</div>
              <div className="text-xs text-emerald-400">{k.trend}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 pt-0">
          <div className="md:col-span-2 rounded-xl border border-border bg-card/60 p-4 h-64 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="text-sm">Revenue trend</div>
              <div className="text-[10px] text-muted-foreground">Last 30 days</div>
            </div>
            <svg viewBox="0 0 400 160" className="mt-4 w-full h-44">
              <defs>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.13 84)" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="oklch(0.78 0.13 84)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0,120 C40,90 70,110 100,80 C140,40 170,90 210,70 C250,50 280,30 320,40 C360,50 380,30 400,20 L400,160 L0,160 Z"
                fill="url(#g1)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, delay: 1 }}
              />
              <motion.path
                d="M0,120 C40,90 70,110 100,80 C140,40 170,90 210,70 C250,50 280,30 320,40 C360,50 380,30 400,20"
                fill="none" stroke="oklch(0.78 0.13 84)" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 1 }}
              />
            </svg>
            <div className="absolute inset-x-0 bottom-0 h-px shimmer" />
          </div>

          <div className="rounded-xl border border-border bg-card/60 p-4 h-64">
            <div className="text-sm">Top channels</div>
            <div className="mt-4 space-y-3">
              {[
                { l: "Organic", v: 78 },
                { l: "Paid", v: 54 },
                { l: "Email", v: 41 },
                { l: "Referral", v: 28 },
              ].map((c, i) => (
                <div key={c.l}>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{c.l}</span><span>{c.v}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${c.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-gold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="top" ref={ref} className="relative pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden">
      <Particles />
      <motion.div style={{ y }} className="relative mx-auto max-w-7xl px-4 text-center">
        <Reveal>
          <Eyebrow>{t("hero.badge")}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.98] tracking-tight">
            {t("hero.title.1")} <span className="text-gradient-gold">{t("hero.title.gold")}</span> {t("hero.title.2")}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-muted-foreground">{t("hero.sub")}</p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact">
              <Button size="lg" className="rounded-full bg-gradient-gold text-[color:var(--primary-foreground)] hover:opacity-90 shadow-glow px-7">
                {t("hero.cta1")} <ArrowRight className="ml-1 size-4" />
              </Button>
            </a>
            <a href="#services">
              <Button size="lg" variant="outline" className="rounded-full border-[color:var(--gold)]/40 bg-transparent hover:bg-[color:var(--gold)]/10 px-7">
                {t("hero.cta2")}
              </Button>
            </a>
          </div>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <DashboardMock />
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { n: 240, s: "+", l: "hero.stat1" },
            { n: 120, s: "+", l: "hero.stat2" },
            { n: 8, s: "+", l: "hero.stat3" },
            { n: 24, s: "/7", l: "hero.stat4" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-gradient-gold">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{t(s.l)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- Services ---------- */

const SERVICES = [
  { icon: BarChart3, t: "Data Analytics", d: "Affordable, tax-free freelance data analytics for modern teams." },
  { icon: Database, t: "Data Infrastructure", d: "Database architecture, optimization, migration and SQL consulting." },
  { icon: PieChart, t: "Dashboard Development", d: "Power BI, Tableau and executive KPI dashboards." },
  { icon: LineChart, t: "Business Intelligence", d: "Financial, sales, marketing and customer analytics." },
  { icon: Brain, t: "Predictive Analytics", d: "Forecasting and AI-assisted insights to drive decisions." },
  { icon: Workflow, t: "Workflow Automation", d: "Excel + Python automation and ETL pipelines." },
  { icon: FileSpreadsheet, t: "Reporting Systems", d: "Automated reporting, data cleaning and visualization." },
  { icon: Cpu, t: "System Optimization", d: "Performance tuning and modern data stack consulting." },
  { icon: Sparkles, t: "Data Strategy", d: "From vision to roadmap — premium strategy consulting." },
];

function Services() {
  const { t } = useI18n();
  return (
    <section id="services" className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("services.eyebrow")} title={<span><span className="text-gradient-gold">{t("services.title").split(" ").slice(0, 2).join(" ")}</span> {t("services.title").split(" ").slice(2).join(" ")}</span>} sub={t("services.sub")} />
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.04}>
            <div className="group relative h-full rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: "radial-gradient(400px 200px at var(--mx,50%) 0%, oklch(0.78 0.13 84 / 0.18), transparent 70%)" }} />
              <div className="relative">
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-gold text-[color:var(--primary-foreground)] shadow-glow">
                  <s.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-xl font-medium">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-1 text-sm text-[color:var(--gold-soft)] group-hover:gap-2 transition-all">
                  {t("services.cta")} <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Process ---------- */

function Process() {
  const { t } = useI18n();
  const steps = [
    { i: "01", icon: Send, t: t("process.s1.t"), d: t("process.s1.d") },
    { i: "02", icon: MessageCircle, t: t("process.s2.t"), d: t("process.s2.d") },
    { i: "03", icon: ShieldCheck, t: t("process.s3.t"), d: t("process.s3.d") },
    { i: "04", icon: Layers, t: t("process.s4.t"), d: t("process.s4.d") },
    { i: "05", icon: Sparkles, t: t("process.s5.t"), d: t("process.s5.d") },
  ];
  return (
    <section className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("process.eyebrow")} title={<span>{t("process.title")}</span>} />
      <div className="relative mx-auto mt-16 max-w-6xl px-4">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[color:var(--gold)]/50 to-transparent md:block" />
        <div className="space-y-10 md:space-y-16">
          {steps.map((s, i) => (
            <Reveal key={s.i}>
              <div className={`grid md:grid-cols-2 gap-6 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                <div className="md:[direction:ltr]">
                  <div className="glass rounded-2xl p-6 md:p-8 shadow-luxury">
                    <div className="flex items-center gap-4">
                      <div className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-gold text-[color:var(--primary-foreground)]">
                        <s.icon className="size-5" />
                      </div>
                      <div className="font-display text-5xl text-gradient-gold">{s.i}</div>
                    </div>
                    <h3 className="mt-4 text-xl font-medium">{s.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </div>
                <div className="hidden md:block" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */

function Pricing() {
  const { t } = useI18n();
  const plans = [
    { name: t("pricing.starter"), price: "$1,200", popular: false, features: ["1 dashboard", "Up to 3 data sources", "2 weeks delivery", "Email support"] },
    { name: t("pricing.pro"), price: "$3,800", popular: true, features: ["Full BI suite", "Unlimited sources", "ETL automation", "Priority support", "4 weeks delivery"] },
    { name: t("pricing.ent"), price: "Custom", popular: false, features: ["Dedicated team", "Custom architecture", "SLA & 24/7 support", "On-site training"] },
  ];
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("pricing.eyebrow")} title={<span className="text-gradient-gold">{t("pricing.title")}</span>} />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 md:grid-cols-3 gap-5 px-4">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div className={`relative h-full rounded-3xl p-7 ${p.popular ? "gold-ring bg-card" : "glass"}`}>
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-3 py-1 text-xs font-medium text-[color:var(--primary-foreground)]">
                  {t("pricing.popular")}
                </div>
              )}
              <div className="text-sm uppercase tracking-widest text-muted-foreground">{p.name}</div>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-display text-5xl text-gradient-gold">{p.price}</span>
                <span className="mb-1 text-sm text-muted-foreground">{t("pricing.month")}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 text-[color:var(--gold)]" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-7 block">
                <Button className={`w-full rounded-full ${p.popular ? "bg-gradient-gold text-[color:var(--primary-foreground)] shadow-glow" : "bg-secondary hover:bg-secondary/70"}`}>
                  {t("pricing.cta")}
                </Button>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

const TESTIS = [
  { n: "Aziz K.", c: "CEO, Retail Group", q: "DataNest revealed margins we never saw. Our weekly board prep is now 10x faster." },
  { n: "Marina P.", c: "CFO, Logistics", q: "Premium delivery, premium people. The dashboards are simply beautiful and crystal clear." },
  { n: "Jasur T.", c: "Founder, SaaS Studio", q: "From messy spreadsheets to a real BI stack in under a month. Exceptional work." },
  { n: "Elena R.", c: "Head of Growth", q: "Conversion analytics they built helped us cut CAC by 31%. Worth every dollar." },
];

function Testimonials() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % TESTIS.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("testi.eyebrow")} title={<span>{t("testi.title")}</span>} />
      <div className="relative mx-auto mt-14 max-w-3xl px-4">
        <div className="relative h-56 md:h-44">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 glass rounded-3xl p-8 md:p-10 text-center shadow-luxury"
            >
              <div className="text-2xl md:text-3xl font-display leading-snug">"{TESTIS[i].q}"</div>
              <div className="mt-5 text-sm text-[color:var(--gold-soft)]">{TESTIS[i].n} — <span className="text-muted-foreground">{TESTIS[i].c}</span></div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {TESTIS.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-gradient-gold" : "w-2 bg-muted"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const FAQS = [
  { q: "How long does a typical project take?", a: "Most dashboards ship in 2–4 weeks. Larger BI rollouts run 6–10 weeks with weekly demos." },
  { q: "Which tools do you work with?", a: "Power BI, Tableau, Looker, Metabase, Supabase, Postgres, BigQuery, Snowflake, dbt, Python, Excel." },
  { q: "Do you sign NDAs?", a: "Yes. We sign mutual NDAs before any data is shared and follow strict access controls." },
  { q: "Can you work with our existing team?", a: "Absolutely. We can lead, co-build, or simply advise — whichever fits your team best." },
  { q: "What about ongoing support?", a: "Every plan includes post-launch support. Pro and Enterprise include retainers and SLAs." },
];

function FAQ() {
  const { t } = useI18n();
  return (
    <section className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("faq.eyebrow")} title={<span>{t("faq.title")}</span>} />
      <div className="mx-auto mt-12 max-w-3xl px-4">
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`q-${i}`} className="glass rounded-2xl px-5 border-0">
              <AccordionTrigger className="text-left hover:no-underline py-5">
                <span className="font-medium">{f.q}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const { t } = useI18n();
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success(t("contact.success"));
    (e.target as HTMLFormElement).reset();
  }
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <SectionTitle eyebrow={t("contact.eyebrow")} title={<span><span className="text-gradient-gold">{t("contact.title")}</span></span>} sub={t("contact.sub")} />
      <div className="mx-auto mt-12 max-w-3xl px-4">
        <Reveal>
          <form onSubmit={onSubmit} className="glass rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-luxury">
            <Input required placeholder={t("contact.name")} className="bg-background/40 border-border h-12" />
            <Input required type="tel" placeholder={t("contact.phone")} className="bg-background/40 border-border h-12" />
            <Input placeholder={t("contact.tg")} className="bg-background/40 border-border h-12" />
            <Input required type="email" placeholder={t("contact.email")} className="bg-background/40 border-border h-12" />
            <Input placeholder={t("contact.company")} className="bg-background/40 border-border h-12" />
            <Input placeholder={t("contact.service")} className="bg-background/40 border-border h-12" />
            <Input placeholder={t("contact.budget")} className="bg-background/40 border-border h-12" />
            <Input placeholder={t("contact.deadline")} className="bg-background/40 border-border h-12" />
            <Textarea required placeholder={t("contact.desc")} className="md:col-span-2 bg-background/40 border-border min-h-32" />
            <div className="md:col-span-2">
              <Button type="submit" size="lg" className="w-full rounded-full bg-gradient-gold text-[color:var(--primary-foreground)] hover:opacity-90 shadow-glow">
                {t("contact.send")} <ArrowRight className="ml-1 size-4" />
              </Button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Floating actions ---------- */

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2">
      <a href="https://t.me/" target="_blank" rel="noreferrer" className="grid place-items-center size-12 rounded-full bg-[#229ED9] text-white shadow-luxury hover:scale-105 transition-transform">
        <Send className="size-5" />
      </a>
      <a href="https://wa.me/" target="_blank" rel="noreferrer" className="grid place-items-center size-12 rounded-full bg-[#25D366] text-white shadow-luxury hover:scale-105 transition-transform">
        <MessageCircle className="size-5" />
      </a>
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const { t } = useI18n();
  return (
    <footer id="about" className="relative border-t border-border mt-16">
      <div className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-gradient-gold grid place-items-center text-[color:var(--primary-foreground)]">
              <Database className="size-4" />
            </div>
            <span className="font-display text-xl">Data<span className="text-gradient-gold">Nest</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{t("footer.tagline")}</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[color:var(--gold-soft)]">Company</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-foreground">{t("nav.services")}</a></li>
            <li><a href="#pricing" className="hover:text-foreground">{t("nav.pricing")}</a></li>
            <li><a href="#contact" className="hover:text-foreground">{t("nav.contact")}</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[color:var(--gold-soft)]">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="size-4" /> hello@datanest.io</li>
            <li className="flex items-center gap-2"><Phone className="size-4" /> +998 90 000 00 00</li>
            <li className="flex items-center gap-2"><Globe2 className="size-4" /> Tashkent / Worldwide</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 flex items-center justify-between text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} DataNest. {t("footer.rights")}</div>
          <div className="flex items-center gap-2"><Activity className="size-3.5 text-[color:var(--gold)]" /> All systems operational</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

function Landing() {
  return (
    <div className="relative min-h-screen dark">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <FloatingActions />
      <Footer />
    </div>
  );
}
