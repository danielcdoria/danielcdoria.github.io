(() => {
  "use strict";

  /* ---------- Traduções (PT é o texto que já está no HTML) ---------- */
  const EN = {
    "nav.about": "About", "nav.exp": "Experience", "nav.projects": "Projects", "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.status": "Open to internship, apprenticeship or junior roles",
    "hero.role": "AI automation & Java development",
    "hero.lead": "I build automations with n8n and Claude that do real work, and APIs in Java and Spring Boot. I care about what makes a system reliable: typed data, error handling and tests for the hard cases.",
    "hero.cta1": "See projects", "hero.cta2": "Get in touch",
    "hero.loc": "Rio de Janeiro, Brazil", "hero.mode": "on-site, hybrid or remote",
    "hero.alt": "Portrait of Daniel Doria",
    "about.label": "01 — About",
    "about.title": "Automation that survives the real world",
    "about.p1": "I build AI automations with n8n and Claude, focused on what makes them reliable: typed data contracts, retries, error alerts and prompt-injection tests.",
    "about.p2": "I also run my own studio, Made by Doria, where I automated most of the sales and delivery cycle for guesthouse websites. I program in Java (Spring Boot, PostgreSQL, JWT) and JavaScript, with REST APIs published on GitHub.",
    "about.p3": "Native Portuguese and English. Starting a Software Engineering degree at Ibmec in February 2027.",
    "stats.rag": "test cases passed by Guest Support RAG",
    "stats.inns": "guesthouses reached by the prospecting automation",
    "stats.demos": "demo websites delivered",
    "stats.repos": "public repositories on GitHub",
    "exp.label": "02 — Experience", "exp.title": "Where I've applied this",
    "exp.1.when": "Sep 2026 — present", "exp.1.role": "Founder",
    "exp.1.sub": "Website and automation studio for guesthouses and small businesses · Remote",
    "exp.1.b1": "Prospecting automation that finds clients with the ideal profile (no website, good reviews) and sends a personalized approach: over 600 guesthouses across 4 states.",
    "exp.1.b2": "Automation that, when a client asks for a demo, researches the business, gathers photos and information and builds a personalized demo website.",
    "exp.1.b3": "Over 30 demo websites delivered to qualified clients, plus an in-house CRM to track sales stages.",
    "exp.2.when": "Jan — May 2025", "exp.2.role": "Automation Apprentice",
    "exp.2.sub": "n8n and ChatGPT · Rio de Janeiro, hybrid",
    "exp.2.b1": "Built and maintained n8n workflows for internal processes, using ChatGPT.",
    "exp.2.b2": "Worked on real company requests, turning manual, repetitive steps into reliable automations.",
    "proj.label": "03 — Projects", "proj.title": "Selected projects",
    "proj.g1": "AI automation", "proj.g2": "Java and Spring Boot APIs",
    "p.demo": "Video demo (2 min) ↗", "p.code": "Code ↗", "p.site": "Visit the site ↗",
    "p.gk.kicker": "n8n · Claude · HubSpot · Slack",
    "p.gk.desc": "Classifies each new lead as hot, warm or cold with Claude, alerts Slack, creates or updates the contact in HubSpot and sends a confirmation email. Two entry points (form and token-protected webhook), retries, error alerts and prompt-injection tests.",
    "p.rag.kicker": "n8n · Claude · Ollama · RAG",
    "p.rag.desc": "Answers guest questions using only the inn's FAQ, cites the source and hands off to a human on Slack when the answer isn't there. Portuguese questions work against English documents. Evaluated on 30 cases, including other languages and prompt injection: 30/30.",
    "p.di.kicker": "n8n · Claude · Slack · in progress",
    "p.di.desc": "Reads receipts with Claude, checks the totals and asks for human approval on Slack before moving on. 20/20 on tests so far.",
    "p.mbd.kicker": "Made by Doria · Websites and CRM",
    "p.mbd.desc": "Website built and launched for a guesthouse client in Ibitipoca, MG. The studio also keeps its own quoting system, written in TypeScript.",
    "p.bk.desc": "REST API to manage a personal book collection, with JWT authentication.",
    "p.ev.desc": "Scheduling API: users create events, register for them and filter by location or status.",
    "p.fin.desc": "Personal finance: sign-up, JWT authentication and secure management of your own income and expenses.",
    "p.tm.desc": "Projects and tasks with a status flow (PENDING → IN_PROGRESS → DONE), business rules and filters.",
    "p.ms.desc": "Music management system with full CRUD.",
    "p.more.t": "See all repositories",
    "p.more.desc": "There are more projects in Java, Python and TypeScript on my profile.",
    "skills.label": "04 — Skills", "skills.title": "Everyday tools",
    "skills.g1": "Automation & AI", "skills.g2": "Back-end", "skills.g3": "Other", "skills.g4": "Languages",
    "skills.pt": "Portuguese (native)", "skills.en": "English",
    "contact.label": "05 — Contact", "contact.title": "Let's talk?",
    "contact.lead": "I'm open to internship, apprenticeship or junior roles in tech, remote or in Rio de Janeiro.",
    "contact.email": "Email",
    "footer.loc": "Rio de Janeiro, Brazil"
  };

  const TITLE = {
    pt: "Daniel Doria — Automação com IA e Desenvolvimento Java",
    en: "Daniel Doria — AI Automation & Java Development"
  };
  const DESC = {
    pt: "Daniel Doria, desenvolvedor de automação com IA (n8n, Claude API, RAG) e Java/Spring Boot no Rio de Janeiro. Portfólio de projetos.",
    en: "Daniel Doria, AI automation developer (n8n, Claude API, RAG) and Java/Spring Boot in Rio de Janeiro. Project portfolio."
  };

  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const altNodes = [...document.querySelectorAll("[data-i18n-alt]")];
  const PT = {};
  nodes.forEach(n => { PT[n.dataset.i18n] = n.innerHTML; });
  altNodes.forEach(n => { PT[n.dataset.i18nAlt] = n.getAttribute("alt"); });
  const metaDesc = document.querySelector('meta[name="description"]');

  function setLang(lang, persist) {
    const dict = lang === "en" ? EN : PT;
    nodes.forEach(n => { const v = dict[n.dataset.i18n]; if (v !== undefined) n.innerHTML = v; });
    altNodes.forEach(n => { const v = dict[n.dataset.i18nAlt]; if (v !== undefined) n.setAttribute("alt", v); });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = TITLE[lang];
    if (metaDesc) metaDesc.setAttribute("content", DESC[lang]);
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (persist) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  }

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const initial = saved || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (initial === "en") setLang("en", false);

  document.querySelectorAll(".lang button").forEach(b =>
    b.addEventListener("click", () => setLang(b.dataset.lang, true)));

  /* ---------- Menu mobile ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const closeMenu = () => { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  /* ---------- Reveal ao rolar ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }

  /* ---------- Link ativo na navegação ---------- */
  const links = [...navLinks.querySelectorAll("a")];
  const secs = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => spy.observe(s));
  }

  /* ---------- Brilho que segue o cursor (só com mouse) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const root = document.documentElement;
    window.addEventListener("pointermove", e => {
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });
    document.querySelectorAll(".card").forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--cx", e.clientX - r.left + "px");
        c.style.setProperty("--cy", e.clientY - r.top + "px");
      }, { passive: true });
    });
  }
})();
