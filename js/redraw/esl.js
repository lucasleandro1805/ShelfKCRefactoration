/*
 * Telas redesenhadas: Etiquetas eletrônicas (ESL) e Pratos (ver js/redraw/_api.js).
 * Fontes: v1/app/src/main/res/layout (fragment_electronic_tags, fragment_associate_electronic*, activity_*_association,
 * mlkit_*_component, activity_association_explorer, activity_errors, fragment_pending_association_page,
 * fragment_associate_plates, activity_plate_search…) e o código em view/menus/associateEletronicTags e associatePlates.
 * As Activities legadas usam a mesma toolbar clara (colorPrimary200 #F4FBF8) no v1 e no v2 atual; no v2 atual o quadro
 * é o mesmo das telas vizinhas já desenhadas (V2A_SHELL.page + tb "light"), no v1 é um quadro próprio igual.
 */
(function () {
  const M = window.MOCK;
  const { shell, ic, drawer } = window.V1_SHELL;
  const SH = () => window.V2A_SHELL;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = (ver) => (ver === "v1" ? M.currentStore.name : M.stores[0].name);

  /* ---------- dados fictícios ---------- */
  const P = [
    { name: "ARROZ TIO JOÃO TIPO 1 5KG", tag: "ARROZ T.JOAO T1 5KG", code: "102938", gtin: "7896006716112", subs: "7896006716129" },
    { name: "FEIJÃO CARIOCA KICALDO 1KG", tag: "FEIJAO CAR KICALDO 1KG", code: "300114", gtin: "7896116900029" },
    { name: "CAFÉ PILÃO TRADICIONAL 500G", tag: "CAFE PILAO TRAD 500G", code: "410022", gtin: "7896089011983" },
    { name: "LEITE INTEGRAL ITALAC 1L", tag: "LEITE INT ITALAC 1L", code: "512300", gtin: "" },
  ];
  const FAM = [
    { name: "ARROZ TIPO 1 5KG", code: "F-1020", n: 4 },
    { name: "ARROZ BRANCO", code: "F-1033", n: 12 },
  ];
  const MACS = ["AC233F00A1B2", "AC233F00A1C7", "AC233F00B4E1", "AC233F00C902"];
  const PLATES = [
    { name: "PRATO FEITO FRANGO GRELHADO", code: "9001", id: "15" },
    { name: "FEIJOADA COMPLETA", code: "9002", id: "16" },
    { name: "LASANHA À BOLONHESA", code: "9003", id: "17" },
  ];
  const codeLine = (p) => `${p.code} | ${p.gtin || "Sem Gtin"}`;

  /* ---------- sobreposições (toast, snackbar, progresso, PopupDialog, menu) ---------- */
  const ov = (html, o) => html.replace(/(<\/div>\s*)$/, `${o}$1`);
  const toast = (t) => `<div class="esl-ov esl-pass"><div class="esl-toast">${esc(t)}</div></div>`;
  const snack = (t) => `<div class="esl-ov esl-pass"><div class="esl-snack">${esc(t)}</div></div>`;
  const loading = (t = "Carregando") => `<div class="esl-ov"><div class="esl-scrim"></div><div class="esl-prog"><span class="esl-spin"></span>${esc(t)}</div></div>`;
  // PopupDialog (priceComponents): ícone do tema, título centralizado em negrito, mensagem e botões
  const THEME = { warn: ["warning", "#F2B705"], error: ["cancel", "#E84B4F"], details: ["info", "#0B877D"], confirm: ["help", "#0B877D"] };
  const popup = (kind, title, msg, btns) => {
    const [i, c] = THEME[kind];
    const bt = btns.map((b) => b.text
      ? `<button class="esl-pt" data-go="${b.go || "back"}"${b.toast ? ` data-toast="${esc(b.toast)}"` : ""}>${esc(b.label)}</button>`
      : `<button class="esl-pb" style="background:${b.color || "#0B877D"}" data-go="${b.go || "back"}"${b.toast ? ` data-toast="${esc(b.toast)}"` : ""}>${esc(b.label)}</button>`).join("");
    return `<div class="esl-ov"><div class="esl-scrim"></div><div class="esl-pop${kind === "details" ? " left" : ""}" role="dialog">
      ${kind === "details" ? "" : `<span class="icon esl-pi" style="color:${c}">${i}</span>`}<h3>${esc(title)}</h3><p>${esc(msg).replace(/\n/g, "<br>")}</p>
      <div class="esl-pbt${kind === "details" ? " end" : ""}">${bt}</div></div></div>`;
  };
  const verificar = (title, msg, back) => popup("warn", title, msg, [{ label: "Verificar", go: back }]);
  const ops = (back) => popup("warn", "Ops", "Não foi possível iniciar a sessão de associação. Verifique sua conexão e tente novamente.", [{ label: "Verificar", go: back }]);
  const oops = (back) => popup("error", "Oops!", "Não foi possível carregar os dados. Tente novamente em instantes.", [{ label: "OK", go: back }]);

  /* ---------- quadros ---------- */
  // Activity legada com Toolbar colorPrimary200
  const act = (ver, title, body, o = {}) => ver === "v1"
    ? `<div class="v1 esl-act"><div class="esl-tb"><button data-go="${o.back || "back"}" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">${title}</div>${o.right || ""}</div>${o.top || ""}<div class="body esl-bd ${o.cls || ""}">${body}</div>${o.foot || ""}${o.overlay || ""}</div>`
    : SH().page(SH().tb(title, { tone: "light", right: o.right, back: o.back }) + (o.top || ""), body, { cls: `esl-bd ${o.cls || ""}`, foot: o.foot, overlay: o.overlay });
  const footer = (ver) => `<div class="esl-foot">Você está acessando: ${store(ver)}</div>`;

  // Fragments do DashboardActivity (v1): toolbar teal com botão de menu e abas Principal/Erros
  const parentTabs = (ver, on, ids) => `<div class="${ver === "v1" ? "tabs1 esl-tabs1" : "esl-tabsW"}">${[["Principal", ids[0]], ["Erros", ids[1]]].map(([t, go], i) => `<button class="${i === on ? "on" : ""}" data-go="${go}">${t}</button>`).join("")}</div>`;
  const eslParent = (ver, on, body, o = {}) => shell("Associar Etiqueta Eletrônica", `<div class="esl-pt-wrap">${parentTabs(ver, on, ["eslAssociarPrincipal", "eslAssociarErros"])}<div class="esl-pt-body">${body}</div></div>`,
    { actions: `<button data-toast="Menu: Desassociar" aria-label="Mais opções" class="esl-more">${ic("more_vert")}</button>`, overlay: o.overlay });
  const platesParent = (ver, ctx, on, body, o = {}) => ver === "v1"
    ? shell("Associar Pratos", `<div class="esl-pt-wrap">${parentTabs(ver, on, ["pratosPrincipal", "pratosErros"])}<div class="esl-pt-body">${body}</div></div>`, { overlay: o.overlay })
    : SH().tabShell(ctx, "", `<div class="esl-pt-body esl-white">${body}</div>`, { tabs: parentTabs(ver, on, ["pratosPrincipal", "pratosErros"]), flush: true, overlay: o.overlay });

  /* ---------- leitor (MLKitScannerActivity + componente inferior) ---------- */
  const camTop = (o = {}) => `<div class="esl-cam"><div class="top"><button data-go="${o.back || "back"}" aria-label="Voltar">${ic("arrow_back")}</button><span class="sp"></span>${o.search ? `<button data-go="${o.search}" aria-label="Buscar">${ic("search")}</button>` : ""}<button data-toast="Lanterna" aria-label="Lanterna">${ic("flashlight_on")}</button></div>
    ${o.hint ? `<div class="hint">Aponte a câmera para o código de barras</div>` : ""}<div class="zm"><button class="on" data-toast="Zoom 1x">1x</button><button data-toast="Zoom 2x">2</button><button data-toast="Zoom 3x">3</button></div></div>`;
  const scan = (ver, panel, o = {}) => `<div class="${ver} esl-scanroot"><div class="esl-scan${panel ? "" : " full"}">${camTop(o)}${panel ? `<div class="esl-pnl">${panel}</div>` : ""}</div>${o.overlay || ""}</div>`;
  // leitor genérico (GenericMLBarcodeReader) sem painel: toque na imagem simula a leitura
  const generic = (ver, o) => `<div class="${ver} esl-scanroot"><div class="esl-scan full">${camTop({ ...o, hint: true })}<button class="esl-sim" data-go="${o.read}" data-toast="${esc(o.toast)}">Toque para simular a leitura</button></div>${o.overlay || ""}</div>`;
  const warn = (t, blue) => `<div class="esl-warn${blue ? " blue" : ""}">${ic(blue ? "info" : "warning")}<span>${t}</span></div>`;
  const pnlH = (t) => `<div class="esl-ph">${t}</div>`;
  const pc = (i, t, s, mode = "") => `<div class="esl-pc ${mode}">${ic(i)}<b>${t}</b><small>${s}</small></div>`;
  const PROD_CARD = (mode) => pc("water_bottle", "Produto", "Escaneie o código de barras", mode);
  const FAM_CARD = (mode) => pc("inventory_2", "Família", "Escaneie o código de barras", mode);
  const ESL_CARD = (mode) => pc("subtitles", "Etiqueta", "Escaneie o código da etiqueta", mode);
  const selCard = (title, name, code, x) => `<div class="esl-sel">${x ? `<button class="x" data-go="${x}" aria-label="Limpar">${ic("close")}</button>` : ""}<small>${title}</small><b>${name}</b><span>${code}</span></div>`;
  const stack = (title, sub, go) => `<button class="esl-stack" data-go="${go}"><span class="ib">${ic("format_list_numbered")}</span><span class="m"><b>${title}</b><small>${sub}</small></span>${ic("play_arrow")}</button>`;
  const finish = (go, toastTxt) => `<button class="esl-fin" data-go="${go}"${toastTxt ? ` data-toast="${esc(toastTxt)}"` : ""}>Finalizar</button>`;

  /* ---------- passos de associação (fragment_associate_electronic / activity_typed_*) ---------- */
  const prodItem = (p, o = {}) => `<div class="esl-item">${o.noIcon ? "" : `<span class="ph">${ic("image")}</span>`}<div class="m"><b>${o.title || p.name}</b><span>${o.desc != null ? o.desc : codeLine(p)}</span>${o.subs ? `<span>GTINs: ${o.subs}</span>` : ""}</div></div>`;
  const steps = (o) => `
    ${o.gateway ? `<div class="esl-gw">${ic("warning")}<span>${o.gateway}</span></div>` : ""}
    <div class="esl-follow">Siga os passos abaixo:</div>
    <div class="esl-steps">
      <div class="st"><span class="n">1</span><span class="ln"></span></div>
      <div class="sc"><b>${o.s1}</b><small>${o.s1d}</small>
        ${o.selected ? `${o.selected}<button class="esl-clear" data-go="${o.clearGo}">${o.clearTxt}</button>`
          : o.input ? `<div class="esl-tf"><span class="lbl">${o.input}</span><input aria-label="${o.input}">${o.cam1 ? `<button data-go="${o.cam1}" aria-label="Câmera">${ic("photo_camera")}</button>` : ""}</div>`
          : `<div class="esl-pick"><button class="b" data-go="${o.pickGo}">${o.pick}</button>${o.cam1 ? `<button class="c" data-go="${o.cam1}" aria-label="Câmera">${ic("photo_camera")}</button>` : ""}</div>`}
      </div>
      <div class="st"><span class="n">2</span></div>
      <div class="sc"><b>Identifique a etiqueta eletrônica.</b><small>Bipe ou digite o código da etiqueta eletrônica.</small>
        <div class="esl-tf${o.enabled ? "" : " dis"}${o.focus ? " focus" : ""}"><span class="lbl">Etiqueta eletrônica</span><input aria-label="Etiqueta eletrônica" value="${o.tag || ""}"${o.enabled ? "" : " disabled"}>${o.enabled ? `<button data-go="${o.cam2}" aria-label="Ler etiqueta">${ic("photo_camera")}</button>` : `<span class="cam">${ic("photo_camera")}</span>`}</div>
      </div>
    </div>`;
  const assocBtn = (on, go, t) => `<button class="esl-assoc${on ? "" : " dis"}" ${on ? `data-go="${go}" data-toast="${esc(t)}"` : `data-toast="Preencha o código da etiqueta"`}>Associar</button>`;

  /* ---------- registro ---------- */
  // S: { estado: (ctx) => html } — a ordem das chaves é a ordem do seletor (a 1ª é a padrão)
  const def = (ver, meta, S) => window.REDRAW.add(ver, { ...meta, states: Object.keys(S), render: (ctx) => (S[ctx.state] || S[Object.keys(S)[0]])(ctx) });
  const both = (meta, mk) => ["v1", "v2a"].forEach((ver) => def(ver, typeof meta === "function" ? meta(ver) : meta, mk(ver)));
  const drawOf = (ver, id, ctx, state) => { const s = window.REG[ver].find((x) => x.id === id); return s ? (s._orig || s.render)({ ...ctx, state: state || (s.implStates || s.states || ["conteudo"])[0] }) : ""; };
  const C = "view/menus/associateEletronicTags/";
  const GE = "Etiquetas eletrônicas";

  /* ======================= Etiquetas Eletrônicas (menu, v1) ======================= */
  const eslHome = (o = {}) => shell("Etiquetas Eletrônicas", `<div class="esl-home">
      ${o.pend ? `<div class="esl-pend"><div class="m"><b>7 pendências</b><span>Associar/Desassociar</span></div><button data-go="eslPendencias">Ver</button></div>` : ""}
      ${o.multi ? `<button class="esl-big full" data-go="leitorEslMulti">${ic("link")}<b>Multiassociação</b><span>Associe diversos produtos<br>a uma única etiqueta.</span></button>` : ""}
      <div class="esl-sec">Ações</div>
      <div class="esl-hs"><button class="esl-big" data-go="eslModo">${ic("link")}<b>Associar</b><span>Associe as etiquetas com<br>os produtos desejados.</span></button>
        <button class="esl-big" data-go="leitorEslDesassociar">${ic("link_off")}<b>Desassociar</b><span>Desassocie as etiquetas<br>dos produtos.</span></button></div>
      <div class="esl-sec">Análise</div>
      <button class="esl-row" data-go="eslDashboard">${ic("bar_chart")}<span class="m"><b>Dashboard</b><span>Resumo dos dados em tempo real.</span></span></button>
      <button class="esl-row" data-go="eslHistorico">${ic("checklist")}<span class="m"><b>Histórico</b><span>Histórico detalhado das ações</span></span></button>
    </div>`, { overlay: o.overlay });
  def("v1", { id: "esl", group: "Menu lateral", title: "Etiquetas Eletrônicas", cls: C + "ElectronicTagsFragment (fragment_electronic_tags.xml)",
    notes: ["Card de pendências fica oculto até a 1ª resposta do polling (1 s); card Multiassociação depende do parâmetro PERMITEMULTIASSOCICAOSHELF."] }, {
    conteudo: () => eslHome(),
    menuPermissao: (ctx) => ov(eslHome(), drawer({ ...ctx, from: "esl" })),
    comPendencias: () => eslHome({ pend: true }),
    semPendencias: () => eslHome(),
    multiAssociacao: () => eslHome({ multi: true }),
    semMultiAssociacao: () => eslHome(),
    snackbarDesassociacao: () => eslHome({ overlay: snack("Desassociação finalizada.") }),
  });
  const homeOf = (ver, ctx, o = {}) => ver === "v1" ? eslHome(o) : ov(drawOf("v2a", "esl", ctx), o.overlay || "");

  /* ======================= Associar Etiqueta Eletrônica (fluxo antigo) ======================= */
  const principal = (ver, o = {}) => `<div class="esl-form">${steps({
    gateway: o.gateway && "Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.",
    s1: "Busque o produto.", s1d: "Bipe ou digite o produto que estará na etiqueta.",
    pick: "Produto", pickGo: "buscaProduto", cam1: "eslAssociarPrincipal",
    selected: o.sel && prodItem(P[0]), clearGo: "eslAssociarPrincipal", clearTxt: "Limpar produto",
    enabled: o.sel, tag: o.tag, cam2: "eslAssociarPrincipal",
  }).replace('data-go="eslAssociarPrincipal" aria-label="Câmera"', 'data-go="eslAssociarPrincipal" data-toast="Abre o leitor de produto" aria-label="Câmera"').replace('data-go="eslAssociarPrincipal" aria-label="Ler etiqueta"', 'data-go="eslAssociarPrincipal" data-toast="Abre o leitor de etiqueta" aria-label="Ler etiqueta"')}
    <div class="esl-grow"></div>${assocBtn(o.sel && o.tag, "eslAssociarPrincipal", "Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.")}${footer(ver)}</div>`;
  const principalScr = (ver, o = {}) => eslParent(ver, 0, principal(ver, o), o);
  const eslMenu = `<div class="esl-ov"><div class="esl-scrim clear" data-go="eslAssociar"></div><div class="esl-menu"><button data-go="leitorEslDesassociar">Desassociar</button></div></div>`;
  both((ver) => ({ id: "eslAssociar", group: ver === "v1" ? "Menu lateral" : GE, title: "Associar Etiqueta Eletrônica", cls: C + "AssociateElectronicTagsFragmentParent (fragment_associate_electronic_parent.xml)",
    notes: ver === "v2a" ? ["Herdada do v1 e sem caminho no v2 atual (o menu só abre a tela nova de Etiquetas eletrônicas)."] : ["Toolbar com botão ⋮ (DashboardMenuButtonHandler) que abre o PopupMenu \"Desassociar\"."] }), (ver) => ({
    conteudo: () => principalScr(ver),
    menuPermissao: (ctx) => ver === "v1" ? ov(principalScr(ver), drawer({ ...ctx, from: "eslAssociar" })) : principalScr(ver),
    popupDesassociar: () => principalScr(ver, { overlay: eslMenu }),
    snackbarDesassociacao: () => principalScr(ver, { overlay: snack("Desassociação finalizada.") }),
  }));
  both({ id: "eslAssociarPrincipal", group: GE, title: "Associar ESL · Principal (antigo)", cls: C + "AssociateElectronicTagsFragment (fragment_associate_electronic.xml)" }, (ver) => {
    const sel = { sel: true }, typed = { sel: true, tag: MACS[0] };
    return {
      conteudo: () => principalScr(ver),
      gatewayOffline: () => principalScr(ver, { gateway: true }),
      produtoSelecionado: () => principalScr(ver, sel),
      botaoAssociarHabilitado: () => principalScr(ver, typed),
      leitorProduto: () => generic(ver, { search: "buscaProduto", read: "buscaProduto", toast: "Código lido: " + P[0].gtin }),
      leitorEtiqueta: () => generic(ver, { read: "eslAssociarPrincipal", toast: "Etiqueta lida: " + MACS[0] }),
      associando: () => principalScr(ver, { ...typed, overlay: loading("Associando produto a etiqueta eletrônica.") }),
      sucesso: () => principalScr(ver, { overlay: toast("Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.") }),
      dialogProdutoNaoEncontrado: () => principalScr(ver, { ...typed, overlay: verificar("Verificar código do produto.", "Não encontramos o produto. Confira se o código buscado está correto.", "eslAssociarPrincipal") }),
      dialogEtiquetaNaoEncontrada: () => principalScr(ver, { ...typed, overlay: verificar("Verificar código da etiqueta eletrônica", "Não encontramos a etiqueta eletrônica. Confira se o código identificado está correto.", "eslAssociarPrincipal") }),
      dialogErroGenerico: () => principalScr(ver, { ...typed, overlay: verificar("Desculpe", "Algo deu errado, tente novamente em instantes.", "eslAssociarPrincipal") }),
      dialogErroSessao: () => principalScr(ver, { ...typed, overlay: loading("Associando produto a etiqueta eletrônica.") + ops("eslAssociarPrincipal") }),
      falhaRede: () => principalScr(ver, typed),
      limparProduto: () => principalScr(ver),
    };
  });

  // Aba Erros (AssociateElectronicTagsErrorsFragment / AssociatePlatesErrorsFragment)
  const errList = (rows, go) => `<div class="esl-cnt">${rows.length} erros de associação</div>${rows.map(([t, d]) => `<button class="esl-hist" data-go="${go}" data-toast="Detalhes do erro"><span class="m"><b>${t}</b><span>${d}</span></span>${ic("visibility")}</button>`).join("")}`;
  const blankHist = `<div class="esl-blank white">${ic("search")}<b>Nenhum Registro No Histórico</b><span>Não foi encontrado nenhum registro no histórico<br>para os filtros selecionados.</span></div>`;
  const ERR_ROWS = [[P[0].name, `${P[0].code} | ${P[0].gtin}`], [P[2].name, `${P[2].code} | ${P[2].gtin}`], [P[3].name, `${P[3].code} | Sem GTIN`]];
  const det = (back) => popup("details", "Detalhes", `Erro: Etiqueta não está sincronizada com a base.\nEtiqueta eletrônica: ${MACS[1]}`, [{ label: "Fechar", text: true, go: back }]);
  both({ id: "eslAssociarErros", group: GE, title: "Associar ESL · Erros (antigo)", cls: C + "AssociateElectronicTagsErrorsFragment (fragment_associate_electronic_errors.xml)" }, (ver) => ({
    conteudo: () => eslParent(ver, 1, errList(ERR_ROWS, "eslAssociarErros")),
    carregando: () => eslParent(ver, 1, `<div class="esl-cnt">&nbsp;</div>`, { overlay: loading() }),
    vazio: () => eslParent(ver, 1, `<div class="esl-cnt">&nbsp;</div>${blankHist}`),
    dialogDetalhes: () => eslParent(ver, 1, errList(ERR_ROWS, "eslAssociarErros"), { overlay: det("eslAssociarErros") }),
  }));

  /* ---------- telas de busca (activity_product_search / activity_plate_search) ---------- */
  const search = (ver, o) => {
    const top = `<div class="esl-sbar"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><input placeholder="${o.hint}" value="${o.q || ""}" aria-label="Buscar">${o.q ? `<button data-go="${o.self}" data-toast="Busca limpa" aria-label="Limpar">${ic("close")}</button>` : ""}</div>`;
    const body = `${o.busy ? `<div class="esl-pbar"></div>` : ""}<div class="esl-scnt">${o.count || o.empty}</div><div class="esl-res">${(o.rows || []).join("")}</div>`;
    const html = `<div class="${ver} esl-srch">${top}<div class="esl-sdiv"></div><div class="body esl-bd">${body}</div>${o.footer ? footer(ver) : ""}${o.kb ? `<div class="esl-kb">${"qwertyuiop asdfghjkl zxcvbnm".split(" ").map((r) => `<div>${[...r].map((k) => `<span>${k}</span>`).join("")}</div>`).join("")}</div>` : ""}</div>`;
    return o.overlay ? ov(html, o.overlay) : html;
  };
  const resRow = (p, go, o = {}) => `<button class="esl-rrow" data-go="${go}">${prodItem(p, o)}</button>`;

  // ProductSearchActivity (busca genérica, só usada pelo fluxo antigo)
  both({ id: "buscaProduto", group: GE, title: "Pesquisa um produto ou família", cls: "util/mlKit/generic/ProductSearchActivity (activity_product_search.xml)" }, (ver) => {
    const base = { hint: "Descrição, código do produto ou GTIN", empty: "Pesquisa um produto ou familia", self: "buscaProduto", footer: true };
    const res = (tag) => ({ ...base, q: "arroz tio", count: `3 Resultados para arroz tio`, rows: P.slice(0, 1).concat([{ ...P[0], name: "ARROZ TIO JOÃO TIPO 1 1KG", tag: "ARROZ T.JOAO T1 1KG", code: "102939", gtin: "7896006716129" }, { ...P[0], name: "ARROZ TIO JOÃO INTEGRAL 1KG", tag: "ARROZ T.JOAO INT 1KG", code: "104410", gtin: "7896006744412" }])
      .map((p, i) => resRow(p, "eslAssociarPrincipal", { title: tag ? p.tag : p.name, subs: i === 0 ? p.subs : "" })) });
    return {
      conteudo: () => search(ver, base),
      semConexaoLeitor: () => principalScr(ver),
      tituloEtiqueta: () => search(ver, res(true)),
      digitando: () => search(ver, { ...base, q: "arroz tio" }),
      buscando: () => search(ver, { ...base, q: "arroz tio", busy: true }),
      resultados: () => search(ver, res(false)),
      buscaLimpa: () => search(ver, base),
      semLeitor: () => principalScr(ver, { sel: true }),
      comLeitor: () => generic(ver, { search: "buscaProduto", read: "eslAssociarPrincipal", toast: "Produto devolvido ao leitor" }),
    };
  });

  /* ======================= Associar (escolha de modo) ======================= */
  const modeCards = (cards) => `<div class="esl-modes">${cards.map(([i, t, d, go]) => `<button class="esl-mode" data-go="${go}">${ic(i)}<b>${t}</b><span>${d}</span></button>`).join("")}</div>`;
  def("v1", { id: "eslModo", group: GE, title: "Associar (câmera ou busca)", cls: C + "ChooseAssociationModeActivity (activity_associate_home.xml)", ref: "assets/v2-atual/real/eslAssociarEscolha.jpg" }, (() => {
    const m = (fam) => act("v1", "Associar", modeCards([["photo_camera", "Câmera", "Associe as etiquetas com os produtos desejados utilizando a câmera.", fam ? "eslProdutoOuFamilia" : "leitorEslProduto"], ["search", "Busca", "Associe as etiquetas com os produtos desejados utilizando o campo de busca.", fam ? "eslProdutoOuFamilia" : "eslBuscaProduto"]]));
    return { conteudo: () => m(false), comFamilias: () => m(true), semFamilias: () => m(false), fechamentoEmCascata: () => eslHome() };
  })());
  both({ id: "eslProdutoOuFamilia", group: GE, title: "Associar (produto ou família)", cls: C + "ChooseProductOrFamilyActivity (activity_choose_product_family.xml)" }, (ver) => {
    const m = (cam) => act(ver, "Associar", modeCards([["water_bottle", "Produto", "Associe produtos às etiquetas.", cam ? "leitorEslProduto" : "eslBuscaProduto"], ["inventory_2", "Família", "Associe famílias às etiquetas..", cam ? "leitorEslFamilia" : "eslBuscaFamilia"]]));
    return { conteudo: () => m(true), semScanMode: (ctx) => drawOf(ver, "eslModo", ctx), modoCamera: () => m(true), modoBusca: () => m(false) };
  });

  /* ======================= Leitores com painel ======================= */
  // AssociateMLKit (v1; no v2 atual o desenho já existe em screens-v2a.js)
  const assocPanel = (o = {}) => `${o.sent ? "" : warn("Associe em massa sem fechar a câmera: repita os passos abaixo.")}${o.sent ? stack("Fila de processo", `${o.sent} etiquetas`, "eslExplorador") : ""}
    ${pnlH("Associação")}<div class="esl-cards">${o.sel ? selCard(o.fam ? "Família" : "Produto", o.fam ? FAM[0].name : P[0].tag, o.fam ? FAM[0].code : P[0].gtin, o.x === false ? "" : o.self) : (o.fam ? FAM_CARD() : PROD_CARD())}${ESL_CARD(o.sel ? "ready" : "off")}</div>${finish(o.done, o.doneToast)}`;
  def("v1", { id: "leitorEslProduto", group: GE, title: "Leitor ESL · produto", cls: C + "AssociateMLKit (activity_mlkit_scanner + mlkit_associate_component)", ref: "assets/v2-atual/real/leitorEslProduto.jpg" }, (() => {
    const s = (o = {}, ovl = "") => scan("v1", assocPanel({ self: "leitorEslProduto", done: "esl", ...o }), { overlay: ovl });
    return {
      conteudo: () => s(),
      buscandoProduto: () => s({}, loading()),
      produtoSelecionado: () => s({ sel: true }),
      snackbarProdutoNaoEncontrado: () => s({}, snack("Nenhum produto encontrado para o codigo:7891234999990")),
      snackbarErroBusca: () => s({}, snack("Erro:Tempo de resposta esgotado")),
      enviadoFila: () => s({ sent: 3 }, snack("Enviado para fila de processo.")),
      dialogErroSessao: () => s({ sel: true }, ops("leitorEslProduto")),
      finalizar: () => eslHome(),
    };
  })());
  both({ id: "leitorEslFamilia", group: GE, title: "Leitor ESL · família", cls: C + "AssociateFamilyMLKit (activity_mlkit_scanner + mlkit_associate_family_component)" }, (ver) => {
    const s = (o = {}, ovl = "") => scan(ver, assocPanel({ fam: true, self: "leitorEslFamilia", done: "esl", ...o }), { overlay: ovl });
    return {
      conteudo: () => s(),
      buscandoFamilias: () => s({}, loading()),
      familiaSelecionada: () => s({ sel: true }),
      familiaCancelada: () => s(),
      snackbarErroBusca: () => s({}, snack("Erro:Produto sem famílias cadastradas")),
      enviadoFila: () => s({ sent: 2 }, snack("Enviado para fila de processo.")),
      dialogErroSessao: () => s({ sel: true }, ops("leitorEslFamilia")),
      finalizar: (ctx) => homeOf(ver, ctx),
    };
  });

  /* ======================= Buscas de associação ======================= */
  def("v1", { id: "eslBuscaProduto", group: GE, title: "Busca de produto (ESL)", cls: C + "ProductSearchForAssociationActivity (activity_product_search.xml)", ref: "assets/v2-atual/real/eslBuscaProduto.jpg" }, (() => {
    const base = { hint: "Descrição, código do produto ou GTIN", empty: "Pesquisa um produto ou familia", self: "eslBuscaProduto", kb: true };
    const res = { ...base, kb: false, q: "arroz", count: "3 Resultados para arroz", rows: [P[0], { ...P[0], name: "ARROZ TIO JOÃO TIPO 1 1KG", code: "102939", gtin: "7896006716129" }, { ...P[0], name: "ARROZ CAMIL TIPO 1 5KG", code: "220011", gtin: "7891234000116" }].map((p, i) => resRow(p, "eslAssociacaoDigitada", { subs: i === 0 ? p.subs : "" })) };
    return {
      conteudo: () => search("v1", base),
      digitando: () => search("v1", { ...base, q: "arroz" }),
      buscando: () => search("v1", { ...base, q: "arroz", busy: true }),
      resultados: () => search("v1", res),
      buscaLimpa: () => search("v1", base),
      autoSelecao: (ctx) => drawOf("v1", "eslAssociacaoDigitada", ctx),
      produtoEscolhido: (ctx) => drawOf("v1", "eslAssociacaoDigitada", ctx),
      snackbarSucesso: () => search("v1", { ...base, overlay: snack("Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.") }),
    };
  })());
  both({ id: "eslBuscaFamilia", group: GE, title: "Busca de família (ESL)", cls: C + "FamilySearchForAssociationActivity (activity_product_search.xml)" }, (ver) => {
    const base = { hint: "Descrição, código do produto ou GTIN", empty: "Pesquisa um produto ou familia", self: "eslBuscaFamilia", kb: true };
    const rows = [resRow({ name: FAM[0].name, code: FAM[0].code, gtin: "" }, "eslProdutosFamilia", { desc: FAM[0].code }), resRow({ name: FAM[1].name, code: FAM[1].code, gtin: "" }, "eslProdutosFamilia", { desc: FAM[1].code }), resRow(P[0], "eslEscolherFamilia")];
    const res = { ...base, kb: false, q: "arroz", count: "3 Resultados para arroz", rows };
    return {
      conteudo: () => search(ver, base),
      digitando: () => search(ver, { ...base, q: "arroz" }),
      buscando: () => search(ver, { ...base, q: "arroz", busy: true }),
      resultados: () => search(ver, res),
      buscaLimpa: () => search(ver, base),
      autoSelecao: (ctx) => drawOf(ver, "eslProdutosFamilia", ctx),
      familiaEscolhida: (ctx) => drawOf(ver, "eslProdutosFamilia", ctx),
      produtoEscolhido: () => search(ver, { ...res, overlay: loading() }),
      snackbarErroFamilias: () => search(ver, { ...res, overlay: snack("Erro:Produto sem famílias cadastradas") }),
      snackbarSucesso: () => search(ver, { ...base, overlay: snack("Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.") }),
    };
  });

  /* ======================= Famílias ======================= */
  const famCards = (list, action) => `<div class="esl-pad">${list.map((f) => `<button class="esl-fam" data-go="eslProdutosFamilia"><span class="m"><b>${f.name}</b><span>${f.n} itens</span></span><em>${action}</em></button>`).join("")}</div>`;
  const blank = (i, t, d) => `<div class="esl-blank">${ic(i)}<b>${t}</b><span>${d}</span></div>`;
  both({ id: "eslEscolherFamilia", group: GE, title: "Escolher família", cls: C + "ChooseFamilyActivity (activity_choose_family.xml + item_choose_family)" }, (ver) => ({
    conteudo: () => act(ver, "Escolher família", famCards(FAM, "Ver produtos")),
    vazio: () => act(ver, "Escolher família", blank("inventory_2", "Produto sem família", "Não há famílias associadas a este produto.")),
    voltar: (ctx) => drawOf(ver, "leitorEslFamilia", ctx, "familiaCancelada"),
  }));
  const famProducts = (ver, list, o = {}) => act(ver, FAM[0].name, `${list.map((p) => `<div class="esl-fp"><span class="im">${ic("image")}<em>Produto</em></span><span class="m"><b>${p.name}</b>${p.code || p.gtin ? `<span>${p.code} | ${p.gtin || "Sem GTIN"}</span>` : ""}</span></div>`).join("")}${o.busy ? `<div class="esl-center"><span class="esl-spin big"></span></div>` : ""}`,
    { foot: `<div class="esl-fbar"><button class="esl-pill" data-go="eslAssociacaoFamiliaDigitada" data-toast="Família selecionada">Selecionar família</button></div>`, overlay: o.overlay });
  const FAM_PRODS = [P[0], { ...P[0], name: "ARROZ PRATO FINO TIPO 1 5KG", code: "102990", gtin: "7896079500018" }, { ...P[0], name: "ARROZ CAMIL TIPO 1 5KG", code: "220011", gtin: "7891234000116" }, { ...P[0], name: "ARROZ KICALDO TIPO 1 5KG", code: "220075", gtin: "" }];
  both({ id: "eslProdutosFamilia", group: GE, title: "Selecionar família (produtos)", cls: C + "FamilyProductsActivity (activity_family_products.xml + item_family_product)" }, (ver) => ({
    conteudo: () => famProducts(ver, FAM_PRODS),
    semFamilia: (ctx) => drawOf(ver, "eslEscolherFamilia", ctx),
    carregando: () => famProducts(ver, [], { busy: true }),
    toastErro: () => famProducts(ver, [], { overlay: toast("Não foi possível carregar os produtos da família.") }),
    vazio: () => famProducts(ver, []),
  }));

  /* ======================= Associação digitada (produto / família) ======================= */
  const typed = (ver, fam, o = {}) => act(ver, "Associar", `<div class="esl-form">${steps({
    gateway: o.gateway && "Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.",
    s1: fam ? "Busque a família." : "Busque o produto.", s1d: fam ? "Bipe ou digite a família que deve estar na etiqueta." : "Bipe ou digite o produto que estará na etiqueta.",
    selected: fam ? prodItem({ name: FAM[0].name }, { desc: FAM[0].code }) : prodItem(P[0]), clearGo: fam ? "eslBuscaFamilia" : "eslBuscaProduto", clearTxt: "Limpar produto",
    enabled: true, focus: !o.tag, tag: o.tag, cam2: fam ? "eslAssociacaoFamiliaDigitada" : "eslAssociacaoDigitada",
  }).replace(/(data-go="eslAssociacao(?:Familia)?Digitada") aria-label="Ler etiqueta"/, '$1 data-toast="Abre o leitor de etiqueta" aria-label="Ler etiqueta"')}</div>`,
    { foot: `<div class="esl-tfoot">${assocBtn(!!o.tag, fam ? "eslBuscaFamilia" : "eslBuscaProduto", "Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.")}${footer(ver)}</div>`, overlay: o.overlay });
  const typedStates = (ver, fam) => {
    const self = fam ? "eslAssociacaoFamiliaDigitada" : "eslAssociacaoDigitada", busca = fam ? "eslBuscaFamilia" : "eslBuscaProduto";
    return {
      conteudo: () => typed(ver, fam),
      gatewayOffline: () => typed(ver, fam, { gateway: true }),
      leitorEtiqueta: () => generic(ver, { read: self, toast: "Etiqueta lida: " + MACS[0] }),
      associando: () => typed(ver, fam, { tag: MACS[0], overlay: loading("Associando produto a etiqueta eletrônica.") }),
      enviado: (ctx) => drawOf(ver, busca, ctx, "snackbarSucesso"),
      dialogErroSessao: () => typed(ver, fam, { tag: MACS[0], overlay: loading("Associando produto a etiqueta eletrônica.") + ops(self) }),
      limparOuVoltar: (ctx) => drawOf(ver, busca, ctx, "conteudo"),
    };
  };
  both({ id: "eslAssociacaoDigitada", group: GE, title: "Associar (produto digitado)", cls: C + "TypedAssociationActivity (activity_typed_association.xml)" }, (ver) => typedStates(ver, false));
  both({ id: "eslAssociacaoFamiliaDigitada", group: GE, title: "Associar (família digitada)", cls: C + "TypedFamilyAssociationActivity (activity_typed_family_association.xml)" }, (ver) => typedStates(ver, true));

  /* ======================= Multiassociação ======================= */
  const multiPanel = (o) => {
    const max = 6, n = o.n || 0;
    const limit = n >= max;
    return `${o.esl && !n ? warn("Atente-se a quantidade de itens que o template suporta.", true) : ""}
      ${o.esl && n ? stack("Revisão", `${n}/${max} itens`, "eslMultiRevisao") : ""}
      ${o.esl ? "" : `<div class="esl-info"><b>Escolha a etiqueta</b><span>Comece escaneando o código da etiqueta e, depois, escolha o template.</span></div>`}
      ${limit ? `<div class="esl-info"><b>Limite atingido</b><span>O template já pode ser usado. Pressione o botão abaixo para finalizar.</span></div>`
        : `${pnlH("Associação")}<div class="esl-cards col">${o.esl ? PROD_CARD() : ESL_CARD()}</div>`}
      ${n ? finish("leitorEslMulti", "Enviado para fila de processo.") : ""}`;
  };
  both({ id: "leitorEslMulti", group: GE, title: "Leitor ESL · multiassociação", cls: C + "MultiAssociateMLKit (activity_mlkit_scanner + mlkit_multi_associate_component)" }, (ver) => {
    const s = (o = {}, ovl = "") => scan(ver, multiPanel(o), { overlay: ovl });
    return {
      conteudo: () => s(),
      buscandoTemplate: () => s({}, loading()),
      snackbarTemplateFalhou: () => s({}, snack("Etiqueta sem template cadastrado.")),
      etiquetaLida: () => s({ esl: true }),
      comProdutos: () => s({ esl: true, n: 3 }),
      limiteAtingido: () => s({ esl: true, n: 6 }),
      snackbarProdutoNaoEncontrado: () => s({ esl: true, n: 3 }, snack("Nenhum produto encontrado para o codigo:7891234999990")),
      enviadoFila: () => s({}, snack("Enviado para fila de processo.")),
      dialogErroSessao: () => s({ esl: true, n: 3 }, ops("leitorEslMulti")),
    };
  });
  both({ id: "eslMultiRevisao", group: GE, title: "Multiassociação · revisão (título \"Template\")", cls: C + "MultiAssociateRevisionActivity (activity_multiassociate_revision.xml)" }, (ver) => ({
    conteudo: () => act(ver, "Template", `<div class="esl-cnt dark">3/6 Itens</div><div class="esl-pad">${P.slice(0, 3).map((p) => `<div class="esl-mi"><b>Produto:</b> ${p.tag}</div>`).join("")}</div>`, { back: "leitorEslMulti" }),
    vazio: () => act(ver, "Template", blank("inventory_2", "Sem produtos", "Não há produtos ainda."), { back: "leitorEslMulti" }),
    voltar: (ctx) => drawOf(ver, "leitorEslMulti", ctx, "comProdutos"),
  }));
  both({ id: "eslTemplate", group: GE, title: "Template da ESL", cls: C + "ChooseESLTemplateActivity (activity_choose_esl_template.xml) · @Deprecated",
    notes: ["Chamada comentada em MultiAssociateMLKit.java:117-121: nenhum caminho do app abre esta tela."] }, (ver) => ({
    conteudo: () => act(ver, "Template", `<div class="esl-pad">${[["Etiqueta 2.9\" · 1 produto", 1], ["Etiqueta 4.2\" · 3 produtos", 3], ["Etiqueta 7.5\" · 6 produtos", 6]].map(([t, n]) => `<button class="esl-fam" data-go="leitorEslMulti" data-toast="Template escolhido"><span class="m"><b>${t}</b><span>${n} itens</span></span><em>Ver produtos</em></button>`).join("")}</div>`),
    vazio: () => act(ver, "Template", blank("subtitles", "Etiqueta não possui template.", "Não há templates associados a esta etiqueta.")),
    voltar: (ctx) => drawOf(ver, "leitorEslMulti", ctx),
  }));

  /* ======================= Desassociação ======================= */
  def("v1", { id: "leitorEslDesassociar", group: GE, title: "Leitor ESL · desassociar", cls: C + "DisassociateMLKit (activity_mlkit_scanner + mlkit_disassociate_component)", ref: "assets/v2-atual/real/eslDesassociar.jpg" }, (() => {
    const p = (n) => `${n ? stack("Revisão", `${String(n).padStart(2, "0")} etiquetas`, "eslRevisao") : warn("Desassocie em massa sem fechar a câmera: repita o passo abaixo.")}${pnlH("Desassociar")}<div class="esl-cards col">${ESL_CARD()}</div>`;
    return {
      conteudo: () => scan("v1", p(0)),
      comEtiquetas: () => scan("v1", p(3)),
      snackbarNovaEtiqueta: () => scan("v1", p(3), { overlay: snack("Enviado para fila de conferência.") }),
      desassociacaoConcluida: () => eslHome({ overlay: snack("Desassociação finalizada.") }),
    };
  })());
  const revision = (ver, ovl) => act(ver, "Revisão", `<div class="esl-cnt">3 etiquetas</div>${MACS.slice(0, 3).map((m) => `<label class="esl-chk"><span>${m}</span><input type="checkbox" checked aria-label="${m}"></label>`).join("")}`,
    { foot: `<div class="esl-fbar">${finish("eslRevisao", "Confirme a desassociação")}</div>`, overlay: ovl });
  both({ id: "eslRevisao", group: GE, title: "Revisão (desassociação)", cls: C + "RevisionActivity (activity_revision.xml + revision_item_tag)" }, (ver) => ({
    conteudo: () => revision(ver),
    dialogConfirmar: () => revision(ver, popup("warn", "Desassociação", "Tem certeza que deseja desassociar as etiquetas eletrônicas?", [{ label: "Cancelar", text: true, go: "eslRevisao" }, { label: "Confirmar", go: "esl", toast: "Desassociação finalizada." }])),
    enviando: () => revision(ver, loading()),
    sucesso: (ctx) => homeOf(ver, ctx, { overlay: snack("Desassociação finalizada.") }),
    dialogErro: () => revision(ver, popup("error", "Oops!", "Não foi possível desassociar as etiquetas. Tente novamente.", [{ label: "OK", go: "eslRevisao" }])),
  }));

  /* ======================= Fila de processo / detalhe da sessão ======================= */
  const tagged = (st, p, mac, err) => {
    const [lbl, col] = st === 0 ? ["Erro", "#E84B4F"] : st === 1 ? ["Sucesso", "#2E9E5B"] : ["Processando", "#494949"];
    return `<div class="esl-tag"><span class="pill" style="color:${col};border-color:${col}">${lbl}</span>${st === 0 ? `<em>${err}</em>` : ""}<b>${p.tag}</b><span>${p.gtin ? `${p.code} - ${p.gtin}` : p.code}</span><small>Etiqueta: <i>${mac}</i></small></div>`;
  };
  const explorer = (ver, o = {}) => {
    const items = o.items || [[1, P[0], MACS[0]], [2, P[1], MACS[1]], [1, P[2], MACS[2]]];
    const tabs = `<div class="esl-xtabs">${["Todos", "Sucesso", "Erro"].map((t) => `<button class="${t === (o.tab || "Todos") ? "on" : ""}" data-toast="Filtro: ${t}">${t}</button>`).join("")}</div>`;
    return act(ver, o.title || "Fila de processo", `${o.errors ? `<div class="esl-errs"><b>${o.errors > 1 ? `Houveram ${o.errors} erros` : "Houve 1 erro"}</b><button data-go="eslHistorico" data-toast="Associando novamente, ao terminar, verifique o histórico.">Reassociar</button></div>` : ""}
      <div class="esl-cnt">${items.length} etiquetas${o.dis ? " desassociadas" : ""}</div><div class="esl-pad">${items.map(([s, p, m, e]) => tagged(s, p, m, e || "Etiqueta não está sincronizada com a base.")).join("")}</div>`, { top: tabs, overlay: o.overlay });
  };
  both({ id: "eslExplorador", group: GE, title: "Revisão · fila de processo", cls: C + "AssociationExplorerActivity (activity_association_explorer.xml + M3TaggedCard)" }, (ver) => {
    const errItems = [[0, P[0], MACS[0], "Etiqueta não está sincronizada com a base."], [0, P[3], MACS[3], "Produto não encontrado"], [1, P[2], MACS[2]]];
    return {
      conteudo: () => explorer(ver),
      contadorAssociacao: () => explorer(ver),
      contadorDesassociacao: () => explorer(ver, { title: "Desassociação - 21/12/2026 10:02", dis: true, items: [[1, P[1], MACS[1]], [1, P[2], MACS[2]], [1, P[3], MACS[3]]] }),
      itemErro: () => explorer(ver, { tab: "Erro", title: "Associação - 21/12/2026 09:14", errors: 2, items: errItems.slice(0, 2) }),
      itemSucesso: () => explorer(ver, { tab: "Sucesso", items: [[1, P[0], MACS[0]], [1, P[2], MACS[2]]] }),
      itemProcessando: () => explorer(ver, { items: [[2, P[0], MACS[0]], [2, P[1], MACS[1]]] }),
      comErros: () => explorer(ver, { title: "Associação - 21/12/2026 09:14", errors: 2, items: errItems }),
      semErros: () => explorer(ver),
      carregando: () => explorer(ver, { items: [], overlay: loading() }),
      dialogErro: () => explorer(ver, { overlay: oops("eslExplorador") }),
    };
  });

  /* ======================= Histórico (ErrorsActivity), v1 ======================= */
  const SESS = [
    ["Associação - 21/12/2026 09:14", 12, 2, "09:14"], ["Desassociação - 21/12/2026 08:40", 3, 0, "08:40"],
    ["Associação - 20/12/2026 17:05", 8, 1, "17:05"], ["Associação - 20/12/2026 11:22", 5, 0, "11:22"],
  ];
  const histCard = ([d, n, e, h]) => `<button class="esl-hc" data-go="eslExplorador">${e ? `<span class="pill">${e > 1 ? `${e} erros` : "1 erro"}</span>` : ""}<b>${d}</b><span>${n} ${d.slice(0, d.indexOf("-") - 1).toLowerCase()}</span><span class="u"><span>${M.user.name}</span><span class="h">${ic("schedule")}${h}</span></span></button>`;
  def("v1", { id: "eslHistorico", group: GE, title: "Histórico (ESL)", cls: C + "ErrorsActivity (activity_errors.xml + M3SimpleCardWithStatus)", ref: "assets/v2-atual/real/eslAssociarErros.jpg" }, (() => {
    const h = (list, ovl, cnt) => act("v1", "Histórico", `<div class="esl-cnt">${cnt != null ? cnt : `${list.length} ações`}</div><div class="esl-pad">${list.map(histCard).join("")}</div>`, { overlay: ovl });
    return {
      conteudo: () => h(SESS),
      carregando: () => h([], loading(), "&nbsp;"),
      itemComErros: () => h(SESS.filter((s) => s[2])),
      itemSemErros: () => h(SESS.filter((s) => !s[2])),
      dialogErro: () => h([], oops("eslHistorico"), "&nbsp;"),
      snackbarReassociar: () => h(SESS, snack("Associando novamente, ao terminar, verifique o histórico.")),
      vazio: () => h([]),
    };
  })());

  /* ======================= Pendências ======================= */
  const PEND = [
    { type: "Produto novo sem etiqueta", p: P[0], mac: "", fam: false },
    { type: "Família do produto associado", p: { ...P[1], name: FAM[0].name }, mac: MACS[1], fam: true },
    { type: "Troca de etiqueta", p: P[2], mac: MACS[2], fam: false },
  ];
  const pendCard = (it, dis) => `<div class="esl-pc2"><b class="ty">${it.type}</b><span class="t">${it.p.name}</span><span class="s">${it.p.code} | ${it.p.gtin || "Sem GTIN"}</span>${it.mac ? `<span class="g">Etiqueta: ${it.mac}</span>` : ""}
    <button data-go="${it.fam ? "leitorEslReassociarFamilia" : "leitorEslReassociar"}">${ic(dis ? "link_off" : "link")}${dis ? "Desassociar" : "Associar"}</button></div>`;
  const pendTabs = (on) => `<div class="esl-ptabs">${["Associar", "Desassociar"].map((t, i) => `<button class="${i === on ? "on" : ""}" ${i === on ? 'data-toast="Aba já aberta"' : 'data-toast="Aba Desassociar: produtos aguardando desassociação"'}>${t}</button>`).join("")}</div>`;
  const pend = (ver, o = {}) => {
    const list = o.list || PEND;
    const body = o.empty ? `<div class="esl-cnt">Nenhum produto pendente</div>${blank("inventory_2", "Nenhum produto pendente", "Não há produtos pendentes para exibir.")}`
      : `<div class="esl-cnt">${list.length} produtos aguardando associação</div><div class="esl-pad">${list.map((it) => pendCard(it)).join("")}</div>`;
    return act(ver, "Pendências", body, { top: pendTabs(0), overlay: o.overlay });
  };
  both({ id: "eslPendencias", group: GE, title: "Pendências", cls: C + "PendingAssociationActivity (activity_pending_associations.xml)" }, (ver) => ({ conteudo: () => pend(ver) }));
  both({ id: "eslPendenciasPagina", group: GE, title: "Pendências · aba (Associar/Desassociar)", cls: C + "PendingAssociationFragment (fragment_pending_association_page.xml + item_pending_association_product)" }, (ver) => ({
    conteudo: () => pend(ver),
    tagEtiqueta: () => pend(ver, { list: PEND.filter((x) => x.mac) }),
    tagSemEtiqueta: () => pend(ver, { list: PEND.map((x) => ({ ...x, mac: "" })) }),
    carregando: () => pend(ver, { list: [], overlay: loading() }),
    vazio: () => pend(ver, { empty: true }),
    erro: () => pend(ver, { empty: true, overlay: snack("Ocorreu um erro inesperado.") }),
    acaoFamilia: (ctx) => drawOf(ver, "leitorEslReassociarFamilia", ctx),
    acaoProduto: (ctx) => drawOf(ver, "leitorEslReassociar", ctx),
  }));
  const reassoc = (ver, fam, ovl) => scan(ver, `${pnlH("Associação")}<div class="esl-cards">${fam ? selCard("Família", FAM[0].name, FAM[0].code) : selCard("Produto", P[0].name, P[0].gtin)}${ESL_CARD("ready")}</div>${finish("eslPendencias")}`, { overlay: ovl });
  const reassocStates = (ver, fam) => ({
    conteudo: () => reassoc(ver, fam),
    ignoraGtin: () => reassoc(ver, fam),
    enviadoFila: () => reassoc(ver, fam, snack("Enviado para fila de processo.")),
    dialogErroSessao: () => reassoc(ver, fam, ops(fam ? "leitorEslReassociarFamilia" : "leitorEslReassociar")),
    finalizar: (ctx) => drawOf(ver, "eslPendencias", ctx),
  });
  both({ id: "leitorEslReassociar", group: GE, title: "Leitor ESL · reassociar produto", cls: C + "ReAssociateMLKit (activity_mlkit_scanner + mlkit_reassociate_component)" }, (ver) => reassocStates(ver, false));
  both({ id: "leitorEslReassociarFamilia", group: GE, title: "Leitor ESL · reassociar família", cls: C + "ReAssociateFamilyMLKit (activity_mlkit_scanner + mlkit_reassociate_family_component)",
    notes: ["Família já vem preenchida pela pendência (código da família e descrição); a leitura do GTIN original é ignorada e qualquer outro código é tratado como etiqueta. Igual no v1 e no v2 atual."] }, (ver) => reassocStates(ver, true));

  /* ======================= Dashboard (v1) ======================= */
  const donut = (parts) => { let a = 0; const tot = parts.reduce((s, [v]) => s + v, 0) || 1; return `conic-gradient(${parts.map(([v, c]) => { const s = a; a += (v / tot) * 360; return `${c} ${s}deg ${a}deg`; }).join(",")})`; };
  const dash = (zero, ovl) => {
    const Z = (v) => (zero ? "0" : v);
    const card = (t, big, rows, parts) => `<div class="esl-dc"><div class="m"><h3>${t}</h3>${big != null ? `<div class="big">${big}</div>` : "<br>"}${rows.map(([c, l]) => `<div class="dot"><i style="background:${c}"></i>${l}</div>`).join("")}</div>${zero ? "" : `<span class="ring" style="background:${donut(parts)}"></span>`}</div>`;
    return act("v1", "Dashboard", ovl && ovl.hide ? "" : `<div class="esl-pad">
      ${card("Etiquetas", Z("1.284"), [["#0B877D", `${Z("1.150")} Associadas`], ["#F39C12", `${Z("134")} Não associadas`]], [[1150, "#0B877D"], [134, "#F39C12"]])}
      ${card("Status", null, [["#0B877D", `${Z("92")}% atualizada`], ["#F39C12", `${Z("6")}% processando`], ["#E74C3C", `${Z("2")}% erro`]], [[92, "#0B877D"], [6, "#F39C12"], [2, "#E74C3C"]])}
      ${card("Produtos", null, [["#0B877D", `${Z("3.420")} Cadastrados`], ["#F39C12", `${Z("1.150")} Associados`]], [[3420, "#0B877D"], [1150, "#F39C12"]])}
      <div class="esl-dc gw"><h4>Gateway</h4><div class="g3"><span>Total<b>${Z("4")}</b></span><span>Online<b>${Z("3")}</b></span><span>Offline<b>${Z("1")}</b></span></div></div></div>`,
      { foot: footer("v1"), overlay: ovl && ovl.html });
  };
  def("v1", { id: "eslDashboard", group: GE, title: "Dashboard (ESL)", cls: C + "statistic/DashboardStatisticActivity (activity_dashboard_statistic.xml)", ref: "assets/v2-atual/real/eslDashboard.jpg" }, {
    conteudo: () => dash(false),
    carregando: () => dash(false, { hide: true, html: loading() }),
    dialogErro: () => dash(false, { hide: true, html: oops("eslDashboard") }),
    semEtiquetas: () => dash(true),
  });

  /* ======================= Implantar (v1, layout sem classe) ======================= */
  def("v1", { id: "eslImplantar", group: "Menu lateral", title: "Implantar etiqueta eletrônica", cls: "(removida) ImplementElectronicTagsFragment (fragment_implement_electronic.xml)",
    notes: ["Item nav_implement_electronic_tag comentado no menu: a classe não existe mais, só o layout."] }, {
    conteudo: () => shell("Implantar Etiqueta Eletrônica", `<div class="esl-form">${steps({ s1: "Busque o produto.", s1d: "Bipe ou digite o produto que estará na etiqueta.", input: "Produto", cam1: "eslImplantar", enabled: false })
      .replace('data-go="eslImplantar" aria-label="Câmera"', 'data-go="eslImplantar" data-toast="Abre o leitor de produto" aria-label="Câmera"')}<div class="esl-grow"></div>${assocBtn(false)}</div>`),
  });

  /* ======================= Pratos ======================= */
  const GP = "Pratos", CP = "view/menus/associatePlates/";
  const plateForm = (ver, o = {}) => `<div class="esl-form">${steps({
    gateway: o.gateway && "Gateway offline. A associação será realizada e alteração na ESL refletirá quando estiver online.",
    s1: "Busque o prato.", s1d: "Bipe ou digite o prato que estará na etiqueta.", pick: "Prato", pickGo: "pratoBusca",
    selected: o.sel && prodItem({ name: PLATES[0].name }, { desc: `${PLATES[0].code} | ${PLATES[0].id}`, noIcon: true }), clearGo: "pratosPrincipal", clearTxt: "Limpar prato",
    enabled: o.sel, tag: o.tag, cam2: "pratosPrincipal",
  }).replace('data-go="pratosPrincipal" aria-label="Ler etiqueta"', 'data-go="pratosPrincipal" data-toast="Abre o leitor de etiqueta" aria-label="Ler etiqueta"')}
    <div class="esl-grow"></div>${assocBtn(o.sel && o.tag, "pratosPrincipal", "Prato associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.")}${footer(ver)}</div>`;
  const plates = (ver, ctx, o = {}) => platesParent(ver, ctx, 0, plateForm(ver, o), o);
  both((ver) => ({ id: "pratos", group: ver === "v1" ? "Menu lateral" : GP, title: "Associar Pratos", cls: ver === "v1" ? CP + "AssociatePlatesFragmentParent (fragment_associate_electronic_parent.xml)" : "v2/pricefy/ui/fragments/AssociatePlatesFragment (fragment_associate_electronic_parent.xml, abas sem swipe)" }), (ver) => ({
    conteudo: (ctx) => plates(ver, ctx),
    menuPermissao: (ctx) => ver === "v1" ? ov(plates(ver, ctx), drawer({ ...ctx, from: "pratos" })) : plates(ver, ctx),
  }));
  both({ id: "pratosPrincipal", group: GP, title: "Associar Pratos · Principal", cls: CP + "AssociatePlatesFragment (fragment_associate_plates.xml)" }, (ver) => {
    const typedP = { sel: true, tag: MACS[0] };
    return {
      conteudo: (ctx) => plates(ver, ctx),
      gatewayOffline: (ctx) => plates(ver, ctx, { gateway: true }),
      pratoSelecionado: (ctx) => plates(ver, ctx, { sel: true }),
      botaoAssociarHabilitado: (ctx) => plates(ver, ctx, typedP),
      leitorEtiqueta: () => generic(ver, { read: "pratosPrincipal", toast: "Etiqueta lida: " + MACS[0] }),
      associando: (ctx) => plates(ver, ctx, { ...typedP, overlay: loading("Associando prato a etiqueta eletrônica.") }),
      sucesso: (ctx) => plates(ver, ctx, { overlay: toast("Prato associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.") }),
      dialogPratoNaoEncontrado: (ctx) => plates(ver, ctx, { ...typedP, overlay: verificar("Verificar código do prato.", "Não encontramos o prato. Confira se o código buscado está correto.", "pratosPrincipal") }),
      dialogEtiquetaNaoEncontrada: (ctx) => plates(ver, ctx, { ...typedP, overlay: verificar("Verificar código da etiqueta eletrônica", "Não encontramos a etiqueta eletrônica. Confira se o código identificado está correto.", "pratosPrincipal") }),
      dialogErroGenerico: (ctx) => plates(ver, ctx, { ...typedP, overlay: verificar("Desculpe", "Algo deu errado, tente novamente em instantes.", "pratosPrincipal") }),
      enterSemEtiqueta: (ctx) => ver === "v1"
        ? plates(ver, ctx, { sel: true, overlay: `<div class="esl-ov"><div class="esl-scrim"></div><div class="esl-crash"><b>${ctx.brandName || "Pricefy"} parou</b><button data-go="menu">${ic("close")}Fechar app</button><button data-go="pratosPrincipal">${ic("restart_alt")}Abrir o app novamente</button></div></div>` })
        : plates(ver, ctx, { sel: true }),
      limparPrato: (ctx) => plates(ver, ctx),
    };
  });
  const plateErr = (ver, ctx, body, ovl) => platesParent(ver, ctx, 1, body, { overlay: ovl });
  const PL_ROWS = PLATES.slice(0, 2).map((p) => [p.name, p.code]);
  both({ id: "pratosErros", group: GP, title: "Associar Pratos · Erros", cls: CP + "AssociatePlatesErrorsFragment (fragment_associate_electronic_errors.xml)" }, (ver) => ({
    conteudo: (ctx) => plateErr(ver, ctx, errList(PL_ROWS, "pratosErros")),
    carregando: (ctx) => plateErr(ver, ctx, `<div class="esl-cnt">&nbsp;</div>`, loading()),
    vazio: (ctx) => plateErr(ver, ctx, `<div class="esl-cnt">&nbsp;</div>${blankHist}`),
    dialogDetalhes: (ctx) => plateErr(ver, ctx, errList(PL_ROWS, "pratosErros"), det("pratosErros")),
  }));
  both({ id: "pratoBusca", group: GP, title: "Pesquisa um prato", cls: CP + "PlateSearchActivity (activity_plate_search.xml + item_esl_search_plate)" }, (ver) => {
    const base = { hint: "Descrição ou código do prato", empty: "Pesquisa um prato", self: "pratoBusca" };
    const res = { ...base, q: "pra", count: "3 Resultados para pra", rows: PLATES.map((p) => resRow({ name: p.name }, "pratosPrincipal", { desc: `${p.code} | ${p.id}` })) };
    return {
      conteudo: () => search(ver, base),
      digitando: () => search(ver, { ...base, q: "pra" }),
      buscando: () => search(ver, { ...base, q: "pra", busy: true }),
      resultados: () => search(ver, res),
      buscaLimpa: () => search(ver, base),
      autoSelecao: (ctx) => drawOf(ver, "pratosPrincipal", ctx, "pratoSelecionado"),
    };
  });
})();
