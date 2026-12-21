/*
 * Telas redesenhadas: Etiquetas, Etiquetas térmicas e Impressão (ver js/redraw/_api.js).
 * Fonte: layouts XML do v1 (res/layout) e do v2 (res/layouts/v1/layout), código das Activities e capturas reais.
 * No v2 atual as Activities legadas que estendem StoreFooterActivity ganham o rodapé "Você está acessando: <loja>".
 */
(function () {
  const M = window.MOCK;
  const { toolbar, ic } = window.V1_SHELL;
  const K = () => window.STATE_KIT;
  const SH2 = () => window.V2A_SHELL;

  /* ---------- dados fictícios ---------- */
  const P = M.product; // 102938 · 7896006716112 · ARROZ TIO JOÃO TIPO 1 5KG
  const TYPES = ["Pequena", "Media", "Grande"];
  const TERMIC_TYPES = ["Pequena", "Grande"];
  const DYN = ["De/Por", "Regular", "Leve X Pague Y", "Clube"];
  const FORMATS = ["Etiqueta - 90x38mm (Térmica)", "Gôndola - 100x30mm", "Etiqueta A4 - 3 colunas", "Etiqueta A4 - 2 colunas"];
  const LOT = M.pendingTagLots[0];
  const STORE = M.stores[0].name;
  const PRINTERS = ["HP LaserJet - Escritório", "Zebra ZT230 - Depósito"];

  /* ---------- peças comuns ---------- */
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const over = (h, o) => K().over(h, o);
  const toast = (h, t) => over(h, K().OV.toast(t));
  const snack = (h, t) => over(h, K().OV.snack(t));
  const loading = (h, t) => over(h, K().OV.loading(t || "Carregando"));
  const dom = (h, fn) => K().dom(h, fn);
  const v1page = (title, body, o = {}) => `<div class="v1 ${o.cls || ""}">${toolbar(title, { back: true, actions: o.actions })}<div class="body ${o.bodyCls || ""}">${body}</div>${o.foot || ""}${o.overlay || ""}</div>`;
  // rodapé da StoreFooterActivity (v2 atual)
  const footer = (h) => h.replace(/<\/div>\s*$/, `<div class="etq-foot">Você está acessando: ${STORE}</div></div>`);
  const draw = (ver, id, ctx, state) => { const s = window.REG[ver].find((x) => x.id === id); return s ? (s._orig || s.render)({ ...ctx, state: state || (s.implStates || s.states || ["conteudo"])[0] }) : ""; };

  // Diálogo "Aviso" (SimpleDialogComp)
  const aviso = (h, msg, back) => over(h, `<div class="scrim"></div><div class="etq-dlg"><h3>Aviso</h3><p>${msg}</p><div class="bt"><button data-go="${back}" data-toast="Ok">Ok</button></div></div>`);
  // PopupDialog tema de erro "Oops!"
  const oops = (h, msg, back, o = {}) => over(h, `<div class="scrim"></div><div class="etq-pop"><span class="etq-pop-i ${o.warn ? "warn" : ""}">${ic(o.warn ? "priority_high" : "close")}</span><h3>${o.title || "Oops!"}</h3><p>${msg}</p><button data-go="${back}" data-toast="OK">OK</button></div>`);
  // savetag_modal (parcial) e tags_error_modal (total)
  const saveTagModal = (h, n, word, back, again) => over(h, `<div class="scrim"></div><div class="etq-mdl">${ic("warning", "color:#F5A623;font-size:44px")}
    <p class="t">Encontramos ${n} ${word} com inconsistências.</p><p class="s">Deseja continuar?</p><button class="lk" data-go="errosCartaz">Ver detalhes de erros</button>
    <div class="bt"><button data-go="${back}" data-toast="NÃO">NÃO</button><button data-go="${again}" data-toast="Reenviando">SIM</button></div></div>`);
  const tagsErrorModal = (h, back, word = "etiquetas") => over(h, `<div class="scrim"></div><div class="etq-mdl">${ic("error", "color:#E53935;font-size:44px")}
    <p class="t">Foram encontradas inconsistências nas ${word} selecionadas.</p><p class="s g">Entre em contato com o seu administrador.</p>
    <div class="bt one"><button data-go="${back}" data-toast="OK">OK</button></div></div>`);
  // CustomProgressDialog determinado (Gerando PDF)
  const pdfProgress = (h, txt, pct) => over(h, `<div class="scrim"></div><div class="etq-pdf"><div class="m">${txt}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="n"><span>${pct}%</span><span>${pct}/100</span></div></div>`);
  // BigTextDialog "Deseja criar a etiqueta?"
  const bigText = (h, withMsg, back, okGo) => over(h, `<div class="scrim"></div><div class="etq-big"><h3>Deseja criar a etiqueta?</h3><hr>
    ${withMsg ? `<div class="tx">${P.name}<br>Preço De: R$ ${P.from}<br>Preço Por: R$ ${P.price}</div>` : `<div class="tx"></div>`}<hr>
    <div class="bt"><button class="neg" data-go="${back}" data-toast="Fechar">Fechar</button><button class="pos" data-go="${okGo}" data-toast="Etiqueta criada com sucesso">Criar etiqueta</button></div></div>`);
  const kbd = (numeric) => `<div class="etq-kbd">${numeric ? "1 2 3 · 4 5 6 · 7 8 9 · 0 — teclado numérico" : "teclado aberto"}</div>`;

  /* ---------- leitor de código (GenericMLBarcodeReader · ml_kit_generic_center.xml) ---------- */
  const scanner = (ver, o = {}) => `<div class="${ver} etq-scan">
    <div class="cam" data-toast="Leitura simulada: ${P.gtin}"><div class="shelf"></div><div class="code"></div></div>
    <div class="top"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><button data-toast="Buscar produto pelo código" aria-label="Buscar">${ic("search")}</button><button data-toast="Lanterna" aria-label="Lanterna">${ic("flashlight_on")}</button><button data-toast="Trocar câmera" aria-label="Trocar câmera">${ic("flip_camera_android")}</button></div>
    <div class="zm"><button class="on" data-toast="Zoom 1x">1x</button><button data-toast="Zoom 2x">2</button><button data-toast="Zoom 3x">3</button></div>
    <div class="hint">Aponte a câmera para o código de barras</div>
    <div class="fin"><button data-go="${o.done}" data-toast="Leitura concluída">CONCLUIR</button></div>
    ${o.overlay || ""}</div>`;

  /* ---------- Nova etiqueta / térmica: seleção do tipo (activity_new_tag.xml) ---------- */
  const typeBody = (types, state, toGo) => state === "vazio"
    ? `<div class="etq-noType"><div class="cap">SELECIONE O TIPO</div><span class="img">${ic("label_off")}</span>
        <b>Não há nenhum TIPO cadastrado no sistema.</b><div class="end"><div>Verifique com a administração do setor</div><button data-go="atividades">IR PARA ATIVIDADES</button></div></div>`
    : `<div class="etq-types"><div class="cap">SELECIONE O TIPO</div>${types.map((t) => `<button data-go="${toGo}" data-toast="Tipo: ${t}">${t}</button>`).join("")}</div>`;

  REDRAW.add("v1", {
    id: "novaEtiqueta", group: "Etiquetas", title: "Nova etiqueta (selecione o tipo)", cls: "view/menus/tags/NewTagActivity",
    states: ["conteudo", "vazio", "tipoUnico", "modoConferencia"],
    notes: ["Estado vazio reproduzido como no XML: os textos de new_tag_linear_empty são brancos sobre o fundo branco (ficam praticamente invisíveis no app; aqui aparecem com contorno para leitura)."],
    render: (ctx) => {
      if (ctx.state === "tipoUnico") return draw("v1", "leitorEtiqueta", ctx);
      return `<div class="v1">${toolbar("Nova Etiqueta", { back: true })}<div class="body white">${typeBody(TYPES, ctx.state, "leitorEtiqueta")}</div>
        ${ctx.state === "modoConferencia" ? `<div class="etq-note">${ic("fact_check")}Conferência: o tipo escolhido abre o leitor, que pede confirmação antes de criar a etiqueta.</div>` : ""}</div>`;
    },
  });

  REDRAW.add("v1", {
    id: "termicas", group: "Etiquetas térmicas", title: "Etiquetas Avulsas Térmicas (tipo)", cls: "view/menus/termicTags/ChoseTagTypeActivity",
    states: ["conteudo", "filtroTermica", "vazio", "tipoUnico", "origem"],
    render: (ctx) => {
      if (ctx.state === "tipoUnico") return draw("v1", "leitorTermico", ctx);
      const base = `<div class="v1">${toolbar("Nova Etiqueta")}<div class="body white">${typeBody(TERMIC_TYPES, ctx.state, "leitorTermico")}</div>
        ${ctx.state === "filtroTermica" ? `<div class="etq-note">${ic("filter_alt")}Só aparecem os tipos com impressora térmica (Média foi filtrada).</div>` : ""}</div>`;
      return ctx.state === "origem" ? base.replace(/<\/div>$/, window.V1_SHELL.drawer({ ...ctx, from: "termicas" }) + "</div>") : base;
    },
  });

  /* ---------- Leitores ---------- */
  const leitorStates = (ver, ctx, done, foundGo) => {
    const s = ctx.state, base = scanner(ver, { done });
    if (s === "carregando") return loading(base);
    if (s === "sucesso") return snack(base, "Etiqueta criada com sucesso");
    if (s === "naoEncontrado") return snack(base, `O produto (${P.gtin}) não foi encontrado`);
    if (s === "produtoInativo") return aviso(base, "Produto selecionado encontra-se inativo.", "back");
    if (s === "modoConferencia") return bigText(base, true, "back", done);
    if (s === "encontrado") return draw(ver, foundGo, ctx);
    return base;
  };
  [["v1", "etiquetas"], ["v2a", "etiquetasAvulsas"]].forEach(([ver, done]) => {
    REDRAW.add(ver, {
      id: "leitorEtiqueta", group: "Etiquetas", title: "Leitor de código (etiqueta)", cls: "view/menus/tags/eanReader/ReadEanActivityMLKit",
      states: ["conteudo", "carregando", "sucesso", "naoEncontrado", "produtoInativo", "modoConferencia"],
      notes: ["Toque na imagem da câmera simula a leitura. CONCLUIR fecha o leitor e volta para a lista de etiquetas avulsas."],
      render: (ctx) => leitorStates(ver, ctx, done),
    });
    REDRAW.add(ver, {
      id: "leitorTermico", group: "Etiquetas térmicas", title: "Leitor de código (etiqueta térmica)", cls: "view/menus/termicTags/TermicReadEanActivityMLKit",
      states: ["conteudo", "carregando", "naoEncontrado", "produtoInativo", "encontrado"],
      render: (ctx) => leitorStates(ver, ctx, "termicas", "etiquetaTermica"),
    });
    REDRAW.add(ver, {
      id: "dialogCriarEtiqueta", group: "Etiquetas", title: "Deseja criar a etiqueta?", cls: "util/BigTextDialog",
      states: ["conteudo", "comMensagem"],
      render: (ctx) => bigText(scanner(ver, { done }), ctx.state === "comMensagem", "leitorEtiqueta", "leitorEtiqueta"),
    });
  });

  /* ---------- Pesquisar etiqueta (activity_search_tag.xml) ---------- */
  const busca = (ver, ctx) => {
    const s = ctx.state, q = s === "resultado" || s === "produtoInativo" ? P.gtin : s === "naoEncontrado" ? "7890000000000" : s === "somenteNumeros" ? "10293" : "";
    const list = s === "resultado" ? `<button class="etq-res" data-go="etiqueta"><b>${P.name}</b><small>${P.code}</small></button>` : "";
    let h = `<div class="v1">${toolbar("Nova Etiqueta", { back: true, actions: `<button data-go="leitorEtiqueta" aria-label="Ler código">${ic("barcode_scanner")}</button>` })}
      <div class="etq-sband"><div class="in"><input value="${q}" placeholder="Pesquise por código ou ean" aria-label="Pesquisa"${s === "somenteNumeros" ? ' inputmode="numeric"' : ""}><button data-toast="Buscando" aria-label="Buscar">${ic("search")}</button></div></div>
      <div class="body white">${list}</div>${s === "somenteNumeros" ? kbd(true) : ""}
      <div class="etq-bigbtn"><button class="btn1" data-go="leitorEtiqueta">LER CÓDIGO DE BARRAS</button></div></div>`;
    if (ver === "v2a") h = footer(h);
    if (s === "campoVazio") return toast(h, "Campo é obrigatório.");
    if (s === "carregando") return loading(h);
    if (s === "produtoInativo") return aviso(h, "Produto selecionado encontra-se inativo.", "buscaEtiqueta");
    if (s === "naoEncontrado") return toast(h, "O produto (7890000000000) não foi encontrado");
    return h;
  };

  /* ---------- Detalhe da etiqueta (activity_loose_tag.xml) ---------- */
  const tagDetail = (ver, ctx, o = {}) => {
    const s = ctx.state;
    const changed = s === "retornoAlteracao";
    const rows = changed ? [["Leve", "3"], ["Pague", "2"], ["Preço", `R$ ${P.price}`]] : [["Preço De", `R$ ${P.from}`], ["Preço Por", `R$ ${P.price}`]];
    const chips = changed ? ["Leve X Pague Y", "Gôndola - 100x30mm"] : ["De/Por", FORMATS[0]];
    const qty = s === "quantidadeIncrementada" ? 2 : s === "quantidadeLimite" ? 99 : 1;
    const noFmt = o.termic || s === "semPermissaoAlterarFormato";
    const menuItems = [["Alterar Dinâmica", "etiquetaDinamica"], ["Alterar Preço", "etiquetaCampos"]].filter(([t]) => !(s === "semPermissaoAlterarPreco" && t === "Alterar Preço") && !(s === "semPermissaoAlterarDinamica" && t === "Alterar Dinâmica"));
    const showMenu = s === "menuAberto" || s === "semPermissaoAlterarPreco" || s === "semPermissaoAlterarDinamica";
    const kv = (l, v) => `<div class="etq-kv"><small>${l}</small><div>${v}</div></div>`;
    let h = `<div class="v1">${toolbar("Nova Etiqueta", { back: true, actions: `<button data-toast="Mais opções" aria-label="Mais opções">${ic("more_vert")}</button>` })}
      <div class="body white etq-tag">
        ${kv("CÓDIGO", P.code)}${kv("EAN", P.gtin)}${kv("PRODUTO", P.name)}
        ${rows.map(([l, v]) => `<div class="etq-info"><small>${l}</small><div>${v}</div></div>`).join("")}
        <div class="etq-typeh"><small>TIPO</small>${noFmt ? "" : `<button data-go="etiquetaFormato">alterar formato</button>`}</div>
        <div class="etq-chips"><span class="dyn">${chips[0]}</span><span class="fmt">${chips[1]}</span></div>
      </div>
      <div class="etq-qtyf"><div class="q"><small>QUANTIDADE</small><button data-toast="Quantidade −1" aria-label="Diminuir">${ic("remove_circle_outline")}</button><b>${qty}</b><button data-toast="${qty >= 99 ? "Limite: 99" : "Quantidade +1"}" aria-label="Aumentar">${ic("add_circle_outline")}</button></div>
        <button class="ok" data-go="${o.okGo}" data-toast="${o.okToast}">${o.termic ? "Imprimir" : "OK"}</button></div>
      ${showMenu ? `<div class="etq-menu">${menuItems.map(([t, g]) => `<button data-go="${g}">${t}</button>`).join("")}</div>` : ""}</div>`;
    if (ver === "v2a") h = footer(h);
    return h;
  };
  const tagStates = ["conteudo", "menuAberto", "semPermissaoAlterarPreco", "semPermissaoAlterarDinamica", "semPermissaoAlterarFormato", "quantidadeIncrementada", "quantidadeLimite", "descartarNova", "retornoAlteracao", "confirmar"];

  /* ---------- Escolha da dinâmica / formato (activity_update_tag_select_*.xml) ---------- */
  const radioPage = (ver, title, label, opts, checked, btn, o = {}) => {
    let h = v1page(title, `<div class="etq-rp"><div class="h">${label}</div>${opts.map((t, i) => `<label class="etq-rad" data-toast="${esc(t)}"><span class="rd ${i === checked ? "on" : ""}"></span>${t}</label>`).join("")}</div>
      ${o.err ? `<div class="etq-val">${o.err}</div>` : ""}`, { bodyCls: "white", foot: `<div class="etq-next"><button ${o.disabled ? "disabled" : `data-go="${o.go}"`} class="${o.disabled ? "dis" : ""}">${btn}</button></div>` });
    if (ver === "v2a") h = footer(h);
    return h;
  };
  const dinamica = (ver, ctx) => {
    const s = ctx.state;
    const h = radioPage(ver, "Seleção Dinâmica", "Escolha a dinâmica", s === "filtroGrupoModelo" ? DYN.slice(0, 2) : DYN, 0, "Avançar", { go: "etiquetaFormato" });
    if (s === "carregando") return loading(h);
    if (s === "dialogConfirmarDinamica") return over(h, `<div class="scrim"></div><div class="etq-dlg"><h3>Deseja alterar a dinâmica?</h3><p>Para essa operação é necessário o preenchimento de todos os campos obrigatórios</p><div class="bt"><button data-go="etiquetaDinamica" data-toast="CANCELAR">CANCELAR</button><button class="g" data-go="etiquetaFormato">SIM</button></div></div>`);
    return h;
  };
  const formato = (ver, ctx) => {
    const s = ctx.state;
    const none = s === "nenhumSelecionado";
    const h = radioPage(ver, "Seleção do Formato", "Escolha o Formato", s === "filtroGrupoModelo" ? FORMATS.slice(0, 2) : FORMATS, none ? -1 : 0, s === "modoSoFormato" ? "Concluir" : "AVANÇAR",
      { go: s === "modoSoFormato" ? "etiqueta" : "etiquetaCampos", disabled: none, err: none ? "Escolha um formato" : "" });
    return s === "carregando" ? loading(h) : h;
  };

  /* ---------- Alterar campos (activity_update_tag_fields.xml) ---------- */
  const STEPS = {
    conteudo: { step: 1, total: 4, t: "Preço De", v: P.from, pre: "R$" },
    voltarPasso: { step: 1, total: 4, t: "Preço De", v: P.from, pre: "R$" },
    campoMonetario: { step: 2, total: 4, t: "Preço Por", v: "0,00", pre: "R$", err: "O valor deve ser entre 0,01 e 99.999,99" },
    campoNumerico: { step: 2, total: 4, t: "Leve", v: "0", err: "Valor inválido", kb: true },
    campoData: { step: 3, total: 4, t: "Validade da oferta", v: "22/12/2026", cal: true },
    campoTexto: { step: 3, total: 4, t: "Descrição", v: "ARROZ TIO JOÃO", save: true },
    semCampos: { step: 0, total: 0, t: "", v: "" },
  };
  const campos = (ver, ctx) => {
    const s = ctx.state, f = STEPS[s] || STEPS.conteudo;
    let h = v1page("Alterar Campos", `<div class="etq-prog"><i style="width:${f.total ? (f.step / f.total) * 100 : 0}%"></i></div>
      <div class="etq-step">${f.total ? `<small>Passo ${f.step} de ${f.total}</small>` : ""}<div class="t">${f.t}</div>
        <div class="etq-fv ${f.err ? "err" : ""}">${f.pre ? `<span>${f.pre}</span>` : ""}<input value="${f.v}" aria-label="${f.t || "Campo"}"${f.cal ? " readonly" : ""}>${f.cal ? `<button data-toast="Abre o calendário (DatePickerDialog)" aria-label="Calendário">${ic("calendar_month")}</button>` : ""}</div>
        ${f.err ? `<div class="etq-val">${f.err}</div>` : ""}</div>`, { bodyCls: "white", foot: `${f.kb ? kbd(true) : ""}<div class="etq-next"><button ${f.err ? 'disabled class="dis"' : f.save ? 'data-go="etiqueta" data-toast="Etiqueta alterada"' : 'data-toast="Próximo campo"'}>${f.save ? "SALVAR" : "Avançar"}</button></div>` });
    if (ver === "v2a") h = footer(h);
    if (s === "dadosNaoEncontrados") return toast(h, "Dados não encontrados");
    if (s === "erroRede") return toast(h, "Não foi possível conectar ao servidor. Tente novamente.");
    if (s === "carregando") return loading(h);
    return h;
  };

  /* ---------- Imprimir: formatos (activity_format_tags_group.xml) ---------- */
  const grupos = (ver, ctx, back) => {
    if (ctx.state === "todosImpressos") return toast(draw(ver, back, ctx), "Etiquetas enviadas para impressão com sucesso");
    const hz = ctx.state === "cardHorizontal";
    const cards = [["Etiqueta - 90x38mm (Térmica)", 3, "38 X 90", true], ["Etiqueta A4 - 3 colunas", 2, "297 X 210", false], ["Gôndola - 100x30mm", 1, "30 X 100", true]];
    let h = v1page("Imprimir", `<div class="etq-gt">Selecione o formato que deseja enviar para impressão:</div>
      <div class="etq-grid">${cards.map(([n, q, sz, h0]) => { const H = hz && h0; return `<button class="etq-fcard ${H ? "h" : ""}" data-go="etiquetasImprimir"><span class="img ${H ? "h" : ""}"></span><span class="m"><b>${n}</b><small>${q} Etiqueta (s)</small><small>${sz}</small></span></button>`; }).join("")}</div>`, { bodyCls: "etq-grey" });
    if (ver === "v2a") h = footer(h);
    return h;
  };

  /* ---------- Imprimir etiquetas (activity_print.xml) ---------- */
  const spin = (l, v) => `<div class="etq-spl">${l}</div><button class="etq-spin" data-toast="${esc(v)}">${v}${ic("arrow_drop_down")}</button>`;
  const errBox = (i, t) => `<div class="etq-perr">${ic(i)}<b>${t}</b></div>`;
  const imprimir = (ver, ctx, back) => {
    const s = ctx.state;
    if (s === "sucessoImpressao") return toast(draw(ver, back, ctx), "Etiquetas enviadas para impressão com sucesso");
    const noPrinter = s === "semImpressoraDownload" || s === "semImpressoraSalvar";
    const noCfg = s === "semConfiguracaoPagina", net = s === "erroRede";
    const boxes = [[s === "grupoFormato" ? 1 : 2, "Número de Páginas"], [s === "grupoFormato" ? 3 : 6, "Quantidade de Produtos"]];
    const btn = net ? "" : noCfg ? `<button class="btn1" data-go="${back}">Voltar para Etiquetas Avulsas</button>`
      : s === "semImpressoraDownload" ? `<button class="btn1" data-toast="Gerando PDF">Download</button>`
        : s === "semImpressoraSalvar" ? `<button class="btn1" data-go="${back}" data-toast="Etiquetas salvas com sucesso">SALVAR</button>`
          : `<button class="btn1" data-go="${back}" data-toast="Etiquetas enviadas para impressão com sucesso">IMPRIMIR</button>`;
    let h = v1page("Imprimir Etiquetas", `<div class="etq-pp">${boxes.map(([n, l]) => `<div class="etq-box"><span>${n}</span><small>${l}</small></div>`).join("")}
      ${noCfg ? errBox("draft", "Configuração de página não cadastrada") + `<div class="etq-adm">Contate o administrador do setor</div>` : net ? "" : spin("CONFIGURAÇÃO DA PÁGINA", "A4V - Etiquetas 3 colunas")}
      ${noPrinter || noCfg || net ? "" : spin("IMPRESSORAS DISPONÍVEIS", PRINTERS[0])}</div>`,
    { bodyCls: "white", foot: `<div class="etq-pbtn">${btn}</div>` });
    if (ver === "v2a") h = footer(h);
    if (s === "carregando") return loading(h);
    if (s === "gerandoPdf") return pdfProgress(h, "Gerando PDF: página(s) 1 de 2", 50);
    if (s === "dialogInconsistencias") return saveTagModal(h, 2, "etiquetas", back, "etiquetasImprimir");
    if (s === "dialogErroImpressao") return tagsErrorModal(h, back);
    if (s === "erroRede") return toast(h, "Não foi possível conectar ao servidor. Tente novamente.");
    if (s === "erroLimitePdf") return toast(h, "Erro na geração do pdf, limite de tentativas excedida");
    return h;
  };

  /* ---------- Lote de etiquetas · imprimir (v1; v2a já desenhada em screens-v2a.js) ---------- */
  const lotTb = () => `<div class="tb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="etq-lt"><div class="t1">Etiquetas - Alteração Preços -</div><small>04 de abr.</small></div></div>`;
  REDRAW.add("v1", {
    id: "loteEtiquetas", group: "Etiquetas", title: "Lote de etiquetas · imprimir", cls: "view/menus/printLot/PrintTagsLotActivity", ref: "assets/v2-atual/real/etiquetaLote.jpg",
    states: ["conteudo", "semImpressora", "semConfiguracaoPagina", "carregando", "erro", "sucesso"],
    render: (ctx) => {
      const s = ctx.state;
      if (s === "sucesso") return draw("v1", "loteEtiquetasConfirmacao", ctx);
      const noP = s === "semImpressora", noC = s === "semConfiguracaoPagina";
      const btn = noC ? `<button class="btn1" data-go="atividades">Voltar para Etiquetas Avulsas</button>` : noP ? `<button class="btn1" data-toast="Realizando download do pdf">Download</button>` : `<button class="btn1" data-go="loteEtiquetasConfirmacao">ENVIAR PARA IMPRESSÃO</button>`;
      const h = `<div class="v1">${lotTb()}<div class="body white"><div class="etq-pp">${[["1", "Número de Páginas"], [LOT.count, "Quantidade de Etiquetas"], [LOT.count, "Quantidade de Produtos"]].map(([n, l]) => `<div class="etq-box"><span>${n}</span><small>${l}</small></div>`).join("")}
        ${noC ? errBox("draft", "Configuração de página não cadastrada") : spin("CONFIGURAÇÃO DA PÁGINA", "A4V")}
        ${noP ? "" : noC ? "" : spin("IMPRESSORAS DISPONÍVEIS", "Teste")}</div></div><div class="etq-pbtn">${btn}</div></div>`;
      if (s === "carregando") return loading(h);
      if (s === "erro") return toast(h, "Não foi possível conectar ao servidor. Tente novamente.");
      return h;
    },
  });

  /* ---------- Lote enviado (activity_print_tags_lot_confirmation.xml) ---------- */
  [["v1", "atividades"], ["v2a", "etiquetasLotes"]].forEach(([ver, back]) => REDRAW.add(ver, {
    id: "loteEtiquetasConfirmacao", group: "Etiquetas", title: "Lote de etiquetas · enviado", cls: "view/menus/printLot/PrintTagsLotConfirmationActivity",
    states: ["conteudo", "nenhuma"],
    notes: ["Estado \"nenhuma\": quantidade 0 mostra \"Nenhuma etiqueta impressa!\" (plural de print_tags_lot_confirmation)."],
    render: (ctx) => `<div class="v1">${lotTb()}<div class="body white etq-conf"><span class="img">${ic("sell")}</span>
      <b>${ctx.state === "nenhuma" ? "Nenhuma etiqueta impressa!" : `${LOT.count} etiquetas impressas com sucesso!`}</b>
      <button data-go="${back}">Voltar</button></div></div>`,
  }));

  /* ---------- Registro das telas comuns às duas versões ---------- */
  const BACK = { v1: "etiquetas", v2a: "etiquetasAvulsas" };
  ["v1", "v2a"].forEach((ver) => {
    const back = BACK[ver];
    REDRAW.add(ver, { id: "buscaEtiqueta", group: "Etiquetas", title: "Pesquisar etiqueta", cls: "view/menus/tags/SearchTagActivity",
      states: ["conteudo", "somenteNumeros", "campoVazio", "carregando", "resultado", "produtoInativo", "naoEncontrado"],
      notes: ["Nenhuma tela do app abre a SearchTagActivity (sem chamador no código)."], render: (ctx) => busca(ver, ctx) });

    REDRAW.add(ver, { id: "etiqueta", group: "Etiquetas", title: "Detalhe da etiqueta", cls: "view/menus/tags/LooseTagActivity",
      states: tagStates,
      notes: ["Estado \"menuAberto\": menu do ⋮ com Alterar Dinâmica e Alterar Preço.", ver === "v1" ? "OK salva e volta ao Dashboard na lista de etiquetas." : "OK salva e só fecha a tela (v2 não relança o Dashboard)."],
      render: (ctx) => {
        if (ctx.state === "descartarNova") return draw(ver, back, ctx);
        if (ctx.state === "confirmar") return toast(draw(ver, back, ctx, ver === "v2a" ? "conteudo" : undefined), "Quantidade salva");
        return tagDetail(ver, ctx, { okGo: back, okToast: "Quantidade salva" });
      } });

    REDRAW.add(ver, { id: "etiquetaDinamica", group: "Etiquetas", title: "Escolha a dinâmica", cls: "view/menus/tags/UpdateTagSelectDynamicActivity",
      states: ["conteudo", "filtroGrupoModelo", "carregando", "dialogConfirmarDinamica"], render: (ctx) => dinamica(ver, ctx) });
    REDRAW.add(ver, { id: "etiquetaFormato", group: "Etiquetas", title: "Escolha o formato", cls: "view/menus/tags/UpdateTagSelectFormatActivity",
      states: ["conteudo", "nenhumSelecionado", "filtroGrupoModelo", "modoSoFormato", "carregando"], render: (ctx) => formato(ver, ctx) });
    REDRAW.add(ver, { id: "etiquetaCampos", group: "Etiquetas", title: "Alterar campos", cls: "view/menus/tags/UpdateTagFieldsActivity",
      states: ["conteudo", "campoData", "campoNumerico", "campoMonetario", "campoTexto", "semCampos", "dadosNaoEncontrados", "erroRede", "carregando", "voltarPasso"], render: (ctx) => campos(ver, ctx) });
    REDRAW.add(ver, { id: "etiquetasImprimirFormato", group: "Etiquetas", title: "Imprimir (formatos de etiqueta)", cls: "view/menus/tags/FormatTagsGroupActivity",
      states: ["conteudo", "cardHorizontal", "todosImpressos"], render: (ctx) => grupos(ver, ctx, back) });
    REDRAW.add(ver, { id: "etiquetasImprimir", group: "Etiquetas", title: "Imprimir etiquetas", cls: "view/menus/tags/PrintTagsActivity",
      states: ["conteudo", "semImpressoraDownload", "semImpressoraSalvar", "semConfiguracaoPagina", "carregando", "gerandoPdf", "dialogInconsistencias", "dialogErroImpressao", "erroRede", "erroLimitePdf", "sucessoImpressao", "grupoFormato"],
      render: (ctx) => imprimir(ver, ctx, back) });

    REDRAW.add(ver, { id: "etiquetaTermica", group: "Etiquetas térmicas", title: "Etiqueta térmica", cls: "view/menus/termicTags/TermicLooseTagActivity",
      states: ["conteudo", "menuAberto", "semPermissaoAlterarPreco", "semPermissaoAlterarDinamica", "semImpressora", "carregando", "erroSalvar", "erroImpressao", "sucesso"],
      notes: ["Mesmo layout da etiqueta avulsa; o botão vira \"Imprimir\" e o link \"alterar formato\" fica sempre escondido."],
      render: (ctx) => {
        const s = ctx.state;
        if (s === "semImpressora") return toast(draw(ver, "leitorTermico", ctx), "Nenhuma impressora conectada");
        if (s === "sucesso") return toast(draw(ver, "termicas", ctx), "Etiqueta impressa com sucesso");
        const h = tagDetail(ver, { ...ctx, state: ["menuAberto", "semPermissaoAlterarPreco", "semPermissaoAlterarDinamica"].includes(s) ? s : "conteudo" }, { termic: true, okGo: "termicas", okToast: "Etiqueta impressa com sucesso" });
        if (s === "carregando") return loading(h, "Enviando etiqueta para a impressora");
        if (s === "erroSalvar") return oops(h, "Ocorreu um erro inesperado.", "etiquetaTermica");
        if (s === "erroImpressao") return oops(h, "Houve um erro ao imprimir a tag, entre em contato com o administrador.", "etiquetaTermica");
        return h;
      } });
  });

  /* ---------- Assistente de impressão (util/printAssist) ---------- */
  // v1: ScreenActivity com MaterialToolbar verde; v2: topbar da BaseActivity (primary_container_light) e fundo neutral_100
  const asTop = (ver) => ver === "v1" ? toolbar("Assistente de impressão", { back: true }) : SH2().tb("Assistente de impressão");
  const asWrap = (ver, body, o = {}) => ver === "v1" ? `<div class="v1">${asTop(ver)}<div class="body white">${body}</div>${o.overlay || ""}</div>`
    : `<div class="v2a"><div class="pg">${asTop(ver)}<div class="pb etq-n100">${body}</div>${o.overlay || ""}</div></div>`;
  const inicio = (ver) => ver === "v1"
    ? asWrap(ver, `<div class="etq-asq">Qual caminho você quer seguir?</div>
      <button class="etq-bigc" data-go="assistenteImprimirGondola"><span class="i">${ic("smartphone")}</span><span class="m"><b>Imprimir com Shelf</b><small>Abra o assistente para imprimir cartazes ou etiquetas agora.</small></span></button>
      <button class="etq-bigc" data-toast="Salvando etiquetas"><span class="i">${ic("save")}</span><span class="m"><b>Salvar no Pricefy Store</b><small>Salve os cartazes no Store para imprimir mais tarde</small></span></button>`)
    : asWrap(ver, `<button class="etq-ttc" data-go="assistenteImprimirGondola"><span class="i">${ic("print")}</span><span class="m"><b>Imprimir com Shelf</b><small>Abra o assistente para imprimir cartazes ou etiquetas agora.</small></span>${ic("chevron_right", "color:#9A9A9A")}</button>
      <button class="etq-ttc" data-toast="Salvando etiquetas"><span class="i">${ic("cloud_upload")}</span><span class="m"><b>Salvar no Pricefy Store</b><small>Salve os cartazes no Store para imprimir mais tarde</small></span>${ic("chevron_right", "color:#9A9A9A")}</button>`);
  const inicioStates = (ver, ctx, back) => {
    const s = ctx.state, h = inicio(ver);
    if (s === "salvando") return loading(h, "Salvando etiquetas");
    if (s === "sucessoSalvar") return toast(draw(ver, back, ctx), "Etiquetas salvas com sucesso");
    if (s === "dialogErrosParciais") return saveTagModal(h, 2, "etiquetas", "assistenteInicio", "assistenteInicio");
    if (s === "dialogErrosTotais") return tagsErrorModal(h, "assistenteInicio");
    if (s === "imprimirComShelf") return draw(ver, "assistenteImprimirGondola", ctx);
    return h;
  };

  // Imprimir na gôndola (screen_print_on_shelf.xml)
  const GROUPS = [{ fmt: "Etiqueta - 90x38mm (Térmica)", micro: false, lots: [["Etiqueta - 90x38mm (Térmica)", 3, 1, "Branco", "#FFFFFF"]], printer: true },
    { fmt: "Etiqueta A4 - 3 colunas", micro: true, lots: [["Etiqueta A4 - 3 colunas", 2, 1, "Amarelo", "#FFD400"], ["Etiqueta A4 - 3 colunas", 1, 1, "-", ""]], printer: false }];
  const gondola = (ver, ctx, o = {}) => {
    const s = ctx.state;
    const withBg = !(s === "semFundo"), showBgRow = s !== "semOpcaoFundo";
    const act = (i, t, dis) => `<button class="etq-act ${dis ? "dis" : ""}" ${dis ? "disabled" : `data-${i === "print" ? "go" : "toast"}="${i === "print" ? "seletorImpressora" : "Gerando PDF"}"`} aria-label="${t}">${ic(i === "print" ? "print" : "download")}</button>`;
    const groupHtml = GROUPS.map((g) => `<div class="etq-gtit"><span>Saida de impressão ${g.fmt}${g.micro ? "<br> - Papel micro serrilhado" : ""}</span>${withBg ? act("download", "Download") + (g.printer ? act("print", "Imprimir") : "") : ""}</div>
      ${g.lots.map(([f, n, p, cor, hex]) => `<div class="etq-lot etq-${ver}"><div class="m"><b>${f}</b><small>${ver === "v2a" ? ic("sell", "font-size:16px") : ""}${n} ${n > 1 ? "etiquetas" : "etiqueta"} | ${p} ${p > 1 ? "páginas" : "página"}</small>
        <small>${ver === "v2a" ? ic("palette", "font-size:16px") : ""}Papel: ${hex ? `<span class="chip"><i style="background:${hex}"></i>${cor}</span>` : "-"}</small></div>
        ${ver === "v1" ? `<div class="a">${act("download", "Download", withBg)}${act("print", "Imprimir", withBg || !g.printer)}</div>` : withBg ? "" : `<div class="a">${act("download", "Download")}${g.printer ? act("print", "Imprimir") : ""}</div>`}</div>`).join("")}`).join("");
    const body = `${ver === "v2a" ? `<div class="etq-res2">Resumo da impressão</div>` : ""}<div class="etq-ost etq-${ver}">Organizamos as etiquetas para te ajudar na impressão</div>
      ${showBgRow ? `<label class="etq-bgrow" data-toast="${withBg ? "Imprimir sem fundo" : "Imprimir com fundo"}"><span class="m"><b>Imprimir com fundo</b><small>O fundo do cartaz será impresso</small></span><span class="etq-sw ${withBg ? "on" : ""}"></span></label>` : ""}
      ${groupHtml}`;
    return asWrap(ver, `<div class="etq-gond">${body}</div>`, { overlay: o.overlay });
  };
  const seletor = (none) => `<div class="scrim"></div><div class="etq-sel"><h3>Impressora</h3><p>Selecione qual será a impressora de saída.</p><hr>
    ${none ? "" : PRINTERS.map((p, i) => `<label class="etq-rad" data-toast="${p}"><span class="rd ${i ? "" : "on"}"></span>${p}</label>`).join("")}<hr>
    <div class="bt"><button data-go="assistenteImprimirGondola" data-toast="Cancelar">Cancelar</button><button class="f" data-go="assistenteImprimirGondola" data-toast="${none ? "Nenhuma impressora" : "Etiquetas enviadas para impressão com sucesso"}">Imprimir</button></div></div>`;
  const gondolaStates = (ver, ctx, back) => {
    const s = ctx.state;
    if (s === "semPremissa") return draw(ver, back, ctx);
    const h = gondola(ver, ctx);
    if (s === "dialogSelecaoImpressora") return over(h, seletor(false));
    if (s === "gerandoPdf") return pdfProgress(h, "Gerando PDF: página(s) 1 de 1", 70);
    if (s === "erroPdf") return toast(h, "Ocorreu erro na geracao do pdf, tente novamente");
    if (s === "impresso") return toast(h, "Etiquetas enviadas para impressão com sucesso");
    if (s === "dialogInconsistencias") return saveTagModal(h, 1, "etiqueta", "assistenteImprimirGondola", "assistenteImprimirGondola");
    return h;
  };

  // Lista de erros (activity_show_poster_errors.xml · item_error_card)
  const ERRS = [[P.name, "Preço Por maior que o Preço De"], ["FEIJÃO CARIOCA KICALDO 1KG", "Formato sem template para a dinâmica Leve X Pague Y"]];
  const erros = (ctx) => {
    const none = ctx.state === "semArgs";
    const h = `<div class="v1">${toolbar(none ? "" : "Etiquetas com problemas", { back: true })}<div class="body etq-grey"><div class="etq-errs">
      ${none ? "" : ERRS.map(([p, e]) => `<div class="etq-ecard"><span class="st">${ic("error")}</span><div class="m"><b>${p}</b><small>${e}</small></div></div>`).join("")}</div></div>
      <div class="etq-pbtn grey"><button class="btn1" data-toast="Conteudo copiado com sucesso">Copiar detalhes dos erros</button></div></div>`;
    return ctx.state === "toastCopiado" ? toast(h, "Conteudo copiado com sucesso") : h;
  };

  ["v1", "v2a"].forEach((ver) => {
    const back = BACK[ver];
    const CLS = ver === "v1" ? "util/printAssist" : "v2/pricefy/ui/common/printAssist";
    REDRAW.add(ver, { id: "assistenteImpressao", group: "Impressão", title: "Assistente de impressão (host)", cls: `${CLS}/PrintAssistActivity`,
      states: ["conteudo", "semConexao", "voltar"],
      notes: ["O host não tem conteúdo próprio: logo ao abrir, o assistente empilha a primeira tela (StartupScreen), que é o que aparece aqui."],
      render: (ctx) => ctx.state === "conteudo" ? inicio(ver) : draw(ver, back, ctx) });
    REDRAW.add(ver, { id: "assistenteTela", group: "Impressão", title: "Assistente · tela", cls: `${CLS}/screen/ScreenActivity`,
      states: ["conteudo", "semScreen"],
      notes: ["Moldura genérica (barra com título da Screen + área de conteúdo); exemplo com a StartupScreen dentro."],
      render: (ctx) => ctx.state === "semScreen" ? draw(ver, back, ctx) : inicio(ver) });
    REDRAW.add(ver, { id: "assistenteInicio", group: "Impressão", title: "Qual caminho você quer seguir?", cls: `${CLS}/features/posterAndTags/screens/StartupScreen`,
      states: ["conteudo", "salvando", "sucessoSalvar", "dialogErrosParciais", "dialogErrosTotais", "imprimirComShelf"], render: (ctx) => inicioStates(ver, ctx, back) });
    REDRAW.add(ver, { id: "assistenteImprimirGondola", group: "Impressão", title: "Imprimir na gôndola", cls: `${CLS}/features/posterAndTags/screens/PrintOnShelfScreen`,
      states: ["conteudo", "semOpcaoFundo", "semFundo", "comFundo", "dialogSelecaoImpressora", "gerandoPdf", "erroPdf", "impresso", "dialogInconsistencias", "semPremissa"],
      notes: [ver === "v1" ? "Sem fundo: botões nos cards de lote (imprimir desabilitado sem impressora); com fundo: botões no título do grupo e os dos cards ficam desabilitados." : "v2: com fundo as ações dos cards somem (no v1 ficavam desabilitadas); sem impressora a ação imprimir some."],
      render: (ctx) => gondolaStates(ver, ctx, back) });
    REDRAW.add(ver, { id: "seletorImpressora", group: "Impressão", title: "Impressora (seletor)", cls: `${CLS}/utils/PrinterSelectorDialog`,
      states: ["conteudo", "semImpressoras"], render: (ctx) => gondola(ver, { ...ctx, state: "conteudo" }, { overlay: seletor(ctx.state === "semImpressoras") }) });
    REDRAW.add(ver, { id: "errosCartaz", group: "Impressão", title: "Cartazes/Etiquetas com problemas", cls: "view/menus/posterSeparate/utils/ShowPosterErrors",
      states: ["conteudo", "semArgs", "toastCopiado"], render: (ctx) => erros(ctx) });
  });

  /* ---------- v2a: Etiquetas (abas) — PrintedTagsTabsActivity ---------- */
  REDRAW.add("v2a", {
    id: "etiquetasAbas", group: "Etiquetas", title: "Etiquetas (abas Avulsas/Lotes)", cls: "v2/pricefy/ui/features/tags/PrintedTagsTabsActivity", ref: "assets/v2-atual/real/etiquetasAvulsas.jpg",
    states: ["conteudo", "abaLotes", "chromeAvulsas", "abaUnica", "semAbas", "chromeEmbutido", "chromeDoHost", "imprimirVisivel", "acaoImprimir"],
    notes: ["Mesma Activity das telas Etiquetas · Avulsas e Etiquetas · Lotes. A ação Imprimir (ícone na barra) e o FAB \"Nova etiqueta\" só aparecem na aba Avulsas com etiquetas."],
    render: (ctx) => {
      const s = ctx.state;
      const lots = s === "abaLotes";
      const base = draw("v2a", lots ? "etiquetasLotes" : "etiquetasAvulsas", ctx, "conteudo");
      return dom(base, (d) => {
        const tb = d.querySelector(".tbA");
        if (!lots) tb.insertAdjacentHTML("beforeend", `<button class="${s === "imprimirVisivel" ? "etq-hl" : ""}" data-go="etiquetasImprimirFormato" aria-label="IMPRIMIR">${ic("print")}</button>`);
        const tabs = d.querySelector(".tabsW");
        if (s === "semAbas") { tabs.remove(); d.querySelector(".pb").innerHTML = ""; d.querySelectorAll(".efab").forEach((n) => n.remove()); tb.querySelectorAll("[aria-label=IMPRIMIR]").forEach((n) => n.remove()); }
        if (s === "abaUnica") tabs.querySelectorAll("button")[1].remove();
        if (s === "chromeEmbutido") d.querySelectorAll(".efab").forEach((n) => n.classList.add("etq-emb"));
        if (s === "acaoImprimir") d.querySelector(".pg").insertAdjacentHTML("beforeend", `<div class="scrim"></div><div class="dlgB" role="dialog"><h3>Permitir que ${ctx.brandName} acesse fotos, mídia e arquivos no dispositivo?</h3><div class="bt"><button data-go="etiquetasAbas" data-toast="Negar">Negar</button><button data-go="etiquetasImprimirFormato" data-toast="Permitir">Permitir</button></div></div>`);
      });
    },
  });

  /* ---------- v2a: Adicionar impressora (ManualPrinterConnectActivity, StoreFooterActivity) ---------- */
  REDRAW.add("v2a", {
    id: "impressoraManual", group: "Impressão", title: "Adicionar impressora", cls: "view/menus/priceAudit/termic/ManualPrinterConnectActivity",
    states: ["conteudo", "erroApelido", "erroMac", "conectando", "erroConexao"],
    render: (ctx) => {
      const s = ctx.state;
      const fld = (l, v, err) => `<div class="tf ${err ? "etq-tferr" : ""}"><span class="lbl">${l}</span><input value="${v}" aria-label="${l}"></div>${err ? `<div class="etq-tfmsg">${err}</div>` : ""}`;
      const nick = s === "erroApelido" ? "" : s === "conteudo" ? "" : "ZQ520 balcão", mac = s === "erroMac" ? "AC:3F:A4" : s === "conteudo" || s === "erroApelido" ? "" : "AC:3F:A4:12:9B:01";
      const h = footer(v1page("Adicionar impressora", `<div class="etq-man"><div class="h">Preencha os campos</div>
        ${fld("Apelido", nick, s === "erroApelido" ? "Insira um apelido" : "")}${fld("Mac address", mac, s === "erroMac" ? "Insira um mac address válido" : "")}
        <button class="btn1" data-toast="Conectando à impressora">Adicionar</button></div>`, { bodyCls: "white" }));
      if (s === "conectando") return loading(h);
      if (s === "erroConexao") return oops(h, "O dispositivo que você tentou se conectar não é uma impressora portátil.", "impressoraManual", { warn: true, title: "Tente outra conexão" });
      return h;
    },
  });
})();
