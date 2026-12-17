/* =========================================================
   Site layout and page rendering.
   Content lives in /data/*.js; you rarely need to edit this file.
   To add a page: add it to MENU below, copy any .html page,
   change its data-page and <title>, and add a renderer in PAGES.
   ========================================================= */

const MENU = [
  ["index.html", "Intro"],
  ["cv.html", "CV"],
  ["research.html", "Research"],
  ["projects.html", "Projects"],
  ["publications.html", "Publications"],
  ["news.html", "News"],
  ["awards.html", "Awards"],
  ["contact.html", "Contact"],
];

/* Icons: Tabler Icons (MIT licence) */
const ICONS = {
  github:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" /> </svg>',
  linkedin:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" /> <path d="M8 11l0 5" /> <path d="M8 8l0 .01" /> <path d="M12 16l0 -5" /> <path d="M16 16v-3a2 2 0 0 0 -4 0" /> </svg>',
  x:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 4l11.733 16h4.267l-11.733 -16z" /> <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /> </svg>',
  medium:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" /> <path d="M8 9h1l3 3l3 -3h1" /> <path d="M8 15l2 0" /> <path d="M14 15l2 0" /> <path d="M9 9l0 6" /> <path d="M15 9l0 6" /> </svg>',
  scholar:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" /> </svg>',
  mail:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" /> <path d="M3 7l9 6l9 -6" /> </svg>',
  pin:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" /> </svg>',
  cv:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 3v4a1 1 0 0 0 1 1h4" /> <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" /> <path d="M9 9l1 0" /> <path d="M9 13l6 0" /> <path d="M9 17l6 0" /> </svg>',
  left:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 6l-6 6l6 6" /> </svg>',
  right:'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 6l6 6l-6 6" /> </svg>'
};

const LABELS = { email: "Email", linkedin: "LinkedIn", github: "GitHub", scholar: "Google Scholar", medium: "Medium", x: "X (Twitter)" };
const ICON_KEY = { email: "mail" };

