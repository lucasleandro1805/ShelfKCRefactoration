/* Telas redesenhadas: operacoes — Facing, Fitas, Rebaixa e Positivação (ver js/redraw/_api.js) */
(function () {
  const M = window.MOCK;
  const { toolbar, shell, ic } = window.V1_SHELL;
  const K = () => window.STATE_KIT;
  const P = M.product;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- sobreposições (toast, carregando, diálogos) ----------
  const over = (html, ov) => K().over(html, ov);
  const toast = (html, t) => over(html, K().OV.toast(t));
  const loading = (html, t) => over(html, K().OV.loading(t || "Carregando"));
  // PopupDialog do módulo de componentes (ícone, título, mensagem e um botão)
  const popup = (html, title, msg, back, btn = "OK", icon = "error", color = "#D43D4C") => over(html, `<div class="scrim"></div><div class="ops-pop" role="dialog">
    ${ic(icon, `color:${color}`)}<b>${esc(title)}</b><p>${esc(msg)}</p><button data-go="${back}">${esc(btn)}</button></div>`);
  // AlertDialog do Android (título, mensagem e botões de texto)
  const alert = (html, title, msg, back, btns = ["OK"]) => over(html, `<div class="scrim"></div><div class="ops-alert" role="dialog"><h3>${esc(title)}</h3><p>${esc(msg)}</p>
    <div class="bt">${btns.map((b) => `<button data-go="${back}">${esc(b)}</button>`).join("")}</div></div>`);
  const keyboard = () => `<div class="ops-kb">${["1 2 3", "4 5 6", "7 8 9", "⌫ 0 ✓"].map((r) => `<div>${r.split(" ").map((k) => `<span>${k}</span>`).join("")}</div>`).join("")}</div>`;
  const keyboardAbc = () => `<div class="ops-kb abc">${["q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m"].map((r) => `<div>${r.split(" ").map((k) => `<span>${k}</span>`).join("")}</div>`).join("")}</div>`;

  // ---------- peças do v1 ----------
  // Rodapé da loja (StoreFooterActivity: 32dp branco, "Você está acessando: <loja>")
  const footer = () => `<div class="ops-foot">Você está acessando: ${M.currentStore.name}</div>`;
  // Activity interna com toolbar de voltar (o == { actions, foot, bodyCls, overlay, noTb })
  const page = (title, body, o = {}) => `<div class="v1${o.cls ? " " + o.cls : ""}">${o.noTb ? "" : toolbar(title, { back: true, actions: o.actions })}
    <div class="body ${o.bodyCls || ""}">${body}</div>${o.after || ""}${o.foot === false ? "" : footer()}${o.overlay || ""}</div>`;
  const scanAction = (go) => `<button data-go="${go}" aria-label="Ler código de barras">${ic("barcode")}</button>`;
  // Barra de busca verde (fragment_facing / activity_search_product_demote)
  const searchBar = (q, go, empty) => `<div class="ops-sbar"><div class="ops-sin"><input placeholder="Pesquise por código ou ean" value="${esc(q || "")}" aria-label="Pesquise por código ou ean">
    <button ${q ? `data-go="${go}"` : `data-toast="${empty}"`} aria-label="Buscar">${ic("search")}</button></div></div>`;
  const tip = () => `<div class="ops-tip">${ic("north_west")}<span>Pesquise por código ou ean</span></div>`;
  const bigScan = (go, cls = "") => `<button class="ops-big ${cls}" data-go="${go}">${ic("barcode")}LER CÓDIGO DE BARRAS</button>`;

  // Leitor ML Kit genérico (ml_kit_generic_center.xml): toolbar oculta, botões sobre a câmera, zoom, texto e CONCLUIR
  const reader = (found, zoom = 1, overlay = "") => `<div class="v1 ops-cam">
    <div class="ops-scene" data-go="${found}" title="Toque no código para simular a leitura"><div class="ops-shelf"></div><div class="ops-label"><b>${P.name}</b><span class="ops-bars"></span><small>${P.gtin}</small><i>R$ ${P.price}</i></div><div class="ops-aim"></div></div>
    <div class="ops-topb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><button data-go="buscaProduto" aria-label="Buscar produto">${ic("search")}</button>
      <button data-toast="Lanterna ligada" aria-label="Lanterna">${ic("flash_on")}</button><button data-toast="Câmera trocada" aria-label="Trocar câmera">${ic("flip_camera_android")}</button></div>
    <div class="ops-zoom">${[1, 2, 3].map((z) => `<button class="${z === zoom ? "on" : ""}" data-toast="Zoom ${z}x">${z === zoom ? z + "x" : z}</button>`).join("")}</div>
    <div class="ops-hint">Aponte a câmera para o código de barras</div>
    <button class="ops-fin" data-go="back">CONCLUIR</button>${overlay}</div>`;

  // Foto fictícia (gôndola com o produto) desenhada em CSS
  const photo = (n = 0, cls = "") => `<div class="ops-photo p${n % 3} ${cls}"><span></span><span></span><span></span></div>`;

  // ---------- registro: cada tela nas duas versões, com o destino da lista de rebaixas de cada uma ----------
  const ROOT = { v1: { demote: "rebaixa", fitas: "fitas" }, v2a: { demote: "rebaixas", fitas: "fitas" } };
  const R = {}; // id → (ctx, ver) => html
  const def = (vers, meta, fn) => {
    R[meta.id] = fn;
    vers.forEach((v) => REDRAW.add(v, { ...meta, render: (ctx) => fn(ctx, v) }));
  };
  const draw = (id, ctx, ver, state) => R[id]({ ...ctx, state: state || "conteudo" }, ver);
  // outra tela do registro (busca manual de produto etc.)
  const other = (id, ctx, ver) => { const s = (window.REG[ver] || []).find((x) => x.id === id); return s ? s.render({ ...ctx, state: (s.implStates || s.states || ["conteudo"])[0] }) : ""; };

  /* ======================= FACING ======================= */
  const facingBody = (q) => `<div class="ops-fc">${searchBar(q, "facingConfig", "Preencha o campo de busca antes!")}${tip()}${bigScan("leitorFacing")}</div>`;
  def(["v1"], {
    id: "facing", group: "Facing", title: "Facing", cls: "view/menus/facing/FacingFragment",
    states: ["conteudo", "buscando", "toastCampoVazio", "produtoEncontrado", "toastErro", "leitorCodigo"],
  }, (ctx, v) => {
    const base = (q) => shell("Facing", facingBody(q)).replace('<div class="body">', '<div class="body white">');
    switch (ctx.state) {
      case "buscando": return loading(base(P.gtin));
      case "toastCampoVazio": return toast(base(""), "Preencha o campo de busca antes!");
      case "produtoEncontrado": return draw("facingConfig", ctx, v);
      case "toastErro": return toast(base("7890000000000"), "Produto não encontrado.");
      case "leitorCodigo": return draw("leitorFacing", ctx, v);
      default: return base("");
    }
  });

  def(["v1", "v2a"], {
    id: "leitorFacing", group: "Facing", title: "Leitor de código (facing)", cls: "view/menus/facing/eanReader/ReadEanFacingMLKit",
    states: ["conteudo", "zoomSelecionado", "buscaManual", "buscando", "produtoEncontrado", "toastErro"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "zoomSelecionado": return reader("facingConfig", 2);
      case "buscaManual": return other("buscaProduto", ctx, v) || reader("facingConfig");
      case "buscando": return loading(reader("facingConfig"));
      case "produtoEncontrado": return draw("facingConfig", ctx, v);
      case "toastErro": return toast(reader("facingConfig"), "Produto não encontrado.");
      default: return reader("facingConfig");
    }
  });

  const FACING_ROWS = [["A4 Vertical", 2], ["A5 Vertical", 1], ["A6 Vertical", 0], ["Etiqueta 90x38mm", 4], ["Fita 1000x30mm", 0]];
  def(["v1", "v2a"], {
    id: "facingConfig", group: "Facing", title: "Configurar Facing", cls: "view/menus/facing/FacingConfigActivity",
    states: ["conteudo", "listaCarregada", "filtradoPorParametroMotor", "semParametroMotor", "limiteMinimo", "limiteMaximo", "salvarHabilitado", "salvo", "toastErro", "tecladoAberto"],
  }, (ctx, v) => {
    const s = ctx.state;
    if (s === "salvo") return draw("facingConfirmacao", ctx, v);
    let rows = FACING_ROWS.map((r) => [...r]);
    if (s === "filtradoPorParametroMotor") rows = rows.slice(0, 2);
    if (s === "limiteMinimo") rows[0][1] = 0;
    if (s === "limiteMaximo") rows[0][1] = 99;
    if (s === "salvarHabilitado" || s === "toastErro") rows[0][1] = 3;
    const enabled = ["salvarHabilitado", "toastErro", "limiteMaximo", "limiteMinimo"].includes(s);
    const body = `<div class="ops-fcfg">
      <div class="ops-fch"><b>${M.currentStore.code} - ${M.currentStore.name.toUpperCase()}</b><strong>${P.name}</strong></div>
      <div class="ops-fclh"><span>Formato</span><span>Quantidade</span></div>
      <div class="ops-fcl">${rows.map(([l, q], i) => `<div class="ops-fci${i === 0 && /limite/.test(s) ? " hl" : ""}"><span class="l">${l}</span>
        <button class="pm${q <= 0 ? " off" : ""}" ${q <= 0 ? 'data-toast="Quantidade mínima: 0"' : 'data-toast="Quantidade diminuída"'} aria-label="Diminuir">${ic("remove")}</button>
        <b>${q}</b><button class="pm${q >= 99 ? " off" : ""}" ${q >= 99 ? 'data-toast="Quantidade máxima: 99"' : 'data-toast="Quantidade aumentada"'} aria-label="Aumentar">${ic("add")}</button></div>`).join("")}</div>
      <button class="ops-save${enabled ? "" : " off"}" ${enabled ? 'data-go="facingConfirmacao"' : 'data-toast="Altere alguma quantidade para salvar"'}>SALVAR</button></div>`;
    const html = page("Configurar Facing", body, { bodyCls: "white ops-col", foot: s !== "tecladoAberto", after: s === "tecladoAberto" ? keyboard() : "" });
    return s === "toastErro" ? toast(html, "Não foi possível salvar o facing. Tente novamente.") : html;
  });

  def(["v1", "v2a"], {
    id: "facingConfirmacao", group: "Facing", title: "Alteração salva (facing)", cls: "view/menus/facing/FacingConfirmationActivity", states: ["conteudo"],
  }, () => page("Alteração Salva", `<div class="ops-done">${ic("check_circle", "color:#0B877D")}<b>Dados Atualizados com sucesso</b></div>
      <button class="ops-save" data-go="back">LER OUTRO CÓDIGO</button>`, { bodyCls: "white ops-col", foot: false }));

  /* ======================= FITAS ======================= */
  const fitasEmpty = `<div class="ops-fitas">${ic("bookmark")}<b>Fitas personalizadas</b><span>Crie novas fitas e personalize seus produtos</span></div>`;
  const fitasHome = (ctx, v, overlay = "") => v === "v1"
    ? shell("Fitas", fitasEmpty, { fab: "fitaNova", overlay })
    : window.V2A_SHELL.tabShell(ctx, "", fitasEmpty, { flush: true, overlay: `<button class="sqFab" data-go="fitaNova" aria-label="Nova fita">${ic("add")}</button>${overlay}` });
  def(["v1", "v2a"], {
    id: "fitas", group: "Fitas", title: "Fitas", cls: "view/menus/fitas/FitasHomeFragment",
    states: ["conteudo", "carregandoDinamicas", "erroDinamicas", "semDinamicaFita", "novaFita"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregandoDinamicas": return loading(fitasHome(ctx, v));
      case "erroDinamicas": return toast(fitasHome(ctx, v), "Não foi possível baixar as dinamicas");
      case "semDinamicaFita": return toast(fitasHome(ctx, v), "Nenhuma dinâmica tipo fita encontrada.");
      case "novaFita": return draw("fitaConfig", ctx, v);
      default: return fitasHome(ctx, v);
    }
  });
  // v2 atual: FitasHomeFragment.kt usa a mesma fragment_fitas.xml dentro do MenuActivity (cabeçalho e barra inferior)

  // FitasMainActivity (activity_poster_main.xml): toolbar "Nova fita", abas CONFIGURAR / VISUALIZAR; container_info sempre oculto
  const fitaMain = (tab, body, o = {}) => `<div class="v1">${o.kb ? "" : `${toolbar("Nova fita", { back: true })}
    <div class="ops-tabs"><button class="${tab === 0 ? "on" : ""}" data-go="fitaConfig">CONFIGURAR</button><button class="${tab === 1 ? "on" : ""}" data-go="fitaVisualizar">VISUALIZAR</button></div>`}
    <div class="body ops-fbody">${body}</div>${o.kb ? keyboardAbc() : footer()}${o.overlay || ""}</div>`;
  const FITA_FIELDS = [
    { label: "Descrição", value: "ARROZ TIO JOÃO 5KG" },
    { label: "Preço", value: "24,90", pre: "R$" },
    { label: "Validade da oferta", value: "22/12/2026", icon: "calendar_month" },
  ];
  const FITA_FORMATS = ["Fita 1000x30mm", "Fita 600x30mm"];
  const FITA_THEMES = ["Neutro", "Oferta Amarela"];
  const radio = (on) => `<span class="rd ${on ? "on" : ""}"></span>`;
  const fitaConfigBody = (o = {}) => `<div class="ops-fcard">
    <div class="ops-ft">Campos</div>
    ${(o.fields || FITA_FIELDS).map((f) => `<div class="ops-fld${f.dis ? " dis" : ""}${f.err ? " err" : ""}"><div class="tf"><span class="lbl">${f.label}</span>${f.pre ? `<span class="pre">${f.pre}</span>` : ""}<input value="${f.value}" ${f.dis ? "disabled" : ""}>${f.icon ? ic(f.icon, "color:#0B877D") : ""}</div>${f.help ? `<small>${f.help}</small>` : ""}</div>`).join("")}
    ${o.oneFormat ? "" : `<div class="ops-ft">Escolha o formato:</div>${FITA_FORMATS.map((n, i) => `<label class="opt1" data-toast="Formato ${n} selecionado">${radio(!o.noSel && i === 0)}${n}</label>`).join("")}`}
    ${o.oneTheme ? "" : `<div class="ops-ft">Escolha um tema:</div>${FITA_THEMES.map((n, i) => `<label class="opt1" data-toast="Tema ${n} selecionado">${radio(!o.noSel && i === 0)}${n}</label>`).join("")}`}
    ${o.kb ? "" : `<button class="ops-next${o.dis ? " off" : ""}" ${o.dis ? 'data-toast="Preencha os campos e escolha formato e tema"' : 'data-go="fitaVisualizar"'}>PRÓXIMO</button>`}</div>`;

  def(["v1", "v2a"], {
    id: "fitaNova", group: "Fitas", title: "Nova fita", cls: "view/menus/fitas/FitasMainActivity",
    states: ["conteudo", "tecladoAberto", "carregandoCampos", "semDinamicaFita", "dialogErroModelo", "sucesso"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "tecladoAberto": return fitaMain(0, fitaConfigBody({ kb: true }), { kb: true });
      case "carregandoCampos": return loading(fitaMain(0, ""));
      case "semDinamicaFita": return toast(fitasHome(ctx, v), "Nenhuma dinâmica tipo fita encontrada.");
      case "dialogErroModelo": return popup(fitaMain(0, fitaConfigBody()), "Oops!", "Erro na geração de cartaz avulso", "fitaNova", "OK");
      case "sucesso": return fitasHome(ctx, v);
      default: return fitaMain(0, fitaConfigBody());
    }
  });

  def(["v1", "v2a"], {
    id: "fitaConfig", group: "Fitas", title: "Fita · Configurar", cls: "view/menus/fitas/FitasConfigFragment",
    states: ["conteudo", "formatoUnico", "temaUnico", "proximoDesabilitado", "tecladoAberto", "estadosDeCampo"],
  }, (ctx) => {
    switch (ctx.state) {
      case "formatoUnico": return fitaMain(0, fitaConfigBody({ oneFormat: true }));
      case "temaUnico": return fitaMain(0, fitaConfigBody({ oneTheme: true }));
      case "proximoDesabilitado": return fitaMain(0, fitaConfigBody({ dis: true, noSel: true, fields: [FITA_FIELDS[0], { ...FITA_FIELDS[1], value: "", help: "Campo obrigatório" }, FITA_FIELDS[2]] }));
      case "tecladoAberto": return fitaMain(0, fitaConfigBody({ kb: true }), { kb: true });
      case "estadosDeCampo": return fitaMain(0, fitaConfigBody({ dis: true, fields: [
        { ...FITA_FIELDS[0], dis: true, help: "Sem permissão para alterar este campo" },
        { ...FITA_FIELDS[1], value: "", help: "Campo obrigatório" },
        { ...FITA_FIELDS[2], value: "31/02/2026", err: true, help: "Campo inválido!" }] }));
      default: return fitaMain(0, fitaConfigBody());
    }
  });

  // Pré-visualização da fita (WebView): faixa longa com descrição e preço
  const fitaArt = () => `<div class="ops-fita"><span class="t">OFERTA</span><b>ARROZ TIO JOÃO 5KG</b><span class="p"><small>R$</small>24<sup>,90</sup></span><span class="v">Válido até 22/12/2026</span></div>`;
  const PRINTERS = ["ZT230 · Loja 02 (192.168.0.50)", "PM43 · Depósito (192.168.0.51)"];
  const fitaPreview = (o = {}) => fitaMain(1, `<div class="ops-web">${o.loading ? `<div class="ops-pbar"></div>` : fitaArt()}</div>
    <div class="ops-pfoot"><button class="ops-print${o.dis ? " off" : ""}" ${o.dis ? 'data-toast="Revise os campos da fita antes de imprimir"' : 'data-go="fitaSucesso"'}>Imprimir</button></div>`, { overlay: o.overlay });
  def(["v1", "v2a"], {
    id: "fitaVisualizar", group: "Fitas", title: "Fita · Visualizar", cls: "view/menus/fitas/FitaPreviewFragment",
    states: ["conteudo", "carregandoPreview", "imprimirDesabilitado", "dialogSelecaoImpressora", "imprimindo", "dialogErroImpressora", "erroPrepararFita", "sucesso", "dialogErroSalvar"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregandoPreview": return fitaPreview({ loading: true });
      case "imprimirDesabilitado": return fitaPreview({ dis: true });
      case "dialogSelecaoImpressora": return fitaPreview({ overlay: `<div class="scrim"></div><div class="ops-alert" role="dialog"><p class="q">Selecione qual será a impressora de saída.</p>
        ${PRINTERS.map((p, i) => `<label class="opt1" data-toast="Impressora ${esc(p)}">${radio(i === 0)}${p}</label>`).join("")}
        <div class="bt"><button data-go="fitaVisualizar">Cancelar</button><button data-go="fitaSucesso">Imprimir</button></div></div>` });
      case "imprimindo": return loading(fitaPreview());
      case "dialogErroImpressora": return popup(fitaPreview(), "Atenção", "Não encontramos a impressora na rede da loja. Tente novamente.", "fitaVisualizar", "OK", "warning", "#F19718");
      case "erroPrepararFita": return toast(fitaPreview(), "Erro ao preparar a fita Tente novamente.");
      case "sucesso": return draw("fitaSucesso", ctx, v);
      case "dialogErroSalvar": return popup(fitaPreview(), "Erro", "Erro ao salvar o cartaz", "fitaVisualizar", "OK");
      default: return fitaPreview();
    }
  });

  def(["v1", "v2a"], {
    id: "fitaSucesso", group: "Fitas", title: "Enviado para impressão (fita)", cls: "view/menus/fitas/FitasSuccessActivity",
    states: ["conteudo", "mensagemCustomizada", "voltar"],
  }, (ctx, v) => {
    if (ctx.state === "voltar") return fitasHome(ctx, v);
    const btn = ctx.state === "mensagemCustomizada" ? "Imprimir outra fita" : "Finalizar";
    return `<div class="v1"><div class="body white ops-succ"><div class="c"><span class="ring">${ic("print")}</span><b>Enviado para impressão</b></div>
      <button class="ops-fin2" data-go="${ROOT[v].fitas}">${btn}</button></div></div>`;
  });

  // Telas mortas (nenhuma classe instancia): desenho fiel ao XML, com aviso discreto
  const deadNote = (t) => `<div class="ops-dead">${ic("block")}${t}</div>`;
  def(["v1", "v2a"], {
    id: "fitaDinamica", group: "Fitas", title: "Fita · Dinâmica", cls: "view/menus/fitas/ProductDescriptionFragment", states: ["conteudo"],
  }, () => `<div class="v1">${toolbar("Nova fita", { back: true })}<div class="ops-tabs"><button class="on" data-toast="Aba DINÂMICA (comentada no código)">DINÂMICA</button><button data-go="fitaConfig">CONFIGURAR</button><button data-go="fitaVisualizar">VISUALIZAR</button></div>
    <div class="body">${deadNote("Aba comentada em FitasMainActivity (não aparece no app)")}<div class="ops-dyntxt">Esse produto possui as seguintes dinâmicas comerciais pré-formatadas</div>
    ${M.dynamics.slice(0, 3).map((d, i) => `<button class="dyn1 ops-dyn${i === 0 ? " on" : ""}" data-go="fitaConfig">${radio(i === 0)}<div class="m"><b>${d.name}</b>${d.rows.map(([k, val]) => `<div class="kv"><span>${k}</span><span>${val}</span></div>`).join("")}</div>${ic("chevron_right", "color:#999")}</button>`).join("")}</div>${footer()}</div>`);

  def(["v1", "v2a"], {
    id: "fitaCampos", group: "Fitas", title: "Fita · Campos (sem uso)", cls: "view/menus/fitas/FitasFieldsFragment", states: ["conteudo"],
  }, () => fitaMain(0, `${deadNote("Fragment sem uso: nenhuma classe o cria")}<div class="ops-fcard"><div class="ops-ft">Campos</div>
    ${FITA_FIELDS.map((f) => `<div class="ops-fld"><div class="tf"><span class="lbl">${f.label}</span>${f.pre ? `<span class="pre">${f.pre}</span>` : ""}<input value="${f.value}">${f.icon ? ic(f.icon, "color:#0B877D") : ""}</div></div>`).join("")}
    <button class="ops-next" data-go="fitaFormato">PRÓXIMO</button></div>`));

  def(["v1", "v2a"], {
    id: "fitaFormato", group: "Fitas", title: "Fita · Formato (sem uso)", cls: "view/menus/fitas/CartazSelectFragment", states: ["conteudo"],
  }, () => fitaMain(0, `${deadNote("Fragment sem uso: nenhuma classe o cria")}<div class="ops-fcard"><div class="ops-ft">Escolha o formato:</div>
    ${FITA_FORMATS.map((n, i) => `<label class="opt1" data-toast="Formato ${n} selecionado">${radio(i === 0)}${n}</label>`).join("")}
    <button class="ops-next" data-go="fitaVisualizar">PRÓXIMO</button></div>`));

  /* ======================= REBAIXA ======================= */
  const R0 = M.searchResults;
  const DEMOTES = {
    pend: [[R0[0], "18/12/2026"], [R0[2], "17/12/2026"]],
    apr: [[R0[1], "15/12/2026"]],
    rep: [[R0[3], "12/12/2026"]],
  };
  const demoteGroup = (t, list) => `<div class="ops-grp">${t}${ic("expand_less")}</div>${list.map(([p, d]) => `<button class="ops-dem" data-go="rebaixaDetalhe"><span class="m"><b>${p.name}</b><small>${p.gtin}</small></span><span class="d">${d}</span></button>`).join("")}`;
  const demoteList = (titles) => `<div class="ops-dlist">${demoteGroup(titles[0], DEMOTES.pend)}${demoteGroup(titles[1], DEMOTES.apr)}${demoteGroup(titles[2], DEMOTES.rep)}</div>`;
  const demoteEmpty = `<div class="ops-dempty">${ic("select_all")}<b>Nenhuma Solicitação</b></div>`;
  const rebaixaHome = (body) => shell("Solicitação de Rebaixa", body, { fab: "rebaixaBusca" });
  def(["v1"], {
    id: "rebaixa", group: "Rebaixa", title: "Solicitação de Rebaixa", cls: "view/menus/demote/RequestDemoteFragment",
    states: ["conteudo", "carregando", "vazio", "erroRede", "detalhe", "novaSolicitacao"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregando": return loading(rebaixaHome(""));
      case "vazio": return rebaixaHome(demoteEmpty);
      case "erroRede": return loading(toast(rebaixaHome(`<div class="ops-nopend"><div class="sun">${ic("wb_twilight")}</div><b>Nenhuma atividade pendente</b></div>`), "Falha na conexão. Verifique sua internet."));
      case "detalhe": return draw("rebaixaDetalhe", ctx, v);
      case "novaSolicitacao": return draw("rebaixaBusca", ctx, v);
      default: return rebaixaHome(demoteList(["Pendentes de Aprovação", "Aprovadas", "Reprovadas"]));
    }
  });

  const searchDemote = (q, o = {}) => page("Solicitação de Rebaixa", `<div class="ops-fc">${searchBar(q, "rebaixaProduto", "Digite um código ou EAN")}
    <div class="ops-help">${ic("north_west")}<span>Pesquise por código ou ean</span></div>${bigScan("leitorRebaixa", "b50")}</div>`,
    { bodyCls: "white", actions: scanAction("leitorRebaixa"), foot: !o.kb, after: o.kb ? keyboard() : "" });
  def(["v1", "v2a"], {
    id: "rebaixaBusca", group: "Rebaixa", title: "Solicitação de Rebaixa · buscar produto", cls: "view/menus/demote/SearchProductDemoteActivity",
    states: ["conteudo", "buscando", "produtoEncontrado", "semResultado", "toastErro", "leitorEan"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "buscando": return loading(searchDemote("arroz tio"));
      case "produtoEncontrado": return draw("rebaixaProduto", ctx, v);
      case "semResultado": return searchDemote("xyz123");
      case "toastErro": return toast(searchDemote("arroz tio"), "Falha ao buscar o produto. Tente novamente.");
      case "leitorEan": return draw("leitorRebaixa", ctx, v);
      default: return searchDemote("");
    }
  });

  def(["v1", "v2a"], {
    id: "leitorRebaixa", group: "Rebaixa", title: "Leitor de código (rebaixa)", cls: "view/menus/demote/ReadEanProductDemoteMLKit",
    states: ["conteudo", "zoomSelecionado", "buscaManual", "buscando", "produtoEncontrado", "semResultado", "toastErro"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "zoomSelecionado": return reader("rebaixaProduto", 2);
      case "buscaManual": return other("buscaProduto", ctx, v) || reader("rebaixaProduto");
      case "buscando": return loading(reader("rebaixaProduto"));
      case "produtoEncontrado": return draw("rebaixaProduto", ctx, v);
      case "toastErro": return toast(reader("rebaixaProduto"), "Falha ao buscar o produto. Tente novamente.");
      default: return reader("rebaixaProduto");
    }
  });

  const kvRow = (l, val, big) => `<div class="ops-kv${big ? " big" : ""}"><small>${l}</small><span>${val}</span></div>`;
  def(["v1", "v2a"], {
    id: "rebaixaProduto", group: "Rebaixa", title: "Solicitação de Rebaixa · produto", cls: "view/menus/demote/DemoteActivity", states: ["conteudo"],
  }, () => page("Solicitação de Rebaixa", `<div class="ops-prod">${kvRow("CÓDIGO", P.code, 1)}${kvRow("GTIN", P.gtin, 1)}${kvRow("PRODUTO", P.name, 1)}</div>
    <div class="ops-pfoot2"><button class="ops-big b50 c" data-go="rebaixaFotos">OK</button></div>`, { bodyCls: "white ops-col" }));

  const fotosPage = (n, o = {}) => page("Solicitação de Rebaixa", `<div class="ops-imgs">${n
    ? `<div class="ops-grid">${Array.from({ length: n }, (_, i) => `<div class="ops-gi" data-go="rebaixaFoto">${photo(i)}<button class="rm" data-toast="Foto removida" aria-label="Remover foto">${ic("delete")}</button></div>`).join("")}</div>`
    : `<div class="ops-desc">${ic("photo_camera")}<b>Envie uma foto comprovando a situação do produto</b><small>Verifique se a foto do produto está visível.</small></div>`}</div>
    <div class="ops-btns"><button class="ops-save${n >= 2 ? " off" : ""}" ${n >= 2 ? 'data-toast="Limite de 2 fotos"' : 'data-toast="Câmera aberta"'}>Tirar Foto</button>
    <button class="ops-save${n ? "" : " off"}" ${n ? 'data-go="rebaixaFormulario"' : 'data-toast="Tire ao menos uma foto"'}>Confirmar</button></div>`, { bodyCls: "ops-col ops-grey", foot: true }).replace("Solicitação de Rebaixa", "Adicionar Fotos do produto");
  def(["v1", "v2a"], {
    id: "rebaixaFotos", group: "Rebaixa", title: "Solicitação de Rebaixa · fotos", cls: "view/menus/demote/DemoteImagesSelectedActivity",
    states: ["conteudo", "comFotos", "limiteFotos", "fotoRemovida"],
  }, (ctx) => {
    switch (ctx.state) {
      case "comFotos": return fotosPage(1);
      case "limiteFotos": return fotosPage(2);
      case "fotoRemovida": return toast(fotosPage(0), "Foto removida");
      default: return fotosPage(0);
    }
  });

  const formPage = (o = {}) => page("Solicitação de Rebaixa", `<div class="ops-form">
    <div class="ops-fl">FOTOS</div><div class="ops-car">${[0, 1].map((i) => `<div data-go="rebaixaFoto">${photo(i)}</div>`).join("")}</div>
    <div class="ops-fl">QUANTIDADE DO PRODUTO EM ESTOQUE</div><div class="ops-in"><input placeholder="0" value="${o.valid ? "36" : ""}" inputmode="numeric" aria-label="Quantidade"></div>
    <div class="ops-fl">DATA DE VALIDADE DO PRODUTO</div><div class="ops-in" data-toast="Seletor de data aberto"><input placeholder="00/00/0000" value="${o.valid ? "28/12/2026" : ""}" readonly aria-label="Data de validade">${ic("calendar_month", "color:#0B877D")}</div>
    ${o.price ? `<div class="ops-fl">PREÇO ATUAL DO PRODUTO</div><div class="ops-in"><input placeholder="R$ 0,00" value="R$ 24,90" aria-label="Preço atual"></div>` : ""}
    <div class="ops-fl">OBSERVAÇÃO (OPCIONAL)</div><div class="ops-area"><span>Escreva um comentário sobre a solicitação</span>${o.valid ? "Produto próximo ao vencimento" : ""}</div>
    </div><div class="ops-pfoot2"><button class="ops-adv${o.valid ? " on" : ""}" ${o.valid ? 'data-go="rebaixaFormulario"' : 'data-toast="Informe a quantidade e a data de validade"'}>Avançar</button></div>`, { bodyCls: "white ops-col", overlay: o.overlay || "" });
  const calendar = () => `<div class="scrim"></div><div class="ops-cal" role="dialog"><div class="h"><small>2026</small><b>seg., 28 de dez.</b></div>
    <div class="m">dezembro 2026</div><div class="g">${["D", "S", "T", "Q", "Q", "S", "S"].map((d) => `<i>${d}</i>`).join("")}${"<span></span>".repeat(2)}${Array.from({ length: 31 }, (_, i) => `<span class="${i + 1 === 28 ? "on" : ""}">${i + 1}</span>`).join("")}</div>
    <div class="bt"><button data-go="rebaixaFormulario">CANCELAR</button><button data-go="rebaixaFormulario">OK</button></div></div>`;
  def(["v1", "v2a"], {
    id: "rebaixaFormulario", group: "Rebaixa", title: "Solicitação de Rebaixa · formulário", cls: "view/menus/demote/DemoteFormActivity",
    states: ["conteudo", "precoNaoEncontrado", "precoEncontrado", "formularioValido", "enviando", "dialogErroSolicitacao", "dialogSucesso", "seletorData"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "precoNaoEncontrado": return formPage({ price: true });
      case "formularioValido": return formPage({ valid: true });
      case "enviando": return loading(formPage({ valid: true }));
      case "dialogErroSolicitacao": return alert(formPage({ valid: true }), "Aviso", "Já existe uma solicitação de rebaixa pendente para este produto.", "rebaixaFormulario");
      case "dialogSucesso": return alert(formPage({ valid: true }), "Aviso", "Solicitação criada com sucesso", ROOT[v].demote);
      case "seletorData": return formPage({ overlay: calendar() });
      default: return formPage();
    }
  });

  def(["v1", "v2a"], {
    id: "rebaixaFoto", group: "Rebaixa", title: "Foto (tela cheia)", cls: "view/menus/demote/PreviewImageActivity", states: ["conteudo", "fotoRemota"],
  }, (ctx) => `<div class="v1 ops-black"><button class="ops-x" data-go="back" aria-label="Fechar">${ic("close")}</button>
    <div class="ops-full">${photo(ctx.state === "fotoRemota" ? 1 : 0, "big")}</div></div>`);

  const DETAIL = { 1: ["Pendente", "#123C5F"], 2: ["Aprovada", "#0a786f"], 4: ["Aprovada", "#0a786f"], 3: ["Reprovada", "#E53935"] };
  const detail = (st, o = {}) => {
    const [label, color] = DETAIL[st];
    const p = R0[st === 1 ? 0 : st === 3 ? 3 : 1];
    return page("Detalhe da Solicitação", `<div class="ops-det">
      ${kvRow("CÓDIGO", p.code)}${kvRow("GTIN", p.gtin)}${kvRow("DESCRIÇÃO", p.name)}
      <div class="ops-kv"><small>STATUS</small><span><em class="ops-st" style="background:${color}">${label}</em></span></div>
      ${o.comment ? `<div class="ops-kv"><small>COMENTÁRIO DO AVALIADOR</small><span style="${o.comment === "Nenhum comentário" ? "color:#BDBDBD" : ""}">${o.comment}</span></div>` : ""}
      ${st === 2 ? kvRow("PREÇO APROVADO", "R$ 19,90") + kvRow("VIGÊNCIA", "18/12/2026 - 28/12/2026") : ""}
      <div class="ops-kv"><small>FOTOS</small><div class="ops-car sm">${[0, 1].map((i) => `<div data-go="rebaixaFoto">${photo(i)}</div>`).join("")}</div></div>
      ${kvRow("MOTIVO DA SOLICITAÇÃO", "Produto próximo ao vencimento")}${kvRow("VALIDADE DO PRODUTO", "28/12/2026")}${kvRow("QUANTIDADE DE ITENS EM ESTOQUE", "36")}</div>`,
      { bodyCls: "white", overlay: o.overlay || "" });
  };
  def(["v1", "v2a"], {
    id: "rebaixaDetalhe", group: "Rebaixa", title: "Detalhe da solicitação", cls: "view/menus/demote/DetailDemoteActivity",
    states: ["conteudo", "carregando", "aprovado", "aprovadoStatus4", "reprovado", "semComentario", "comComentario", "previewFoto"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregando": return loading(page("Detalhe da Solicitação", "", { bodyCls: "white" }));
      case "aprovado": return detail(2);
      case "aprovadoStatus4": return detail(4);
      case "reprovado": return detail(3, { comment: "Estoque acabará antes do vencimento." });
      case "semComentario": return detail(1, { comment: "Nenhum comentário" });
      case "comComentario": return detail(2);
      case "previewFoto": return draw("rebaixaFoto", { ...ctx, state: "fotoRemota" }, v, "fotoRemota");
      default: return detail(1);
    }
  });

  // DemoteListActivity: lista antiga com dados de teste (3 itens fixos por grupo); nenhum caminho do app abre
  def(["v1", "v2a"], {
    id: "rebaixaLista", group: "Rebaixa", title: "Lista de rebaixas (antiga)", cls: "view/menus/demote/DemoteListActivity", states: ["conteudo", "toastErro"],
  }, (ctx) => {
    const g = (t) => `<div class="ops-grp">${t}${ic("expand_less")}</div>${[1, 2, 3].map((i) => `<button class="ops-dem" data-go="rebaixaDetalhe"><span class="m"><b>Produto teste ${i}</b><small>789100000000${i}</small></span><span class="d">0${i}/12/2026</span></button>`).join("")}`;
    const html = page("Solicitação de Rebaixa", `<div class="ops-dlist">${g("Pendente de Aprovação")}${g("Aprovado")}${g("Reprovado")}</div>`,
      { foot: false, overlay: `<button class="fab1" data-go="rebaixaBusca" aria-label="Nova solicitação">${ic("add")}</button>` });
    return ctx.state === "toastErro" ? toast(html, "Falha ao carregar as solicitações.") : html;
  });

  /* ======================= POSITIVAÇÃO ======================= */
  const POS = [
    { main: "ARROZ TIO JOÃO TIPO 1 5KG", sec: "Ponta de gôndola · Corredor 4", dep: "MERCEARIA", fmt: "A4V", dyn: "DE/POR", theme: "amarela", h: 1, price: "24,90", from: "29,90" },
    { main: "CERVEJA HEINEKEN LATA 350ML", sec: "Ilha de bebidas", dep: "BEBIDAS", fmt: "A5H", dyn: "LEVE 3 PAGUE 2", theme: "neutro", h: 0, price: "4,99", from: false },
    { main: "BANANA PRATA KG", sec: "", dep: "HORTIFRUTI", fmt: "A6V", dyn: "REGULAR", theme: "horti", h: 1, price: "6,98", from: false },
    { main: "CAFÉ PILÃO 500G", sec: "Gôndola 7", dep: "MERCEARIA", fmt: "A4V", dyn: "CLUBE", theme: "natal", h: 0, price: "15,90", from: false },
  ];
  const posCard = (p, i, o) => {
    const img = o.noThumb && i === 0 ? `<div class="ops-noimg">${ic("image_not_supported")}</div>`
      : o.tab === 1 ? `<div class="ops-pphoto">${photo(i)}<div class="pst">${window.POSTER_ART({ theme: p.theme, name: p.main, price: p.price, from: p.from, w: 70 })}</div></div>`
        : `<div class="ops-thumb">${window.POSTER_ART({ theme: p.theme, name: p.main, price: p.price, from: p.from, w: 120 })}</div>`;
    const go = o.tab === 1 ? 'data-go="positivacaoImagem"' : o.noPerm ? 'data-toast="Sem permissão para positivar"' : o.camDenied ? 'data-toast="Você deve autorizar o uso da câmera para fazer positivações"' : 'data-go="camera"';
    const sec = o.noSec ? "" : p.sec;
    const dep = o.noDep ? "" : p.dep;
    return `<button class="ops-mc${p.h ? " tall" : ""}" ${go}>${img}<span class="ops-mt"><b>${p.main}</b>${sec ? `<small>${sec}</small>` : ""}
      <span class="tags">${dep ? `<i class="dep">${dep}</i>` : ""}<i class="${dep ? "fmt" : "fmt alt"}">${p.fmt}</i><i class="${dep ? "dyn" : "dyn alt"}">${p.dyn}</i></span></span></button>`;
  };
  const grid = (o) => {
    const list = o.empty ? [] : o.tab === 1 ? POS.slice(0, 2) : POS;
    const cols = [[], []];
    list.forEach((p, i) => cols[i % 2].push(posCard(p, i, o)));
    return `<div class="ops-mas">${cols.map((c) => `<div class="col">${c.join("")}</div>`).join("")}</div>`;
  };
  const posPage = (ctx, v, o = {}) => {
    const tab = o.tab || 0, pend = o.pend == null ? 4 : o.pend, done = o.done == null ? 2 : o.done;
    return `<div class="v1"><div class="ops-pbar2"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="m"><b>${M.pendingPositivations[0].name}</b><small>16/12/2026 09:00</small></div></div>
      <div class="ops-ptabs${v === "v2a" ? " ops-v2" : ""}"><button class="${tab === 0 ? "on" : ""}" data-go="positivacaoGrade">PENDENTES (${pend})</button><button class="${tab === 1 ? "on" : ""}" data-toast="Aba POSITIVADOS (${done})">POSITIVADOS (${done})</button></div>
      <div class="body ops-grey">${o.body != null ? o.body : grid({ ...o, tab })}</div>${footer()}${o.overlay || ""}</div>`;
  };
  def(["v1", "v2a"], {
    id: "positivacao", group: "Positivação", title: "Positivação", cls: "view/menus/positivation/PositivationActivity",
    states: ["conteudo", "carregando", "recarregandoAposPositivar", "toastErro"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregando": return loading(posPage(ctx, v, { body: "", pend: 0, done: 0 }));
      case "recarregandoAposPositivar": return loading(posPage(ctx, v, { pend: 3, done: 3 }));
      case "toastErro": return toast(posPage(ctx, v, { body: "", pend: 0, done: 0 }), "Erro ao carregar as positivações.");
      default: return posPage(ctx, v);
    }
  });

  def(["v1", "v2a"], {
    id: "positivacaoGrade", group: "Positivação", title: "Positivação · grade de fotos", cls: "view/menus/positivation/PositivationMasonryFragment",
    states: ["conteudo", "abaPendentes", "abaPositivados", "carregandoMiniaturas", "semMiniatura", "semDescricaoSecundaria", "semDepartamento", "vazio", "cliquePendenteSemPermissao", "cliquePendenteComPermissao", "toastSemPermissaoCamera", "cliquePositivado"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "abaPositivados": return posPage(ctx, v, { tab: 1 });
      case "carregandoMiniaturas": return loading(posPage(ctx, v, { body: `<div class="ops-mas">${[0, 1].map(() => `<div class="col"><div class="ops-mc ld"><span class="ops-gif"></span></div><div class="ops-mc ld"><span class="ops-gif"></span></div></div>`).join("")}</div>` }));
      case "semMiniatura": return posPage(ctx, v, { noThumb: true });
      case "semDescricaoSecundaria": return posPage(ctx, v, { noSec: true });
      case "semDepartamento": return posPage(ctx, v, { noDep: true });
      case "vazio": return posPage(ctx, v, { empty: true, pend: 0 });
      case "cliquePendenteSemPermissao": return posPage(ctx, v, { noPerm: true });
      case "cliquePendenteComPermissao": return draw("camera", ctx, v);
      case "toastSemPermissaoCamera": return toast(posPage(ctx, v, { camDenied: true }), "Você deve autorizar o uso da câmera para fazer positivações");
      case "cliquePositivado": return draw("positivacaoImagem", ctx, v);
      default: return posPage(ctx, v);
    }
  });

  const posImage = (o = {}) => `<div class="v1"><div class="ops-pbar2"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="m"><b>${POS[0].main}</b><small>${POS[0].sec}</small></div></div>
    <div class="body ops-black ops-pimg">${o.loading ? "" : `<div class="ops-pphoto big${o.newer ? " n" : ""}">${photo(o.newer ? 2 : 0)}<div class="pst">${window.POSTER_ART({ theme: POS[0].theme, name: POS[0].main, w: 150 })}</div></div>`}</div>
    ${o.noBtn ? "" : `<div class="ops-pfoot2 white"><button class="btn1" ${o.camDenied ? 'data-toast="Você deve autorizar o uso da câmera para fazer positivações"' : 'data-go="camera"'}>Substituir foto</button></div>`}${o.overlay || ""}</div>`;
  def(["v1", "v2a"], {
    id: "positivacaoImagem", group: "Positivação", title: "Positivação · foto", cls: "view/menus/positivation/PositivationImageActivity",
    states: ["conteudo", "semPermissaoPositivarNovamente", "toastSemPermissaoCamera", "enviando", "fotoAtualizada", "toastErro"],
  }, (ctx) => {
    switch (ctx.state) {
      case "semPermissaoPositivarNovamente": return posImage({ noBtn: true });
      case "toastSemPermissaoCamera": return toast(posImage({ camDenied: true }), "Você deve autorizar o uso da câmera para fazer positivações");
      case "enviando": return loading(posImage());
      case "fotoAtualizada": return posImage({ newer: true });
      case "toastErro": return toast(posImage(), "Não foi possível enviar a foto. Tente novamente.");
      default: return posImage();
    }
  });

  // CameraActivity (activity_camera.xml): preview, linhas-guia, faixa preta inferior com miniatura e botão de foto
  const camera = (o = {}) => `<div class="v1 ops-camp${o.land ? " land" : ""}">
    <div class="ops-prev">${o.noCam ? "" : `<div class="ops-shelf"></div><div class="ops-target">${window.POSTER_ART({ theme: "amarela", w: o.land ? 150 : 170 })}</div>`}</div>
    ${o.noCam ? "" : `<div class="ops-lines ${o.landLines ? "l" : "p"}"></div>`}
    <button class="ops-back" data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><span class="ops-fmt">${o.landLines ? "A5H" : "A4"}</span>
    <div class="ops-dark"><div class="ops-th">${o.thumb === "hidden" ? "" : o.thumb === "none" ? `<div class="ops-noimg sm">${ic("image_not_supported")}</div>` : window.POSTER_ART({ theme: "amarela", w: 60 })}</div>
    <button class="ops-shot" data-go="cameraConfirmacao" aria-label="Tirar foto"></button></div>${o.overlay || ""}</div>`;
  def(["v1", "v2a"], {
    id: "camera", group: "Positivação", title: "Câmera", cls: "view/camera/CameraActivity",
    states: ["conteudo", "carregandoMiniatura", "miniaturaCarregada", "semMiniatura", "modeloPaisagem", "orientacaoPaisagemDispositivo", "semPermissaoCamera", "toastFalhaConfiguracao", "fotoCapturada"],
  }, (ctx, v) => {
    switch (ctx.state) {
      case "carregandoMiniatura": return camera({ thumb: "hidden" });
      case "semMiniatura": return camera({ thumb: "none" });
      case "modeloPaisagem": return camera({ landLines: true });
      case "orientacaoPaisagemDispositivo": return camera({ land: true });
      case "semPermissaoCamera": return camera({ noCam: true });
      case "toastFalhaConfiguracao": return toast(camera({ noCam: true }), "Configuration change");
      case "fotoCapturada": return draw("cameraConfirmacao", ctx, v);
      default: return camera();
    }
  });

  def(["v1", "v2a"], {
    id: "cameraConfirmacao", group: "Positivação", title: "Confirmar foto", cls: "view/camera/ConfirmationActivity", states: ["conteudo"],
  }, () => `<div class="v1 ops-camp conf"><div class="ops-prev">${photo(0, "big")}<div class="ops-target">${window.POSTER_ART({ theme: "amarela", w: 170 })}</div></div>
    <button class="ops-back" data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><span class="ops-fmt">A4</span>
    <div class="ops-dark"><div class="ops-th">${window.POSTER_ART({ theme: "amarela", w: 60 })}</div><button class="ops-ok" data-go="positivacao">CONCLUIR</button></div></div>`);
})();
