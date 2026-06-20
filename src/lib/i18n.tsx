import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "uz" | "en" | "ru";

type Dict = Record<string, string>;

const uz: Dict = {
  "nav.services": "Xizmatlar",
  "nav.portfolio": "Portfolio",
  "nav.pricing": "Narxlar",
  "nav.about": "Biz haqimizda",
  "nav.contact": "Aloqa",
  "nav.cta": "Bepul konsultatsiya",

  "hero.badge": "Ma'lumotlar bo'yicha premium yechimlar",
  "hero.title.1": "Ma'lumotlarni",
  "hero.title.gold": "aqlli biznes qarorlariga",
  "hero.title.2": "aylantiring",
  "hero.sub": "DataNest biznesingizga ma'lumotlarni tartibga solish, tahlil qilish, avtomatlashtirish va vizualizatsiya qilishda professional yechimlar taqdim etadi.",
  "hero.cta1": "Bepul konsultatsiya",
  "hero.cta2": "Xizmatlarni ko'rish",
  "hero.stat1": "Yetkazib berilgan loyihalar",
  "hero.stat2": "Mamnun mijozlar",
  "hero.stat3": "Yillik tajriba",
  "hero.stat4": "Uzluksiz qo'llab-quvvatlash",

  "services.eyebrow": "Bizning xizmatlar",
  "services.title": "Ma'lumotlardan boshlab, qarorlargacha",
  "services.sub": "Strategiyadan to tayyor dashboardgacha — barchasi bir joyda.",
  "services.cta": "Batafsil",

  "process.eyebrow": "Bizning jarayon",
  "process.title": "5 oddiy qadam",
  "process.s1.t": "So'rov yuborish",
  "process.s1.d": "Loyihangiz haqida qisqacha ma'lumot yuboring.",
  "process.s2.t": "Konsultatsiya",
  "process.s2.d": "Bepul qo'ng'iroq orqali talablarni aniqlaymiz.",
  "process.s3.t": "To'lov",
  "process.s3.d": "Xavfsiz va shaffof to'lov tizimi.",
  "process.s4.t": "Ishlab chiqish",
  "process.s4.d": "Premium sifatda ishlab chiqamiz.",
  "process.s5.t": "Yetkazib berish",
  "process.s5.d": "Tayyor mahsulot va o'qitish bilan.",

  "pricing.eyebrow": "Narxlar",
  "pricing.title": "Hammasi uchun shaffof narxlar",
  "pricing.month": "/loyiha",
  "pricing.cta": "Boshlash",
  "pricing.popular": "Mashhur",
  "pricing.starter": "Starter",
  "pricing.pro": "Professional",
  "pricing.ent": "Enterprise",

  "testi.eyebrow": "Mijozlar fikri",
  "testi.title": "Mijozlar bizni nima uchun tanlaydi",

  "faq.eyebrow": "FAQ",
  "faq.title": "Tez-tez so'raladigan savollar",

  "contact.eyebrow": "Bog'lanish",
  "contact.title": "Loyihangizni boshlaymizmi?",
  "contact.sub": "Quyidagi formani to'ldiring — 24 soat ichida javob beramiz.",
  "contact.name": "To'liq ism",
  "contact.phone": "Telefon raqami",
  "contact.tg": "Telegram username",
  "contact.email": "Email",
  "contact.company": "Kompaniya",
  "contact.service": "Kerakli xizmat",
  "contact.desc": "Loyiha tavsifi",
  "contact.budget": "Byudjet",
  "contact.deadline": "Muddat",
  "contact.send": "Yuborish",
  "contact.success": "Rahmat! Tez orada bog'lanamiz.",

  "footer.tagline": "Ma'lumotlardan haqiqiy biznes qiymati yaratamiz.",
  "footer.rights": "Barcha huquqlar himoyalangan.",
};