{
  const D = window.DATA || {};
  const P = D.profile || {};
  const page = document.body.dataset.page || "intro";
  const here = (location.pathname.split("/").pop() || "index.html");

  /* ---------- shared pieces ---------- */
  const menuHTML = () => '<ul class="menu">' + MENU.map(m => {
    const cur = m[0] === here || (here === "" && m[0] === "index.html") ? ' aria-current="page"' : "";
    return `<li><a href="${m[0]}"${cur}>${m[1]}</a></li>`;
  }).join("") + "</ul>";

  const iconsHTML = () => {
    const all = { email: P.email ? "mailto:" + P.email : "", ...(P.links || {}) };
    return '<div class="icons">' + Object.entries(all).filter(([, u]) => u).map(([k, u]) => {
      const ext = /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${u}" title="${LABELS[k] || k}" aria-label="${LABELS[k] || k}"${ext}>${ICONS[ICON_KEY[k] || k] || ""}</a>`;
    }).join("") + "</div>";
  };

  const modeHTML = '<button class="mode" type="button" data-mode-btn><span class="sw"><i></i></span><span data-mode-label></span></button>';
  const footHTML = () => `<div class="side-foot">${iconsHTML()}${modeHTML}</div>`;

  const side = document.getElementById("side");
  if (side) side.innerHTML = `<a class="brand" href="index.html">${P.name || ""}</a>${menuHTML()}${footHTML()}`;

  const top = document.getElementById("topbar");
  if (top) top.innerHTML = `<a class="brand" href="index.html">${P.name || ""}</a><button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer">Menu</button>`;
  const drawer = document.getElementById("drawer");
  if (drawer) drawer.innerHTML = menuHTML() + footHTML();

  const main = document.getElementById("main");

  /* ---------- helpers ---------- */
  const rows = list => '<ul class="rows">' + list.map(r =>
    `<li><span class="r1">${r.role}</span><time>${r.date || ""}</time><span class="r2">${r.org || ""}</span>${r.text ? `<span class="r3">${r.text}</span>` : ""}</li>`
  ).join("") + "</ul>";
  const img = (src, cls) => src ? `<img src="${src}" alt="" loading="lazy">` : "";

  /* ---------- pages ---------- */
  const PAGES = {
    intro: () => `
      <div class="intro">
        <div class="photo"><img src="${P.photo}" alt="Portrait of ${P.name}"></div>
        <div>
          <h1>Introduction</h1>
          <div class="intro-text">
            ${(P.intro || []).map(t => `<p>${t}</p>`).join("")}
            <p>Check out my <a href="cv.html">CV</a> for my full history and find me on <a href="${(P.links || {}).linkedin || "contact.html"}" target="_blank" rel="noopener">LinkedIn</a>.</p>
          </div>
          <div class="actions">
            <a class="big-link" href="${P.cv}" download>Download my CV</a>
            <a class="btn" href="projects.html">Projects</a>
          </div>
        </div>
      </div>`,


    cv: () => `
      <div class="page">
        <h1>CV</h1>
        <p class="lead">Experience, education and skills. The full CV has every detail.</p>
        <div class="btns"><a class="btn" href="${P.cv}" download>Download my CV</a></div>
        <h2>Experience</h2>${rows(D.experience || [])}
        <h2>Education</h2>${rows(D.education || [])}
        <h2>Skills</h2><dl class="kv">${(D.skills || []).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        <h2>Certificates</h2>${rows(D.certificates || [])}
      </div>`,

    research: () => {
      const R = D.research || {};
      return `
      <div class="page">
        <h1>Research</h1>
        <p class="q">${R.question || ""}</p>
        ${(R.text || []).map(t => `<p>${t}</p>`).join("")}
        <h2>Interests</h2>
        <div class="grid2">${(R.interests || []).map(([h, t]) => `<div class="card"><h3>${h}</h3><p>${t}</p></div>`).join("")}</div>
        <div class="btns" style="margin-top:32px"><a class="btn line" href="publications.html">Publications</a><a class="btn line" href="projects.html">Projects</a></div>
      </div>`;
    },

    projects: () => `
      <div class="page">
        <h1>Projects</h1>
        ${(D.projects || []).map(p => `
          <article class="proj" id="${p.id}">
            <div>
              <h3>${p.title}</h3>
              <div class="who">${p.who}</div>
              <div class="where"><span>${p.where}</span>${(p.badges || []).map(b => `<span class="badge">${b}</span>`).join("")}</div>
              <p class="text">${p.text}</p>
              ${p.stack ? `<div class="stack">${p.stack}</div>` : ""}
              ${(p.links || []).length ? `<div class="btns">${p.links.map(l => `<a class="btn line" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>` : ""}
            </div>
          </article>`).join("")}
      </div>`,

    publications: () => `
      <div class="pubs">
        <h1 class="sr-only">Publications</h1>
        ${(D.publications || []).map(p => `
          <article class="pub">
            <a class="pub-art" href="${p.url || "#"}" target="_blank" rel="noopener" aria-label="Open the paper">
              <div class="pub-card">
                <div class="pc-top"><span>${p.venue}</span><span class="pc-ieee">IEEE</span></div>
                <div class="pc-type">Research article</div>
                <div class="pc-title">${p.title}</div>
                <div class="pc-auth">${p.authors}</div>
                <div class="pc-abs"><b>Summary</b>${(p.text || []).slice(0, 2).join(" ")}</div>
              </div>
              ${img(p.img)}
            </a>
            <div class="pub-body">
              <h3>${p.kind || p.venue}</h3>
              <p class="pub-title">${p.title}</p>
              <p class="authors">${p.authors}</p>
              ${(p.text || []).map(t => `<p>${t}</p>`).join("")}
              ${p.url ? `<a class="btn" href="${p.url}" target="_blank" rel="noopener">${p.button || "Read the paper"}</a>` : ""}
            </div>
          </article>`).join("")}
      </div>`,

    news: () => `
      <div class="page" style="max-width:none">
        <h1>News</h1>
        <div class="news-grid">${(D.news || []).map(n =>
          `<article class="news"><div class="art"><b>${n.tag || ""}</b>${img(n.img)}</div><p>${n.text}</p><time>${n.date}</time></article>`).join("")}
        </div>
      </div>`,

    awards: () => `
      <div class="page">
        <h1>Awards</h1>
        ${rows(D.awards || [])}
      </div>`,

    contact: () => `
      <div class="page">
        <h1>Contact</h1>
        <p>I am open to AI research and engineering roles and research collaborations. The quickest way to reach me is email.</p>
        <ul class="contact-list">
          <li><span>Email</span><a href="mailto:${P.email}">${P.email}</a></li>
          <li><span>Location</span>${P.location || ""}</li>
          ${Object.entries(P.links || {}).filter(([, u]) => u).map(([k, u]) => `<li><span>${LABELS[k] || k}</span><a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></li>`).join("")}
        </ul>
        <div class="btns"><a class="btn" href="mailto:${P.email}">Email me</a></div>
      </div>`,
  };

  if (main && PAGES[page]) {
    main.innerHTML = PAGES[page]();
  }

  /* hide images that fail to load, leaving the text tile */
  for (const im of document.querySelectorAll("main img")) {
    const drop = () => { if (!im.closest(".photo")) im.remove(); };
    if (im.complete && !im.naturalWidth) drop(); else im.addEventListener("error", drop);
  }

  /* ---------- intro: fit one screen on laptops/desktops ---------- */
  if (page === "intro") {
    // Desktop: keep the text at a comfortable 17px, and only reduce it (not below 14px)
    // if the introduction would otherwise be taller than the screen.
    const shell = document.querySelector(".shell");
    const col = document.querySelector(".intro") && document.querySelector(".intro").lastElementChild;
    const fit = () => {
      if (!shell || !col) return;
      if (innerWidth < 1000) { shell.style.removeProperty("--fs"); return; }
      let fs = 18;
      shell.style.setProperty("--fs", fs + "px");
      const limit = innerHeight - col.getBoundingClientRect().top - parseFloat(getComputedStyle(shell).paddingBottom);
      while (col.getBoundingClientRect().height > limit && fs > 16) { fs -= 0.25; shell.style.setProperty("--fs", fs + "px"); }
    };
    fit(); addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    setTimeout(fit, 600);
  }

  /* ---------- mobile menu ---------- */
  const mbtn = document.querySelector(".menu-btn");
  if (mbtn && drawer) {
    const set = open => {
      drawer.classList.toggle("open", open);
      document.body.classList.toggle("locked", open);
      mbtn.setAttribute("aria-expanded", open);
      mbtn.textContent = open ? "Close" : "Menu";
    };
    mbtn.addEventListener("click", () => set(!drawer.classList.contains("open")));
    document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  }

  /* ---------- dark / light mode (remembered in this browser) ---------- */
  const root = document.documentElement;
  const syncMode = () => {
    const light = root.dataset.mode === "light";
    for (const l of document.querySelectorAll("[data-mode-label]")) l.textContent = light ? "Dark mode" : "Light mode";
    for (const b of document.querySelectorAll("[data-mode-btn]")) b.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  };
  for (const b of document.querySelectorAll("[data-mode-btn]")) b.addEventListener("click", () => {
    const light = root.dataset.mode !== "light";
    if (light) root.dataset.mode = "light"; else delete root.dataset.mode;
    try { localStorage.setItem("site-theme", light ? "light" : "dark"); } catch (e) {}
    syncMode();
  });
  syncMode();
}
