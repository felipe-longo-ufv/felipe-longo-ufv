/* TEMPLATE COMPARTILHADO — cabeçalho, rodapé e apresentação de todas as páginas.
   Não copie os menus para cada HTML: basta editar este arquivo uma vez. */
(() => {
  "use strict";
  const routes = ["index", "sobre", "pesquisa", "ensino", "estudo", "contato"];
  const page = document.body.dataset.page || "index";
  let saved;
  try {
    saved = localStorage.getItem("felipe-longo-language");
  } catch {}
  let language = new URLSearchParams(location.search).get("lang");
  if (!["pt", "en"].includes(language)) language = ["pt", "en"].includes(saved) ? saved : "pt";
  const text = (value) =>
    typeof value === "object" && value !== null ? value[language] || value.pt || "" : value || "";
  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const e = (value) => escape(text(value));

  // Permite escrever o HTML em várias linhas, com recuo, para facilitar a leitura.
  // As quebras de linha e o recuo entre as tags são removidos ao montar a página,
  // então o resultado no navegador é o mesmo de antes.
  const html = (strings, ...values) =>
    strings.reduce(
      (out, piece, i) => out + piece.replace(/\s*\n\s*/g, "") + (i < values.length ? values[i] : ""),
      "",
    );
  const link = (route) => `${route}.html?lang=${language}`;
  const external = (url, label, cls = "text-link") =>
    html`
      <a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${e(label)} <span aria-hidden="true">↗</span></a>
    `;
  const T = () => SITE.text[language];
  const interests = () => html`
    <ul class="interest-list">
      ${SITE.interests.map((i) => `<li>${e(i)}</li>`).join("")}
    </ul>
  `;
  const profiles = () => html`
    <div class="profile-links">
      ${SITE.profiles.map((p) => external(p.url, p.label, "")).join("")}
    </div>
  `;
  const button = (route, label, primary = false) =>
    html`
      <a class="button ${primary ? "primary" : ""}" href="${link(route)}">${e(label)} <span aria-hidden="true">↗</span></a>
    `;
  function introduction(title, subtitle) {
    return html`
      <div class="page-intro">
        <div class="wrap">
          <span class="eyebrow">${e(SITE.name)} / ${e(SITE.institution)}</span>
          <h1>${e(title)}</h1>
          <p>${e(subtitle)}</p>
        </div>
      </div>
    `;
  }
  function publicationCard(p) {
    const t = T();
    return html`
      <article class="publication-card" data-publication="${escape(p.id)}">
        <a class="publication-image" href="${escape(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(t.viewPaper + ": " + p.title)}">
          <img src="${escape(p.image)}" alt="" loading="lazy" width="640" height="400">
        </a>
        <div class="publication-info">
          <div class="publication-meta">
            <span>${e(p.type === "chapter" ? t.chapter : t.journal)}</span>
            <span>${escape(p.year)}</span>
          </div>
          <h3>
            <a href="${escape(p.url)}" target="_blank" rel="noopener noreferrer">${escape(p.title)}</a>
          </h3>
          ${p.authors ? `<p>${escape(p.authors)}</p>` : ""}
          <p class="venue">${escape(p.venue)}</p>
          ${p.doi ? html`
            <a class="doi" href="https://doi.org/${escape(p.doi)}" target="_blank" rel="noopener noreferrer">DOI: ${escape(p.doi)}</a>
          ` : ""}
          ${external(p.url, t.viewPaper)}
        </div>
      </article>
    `;
  }
  function home() {
    const t = T();
    return html`
      <div class="wrap">
        <section class="hero">
          <div>
            <span class="eyebrow">${e(t.role)} · ${e(SITE.institution)}</span>
            <h1>${e(t.hero)}</h1>
            <p class="lead">${e(t.intro)}</p>
            <div class="actions">
              ${button("pesquisa", t.researchCTA, true)}
              ${button("ensino", t.teachingCTA)}
            </div>
            <p class="hero-name">${e(SITE.name)}</p>
            <p class="position">${e(t.position)}<br>IEP • Universidade Federal de Viçosa • UFV · CRP</p>
            <a class="text-link" href="${link("sobre")}">${e(t.aboutCTA)} <span aria-hidden="true"></span></a>•&emsp;
            <a class="text-link" href="https://cdi.crp.ufv.br" target="_blank">${e(t.coursepageCTA)} <span aria-hidden="true"></span></a>
          </div>
          <div class="hero-portrait">
            <img src="${e(SITE.profile)}" alt="Felipe Longo" width="480" height="600" fetchpriority="high">
            <span class="portrait-caption">FELIPE LONGO / UFV</span>
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading-row">
            <div>
              <span class="eyebrow">${e(t.explore)}</span>
              <h2>${e(t.homeTopics)}</h2>
            </div>
          </div>
          <div class="portal-grid">
            ${["pesquisa", "ensino", "estudo"]
              .map(
                (r, i) => html`
                  <a class="portal" href="${link(r)}">
                    <span class="number">0${i + 1} / ${e(t.nav[i + 2])}</span>
                    <h3>${e([t.researchTitle, t.teachingTitle, t.studyTitle][i])} <span aria-hidden="true">↗</span></h3>
                    <p>${e([t.researchShort, t.teachingShort, t.studyShort][i])}</p>
                  </a>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading-row">
            <div>
              <span class="eyebrow">${e(t.publication)}</span>
              <h2>${e(t.pubs)}</h2>
            </div>
            <a class="text-link" href="${link("artigos")}">${e(t.allPubs)} →</a>
          </div>
          <div class="publication-grid">
            ${[...PUBLICATIONS]
              .sort((a, b) => b.year - a.year)
              .map(publicationCard)
              .join("")}
          </div>
        </section>
      </div>
    `;
  }
  function about() {
    const t = T();
    return (
      introduction(t.aboutTitle, t.aboutSubtitle) +
      html`
        <div class="wrap">
          <div class="two-columns">
            <section>
              <h2>${e(SITE.name)}</h2>
              <p class="body-copy">${e(t.bio)}</p>
              <h3>${e(t.profiles)}</h3>
              ${profiles()}
              <section class="section-block" style="margin-top:40px">
                <h2>${e(t.education)}</h2>
                <div class="timeline">
                  ${SITE.education
                    .map(
                      (i) => html`
                        <article class="timeline-item">
                          <span class="timeline-date">${e(i.years)}</span>
                          <div>
                            <h3>${e(i.title)}</h3>
                            <p class="school">${e(i.school)}</p>
                            <p>${e(i.text)}</p>
                            ${i.file ? external(i.file, t.document) : ""}
                          </div>
                        </article>
                      `,
                    )
                    .join("")}
                </div>
              </section>
            </section>
            <aside>
              <img class="small-portrait" src="${e(SITE.profile)}" alt="Felipe Longo" width="370" height="370">
              <h3>${e(t.interests)}</h3>
              ${interests()}
              <section class="section-block">
                <h3>${e(t.network)}</h3>
                <div class="profile-links">
                  ${SITE.network.map((p) => external(p.url, p.label, "")).join("")}
                </div>
              </section>
              <section class="section-block">
                <h3>${e(t.beyond)}</h3>
                <p>${e(t.photo)}</p>
                ${external("https://banlek.com/felipelongo", t.photoCTA)}
              </section>
            </aside>
          </div>
        </div>
      `
    );
  }
  function research() {
    const t = T();
    return (
      introduction(t.researchTitle, t.researchSubtitle) +
      html`
        <div class="wrap">
          <div class="chips">
            ${SITE.interests.map((i) => `<span>${e(i)}</span>`).join("")}
          </div>
          <div class="actions" style="margin-bottom:50px">
            ${button("artigos", t.pubs, true)}
          </div>
          <h2>${e(t.trajectory)}</h2>
          <div class="timeline">
            ${SITE.research
              .map(
                (i) => html`
                  <article class="timeline-item">
                    <span class="timeline-date">${e(i.years)}</span>
                    <div>
                      <h3>${e(i.title)}</h3>
                      <p>${e(i.text)}</p>
                      ${i.file ? external(i.file, i.label) : ""}
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
          <section class="section-block">
            <div class="section-heading-row">
              <h2>${e(t.pubs)}</h2>
              <a class="text-link" href="${link("artigos")}">${e(t.allPubs)} →</a>
            </div>
            <div class="publication-grid">
              ${[...PUBLICATIONS]
                .sort((a, b) => b.year - a.year)
                .slice(0, 4)
                .map(publicationCard)
                .join("")}
            </div>
          </section>
          <section class="section-block">
            <h2>${e(t.events)}</h2>
            ${SITE.events
              .map(
                (i) => html`
                  <article class="resource-row">
                    <div>
                      ${external(i.url, i.title)}
                      <p style="margin:6px 0 0">${e(i.work)}</p>
                    </div>
                    ${i.file ? external(i.file, i.label || t.poster) : ""}
                  </article>
                `,
              )
              .join("")}
          </section>
        </div>
      `
    );
  }
  function publications() {
    const t = T();
    return (
      introduction(t.pubs, t.pubsSubtitle) +
      html`
        <div class="wrap">
          <div class="tools">
            <label class="search-box">
              <span class="sr-only">${e(t.searchPubs)}</span>
              <input id="search" type="search" placeholder="${e(t.searchPubs)}">
            </label>
            <select id="filter" aria-label="${e(t.publication)}">
              <option value="all">${e(t.all)}</option>
              <option value="article">${e(t.journal)}</option>
              <option value="chapter">${e(t.chapter)}</option>
            </select>
          </div>
          <p id="result-count" class="result-count" role="status" aria-live="polite"></p>
          <div id="results" class="publication-grid"></div>
          <p id="empty" class="empty" hidden>${e(t.empty)}</p>
        </div>
      `
    );
  }
  function teaching() {
    const t = T();
    return (
      introduction(t.teachingTitle, t.teachingSubtitle) +
      html`
        <div class="wrap">
          <div class="course-grid">
            ${SITE.courses
              .map(
                (c) => html`
                  <article class="course-card">
                    <span class="eyebrow">${e(c.code)}</span>
                    <h2>${e(c.title)}</h2>
                    <p>${e(c.text)}</p>
                    ${button(c.id, t.courseCTA)}
                  </article>
                `,
              )
              .join("")}
          </div>
          <p class="notice">${e(t.originalLanguage)}</p>
        </div>
      `
    );
  }
  function study() {
    const t = T();
    return (
      introduction(t.studyTitle, t.studySubtitle) +
      html`
        <div class="wrap">
          <div class="tools">
            <label class="search-box">
              <span class="sr-only">${e(t.search)}</span>
              <input id="search" type="search" placeholder="${e(t.search)}">
            </label>
            <select id="filter" aria-label="${e(t.studyTitle)}">
              <option value="all">${e(t.all)}</option>
              ${Object.entries(t.studyCategories)
                .filter(([k]) => MATERIALS.some((m) => m.category === k))
                .map(([k, v]) => `<option value="${k}">${e(v)}</option>`)
                .join("")}
            </select>
          </div>
          <p id="result-count" class="result-count" role="status" aria-live="polite"></p>
          <div id="results"></div>
          <p id="empty" class="empty" hidden>${e(t.empty)}</p>
        </div>
      `
    );
  }
  function contact() {
    const t = T();
    return (
      introduction(t.contactTitle, t.contactSubtitle) +
      html`
        <div class="wrap contact-layout">
          <section>
            <span class="eyebrow">${e(t.email)}</span>
            <a class="contact-email" href="mailto:${e(SITE.email)}">${e(SITE.email)}</a>
            <div>
              <button id="copy-email" class="button" type="button">${e(t.copy)} <span aria-hidden="true">↗</span></button>
              <p id="copy-status" class="status" role="status" aria-live="polite"></p>
            </div>
            <h3>${e(t.profiles)}</h3>
            ${profiles()}
          </section>
          <section class="contact-panel">
            <span class="eyebrow">${e(t.institutionLabel)}</span>
            <h2>IEP · UFV/CRP</h2>
            <h3>${e(t.department)}</h3>
            <p>${e(t.address)}</p>
            ${external("https://iep.crp.ufv.br/", t.institutionCTA)}
          </section>
        </div>
      `
    );
  }
  const extraTitles = {
    pagcod: {
      pt: "Equações Diferenciais com Retardamento - Soluções computacionais",
      en: "Delay differential equations - computational solutions",
    },
    grafdesmos: { pt: "Modelo malthusiano fuzzy", en: "Fuzzy Malthusian model" },
  };
  function lesson() {
    const t = T(),
      course = SITE.courses.find((c) => c.id === page),
      name = course?.title || extraTitles[page];
    return (
      introduction(name, course?.text || t.studyShort) +
      html`
        <div class="wrap">
          <a class="text-link" href="${link(course ? "ensino" : "estudo")}">← ${e(course ? t.backTeaching : t.backStudy)}</a>
          <p class="notice">${e(t.originalLanguage)}</p>
          <div class="lesson-layout">
            <aside id="lesson-toc" class="lesson-toc">
              <strong>${e(t.contents)}</strong>
            </aside>
            <div class="lesson-body" lang="pt-BR">
              ${LESSONS[page + ".html"] || ""}
            </div>
          </div>
        </div>
      `
    );
  }
  function header() {
    const t = T();
    let active = page;
    if (["artigos"].includes(page)) active = "pesquisa";
    if (SITE.courses.some((c) => c.id === page)) active = "ensino";
    if (["pagcod", "grafdesmos"].includes(page)) active = "estudo";
    return html`
      <div class="wrap header-inner">
        <a class="brand" href="${link("index")}">
          <span class="monogram" aria-hidden="true">FL</span>${e(SITE.name)}
        </a>
        <nav id="main-nav" class="main-nav" aria-label="${language === "pt" ? "Navegação principal" : "Main navigation"}">
          ${routes
            .map(
              (r, i) => html`
                <a href="${link(r)}" ${active === r ? 'aria-current="page"' : ""}>${e(t.nav[i])}</a>
              `,
            )
            .join("")}
        </nav>
        <button id="language-toggle" class="language-button" type="button" aria-label="${e(t.language)}">
          ${language === "pt" ? "<strong>PT</strong> / EN" : "PT / <strong>EN</strong>"}
        </button>
        <button id="menu-toggle" class="menu-button" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="${e(t.menu)}">
          ☰
        </button>
      </div>
    `;
  }
  function footer() {
    const t = T();
    return html`
      <div class="wrap footer-inner">
        <div>
          <strong>${e(SITE.name)}</strong>${e(t.role)} · ${e(SITE.institution)}
        </div>
        <div class="footer-links">
          <a href="mailto:${e(SITE.email)}">${e(SITE.email)}</a>
          ${external(SITE.profiles[1].url, "ORCID", "")}
        </div>
        <span>© ${new Date().getFullYear()} ${e(SITE.name)}<br>${e(t.rights)}</span>
      </div>
    `;
  }
  const fold = (value) =>
    String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  function filterResults() {
    const t = T(),
      query = fold(document.getElementById("search").value),
      category = document.getElementById("filter").value;
    let values = [];
    if (page === "artigos")
      values = [...PUBLICATIONS]
        .sort((a, b) => b.year - a.year)
        .filter(
          (p) =>
            (category === "all" || p.type === category) &&
            fold([p.title, p.authors, p.venue, p.year].join(" ")).includes(query),
        );
    else
      values = MATERIALS.filter(
        (p) =>
          (category === "all" || p.category === category) && fold(text(p.title)).includes(query),
      );
    document.getElementById("results").innerHTML =
      page === "artigos"
        ? values.map(publicationCard).join("")
        : values
            .map(
              (p) =>
                html`
                  <a class="resource-row" href="${escape(text(p.url))}" ${/^https?:/.test(text(p.url)) ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                    <span>${e(p.title)}</span>
                    <span class="tag">${e(t.studyCategories[p.category])} ↗</span>
                  </a>
                `,
            )
            .join("");
    document.getElementById("empty").hidden = values.length > 0;
    document.getElementById("result-count").textContent =
      `${values.length} ${language === "pt" ? "resultado(s)" : "result(s)"}`;
  }
  function render() {
    const t = T();
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.getElementById("header").innerHTML = header();
    document.getElementById("footer").innerHTML = footer();
    const views = {
      index: home,
      sobre: about,
      pesquisa: research,
      artigos: publications,
      ensino: teaching,
      estudo: study,
      contato: contact,
    };
    document.getElementById("main").innerHTML = (views[page] || lesson)();
    document.getElementById("skip").textContent =
      language === "pt" ? "Pular para o conteúdo" : "Skip to content";
    const title = routes.includes(page)
      ? t.nav[routes.indexOf(page)]
      : page === "artigos"
        ? t.pubs
        : SITE.courses.find((c) => c.id === page)?.title || extraTitles[page];
    document.title = `${text(title)} · ${SITE.name}`;
    document.querySelector('meta[name="description"]').content =
      page === "index" ? t.intro : `${text(title)} — ${SITE.name}, ${t.role}.`;
    document.getElementById("language-toggle").addEventListener("click", () => {
      language = language === "pt" ? "en" : "pt";
      try {
        localStorage.setItem("felipe-longo-language", language);
      } catch {}
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      try {
        history.replaceState(null, "", url);
      } catch {}
      render();
      document.getElementById("language-toggle").focus();
    });
    const menu = document.getElementById("menu-toggle"),
      nav = document.getElementById("main-nav");
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? t.closeMenu : t.menu);
      menu.textContent = open ? "×" : "☰";
    });
    nav.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", t.menu);
        menu.textContent = "☰";
        menu.focus();
      }
    });
    if (page === "artigos" || page === "estudo") {
      filterResults();
      document.getElementById("search").addEventListener("input", filterResults);
      document.getElementById("filter").addEventListener("change", filterResults);
    }
    if (page === "contato")
      document.getElementById("copy-email").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(SITE.email);
          document.getElementById("copy-status").textContent = t.copied;
        } catch {
          document.getElementById("copy-status").textContent = t.copyFailed;
        }
      });
    if (LESSONS[page + ".html"]) {
      const headings = document.querySelectorAll(".lesson-body h4");
      headings.forEach((h, i) => {
        h.id = `lesson-heading-${i}`;
        const a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        document.getElementById("lesson-toc").append(a);
      });
      if (!headings.length) {
        // sem subtítulos: esconde o índice e deixa o texto ocupar toda a largura
        document.getElementById("lesson-toc").hidden = true;
        document.querySelector(".lesson-layout").classList.add("no-toc");
      }
      listaArquivos();
      if (window.MathJax?.typesetPromise) {
        MathJax.typesetPromise().catch(() => {});
      } else if (
        document.querySelector(".lesson-body").textContent.includes("\\[") &&
        !document.getElementById("mathjax")
      ) {
        window.MathJax = { tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]] } };
        const script = document.createElement("script");
        script.id = "mathjax";
        script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
        script.async = true;
        document.head.append(script);
      }
    }
    // Preserve the selected language for classroom and study links imported from the original site.
    document.querySelectorAll("main a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (/^[\w-]+\.html(?:[?#].*)?$/.test(href)) {
        const url = new URL(href, location.href);
        url.searchParams.set("lang", language);
        a.setAttribute("href", url.pathname.split("/").pop() + url.search + url.hash);
      }
    });
    document.querySelectorAll(".publication-image img").forEach((img) =>
      img.addEventListener("error", () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = "true";
        img.src = "site/images/article-1.svg";
      }),
    );
  }
  render();
})();

