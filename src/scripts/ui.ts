// Page behaviour. Everything works as progressive enhancement: without JS the content is fully visible.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 1024px)");

/* Today in Lviv (Europe/Kyiv): hero line and the week table */
(() => {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let day = new Date().getDay();
  try {
    const short = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Kyiv" }).format(new Date());
    const i = names.indexOf(short);
    if (i >= 0) day = i;
  } catch { /* keep local day */ }
  const close: Record<number, string> = { 1: "20:00", 2: "20:00", 3: "20:00", 4: "20:00", 5: "20:00", 6: "18:00", 0: "" };
  const text = close[day] ? `Сьогодні працюємо до ${close[day]}` : "Сьогодні вихідний";
  document.querySelectorAll<HTMLElement>("[data-today]").forEach((el) => { el.textContent = text; });
  document.querySelector(`tr[data-day="${day}"]`)?.classList.add("is-today");
})();

/* Mobile menu (details): close after choosing a section or on Escape */
(() => {
  const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
  if (!menu) return;
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
})();

/* Problem tabs: click and arrow keys, roving tabindex */
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") || "");
      if (!panel) return;
      const was = panel.dataset.active === "true";
      panel.dataset.active = String(on);
      if (on && !was && !reduce) {
        panel.classList.remove("is-entering");
        void panel.offsetWidth;
        panel.classList.add("is-entering");
      }
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(tabs[n], true); }
    });
  });
});

/* Price: switcher on desktop, accordion on phones (first category open) */
(() => {
  const root = document.querySelector<HTMLElement>("[data-price]");
  if (!root) return;
  const navBtns = Array.from(root.querySelectorAll<HTMLButtonElement>(".price__navbtn"));
  const toggles = Array.from(root.querySelectorAll<HTMLButtonElement>(".price__toggle"));
  const cats = Array.from(root.querySelectorAll<HTMLElement>(".price__cat"));
  const show = (id: string) => {
    navBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("aria-controls") === id)));
    cats.forEach((c) => {
      const on = c.id === id;
      const was = c.dataset.active === "true";
      c.dataset.active = String(on);
      if (on && !was && !reduce) {
        c.classList.remove("is-entering");
        void c.offsetWidth;
        c.classList.add("is-entering");
      }
    });
  };
  navBtns.forEach((b) => b.addEventListener("click", () => show(b.getAttribute("aria-controls") || "")));
  toggles.forEach((t) => t.addEventListener("click", () => {
    if (desktop.matches) return;
    t.setAttribute("aria-expanded", String(t.getAttribute("aria-expanded") !== "true"));
  }));
  const sync = () => {
    toggles.forEach((t) => { t.tabIndex = desktop.matches ? -1 : 0; });
  };
  sync();
  desktop.addEventListener("change", sync);
})();

/* Equipment tiers on phones: name + first two devices, «Показати всі» expands in place */
document.querySelectorAll<HTMLElement>("[data-tier]").forEach((tier) => {
  const btn = tier.querySelector<HTMLButtonElement>(".tier__more");
  if (!btn) return;
  btn.hidden = false;
  btn.addEventListener("click", () => {
    const open = tier.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Згорнути" : `Показати всі (${tier.querySelectorAll(".dev").length})`;
  });
});

/* Current layer: header tone, depth marker, active menu item, bottom bar */
(() => {
  const header = document.querySelector<HTMLElement>(".hdr");
  const depth = document.querySelector<HTMLElement>("[data-depth]");
  const bar = document.querySelector<HTMLElement>("[data-mbar]");
  const hero = document.getElementById("hero");
  const order: Record<string, number> = { hero: 0, problemy: 0, poslugy: 1, likari: 2, obladnannya: 3, shkola: 3, kontakty: 4, footer: 4 };
  const navOf: Record<string, string> = { problemy: "problemy", poslugy: "poslugy", likari: "likari", obladnannya: "obladnannya", shkola: "obladnannya", kontakty: "kontakty", footer: "kontakty" };
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id], footer#footer"));
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
  depth?.classList.add("is-live");
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = (header?.offsetHeight || 60) + 8;
    let current = sections[0];
    for (const s of sections) { if (s.getBoundingClientRect().top <= line) current = s; }
    if (!current) return;
    const dark = /layer--(deep|brand|deepest)/.test(current.className);
    const tone = dark ? "dark" : "light";
    if (header && header.dataset.tone !== tone) header.dataset.tone = tone;
    document.documentElement.dataset.tonePage = tone;
    depth?.style.setProperty("--at", String(order[current.id] ?? 0));
    const active = navOf[current.id] || "";
    navLinks.forEach((a) => a.setAttribute("aria-current", String(a.dataset.nav === active)));
    if (bar && hero) bar.classList.toggle("is-shown", hero.getBoundingClientRect().bottom < line);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