const en: Dict = {
  "nav.services": "Services",
  "nav.portfolio": "Portfolio",
  "nav.pricing": "Pricing",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.cta": "Free Consultation",

  "hero.badge": "Premium data solutions",
  "hero.title.1": "Transform data into",
  "hero.title.gold": "smart business",
  "hero.title.2": "decisions",
  "hero.sub": "DataNest helps businesses organize, analyze, automate, and visualize data through professional analytics solutions.",
  "hero.cta1": "Get Free Consultation",
  "hero.cta2": "View Services",
  "hero.stat1": "Projects Delivered",
  "hero.stat2": "Happy Clients",
  "hero.stat3": "Years Experience",
  "hero.stat4": "Continuous Support",

  "services.eyebrow": "Our Services",
  "services.title": "From raw data to real decisions",
  "services.sub": "Strategy, engineering and dashboards — all under one roof.",
  "services.cta": "Learn more",

  "process.eyebrow": "Our Process",
  "process.title": "Five simple steps",
  "process.s1.t": "Submit Request",
  "process.s1.d": "Tell us about your project in a short brief.",
  "process.s2.t": "Consultation",
  "process.s2.d": "Free discovery call to align on scope.",
  "process.s3.t": "Payment",
  "process.s3.d": "Secure and transparent checkout.",
  "process.s4.t": "Development",
  "process.s4.d": "Premium build with weekly updates.",
  "process.s5.t": "Delivery",
  "process.s5.d": "Final delivery with full handover & training.",

  "pricing.eyebrow": "Pricing",
  "pricing.title": "Simple, transparent pricing",
  "pricing.month": "/project",
  "pricing.cta": "Get Started",
  "pricing.popular": "Most Popular",
  "pricing.starter": "Starter",
  "pricing.pro": "Professional",
  "pricing.ent": "Enterprise",

  "testi.eyebrow": "Testimonials",
  "testi.title": "Why teams choose DataNest",

  "faq.eyebrow": "FAQ",
  "faq.title": "Frequently asked questions",

  "contact.eyebrow": "Contact",
  "contact.title": "Let's build your project",
  "contact.sub": "Fill the form — we reply within 24 hours.",
  "contact.name": "Full Name",
  "contact.phone": "Phone Number",
  "contact.tg": "Telegram Username",
  "contact.email": "Email",
  "contact.company": "Company",
  "contact.service": "Required Service",
  "contact.desc": "Project Description",
  "contact.budget": "Budget",
  "contact.deadline": "Deadline",
  "contact.send": "Send Request",
  "contact.success": "Thanks! We will be in touch shortly.",

  "footer.tagline": "We turn data into real business value.",
  "footer.rights": "All rights reserved.",
};

const ru: Dict = {
  "nav.services": "Услуги",
  "nav.portfolio": "Портфолио",
  "nav.pricing": "Цены",
  "nav.about": "О нас",
  "nav.contact": "Контакты",
  "nav.cta": "Бесплатная консультация",

  "hero.badge": "Премиум решения для данных",
  "hero.title.1": "Превратите данные в",
  "hero.title.gold": "умные бизнес",
  "hero.title.2": "решения",
  "hero.sub": "DataNest помогает бизнесу организовать, проанализировать, автоматизировать и визуализировать данные через профессиональные аналитические решения.",
  "hero.cta1": "Бесплатная консультация",
  "hero.cta2": "Смотреть услуги",
  "hero.stat1": "Реализовано проектов",
  "hero.stat2": "Довольных клиентов",
  "hero.stat3": "Лет опыта",
  "hero.stat4": "Постоянная поддержка",

  "services.eyebrow": "Наши услуги",
  "services.title": "От данных до решений",
  "services.sub": "Стратегия, инженерия и дашборды — всё в одном месте.",
  "services.cta": "Подробнее",

  "process.eyebrow": "Наш процесс",
  "process.title": "5 простых шагов",
  "process.s1.t": "Заявка",
  "process.s1.d": "Расскажите о проекте в кратком брифе.",
  "process.s2.t": "Консультация",
  "process.s2.d": "Бесплатный звонок для уточнения целей.",
  "process.s3.t": "Оплата",
  "process.s3.d": "Безопасная и прозрачная оплата.",
  "process.s4.t": "Разработка",
  "process.s4.d": "Премиум-разработка с регулярными апдейтами.",
  "process.s5.t": "Сдача",
  "process.s5.d": "Передача проекта и обучение команды.",

  "pricing.eyebrow": "Цены",
  "pricing.title": "Простые и прозрачные цены",
  "pricing.month": "/проект",
  "pricing.cta": "Начать",
  "pricing.popular": "Популярный",
  "pricing.starter": "Стартер",
  "pricing.pro": "Профессионал",
  "pricing.ent": "Корпоративный",

  "testi.eyebrow": "Отзывы",
  "testi.title": "Почему выбирают DataNest",

  "faq.eyebrow": "FAQ",
  "faq.title": "Частые вопросы",

  "contact.eyebrow": "Контакты",
  "contact.title": "Запустим ваш проект?",
  "contact.sub": "Заполните форму — ответим в течение 24 часов.",
  "contact.name": "Полное имя",
  "contact.phone": "Телефон",
  "contact.tg": "Telegram",
  "contact.email": "Email",
  "contact.company": "Компания",
  "contact.service": "Нужная услуга",
  "contact.desc": "Описание проекта",
  "contact.budget": "Бюджет",
  "contact.deadline": "Сроки",
  "contact.send": "Отправить",
  "contact.success": "Спасибо! Скоро свяжемся.",

  "footer.tagline": "Превращаем данные в реальную бизнес-ценность.",
  "footer.rights": "Все права защищены.",
};

const DICTS: Record<Lang, Dict> = { uz, en, ru };

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const I18nCtx = createContext<Ctx>({ lang: "uz", setLang: () => {}, t: (k) => k });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("uz");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved && DICTS[saved]) {
      setLangState(saved);
      return;
    }
    if (typeof navigator !== "undefined") {
      const code = navigator.language.slice(0, 2).toLowerCase();
      if (code === "ru") setLangState("ru");
      else if (code === "en") setLangState("en");
      else setLangState("uz");
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => DICTS[lang][key] ?? DICTS.en[key] ?? key;

  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
