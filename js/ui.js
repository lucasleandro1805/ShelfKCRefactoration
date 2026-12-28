/*
 * Shelf V2 — helpers de UI do protótipo (equivalentes aos componentes Compose do design system).
 * Tudo é HTML gerado por funções puras: (dados) -> string.
 */
(function () {
  const ic = (name, cls = "") => `<span class="icon ${cls}" aria-hidden="true">${name}</span>`;

  const BRANDS = {
    pricefy: { name: "Pricefy", logo: "assets/brand/ic_logo_pricefy_horizontal.svg", mark: "assets/brand/ic_logo_pricefy.svg" },
    // Provisório: não há logo do Shelf no projeto (o flavor shelf do app real usa os ícones do Pricefy).
    shelf: { name: "Shelf", logo: "assets/brand/shelf_logo_provisorio.svg", mark: "assets/brand/shelf_marca_provisoria.svg" },
  };

  // Destinos principais (barra inferior em compacto, rail em médio/expandido)
  const NAV = [
    { id: "atividades", label: "Atividades", icon: "task_alt", badge: 4 },
    { id: "cartazes", label: "Cartazes", icon: "request_quote" },
    { id: "etiquetas", label: "Etiquetas", icon: "sell" },
    { id: "esl", label: "ESL", full: "Etiquetas eletrônicas", icon: "tablet_android" },
    { id: "mais", label: "Mais", icon: "apps" },
  ];

  function brandMark(ctx) {
    const b = BRANDS[ctx.brand] || BRANDS.pricefy;
    return `<img src="${b.mark}" alt="" style="width:28px;height:28px">`;
  }
  // Logo horizontal da marca (abertura do onboarding, cabeçalhos)
  function brandLogo(ctx, h = 28) {
    const b = BRANDS[ctx.brand] || BRANDS.pricefy;
    // Shelf provisório: texto na cor primária do tema, para funcionar no claro e no escuro
    if (ctx.brand === "shelf") return `<span role="img" aria-label="Shelf" style="font:700 ${Math.round(h * 0.9)}px/${h}px var(--font);letter-spacing:-0.5px;color:var(--primary)">Shelf</span>`;
    return `<img src="${b.logo}" alt="${b.name}" style="height:${h}px">`;
  }
  // Símbolo grande da marca (abertura)
  function brandSymbol(ctx, w = 88) {
    const b = BRANDS[ctx.brand] || BRANDS.pricefy;
    return `<img src="${b.mark}" alt="" style="width:${w}px">`;
  }

  function storeSwitcher(ctx) {
    return `<button class="store-chip" data-go="loja" aria-label="Trocar loja">
      ${ic("storefront", "s18")}<span class="name">${ctx.store}</span>${ic("expand_more", "s18")}</button>`;
  }

  function printerAction(ctx) {
    const st = ctx.printer;
    const map = {
      ok: ["ok", "print", "ZQ520 · pronta"],
      warn: ["warn", "print", "ZQ520 · sem papel"],
      off: ["off", "print_disabled", "Conectar impressora"],
    };
    const [cls, icon, label] = map[st] || map.off;
    return `<button class="printer-action ${cls}" data-go="impressoras" aria-label="${label}">
      ${ic(icon, "s20")}<span class="dot"></span><span class="label">${label}</span></button>`;
  }

  /** ShelfTopBar. kind: "home" (marca + loja) | "detail" (voltar + título) */
  function topBar(ctx, o = {}) {
    const actions = [];
    if (o.printer) actions.push(printerAction(ctx));
    (o.actions || []).forEach((a) =>
      actions.push(`<button class="icon-btn" ${a.go ? `data-go="${a.go}"` : ""} aria-label="${a.label}">${ic(a.icon)}</button>`)
    );
    if (o.kind === "home") {
      actions.push(`<button class="icon-btn" data-go="perfil" aria-label="Perfil"><span class="avatar">MS</span></button>`);
      return `<header class="top-app-bar">
        <div class="titles">
          <div class="title">${o.title}</div>
          ${storeSwitcher(ctx)}
        </div>
        <div class="actions">${actions.join("")}</div>
      </header>`;
    }
    return `<header class="top-app-bar has-nav">
      <button class="icon-btn" data-go="back" data-fallback="${o.back || ""}" aria-label="Voltar">${ic("arrow_back")}</button>
      <div class="titles"><div class="title">${o.title}</div>${o.subtitle ? `<div class="subtitle">${o.subtitle}</div>` : ""}</div>
      <div class="actions">${actions.join("")}</div>
    </header>`;
  }

  function navBar(active) {
    return `<nav class="nav-bar" aria-label="Navegação principal">${NAV.map(
      (n) => `<button class="nav-item ${n.id === active ? "active" : ""}" data-go="${n.id}">
        <span class="pill">${ic(n.icon)}${n.badge ? `<span class="badge">${n.badge}</span>` : ""}</span>
        <span class="lbl">${n.label}</span></button>`
    ).join("")}</nav>`;
  }

  function navRail(ctx, active, fab) {
    return `<nav class="nav-rail" aria-label="Navegação principal">
      <div class="rail-logo">${brandMark(ctx)}</div>
      ${fab ? `<button class="fab square rail-fab" style="position:static" data-go="${fab.go || ""}" aria-label="${fab.label}">${ic(fab.icon || "add")}</button>` : ""}
      ${NAV.map(
        (n) => `<button class="nav-item ${n.id === active ? "active" : ""}" data-go="${n.id}">
          <span class="pill">${ic(n.icon)}${n.badge ? `<span class="badge">${n.badge}</span>` : ""}</span>
          <span class="lbl">${n.full ? n.label : n.label}</span></button>`
      ).join("")}
    </nav>`;
  }

  /** ShelfAppScaffold: top bar + conteúdo + navegação adaptativa + FAB + banner offline */
  function scaffold(ctx, o) {
    const offlineBanner = ctx.state === "offline" && o.cached !== false
      ? `<div class="offline-banner" role="status">${ic("cloud_off")}<span class="grow">Sem internet. Mostrando dados salvos.</span><button>Tentar</button></div>`
      : "";
    const fab = o.fab
      ? `<button class="fab ${o.fab.primary ? "primary" : ""} ${o.nav ? "in-rail" : ""}" data-go="${o.fab.go || ""}" ${ctx.state === "offline" && o.fab.needsNet ? "disabled" : ""} aria-label="${o.fab.label}">${ic(o.fab.icon || "add")}<span class="fab-label">${o.fab.label}</span></button>`
      : "";
    return `<div class="app ${o.nav ? "" : "no-nav"}">
      ${o.top}
      ${o.nav ? navRail(ctx, o.nav, o.fab && { ...o.fab, label: o.fab.label }) : ""}
      <main class="main">${offlineBanner}${o.body}${o.overlay || ""}</main>${fab}
      ${o.nav ? navBar(o.nav) : ""}
    </div>`;
  }

  // ---------- Estados padrão ----------
  function offlineState(o = {}) {
    return `<div class="state offline fill" role="status">
      <div class="art">${ic("wifi_off")}<span class="sub">${ic("close", "s20")}</span></div>
      <div class="h">Você está sem internet</div>
      <div class="p">${o.text || "Confira o Wi-Fi ou os dados móveis do aparelho. Assim que a conexão voltar, a tela atualiza sozinha."}</div>
      <div class="acts"><button class="btn filled">${ic("refresh")}Tentar de novo</button></div>
      <div class="auto"><span class="spinner" style="width:14px;height:14px;border-width:2px"></span>Tentando reconectar…</div>
    </div>`;
  }
  function errorState(o = {}) {
    return `<div class="state error fill" role="alert">
      <div class="art">${ic(o.icon || "cloud_alert")}</div>
      <div class="h">${o.title || "Não foi possível carregar"}</div>
      <div class="p">${o.text || "O servidor demorou para responder. Seus dados estão seguros; tente de novo em instantes."}</div>
      <div class="acts"><button class="btn filled">${ic("refresh")}Tentar de novo</button><button class="btn text">Detalhes</button></div>
    </div>`;
  }
  function emptyState(o = {}) {
    return `<div class="state empty ${o.fill === false ? "" : "fill"}">
      <div class="art">${ic(o.icon || "inbox")}</div>
      <div class="h">${o.title}</div>
      <div class="p">${o.text}</div>
      ${o.action ? `<div class="acts"><button class="btn tonal" data-go="${o.go || ""}"${o.go ? "" : ` data-toast="${o.toast || (/tentar/i.test(o.action) ? "Carregando de novo…" : o.action)}"`}>${ic(o.actionIcon || "add")}${o.action}</button></div>` : ""}
    </div>`;
  }
  function skeleton(kind = "cards") {
    if (kind === "list")
      return `<div class="content">${Array.from({ length: 6 }, () => `<div class="sk row"></div>`).join("")}</div>`;
    return `<div class="content"><div class="sk line" style="width:40%"></div><div class="grid-2"><div class="sk card"></div><div class="sk card"></div></div>
      <div class="sk line" style="width:30%;margin-top:8px"></div><div class="sk row"></div><div class="sk row"></div></div>`;
  }
  /** Retorna o corpo conforme o estado selecionado no topo do protótipo. */
  function byState(ctx, body, o = {}) {
    switch (ctx.state) {
      case "carregando": return skeleton(o.loading);
      case "vazio": return o.empty ? o.empty : body;
      case "erro": return errorState(o.error);
      case "offline": return o.offlineCached ? body : offlineState();
      default: return body;
    }
  }

  function sectionHead(t1, t2, action) {
    return `<div class="section-head"><div class="h"><div class="h1">${t1}</div>${t2 ? `<div class="h2">${t2}</div>` : ""}</div>${action || ""}</div>`;
  }
  function metricCard(o) {
    return `<button class="card metric" data-go="${o.go || ""}"${o.goState ? ` data-go-state="${o.goState}"` : ""}>
      <div class="value">${o.value}</div><div class="tile ${o.tone || "tertiary"}">${ic(o.icon)}</div>
      <div class="label">${o.label}</div><div class="desc">${o.desc}</div></button>`;
  }
  function listItem(o) {
    const tag = o.go !== undefined || o.action ? "button" : "div";
    return `<${tag} class="list-item ${o.selected ? "selected" : ""}" ${o.go !== undefined ? `data-go="${o.go}"` : ""}${o.toast ? ` data-toast="${o.toast}"` : ""}${o.action ? ` data-action="${o.action}"` : ""}>
      ${o.tile ? `<span class="tile sm ${o.tone || ""}">${ic(o.tile)}</span>` : o.icon ? `<span class="lead">${ic(o.icon)}</span>` : ""}
      <span class="txt"><span class="t1">${o.t1}</span>${o.t2 ? `<span class="t2">${o.t2}</span>` : ""}${o.t3 ? `<span class="t3">${o.t3}</span>` : ""}</span>
      ${o.trail !== undefined ? `<span class="trail ${o.accent ? "accent" : ""}">${o.trail}</span>` : o.go !== undefined || o.action ? `<span class="trail">${ic("chevron_right")}</span>` : ""}
    </${tag}>`;
  }

  window.UI = { ic, BRANDS, NAV, topBar, navBar, navRail, scaffold, offlineState, errorState, emptyState, skeleton, byState, sectionHead, metricCard, listItem, printerAction, brandMark, brandLogo, brandSymbol };
})();
