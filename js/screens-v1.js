/*
 * v1 (Shelf/Pricefy 3.3.0, branch feature/telemetry) — telas reproduzidas a partir dos layouts XML e das capturas.
 * Navegação igual ao app: login → diálogo "Selecione a loja" → painel com menu lateral (DashboardActivity).
 */
(function () {
  const M = window.MOCK;
  const ic = (n, s = "") => `<span class="icon" style="${s}">${n}</span>`;
  const S = [];
  const add = (s) => S.push(s);

  // Itens do menu lateral (res/menu/activity_dashboard_drawer.xml, flavors shelf e pricefy)
  const DRAWER = [
    ["atividades", "Atividades", "assignment_turned_in"],
    ["etiquetas", "Etiquetas", "local_offer"],
    ["termicas", "Etiquetas avulsas termicas", "local_offer"],
    ["auditoria", "Auditoria de preços", "barcode_reader"],
    ["auditoriaTermica", "Auditoria de preços térmica", "barcode_reader"],
    ["auditoriaCartazes", "Auditoria de cartazes", "barcode_reader"],
    ["facing", "Facing", "restore_page"],
    ["cartazes", "Cartazes avulsos", "request_quote"],
    ["fitas", "Fitas", "bookmark"],
    ["consulta", "Consulta de produtos", "search"],
    ["comunicados", "Comunicados", "forum"],
    ["historico", "Histórico de impressão", "print"],
    ["rebaixa", "Solicitação de rebaixa", "trending_down"],
    ["eslAssociar", "Associar etiqueta eletrônica", "tablet_android"],
    ["esl", "Etiquetas eletrônicas", "tablet_android"],
    ["pratos", "Associar pratos", "tablet_android"],
    ["eslImplantar", "Implantar etiqueta eletrônica", "tablet_android"],
    ["faq", "Central de ajuda", "help"],
    ["impressoras", "Conectar impressora portátil", "settings"],
  ];

  const toolbar = (title, o = {}) => `<div class="tb">
    <button data-go="${o.back ? "back" : "menu"}" aria-label="${o.back ? "Voltar" : "Menu"}">${ic(o.back ? "arrow_back" : "menu")}</button>
    <div class="t">${title}</div>${o.actions || ""}</div>`;

  const shell = (title, body, o = {}) => `<div class="v1">${toolbar(title, o)}<div class="body">${body}</div>${o.fab ? `<button class="fab1" data-go="${o.fab}">${ic("add")}</button>` : ""}${o.overlay || ""}</div>`;

  const todo = (cls) => `<div class="todo">${ic("construction")}Tela do v1 ainda não reproduzida no protótipo.<br><small>${cls}</small></div>`;

  function drawer(ctx) {
    const active = ctx.from || "atividades";
    return `<div class="scrim" data-go="back"></div><nav class="drawer">
      <div class="hd">
        <div style="display:flex;align-items:center;gap:14px">${ic("storefront", "font-size:44px;color:#fff;opacity:.9")}<div class="store" style="margin:0">${M.currentStore.name}</div></div>
        <div class="links"><button data-go="loja">Trocar loja</button><button data-go="bandeira">Trocar bandeira</button></div>
        <div class="u">${M.user.name}</div><div class="e">${M.user.email}</div>
      </div>
      <div class="items">${DRAWER.map(([id, t, i]) => `<button class="it ${id === active ? "on" : ""}" data-go="${id}">${ic(i)}${t}</button>`).join("")}</div>
      <div class="ft"><button data-go="login">${ic("logout")}Sair</button><small>Ver. ${M.version.v1}</small></div>
    </nav>`;
  }

  /* ---------- Acesso ---------- */
  add({
    id: "login", group: "Acesso", title: "Login", cls: "view/login/LoginActivity", ref: "assets/v1/login.png",
    render: () => `<div class="v1"><div class="body white" style="padding:0 20px;display:flex;flex-direction:column">
      <span class="ver" style="position:static;margin-top:8px">Ver.${M.version.v1}</span>
      <img src="assets/brand/ic_pricefylogo.svg" alt="pricefy" style="width:150px;align-self:center;margin:24px 0 auto">
      <div style="display:flex;flex-direction:column;gap:24px;margin-top:40px">
        <div class="tf"><input placeholder="Nome de usuário" aria-label="Nome de usuário"></div>
        <div class="tf"><input type="password" placeholder="Senha">${ic("visibility", "color:#555")}</div>
        <button class="btn1" style="text-transform:none" data-go="loja">Entrar</button>
      </div>
      <button class="link" style="margin:auto 0 28px" data-go="ambiente">Escolher ambiente de acesso</button>
    </div></div>`,
  });

  add({
    id: "ambiente", group: "Acesso", title: "Escolha de ambiente", cls: "SelectServerActivity", ref: "assets/v1/ambiente.png",
    render: () => shell(M.environment.name, `<div class="white" style="height:100%;padding:0 20px;display:flex;flex-direction:column">
      <img src="assets/brand/ic_logo_pricefy_horizontal.svg" alt="pricefy" style="width:190px;align-self:center;margin:40px 0 0">
      <div style="display:flex;flex-direction:column;gap:40px;margin-top:120px">
        <div class="tf"><span class="lbl">Digite o código identificador</span><input value="${M.environment.code}"></div>
        <button class="btn1" data-go="login">Confirmar</button>
      </div></div>`, { back: true }),
  });

  add({
    id: "loja", group: "Acesso", title: "Selecione a loja", cls: "view/menus/selectStore/StoresDialog (dialog_store.xml)",
    render: (ctx) => S.find((s) => s.id === "atividades").render(ctx).replace(/<\/div>$/, `<div class="scrim"></div><div class="dlg">
        <h3>Loja</h3><div style="color:#666">Selecione a loja que deseja entrar</div>
        <div class="search1"><input placeholder="Buscar por nome">${ic("search", "color:#777")}</div>
        <div class="lst">${M.stores.map((s) => `<button data-go="atividades">${s.code} - ${s.name.toUpperCase()}${s.code === M.currentStore.code ? ic("check", "color:#0B877D") : ""}</button>`).join("")}</div>
      </div></div>`),
  });

  add({
    id: "bandeira", group: "Acesso", title: "Trocar bandeira", cls: "view/login/ChangeFlagActivity",
    render: () => `<div class="v1"><div class="tb" style="background:var(--l-primary-dark, #035E57)"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t"></div></div>
      <div class="body white" style="display:flex;flex-direction:column;padding:0 20px">
        <div style="font:500 20px Roboto;color:#333;margin:24px 0 16px">Selecione a bandeira</div>
        <div style="flex:1;overflow:auto">${["Shelf Supermercados", "Shelf Atacado", "Shelf Express"].map((n, i) => `<label class="opt1" style="padding:14px 0;border-bottom:1px solid #eee;display:flex;gap:16px;align-items:center"><span class="rd ${i ? "" : "on"}"></span>${n}</label>`).join("")}</div>
        <button class="btn1" data-go="atividades" style="margin:16px 0 24px">Entrar</button>
      </div></div>`,
  });

  /* ---------- Menu lateral ---------- */
  add({
    id: "menu", group: "Início", title: "Menu lateral", cls: "DashboardActivity · NavigationView (activity_dashboard_drawer.xml)",
    render: (ctx) => {
      const base = S.find((s) => s.id === (ctx.from && ctx.from !== "menu" ? ctx.from : "atividades"));
      return base.render({ ...ctx, from: undefined }).replace(/<\/div>$/, drawer(ctx) + "</div>");
    },
  });

  add({
    id: "atividades", group: "Início", title: "Atividades", states: ["conteudo", "vazio"], cls: "DashboardActivity · fragmento de Atividades", ref: "assets/v1/cartazes-lotes.png",
    render: (ctx) => {
      const sec = (t, list, kind) => `<div class="sec">${t} ${ic("expand_less")}</div>
        ${list.map((l) => `<button class="row1" data-go="${kind === "cartazes" ? "loteCartazes" : kind === "positivação" ? "positivacao" : kind === "etiquetas" ? "loteEtiquetas" : ""}"><div class="m">${l.name}<div class="s">${l.count} ${kind}</div></div><div class="d">${l.date}</div></button>`).join("")}`;
      const body = ctx.state === "vazio"
        ? `<div class="empty1">${ic("assignment_turned_in")}<b>Nenhuma atividade</b><div>Você não possui atividades pendentes.</div></div>`
        : sec("Lotes de Etiquetas Pendentes", M.pendingTagLots, "etiquetas") + sec("Lotes de Cartazes Pendentes", M.pendingPosterLots, "cartazes") + sec("Positivações Pendentes", M.pendingPositivations, "positivação");
      return shell("Atividades", body);
    },
  });

  add({
    id: "etiquetas", group: "Início", title: "Etiquetas", cls: "view/menus/tags (lista de etiquetas avulsas)", ref: "assets/v1/etiquetas.png",
    render: () => shell("Etiquetas", `<div class="empty1">${ic("assignment_turned_in")}<b>Nenhuma etiqueta criada</b><div>Crie novas etiquetas e<br>divulgue melhor os seus produtos.</div></div>`, { fab: "" }),
  });

  add({
    id: "impressoras", group: "Impressão", title: "Conectar Impressora Portátil", cls: "priceAudit/termic/MobilePrintersConnectActivity",
    render: () => shell("Conectar Impressora Portátil", `
      <div class="lbl1">Impressoras pareadas</div>
      ${M.printerList.paired.map((p) => `<div class="pcard">${ic("print", "color:#0B877D")}<div class="m"><div class="n">${p.name}</div><div class="a">MAC: ${p.mac}</div></div><button class="c">Conectado</button></div>`).join("")}
      <div class="lbl1">Dispositivos Pareados anteriormente</div>
      ${M.printerList.previous.map((p) => `<div class="pcard">${ic("print", "color:#777")}${p.wifi ? `<small style="color:#777">WIFI</small>` : ""}<div class="m"><div class="n">${p.name}</div><div class="a">MAC: ${p.mac}</div></div><button class="c">Conectar</button></div>`).join("")}
      <div style="padding:24px 16px;display:flex;flex-direction:column;gap:12px"><button class="btn1" data-go="buscarImpressoras">Buscar nova impressora</button><button class="btn1 outline" data-go="impressoraManual">Adicionar manualmente</button></div>`, { back: true }),
  });

  add({
    id: "buscarImpressoras", group: "Impressão", title: "Buscar impressoras", cls: "priceAudit/termic/SearchPrintersActivity",
    render: () => shell("Buscar impressoras", `<div class="lbl1">Encontradas</div>${M.printerList.nearby.map((p) => `<div class="pcard">${ic("print", "color:#777")}<div class="m"><div class="n">${p.name}</div><div class="a">${p.kind}</div></div><button class="c">Conectar</button></div>`).join("")}`, { back: true }),
  });

  add({
    id: "impressoraManual", group: "Impressão", title: "Adicionar impressora", cls: "priceAudit/termic/ManualPrinterConnectActivity",
    render: () => shell("Adicionar impressora", `<div class="white" style="height:100%;padding:24px 20px;display:flex;flex-direction:column;gap:24px">
      <div style="font:500 18px Roboto;color:#444">Preencha os campos</div>
      <div class="tf"><span class="lbl">Apelido</span><input></div>
      <div class="tf"><span class="lbl">Mac address</span><input></div>
      <button class="btn1" data-go="impressoras" data-toast="Impressora adicionada">Adicionar</button></div>`, { back: true }),
  });

  /* ---------- Cartazes (posterSeparate) ---------- */
  const radio = (on) => `<span class="rd ${on ? "on" : ""}"></span>`;
  const spin = (label, value) => `<div class="lbl1" style="padding:16px 0 4px">${label}</div><div class="spin1">${value}${ic("arrow_drop_down")}</div>`;
  const POSTER_TABS = [["cartazDinamica", "Dinâmica"], ["cartazCampos", "Campos"], ["cartazFormato", "Formato"], ["cartazFundo", "Fundo"], ["cartazVisualizar", "Visualizar"]];
  // PosterMainActivity esconde toolbar, abas e CÓDIGO/GTIN quando o teclado abre (listener de layout, linhas 132-146)
  const posterMain = (active, body, kb) => `<div class="v1">${kb ? "" : `${toolbar("Cartaz Avulso", { back: true })}
    <div class="tabs1">${POSTER_TABS.map(([id, t]) => `<button class="${id === active ? "on" : ""}" data-go="${id}">${t}</button>`).join("")}</div>
    <div class="info1"><div><small>CÓDIGO</small>${M.product.code}</div><div><small>GTIN</small>${M.product.gtin}</div></div>`}
    <div class="body">${body}</div>${kb ? `<div class="kbd1">teclado aberto</div>` : ""}</div>`;
  // Um campo de cada tipo: Text, TextArea, Monetary, Decimal, Numeric, Percentual, Date, List e CondicaoPagamento (Valor à Vista + Parcelas)
  const ALL_FIELDS = [
    { kind: "text", label: "Texto · Descrição", value: "ARROZ TIO JOÃO" }, { kind: "text", label: "Área de texto · Observação", value: "Oferta válida enquanto durarem os estoques" },
    { kind: "money", label: "Monetário · Preço", value: "24,90" }, { kind: "text", label: "Decimal · Peso (kg)", value: "5,000" },
    { kind: "text", label: "Numérico · Leve", value: "3" }, { kind: "pct", label: "Percentual · Desconto", value: "15" },
    { kind: "date", label: "Data · Validade", value: "22/12/2026" }, { kind: "list", label: "Lista · Unidade", value: "UN" },
    { kind: "money", label: "Condição de pagamento · Valor à Vista", value: "24,90" }, { kind: "list", label: "Condição de pagamento · Parcelas", value: "3x de R$ 8,30" },
  ];
  const CLS_MAIN = "posterSeparate/PosterMainActivity (activity_poster_main.xml)";

  add({
    id: "cartazes", group: "Cartazes", title: "Cartazes Avulsos", states: ["conteudo", "vazio"], cls: "posterSeparate/PosterSeparateFragment (fragment_poster_separate.xml)",
    render: (ctx) => shell("Cartazes Avulsos", ctx.state === "vazio"
      ? `<div class="empty1">${ic("request_quote")}<b>Nenhum cartaz criado</b><div>Crie novos cartazes e<br>divulgue melhor os seus produtos.</div></div>`
      : M.loosePosters.map((p) => `<button class="row1" data-go="cartazVisualizar"><div class="m"><b style="font-weight:500;color:#333">${p.product}</b><div class="s">${p.theme} · ${p.format}</div></div><div class="d" style="color:#999;font-size:13px">${p.time}</div></button>`).join("")
        + `<div style="padding:12px 16px;color:#999;font-size:12px">Arraste um cartaz para o lado para excluir.</div>`,
      { fab: "leitorCartaz", actions: `<button data-go="imprimirFormato" aria-label="Imprimir">${ic("print")}</button>` }),
  });

  add({
    id: "leitorCartaz", group: "Cartazes", title: "Leitor de código (cartaz)", cls: "posterSeparate/eanReader/ReadEanPosterActivityMLKit",
    render: () => `<div class="v1" style="background:#000">${toolbar("Ler código de barras", { back: true, actions: `<button aria-label="Lanterna">${ic("flashlight_on")}</button>` })}
      <div class="body cam1" data-go="cartazDinamica" title="Toque para simular a leitura">
        <div class="frame1"><div class="laser1"></div></div>
        <div class="hint1">Aponte a câmera para o código de barras<br><small>(toque na imagem para simular a leitura)</small></div>
        <button class="btn1" style="position:absolute;left:16px;right:16px;bottom:16px;width:auto" data-go="buscaCartaz">Digitar código</button>
      </div></div>`,
    notes: ["Com o parâmetro PRIORIZA_BUSCA_MANUAL_SHELF ligado, o + abre direto a busca manual em vez da câmera."],
  });

  add({
    id: "buscaCartaz", group: "Cartazes", title: "Busca de produto (cartaz)", cls: "posterSeparate/ProductPosterSearchActivity (activity_product_search_poster.xml)",
    render: () => `<div class="v1" style="background:#fff">
      <div class="srch1"><button data-go="back">${ic("arrow_back")}</button><input value="arroz tio" placeholder="Descrição, código do produto ou GTIN">${ic("close", "color:#999")}${ic("photo_camera", "color:#999")}</div>
      <div style="padding:10px 16px;color:#888;font-size:14px">${M.searchResults.length} resultados para arroz tio</div>
      <div class="body">${M.searchResults.map((r) => `<button class="row1" data-go="cartazDinamica" style="border-bottom:1px solid #eee"><div class="m"><div style="color:#333">${r.name}</div><div class="s" style="margin-top:2px;font-size:13px">Cód. ${r.code} · GTIN ${r.gtin}</div></div><div class="d" style="color:#0B877D">R$ ${r.price}</div></button>`).join("")}</div></div>`,
  });

  add({
    id: "cartazDinamica", group: "Cartazes", title: "Cartaz · Dinâmica", cls: CLS_MAIN + " · ProductDescriptionFragment",
    render: () => posterMain("cartazDinamica", `<div style="padding:16px;color:#555;font-size:15px">Esse produto possui as seguintes dinâmicas comerciais pré-formatadas</div>
      ${M.dynamics.map((d, i) => `<button class="dyn1" data-go="cartazCampos">${radio(i === 0)}<div class="m"><b>${d.name}</b>${d.rows.map(([k, v]) => `<div class="kv"><span>${k}</span><span>${v}</span></div>`).join("")}</div>${ic("chevron_right", "color:#999")}</button>`).join("")}`),
  });

  add({
    id: "cartazCampos", group: "Cartazes", title: "Cartaz · Campos", states: ["conteudo", "todosTipos", "tecladoAberto"], cls: CLS_MAIN + " · posterFields/PosterFieldsFragment (tab_poster_fields.xml)",
    notes: ["Campos inflados pela dinâmica escolhida: um ViewHolder por tipo (adapter/posterFields/fields/*Element).", "Estado \"Todos os tipos\": um campo de cada tipo que o adapter sabe montar.", "Estado \"Teclado aberto\": a Activity esconde toolbar, abas e CÓDIGO/GTIN."],
    render: (ctx) => posterMain("cartazCampos", `<div style="padding:16px 16px 4px;font:500 18px Roboto;color:#333">${ctx.state === "todosTipos" ? "Dinâmica Regular" : "Dinâmica De/Por"}</div>
      <div style="padding:8px 16px;display:flex;flex-direction:column;gap:20px">
      ${(ctx.state === "todosTipos" ? ALL_FIELDS : M.posterFields).map((f) => `<div class="tf"><span class="lbl">${f.label}</span>${f.kind === "money" ? `<span style="color:#666;margin-right:6px">R$</span>` : ""}<input value="${f.value}">${f.kind === "date" ? ic("calendar_month", "color:#0B877D") : f.kind === "list" ? ic("arrow_drop_down", "color:#555") : f.kind === "pct" ? `<span style="color:#666">%</span>` : ""}</div>`).join("")}
      <button class="btn1" data-go="cartazFormato">Próximo</button></div>`, ctx.state === "tecladoAberto"),
  });

  add({
    id: "cartazFormato", group: "Cartazes", title: "Cartaz · Formato", cls: CLS_MAIN + " · CartazSelectFragment(formato) (activity_cartaz_select.xml)",
    render: () => posterMain("cartazFormato", `<div style="padding:16px;font:500 17px Roboto;color:#333">Escolha o formato:</div>
      <div class="white">${M.formats.slice(0, 4).map((f, i) => `<label class="opt1">${radio(i === 0)}${f.name}<small>${f.size}</small></label>`).join("")}</div>
      <div style="padding:16px"><button class="btn1" data-go="cartazFundo">Próximo</button></div>`),
  });

  add({
    id: "cartazFundo", group: "Cartazes", title: "Cartaz · Fundo", cls: CLS_MAIN + " · CartazSelectFragment(fundo)",
    render: () => posterMain("cartazFundo", `<div style="padding:16px;font:500 17px Roboto;color:#333">Escolha o fundo:</div>
      <div class="white">${M.themes.map((t, i) => `<label class="opt1">${radio(i === 1)}<span class="sw" style="background:${t.bg}"></span>${t.name}</label>`).join("")}</div>
      <div style="padding:16px"><button class="btn1" data-go="cartazVisualizar">Próximo</button></div>`),
  });

  add({
    id: "cartazVisualizar", group: "Cartazes", title: "Cartaz · Visualizar", states: ["conteudo", "auditoria"], cls: CLS_MAIN + " · PosterPreviewFragment (activity_poster_preview.xml, WebView)",
    notes: ["isAudit=true (aberto pela Auditoria de Cartazes): some posterSeparateButtons e aparece auditButtons \"Salvar e continuar\" (PosterPreviewFragment:67-72)."],
    render: (ctx) => posterMain("cartazVisualizar", `<div style="padding:12px 25%">${window.POSTER_ART()}</div>
      <div class="qty1"><span>QUANTIDADE</span><button>−</button><b>1</b><button>+</button></div>
      ${ctx.state === "auditoria" ? `<div style="padding:12px 16px 20px"><button class="btn1" style="letter-spacing:0;text-transform:none" data-go="back" data-toast="Cartaz auditado">Salvar e continuar</button></div>` : `<div style="display:flex;gap:8px;padding:12px 16px 20px"><button class="btn1 outline" style="letter-spacing:0;text-transform:none" data-go="cartazes" data-toast="Cartaz salvo com sucesso">Salvar cartaz</button><button class="btn1" style="letter-spacing:0;text-transform:none" data-go="cartazes" data-toast="Cartaz salvo com sucesso">Salvar e Finalizar</button></div>`}`),
  });

  add({
    id: "imprimirFormato", group: "Cartazes", title: "Imprimir (por formato)", cls: "posterSeparate/FormatScreenActivity (activity_format_screen.xml)",
    render: () => shell("Imprimir", `<div style="padding:16px;color:#555">Escolha o formato que deseja imprimir:</div>
      ${[["A4 Vertical", 1], ["A5 Horizontal", 1], ["A6 Vertical", 1]].map(([f, n]) => `<button class="row1" data-go="configImpressao"><div class="m" style="color:#333">${f}</div><div class="d" style="color:#888">${n} cartaz</div>${ic("chevron_right", "color:#999")}</button>`).join("")}`, { back: true }),
  });

  add({
    id: "configImpressao", group: "Cartazes", title: "Configurar impressão", states: ["conteudo", "download", "salvar"], cls: "posterSeparate/PrintSettingsActivity (activity_print_settings.xml)",
    notes: ["setupButtons(): isShowPrinter → IMPRESSORAS DISPONÍVEIS + IMPRIMIR; isShowDownload → só DOWNLOAD; senão some \"Imprimir Fundo?\" e aparece SALVAR (PrintSettingsActivity:153-163)."],
    render: (ctx) => shell("Imprimir", `<div class="white" style="height:100%;padding:8px 20px;display:flex;flex-direction:column">
      ${spin("TIPO DE PAPEL", M.paperTypes[0])}
      ${ctx.state === "conteudo" ? spin("IMPRESSORAS DISPONÍVEIS", "HP LaserJet · Escritório") : ""}
      ${ctx.state !== "salvar" ? `<label class="sw1"><span>Imprimir Fundo?</span><span class="tg on"></span></label>` : ""}
      <div style="margin-top:auto;padding-bottom:16px">${ctx.state === "conteudo" ? `<button class="btn1" data-go="cartazes" data-toast="Enviado para impressão">Imprimir</button>` : ctx.state === "download" ? `<button class="btn1">Download</button>` : `<button class="btn1" data-go="cartazes" data-toast="Salvo">Salvar</button>`}</div></div>`, { back: true }),
  });

  add({
    id: "loteCartazes", group: "Cartazes", title: "Lote de cartazes", cls: "printLot/ListPostersLotActivity (activity_list_posters_lot.xml)",
    render: () => shell("Ofertas de fim de semana", `<div style="padding:8px 12px"><button class="btn1 outline" style="width:auto;height:36px;padding:0 16px;font-size:13px;letter-spacing:1px">${ic("filter_list", "font-size:18px;vertical-align:-4px")} Filtros</button></div>
      <div class="mason1">${M.loosePosters.concat(M.loosePosters).map((p, i) => `<div>${window.POSTER_ART({ name: p.product, price: p.price, from: p.from || false, theme: ["amarela", "neutro", "horti"][i % 3], tag: p.dyn.toUpperCase() })}</div>`).join("")}</div>`,
      { back: true, actions: `<button data-go="loteFormato" aria-label="Imprimir">${ic("print")}</button>` }),
  });

  add({
    id: "loteFormato", group: "Cartazes", title: "Lote · escolher formato", cls: "printLot/FormatPostersLotActivity (activity_format_posters_lot.xml)",
    render: () => shell("Imprimir lote", `<div style="padding:16px;color:#555">Selecione o formato que deseja enviar para impressão:</div>
      ${[["A4 Vertical", 18], ["A5 Horizontal", 12], ["A8 (80 x 210mm)", 8]].map(([f, n]) => `<button class="row1" data-go="loteImprimir"><div class="m" style="color:#333">${f}</div><div class="d" style="color:#888">${n} cartazes</div>${ic("chevron_right", "color:#999")}</button>`).join("")}`, { back: true }),
  });

  add({
    id: "loteImprimir", group: "Cartazes", title: "Lote · imprimir", states: ["conteudo", "download", "semConfigPagina", "semImpressora"], cls: "printLot/PrintPostersLotActivity (activity_lot_posters_print.xml)",
    notes: ["configurePrintButton / configureDownloadButton / hideButtons e checkForErrors (PrintPostersLotActivity:146-195) trocam o miolo da tela."],
    render: (ctx) => ctx.state !== "conteudo" ? shell("Imprimir lote", `<div class="white" style="height:100%;padding:16px 20px;display:flex;flex-direction:column">
      <div style="display:flex;gap:16px;align-items:center"><div style="width:64px">${window.POSTER_ART({ tag: "OFERTA" })}</div><div><b style="font:500 18px Roboto;color:#333">A8 (80 x 210mm)</b><div style="color:#888">110.0 x 112.0</div><div style="color:#888">1 Página</div></div></div>
      ${ctx.state === "semConfigPagina" ? `<div class="err1">${ic("draft")}Configuração de página não cadastrada</div>` : spin("CONFIGURAÇÃO DA PÁGINA", "Padrão loja")}
      ${ctx.state === "semImpressora" ? `<div class="err1">${ic("print")}Nenhuma impressora cadastrada<small>Contate o administrador do setor</small></div>` : ""}
      <div style="margin-top:auto;padding-bottom:16px">${ctx.state === "download" ? `<button class="btn1">Download</button>` : ""}</div></div>`, { back: true }) : shell("Imprimir lote", `<div class="white" style="height:100%;padding:16px 20px;display:flex;flex-direction:column">
      <div style="display:flex;gap:16px;align-items:center"><div style="width:64px">${window.POSTER_ART({ tag: "OFERTA" })}</div><div><b style="font:500 18px Roboto;color:#333">A8 (80 x 210mm)</b><div style="color:#888">110.0 x 112.0</div><div style="color:#888">1 Página</div></div></div>
      ${spin("CONFIGURAÇÃO DA PÁGINA", "Padrão loja")}
      ${spin("IMPRESSORAS DISPONÍVEIS", "HP LaserJet · Escritório")}
      <div style="margin-top:auto;padding-bottom:16px"><button class="btn1" data-go="atividades" data-toast="Lote enviado para impressão">Imprimir</button></div></div>`, { back: true }),
  });

  // Demais itens do menu: navegáveis, conteúdo a reproduzir nas próximas levas.
  const LATER = {
    termicas: "view/menus/termicTags/TermicLooseTagActivity", auditoria: "priceAudit/PriceAuditReportActivity", auditoriaTermica: "priceAudit/termic/SelectTagTypeActivity",
    auditoriaCartazes: "priceAudit/poster/PosterAuditReportActivity", facing: "facing/FacingConfigActivity", cartazes: "posterSeparate/PosterMainActivity",
    fitas: "fitas/FitasMainActivity", consulta: "productConsultation", comunicados: "communication", historico: "printHistoric",
    rebaixa: "demote/DemoteActivity", eslAssociar: "associateEletronicTags/ChooseAssociationModeActivity", esl: "associateEletronicTags (v2 do menu)",
    pratos: "associatePlates/PlateSearchActivity", eslImplantar: "associateEletronicTags (implantação)", faq: "faq/FAQHomeFragment",
  };
  DRAWER.forEach(([id, t]) => {
    if (S.find((s) => s.id === id)) return;
    add({ id, group: "Menu lateral", title: t, cls: LATER[id], stub: true, render: () => shell(t, todo(LATER[id])) });
  });

  window.REG = window.REG || {};
  window.REG.v1 = S;
  window.V1_SHELL = { toolbar, shell, drawer, ic, DRAWER };
})();