// Lista automática dos arquivos de uma pasta da disciplina.
// <div class="file-list auto-files" data-dir="assets/ga" data-ignore="a.pdf,b.png">…lista de reserva…</div>
// No GitHub Pages, consulta a API do GitHub e mostra todos os arquivos da pasta (sem subpastas);
// basta colocar um arquivo na pasta e publicar para ele aparecer. Se a consulta falhar
// (sem internet, limite da API ou site rodando localmente), fica a lista de reserva escrita na página.
function listaArquivos() {
  const host = location.hostname;
  if (!host.endsWith(".github.io")) return;
  const repo = `${host.split(".")[0]}/${host}`;
  const escapa = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  document.querySelectorAll(".auto-files[data-dir]").forEach(async (box) => {
    const dir = box.dataset.dir.replace(/\/+$/, "");
    const ignora = (box.dataset.ignore || "").split(",").map((x) => x.trim()).filter(Boolean);
    const chave = "arquivos:" + dir;
    let itens = null;
    try {
      const cache = JSON.parse(sessionStorage.getItem(chave) || "null");
      if (cache && Date.now() - cache.t < 10 * 60 * 1000) itens = cache.itens;
    } catch {}
    if (!itens) {
      try {
        const r = await fetch(`https://api.github.com/repos/${repo}/contents/${dir.split("/").map(encodeURIComponent).join("/")}`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!r.ok) return;
        itens = (await r.json()).filter((f) => f.type === "file").map((f) => f.name);
        try {
          sessionStorage.setItem(chave, JSON.stringify({ t: Date.now(), itens }));
        } catch {}
      } catch {
        return;
      }
    }
    itens = itens.filter((n) => !n.startsWith(".") && !ignora.includes(n)).sort((a, b) => a.localeCompare(b, "pt", { numeric: true, sensitivity: "base" }));
    if (!itens.length) return;
    box.innerHTML = itens
      .map((n) => {
        const ext = (n.match(/\.([^.]+)$/) || ["", ""])[1].toUpperCase();
        const nome = n.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const href = dir + "/" + encodeURIComponent(n);
        return `<a class="resource-row" href="${href}" target="_blank" rel="noopener noreferrer"><span>${escapa(nome)}</span><span class="tag">${escapa(ext || "ARQ")} ↗</span></a>`;
      })
      .join("");
  });
}
