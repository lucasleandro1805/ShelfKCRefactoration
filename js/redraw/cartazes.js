/*
 * Telas redesenhadas à mão: grupo "Cartazes" (v1 e telas legadas do v2 atual + PosterTabsActivity do v2 atual).
 * Fonte: layouts e código do v1 (app/src/main/res/layout, view/menus/posterSeparate, util/filter) e do v2
 * (ui/features/poster/PosterTabsActivity). Ver js/redraw/_api.js.
 */
(function () {
  const M = window.MOCK;
  const { toolbar, ic } = window.V1_SHELL;
  const K = () => window.STATE_KIT;
  const BOTH = ["v1", "v2a"];
  const G = "Cartazes";
  const PKG = "view/menus/posterSeparate/";

  /* ---------- peças comuns ---------- */
  const radio = (on) => `<span class="rd ${on ? "on" : ""}"></span>`;
  // Caixa de diálogo do AlertDialog/SimpleDialogComp (Material antigo)
  const alertDlg = (title, body, btns) => `<div class="scrim"></div><div class="ctz-alert" role="dialog">${title ? `<h3>${title}</h3>` : ""}${body}
    <div class="ctz-alert-bt">${btns.map(([t, go]) => `<button data-go="${go}" data-toast="${t}">${t}</button>`).join("")}</div></div>`;
  // PopupDialog (priceComponents/popup_dialog.xml): ícone, título colorido pelo tema, mensagem e botão arredondado
  const popup = (tone, title, msg, btn, go) => `<div class="scrim"></div><div class="ctz-pop ${tone}" role="dialog">
    ${ic(tone === "err" ? "error" : "warning", "")}<b>${title}</b><p>${msg}</p>
    <div class="ctz-pop-bt"><button data-go="${go}" data-toast="${btn}">${btn}</button></div></div>`;
  const over = (html, ov) => K().over(html, ov);
  const toast = (html, t) => over(html, K().OV.toast(t));
  const loading = (html, t = "Carregando") => over(html, K().OV.loading(t));
  // ancestral da tela (para a lista de cartazes e a lista de avulsos, que mudam de id entre v1 e v2 atual)
  const listaAvulsos = (ctx) => (ctx.ver === "v2a" ? "cartazesAvulsos" : "cartazes");
  const draw = (ver, id, ctx, state) => {
    const s = (window.REG[ver] || []).find((x) => x.id === id);
    return s ? s.render({ ...ctx, state: state || (s.states || ["conteudo"])[0] }) : "";
  };

  /* =====================================================================
   * Novo cartaz (editor) — PosterMainActivity (activity_poster_main.xml)
   * ===================================================================== */
  const TABS_MAIN = [["cartazDinamica", "Dinâmica"], ["cartazCampos", "Campos"], ["cartazFormato", "Formato"], ["cartazFundo", "Fundo"], ["cartazVisualizar", "Visualizar"]];
  const editor = (o) => {
    const p = o.product || M.product;
    const info = o.info ? `<div class="ctz-info"><div><small>CÓDIGO</small>${p.code}</div><div><small>GTIN</small>${o.gtin || p.gtin}</div></div>` : "";
    const top = o.kb ? "" : `${toolbar(p.name, { back: true })}
      <div class="tabs1 ctz-tabs-main">${TABS_MAIN.map(([id, t]) => `<button class="${id === (o.tab || "cartazDinamica") ? "on" : ""}" data-go="${id}">${t}</button>`).join("")}</div>${info}`;
    return `<div class="v1">${top}<div class="body">${o.body}</div>${o.kb ? `<div class="kbd1">teclado aberto</div>` : ""}</div>`;
  };
  const dynBody = (sel = 0, list = M.dynamics) => `<div class="ctz-dyn-hint">Esse produto possui as seguintes dinâmicas comerciais pré-formatadas</div>
    ${list.map((d, i) => `<button class="dyn1" data-go="cartazCampos">${radio(i === sel)}<div class="m"><b>${d.name}</b>${d.rows.map(([k, v]) => `<div class="kv"><span>${k}</span><span>${v}</span></div>`).join("")}</div>${ic("chevron_right", "color:#999")}</button>`).join("")}`;
  const fieldsBody = () => `<div class="ctz-fields-t">Dinâmica De/Por</div><div class="ctz-fields">
    ${M.posterFields.map((f) => `<div class="tf"><span class="lbl">${f.label}</span>${f.kind === "money" ? `<span style="color:#666;margin-right:6px">R$</span>` : ""}<input value="${f.value}">${f.kind === "date" ? ic("calendar_month", "color:#0B877D") : f.kind === "list" ? ic("arrow_drop_down", "color:#555") : ""}</div>`).join("")}</div>`;
  const previewBody = (ctx, audit) => `<div class="ctz-prev">${window.POSTER_ART()}</div>
    <div class="qty1"><span>QUANTIDADE</span><button data-toast="Quantidade: 0">−</button><b>1</b><button data-toast="Quantidade: 2">+</button></div>
    ${audit ? `<div class="ctz-prev-bt"><button class="btn1" data-go="back" data-toast="Cartaz auditado">Salvar e continuar</button></div>`
      : `<div class="ctz-prev-bt"><button class="btn1 outline" data-go="${listaAvulsos(ctx)}" data-toast="Cartaz salvo com sucesso">Salvar cartaz</button><button class="btn1" data-go="${listaAvulsos(ctx)}" data-toast="Cartaz salvo com sucesso">Salvar e Finalizar</button></div>`}`;
  const HEINEKEN = { code: "330125", gtin: "7896045506873", name: "CERVEJA HEINEKEN LATA 350ML", price: "4,99" };
  const HEINEKEN_DYN = [
    { name: "REGULAR", rows: [["Preço", "R$ 4,99"]] },
    { name: "LEVE X PAGUE Y", rows: [["Leve", "3"], ["Pague", "2"], ["Preço", "R$ 4,99"]] },
  ];
  const editorRender = (ctx) => {
    switch (ctx.state) {
      case "semGtin": return editor({ info: true, gtin: "Sem código", body: dynBody() });
      case "tecladoAberto": return editor({ kb: true, tab: "cartazCampos", body: fieldsBody() });
      case "tecladoFechado": return editor({ info: true, tab: "cartazCampos", body: fieldsBody() });
      case "carregandoCampos": return loading(editor({ tab: "cartazCampos", body: fieldsBody() }));
      case "dialogErroModelo": return over(editor({ body: dynBody() }), popup("err", "Oops!", "Erro no geração de cartaz avulso", "Ok", "cartazEditor"));
      case "modoAuditoria": return editor({ tab: "cartazVisualizar", body: previewBody(ctx, true) });
      case "edicaoCartazExistente": return editor({ product: HEINEKEN, body: dynBody(1, HEINEKEN_DYN) });
      default: return editor({ body: dynBody() });
    }
  };
  const editorDef = (ver) => ({
    id: "cartazEditor", group: G, title: "Novo cartaz (editor)", cls: PKG + "PosterMainActivity",
    states: ["conteudo", "semGtin", "tecladoAberto", "tecladoFechado", "carregandoCampos", "dialogErroModelo", "modoAuditoria", "edicaoCartazExistente"],
    notes: ["Título da toolbar = descrição do produto. CÓDIGO/GTIN (container_info) começa escondido e só aparece depois que o teclado abre e fecha (PosterMainActivity:134-147).",
      "As abas levam às telas Cartaz · Dinâmica, Campos, Formato, Fundo e Visualizar."],
    render: editorRender,
  });
  REDRAW.add("v1", editorDef("v1"));
  REDRAW.add("v2a", editorDef("v2a"));

  /* =====================================================================
   * Novo Cartaz (busca antiga) — SearchPosterSeparateActivity (tela morta)
   * ===================================================================== */
  const buscaAntiga = (o = {}) => `<div class="v1">${toolbar("Novo Cartaz", { back: true, actions: `<button data-go="leitorCartaz" aria-label="Ler código de barras">${ic("barcode")}</button>` })}
    <div class="ctz-sbar"><div class="ctz-sbox"><input value="${o.q || ""}" placeholder="Pesquise por código, ean ou nome" aria-label="Pesquisar">
      <button data-toast="Pesquisando" aria-label="Pesquisar">${ic("search")}</button></div></div>
    <div class="body white">${o.list
      ? M.searchResults.map((r) => `<button class="ctz-sitem" data-go="cartazEditor"><span class="n">${r.name}</span><span class="c">${r.code}</span></button>`).join("")
      : `<div class="ctz-tip">${ic("north_west", "")}<span>Pesquise por código ou ean</span></div>`}</div>
    ${o.list ? "" : `<div class="ctz-readbtn"><button data-go="leitorCartaz">${ic("barcode")}LER CÓDIGO DE BARRAS</button></div>`}</div>`;
  REDRAW.add(BOTH, {
    id: "buscaCartazAntiga", group: G, title: "Novo Cartaz (busca antiga)", cls: PKG + "SearchPosterSeparateActivity",
    states: ["conteudo", "resultados", "semResultados", "dialogSemDinamicas", "dialogProdutoInativo"],
    notes: ["Registrada no manifest, mas nenhuma classe abre esta tela (tela morta). Ao tocar num produto com dinâmicas abre PosterMainActivity."],
    render: (ctx) => {
      const aviso = (m) => over(buscaAntiga({ q: "arroz tio", list: true }), alertDlg("Aviso", `<p>${m}</p>`, [["OK", "buscaCartazAntiga"]]));
      switch (ctx.state) {
        case "resultados": return buscaAntiga({ q: "arroz tio", list: true });
        case "semResultados": return toast(buscaAntiga({ q: "xyz123" }), "Registro não encontrado.");
        case "dialogSemDinamicas": return aviso("Não há preço ou promoção para o produto");
        case "dialogProdutoInativo": return aviso("Produto selecionado encontra-se inativo.");
        default: return buscaAntiga();
      }
    },
  });

  /* =====================================================================
   * Cartaz avulso em abas (antigo) — PosterSeparateTabsActivity + fragments PROMOÇÃO/FORMATO/TEMA/SALVAR
   * ===================================================================== */
  const OLD_TABS = [["cartazAntigoPromocao", "PROMOÇÃO"], ["cartazAntigoFormato", "FORMATO"], ["cartazAntigoTema", "TEMA"], ["cartazAntigoSalvar", "SALVAR"]];
  const oldFrame = (tab, body) => `<div class="v1">${toolbar("Descrição do Produto", { back: true })}
    <div class="tabs1 ctz-tabs-old">${OLD_TABS.map(([id, t]) => `<button class="${id === tab ? "on" : ""}" data-go="${id}">${t}</button>`).join("")}</div>
    <div class="body white">${body}</div></div>`;
  const promoBody = (open = 0) => M.dynamics.map((d, i) => `<div class="ctz-grp">
      <button class="ctz-grp-h" data-toast="${i === open ? "Grupo recolhido" : "Grupo expandido"}"><span>${d.name}</span>${ic(i === open ? "expand_less" : "expand_more")}</button>
      ${i === open ? `<div class="ctz-grp-b">${d.rows.map(([k, v]) => `<div class="ctz-attr"><span>${k}</span><b>${v}</b></div>`).join("")}
        <button class="ctz-btn-sel" data-go="cartazAntigoFormato" data-toast="Dinâmica selecionada">Selecionar</button></div>` : ""}</div>`).join("");
  const fmtBody = () => `<div class="ctz-oldbtns">${M.formats.map((f) => `<button data-go="cartazAntigoTema" data-toast="Formato ${f.name} selecionado">${f.name}</button>`).join("")}</div>`;
  const themeBody = () => `<div class="ctz-oldbtns">${M.themes.map((t) => `<button data-go="cartazAntigoSalvar" data-toast="Tema ${t.name} selecionado">${t.name}</button>`).join("")}</div>`;
  const saveBody = (ctx) => `<div class="ctz-save"><div class="ctz-web">${window.POSTER_ART()}</div>
    <button class="ctz-btn-save" data-go="back" data-toast="Cartaz salvo">Salvar Cartaz</button></div>`;

  REDRAW.add(BOTH, {
    id: "cartazAbasAntigo", group: G, title: "Descrição do Produto (abas antigas)", cls: PKG + "PosterSeparateTabsActivity",
    states: ["conteudo"],
    notes: ["Tela morta: registrada no manifest, nenhuma classe abre. Abas fixas PROMOÇÃO, FORMATO, TEMA e SALVAR (PosterSeparateAdapter).",
      "O código usa setContentView(activity_product_description), que não tem as abas: no app real a tela quebraria ao abrir. Desenhada como o código pretende."],
    render: () => oldFrame("cartazAntigoPromocao", promoBody()),
  });
  REDRAW.add(BOTH, {
    id: "cartazAntigoPromocao", group: G, title: "Cartaz antigo · promoção", cls: PKG + "PosterSeparatePromotionFragment",
    states: ["conteudo", "carregando", "semDinamica"],
    render: (ctx) => ctx.state === "carregando" ? loading(oldFrame("cartazAntigoPromocao", ""))
      : ctx.state === "semDinamica" ? toast(oldFrame("cartazAntigoPromocao", ""), "Não há nenhuma Dinâmica cadastrada para este produto!")
      : oldFrame("cartazAntigoPromocao", promoBody()),
  });
  REDRAW.add(BOTH, {
    id: "cartazAntigoFormato", group: G, title: "Cartaz antigo · formato", cls: PKG + "PosterSeparateFormatFragment",
    states: ["conteudo", "semDinamica"],
    render: (ctx) => ctx.state === "semDinamica" ? toast(oldFrame("cartazAntigoFormato", ""), "É necessário selecionar uma dinâmica!") : oldFrame("cartazAntigoFormato", fmtBody()),
  });
  REDRAW.add(BOTH, {
    id: "cartazAntigoTema", group: G, title: "Cartaz antigo · tema", cls: PKG + "PosterSeparateThemeFragment",
    states: ["conteudo", "semFormato", "semDinamica"],
    render: (ctx) => ctx.state === "semFormato" ? toast(oldFrame("cartazAntigoTema", ""), "É necessário selecionar um formato!")
      : ctx.state === "semDinamica" ? toast(oldFrame("cartazAntigoTema", ""), "É necessário selecionar uma dinâmica!")
      : oldFrame("cartazAntigoTema", themeBody()),
  });
  REDRAW.add(BOTH, {
    id: "cartazAntigoSalvar", group: G, title: "Cartaz antigo · salvar", cls: PKG + "PosterSeparateSaveFragment",
    states: ["conteudo", "semTema", "semFormato", "semDinamica"],
    render: (ctx) => {
      const m = { semTema: "É necessário selecionar um tema!", semFormato: "É necessário selecionar um formato!", semDinamica: "É necessário selecionar uma dinâmica!" }[ctx.state];
      return m ? toast(oldFrame("cartazAntigoSalvar", ""), m) : oldFrame("cartazAntigoSalvar", saveBody(ctx));
    },
  });

  /* =====================================================================
   * Imprimir cartaz avulso (antiga) — PrintPosterSeparateActivity (activity_separate_posters_print.xml)
   * ===================================================================== */
  const spinner = (label, value) => `<div class="ctz-pl">${label}</div><button class="ctz-spin" data-toast="${value}">${value}${ic("arrow_drop_down")}</button>`;
  const errBlock = (icon, t) => `<div class="ctz-perr">${ic(icon)}<b>${t}</b></div>`;
  const printOld = (o = {}) => `<div class="v1">
    <div class="tb">${`<button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">Nova Etiqueta</div><button data-go="leitorCartaz" aria-label="Ler código de barras">${ic("barcode")}</button>`}</div>
    <div class="body white ctz-print">
      <div class="ctz-page"><div class="n">A4 Vertical</div><div class="s">210 x 297mm</div><div class="p">1 página</div></div>
      ${o.noPage ? errBlock("draft", "Configuração de página não cadastrada") : spinner("CONFIGURAÇÃO DA PÁGINA", "Padrão loja")}
      ${o.noPrinter ? errBlock("print", "Nenhuma impressora cadastrada") : spinner("IMPRESSORAS DISPONÍVEIS", "HP LaserJet · Escritório")}
      <div style="flex:1"></div>
      ${o.noPage || o.noPrinter ? `<div class="ctz-admin">Contate o administrador do setor</div>` : ""}
      ${o.noPage || o.noPrinter ? `<button class="ctz-btn-print" data-go="back">Voltar para Cartazes Avulsos</button>` : `<button class="ctz-btn-print" data-go="back" data-toast="Cartaz enviado para impressão">IMPRIMIR</button>`}
    </div></div>`;
  REDRAW.add(BOTH, {
    id: "imprimirCartazAntigo", group: G, title: "Imprimir cartaz avulso (antiga)", cls: PKG + "PrintPosterSeparateActivity",
    states: ["conteudo", "semConfiguracaoPagina", "semImpressora", "erroConfiguracao", "erro"],
    notes: ["Tela morta (nenhuma classe abre). A toolbar reaproveita layout_toolbar_lot_tag e o título do cartaz está comentado no código, então fica o texto padrão \"Nova Etiqueta\"."],
    render: (ctx) => {
      switch (ctx.state) {
        case "semConfiguracaoPagina": return printOld({ noPage: true });
        case "semImpressora": return printOld({ noPrinter: true });
        case "erroConfiguracao": return printOld({ noPage: true, noPrinter: true });
        case "erro": return toast(printOld(), "Ocorreu um erro inesperado.");
        default: return printOld();
      }
    },
  });

  /* =====================================================================
   * Detalhes da Dinâmica / Lista de dinâmicas (info) / Detalhes do Produto — telas mortas
   * ===================================================================== */
  REDRAW.add(BOTH, {
    id: "dinamicaLista", group: G, title: "Detalhes da Dinâmica", cls: PKG + "DynamicListActivity", states: ["conteudo"],
    notes: ["Tela morta. Lista os DadosDinamica do extra \"dynamic\" (item_child_dynamic): rótulo em maiúsculas e valor em negrito; valores monetários formatados em R$."],
    render: () => `<div class="v1">${toolbar("Detalhes da Dinâmica", { back: true })}<div class="body white">
      ${[["Preço de", "R$ 29,90"], ["Preço por", "R$ 24,90"], ["Validade da oferta", "22/12/2026"], ["Condição de pagamento", "À vista"], ["Unidade", "UN"]]
        .map(([k, v]) => `<div class="ctz-dynrow"><span>${k.toUpperCase()}</span><b>${v}</b></div>`).join("")}</div></div>`,
  });
  REDRAW.add(BOTH, {
    id: "dinamicaInfoLista", group: G, title: "Lista de dinâmicas (info)", cls: PKG + "DynamicInfoListActivity", states: ["conteudo"],
    notes: ["Layout activity_dynamic_list é um ConstraintLayout vazio e a Activity não tem lógica: a tela é inteira em branco (sem toolbar)."],
    render: () => `<div class="v1"><div class="body white"></div></div>`,
  });
  REDRAW.add(BOTH, {
    id: "produtoDescricaoLista", group: G, title: "Detalhes do Produto", cls: PKG + "ProductDescriptionListActivity", states: ["conteudo"],
    notes: ["Tela morta. CÓDIGO, EAN e DESCRIÇÃO vêm do extra \"product\"."],
    render: () => `<div class="v1">${toolbar("Detalhes do Produto", { back: true })}<div class="body white">
      ${[["CÓDIGO", M.product.code], ["EAN", M.product.gtin], ["DESCRIÇÃO", M.product.name]].map(([k, v]) => `<div class="ctz-pdrow"><small>${k}</small><div>${v}</div></div>`).join("")}</div></div>`,
  });

  /* =====================================================================
   * Pré-visualização antiga (PosterPreviewActivity, código comentado) e diálogos de formato/tema
   * ===================================================================== */
  const previewOld = (o = {}) => `<div class="v1">${toolbar(M.product.name, { back: true, actions: `<button data-go="cartazPreviewAntigo" data-toast="Gerar pdf" aria-label="Gerar pdf">${ic("format_paint")}</button>` })}
    <div class="body ctz-pvbg"><div class="ctz-prev">${window.POSTER_ART(o.theme ? { theme: o.theme } : {})}</div></div>
    <div class="ctz-pvpanel"><div class="qty1"><span>QUANTIDADE</span><button data-toast="Quantidade: 0">−</button><b>1</b><button data-toast="Quantidade: 2">+</button></div>
      <div class="ctz-prev-bt"><button class="btn1 outline" data-go="back" data-toast="Cartaz salvo">Salvar cartaz</button><button class="btn1" data-go="back" data-toast="Cartaz salvo">Salvar e Finalizar</button></div></div>
    ${o.menu ? `<div class="ctz-menu"><button data-go="dialogFormatoCartaz">${ic("aspect_ratio")}Formato</button><button data-go="dialogTemaCartaz">${ic("palette")}Tema</button></div>` : ""}</div>`;
  REDRAW.add(BOTH, {
    id: "cartazPreviewAntigo", group: G, title: "Pré-visualização de cartaz (antiga)", cls: PKG + "PosterPreviewActivity",
    states: ["conteudo", "menuAberto"],
    notes: ["A classe está inteira comentada (PosterPreviewActivity.java:31-256): não existe no app compilado. Desenhada como o código comentado faria: WebView, QUANTIDADE e menu \"Gerar pdf\" com Formato e Tema, que abrem os diálogos."],
    render: (ctx) => previewOld({ menu: ctx.state === "menuAberto" }),
  });
  const selectDlg = (title, items, sel) => alertDlg(title, `<div class="ctz-sel"><div class="t">Escolha o formato:</div>
      ${items.map((n, i) => `<label class="ctz-selopt">${ic(i === sel ? "radio_button_checked" : "radio_button_unchecked", "")}${n}</label>`).join("")}
      <button class="ctz-sel-next" data-go="cartazPreviewAntigo" data-toast="Próximo">PRÓXIMO</button></div>`, [["Cancelar", "cartazPreviewAntigo"], ["Ok", "cartazPreviewAntigo"]]);
  REDRAW.add(BOTH, {
    id: "dialogFormatoCartaz", group: G, title: "Escolha o formato (diálogo)", cls: "view/dialog/PosterFormatSelectDialog", states: ["conteudo"],
    notes: ["AlertDialog com o layout activity_cartaz_select: o texto \"Escolha o formato:\" e o botão PRÓXIMO vêm do XML; os rádios são criados em código. Só era usado pela PosterPreviewActivity comentada."],
    render: () => over(previewOld(), selectDlg("Selecione um formato:", M.formats.map((f) => f.name), 0)),
  });
  REDRAW.add(BOTH, {
    id: "dialogTemaCartaz", group: G, title: "Escolha o tema (diálogo)", cls: "view/dialog/PosterThemeSelectDialog", states: ["conteudo"],
    notes: ["Usa o mesmo layout activity_cartaz_select: o texto fixo continua \"Escolha o formato:\" mesmo escolhendo tema (bug do app)."],
    render: () => over(previewOld(), selectDlg("Selecione um tema:", M.themes.map((t) => t.name), 1)),
  });

  /* =====================================================================
   * Editar em lote — EditPosterBatchChooseActivity / Format / Background
   * ===================================================================== */
  const EB = PKG + "editbatch/";
  const ebFrame = (step, title, body, foot) => `<div class="v1">${toolbar("Editar em lote", { back: true })}<div class="body white ctz-eb">
    <div class="ctz-eb-step">${step === 1 ? "(Etapa 1 de 2)" : "(Etapa 2 de 2)"}</div>
    <div class="ctz-eb-bar">${step === 1 ? `<span class="o"></span><span class="g"></span>` : `<span class="v"></span>`}</div>
    <div class="ctz-eb-t">${title}</div>${body}</div>${foot || ""}</div>`;
  const ebChoose = () => ebFrame(1, "Selecione o que você deseja editar em lote", `
    <button class="ctz-eb-opt" data-go="loteEditarFormato">${ic("swap_horiz")}<span>Editar formato em lote</span>${ic("chevron_right")}</button>
    <button class="ctz-eb-opt" data-go="loteEditarFundo">${ic("folder_open")}<span>Editar fundo em lote</span>${ic("chevron_right")}</button>`);
  REDRAW.add(BOTH, {
    id: "loteEditar", group: G, title: "Editar em lote", cls: EB + "whatyouwant/EditPosterBatchChooseActivity",
    states: ["conteudo", "retornoSucesso"],
    render: (ctx) => {
      if (ctx.state !== "retornoSucesso") return ebChoose();
      // lista do lote (desenho do v1) com o Snackbar; o botão Filtros da lista abre a tela Filtros, como no app
      const lista = K().dom(draw(ctx.ver || "v1", "loteCartazes", ctx) || ebChoose(), (d) => d.querySelectorAll("button:not([data-go]):not([data-toast])").forEach((b) => b.setAttribute("data-go", "filtros")));
      return over(lista, K().OV.snack("Edição em lote salva com sucesso"));
    },
  });
  const ebPick = (kind, ctx) => {
    const isFmt = kind === "formato";
    const items = isFmt ? M.formats.map((f) => f.name) : M.themes.map((t) => t.name);
    const sel = ["itemSelecionado", "salvarHabilitado", "salvando", "dialogErro"].includes(ctx.state) ? 1 : -1;
    const enabled = ["salvarHabilitado", "salvando", "dialogErro"].includes(ctx.state);
    const self = isFmt ? "loteEditarFormato" : "loteEditarFundo";
    const html = ebFrame(2, isFmt ? "Selecione o formato" : "Selecione o fundo",
      `<div class="ctz-eb-list">${items.map((n, i) => `<button class="ctz-eb-item ${i === sel ? "on" : ""}" data-go="${self}" data-toast="${n} selecionado">${n}</button>`).join("")}</div>`,
      `<div class="ctz-eb-foot">${enabled ? `<button class="ctz-eb-save" data-go="loteEditar" data-toast="Salvando">Salvar</button>` : `<button class="ctz-eb-save off" disabled>Salvar</button>`}</div>`);
    if (ctx.state === "salvando") return loading(html);
    if (ctx.state === "dialogErro") return over(html, popup("warn", "Desculpe", isFmt ? "Esse formato não existe para alguns modelos selecionados" : "Esse fundo não existe para alguns modelos selecionados", "Verificar", self));
    return html;
  };
  const ebStates = ["conteudo", "itemSelecionado", "salvarHabilitado", "salvando", "dialogErro"];
  REDRAW.add(BOTH, {
    id: "loteEditarFormato", group: G, title: "Editar em lote · formato", cls: EB + "format/EditPosterBatchFormatActivity", states: ebStates,
    notes: ["\"Salvar\" começa desabilitado (AppTheme.ButtonDisabled, #85C3BE) e habilita ao escolher um formato. No v2 atual o estilo habilitado é Obsolete_AppTheme_Button, visualmente igual."],
    render: (ctx) => ebPick("formato", ctx),
  });
  REDRAW.add(BOTH, {
    id: "loteEditarFundo", group: G, title: "Editar em lote · fundo", cls: EB + "background/EditPosterBatchBackgroundActivity", states: ebStates,
    notes: ["Lista todos os temas da premissa. Item escolhido com borda verde (custom_border_10dp_light_green)."],
    render: (ctx) => ebPick("fundo", ctx),
  });

  /* =====================================================================
   * Filtros — util/filter/FilterActivity (activity_filter + tree_list_item_element)
   * ===================================================================== */
  const TREE = [
    ["mercearia", ["arroz e feijão", "massas", "óleos e azeites"]],
    ["bebidas", ["cervejas", "refrigerantes", "sucos"]],
    ["hortifruti", ["frutas", "verduras e legumes"]],
    ["padaria", []],
    ["açougue", []],
    ["limpeza", ["lava-roupas", "desinfetantes"]],
  ];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const cbx = (st) => ic(st === 1 ? "check_box" : st === 2 ? "indeterminate_check_box" : "check_box_outline_blank", st ? "color:#0B877D" : "color:#494949");
  const fNode = (t, lvl, st, kids, open, noCheck) => `<div class="ctz-fnode" style="padding-left:${lvl * 24}px">
      <span class="tt">${cap(t)}</span>${noCheck ? "" : `<label class="ctz-cb">${cbx(st)}</label>`}
      ${kids ? `<span class="ar">${ic(open ? "keyboard_arrow_up" : "keyboard_arrow_down")}</span>` : `<span class="ar"></span>`}</div>`;
  const filtros = (ctx) => {
    const st = ctx.state;
    const checked = st === "filtrosSelecionados";
    let rows = "";
    let tree = TREE;
    if (st === "buscaFiltro") tree = TREE.filter(([g, k]) => /cerv|bebid/.test(g + k.join()));
    tree.forEach(([g, kids], gi) => {
      const open = (checked && gi === 0) || st === "buscaFiltro" || (st === "itemSemCheckbox" && gi === 1);
      const gSt = checked && gi === 0 ? 2 : checked && gi === 2 ? 1 : 0;
      rows += fNode(g, 0, gSt, kids.length, open, st === "itemSemCheckbox" && gi === 1);
      if (open) kids.filter((k) => st !== "buscaFiltro" || /cerv/.test(k)).forEach((k, ki) => { rows += fNode(k, 1, checked && gi === 0 && ki < 2 ? 1 : 0, 0, false, false); });
      if (checked && gi === 2) { /* fechado, mas todos os filhos marcados */ }
    });
    const n = checked ? 3 : 0;
    return `<div class="v1"><div class="tb ctz-ftb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">Filtros</div></div>
      <div class="ctz-fhead"><span>${n ? `${n} filtros selecionados` : "Nenhum filtro selecionado"}</span>
        ${n ? `<button class="ctz-fclear" data-go="filtros" data-toast="Filtros limpos">Limpar filtros</button>` : `<button class="ctz-fclear off" disabled>Limpar filtros</button>`}</div>
      <div class="ctz-fsearch"><div class="tf"><span class="lbl">Buscar</span><input value="${st === "buscaFiltro" ? "cerv" : ""}" aria-label="Buscar">${ic("search", "color:#777")}</div></div>
      <div class="body white">${rows}</div>
      <div class="ctz-ffoot"><button class="btn1" data-go="loteCartazes" data-toast="Filtros aplicados">Aplicar</button></div></div>`;
  };
  REDRAW.add(BOTH, {
    id: "filtros", group: G, title: "Filtros", cls: "util/filter/FilterActivity",
    states: ["conteudo", "nenhumFiltro", "filtrosSelecionados", "buscaFiltro", "itemSemCheckbox"],
    notes: ["Árvore de departamentos/seções do lote (DepartmentsFilter). Toolbar branca com título preto (ActionBarTitleBlack). Caixa tri-estado: marcada, parcial (algum filho) e vazia."],
    render: filtros,
  });

  /* =====================================================================
   * v2 atual: Cartazes (abas Avulsos/Lotes) — PosterTabsActivity
   * ===================================================================== */
  const SH = () => window.V2A_SHELL;
  const ptabs = (on) => `<div class="ctz-tabs2"><div role="tab" class="${on === "a" ? "on" : ""}">Avulsos</div><div role="tab" class="${on === "l" ? "on" : ""}">Lotes</div></div>`;
  const avulsosList = () => `<div class="lc" style="margin:12px">${M.loosePosters.map((p) => `<button class="r" data-go="cartazEditor"><span class="tile2 soft">${ic("request_quote")}</span><span class="m"><span class="t1">${p.product}</span><br><span class="t2">${p.theme} · ${p.format} · ${p.time}</span></span><span style="color:#035E57;font:500 13px Roboto">R$ ${p.price}</span></button>`).join("")}</div>`;
  const avulsosVazio = `<div class="empty2"><span class="icon" style="font-size:56px;color:#444">request_quote</span><b>Nenhum cartaz criado</b><div style="color:#555">Crie novos cartazes e<br>divulgue melhor os seus produtos.</div></div>`;
  const lotesList = () => `<div style="padding:12px;display:flex;flex-direction:column;gap:8px">${M.pendingPosterLots.map((l) => `<button class="hist2" data-go="loteCartazes"><span class="tile2">${ic("print")}</span><span class="m"><b>${l.name.split(" - ")[1]}</b><small>${l.name.split(" - ")[2]} · ${l.name.split(" - ").pop()}</small><small>${l.count} cartazes</small></span><span class="dt">${l.date}</span></button>`).join("")}</div>`;
  const abas = (o) => {
    const right = o.print ? `<button data-go="${o.printGo || "imprimirFormato"}" data-toast="Imprimir" aria-label="Imprimir">${ic("print")}</button>` : "";
    return SH().page(SH().tb("Cartazes", { tone: "ctz-white", right }) + (o.noTabs ? "" : ptabs(o.tab)), o.body, { cls: "flush ctz-pbg" + (o.white ? " ctz-white-bg" : "") });
  };
  REDRAW.add("v2a", {
    id: "cartazesAbas", group: G, title: "Cartazes (abas Avulsos/Lotes)", cls: "v2/pricefy/ui/features/poster/PosterTabsActivity",
    ref: "assets/v2-atual/real/cartazes.jpg",
    states: ["conteudo", "avulsos", "lotes", "botaoImprimir", "semAbas", "acaoImprimir", "imprimirComAssistente", "imprimirSemAssistente"],
    notes: ["Topbar branca \"Cartazes\" sem FAB. O ícone de imprimir só aparece na aba Avulsos com cartazes (onPosterTabsChromeChanged).",
      "Com AC-APP-PERMITE-ASSISTENTE-IMPRESSAO, imprimir abre o Assistente de impressão; sem ele, a tela de formatos (FormatScreenActivity)."],
    render: (ctx) => {
      switch (ctx.state) {
        case "avulsos": case "botaoImprimir": case "acaoImprimir": return abas({ tab: "a", print: true, body: avulsosList() });
        case "lotes": return abas({ tab: "l", body: lotesList() });
        case "semAbas": return abas({ noTabs: true, body: "", white: true });
        case "imprimirComAssistente": return draw("v2a", "assistenteImpressao", ctx) || abas({ tab: "a", print: true, body: avulsosList() });
        case "imprimirSemAssistente": return draw("v2a", "imprimirFormato", ctx) || abas({ tab: "a", print: true, body: avulsosList() });
        default: return abas({ tab: "a", body: avulsosVazio, white: true });
      }
    },
  });
})();
