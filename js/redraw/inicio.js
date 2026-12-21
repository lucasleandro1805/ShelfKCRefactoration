/* Telas redesenhadas: grupo "inicio" (abertura, menu, atividades, consulta, comunicados, histórico, diálogos e telas
 * de teste). Ver js/redraw/_api.js. Fontes: layouts XML e código do v1 e do v2 (somente leitura). */
(function () {
  const M = window.MOCK;
  const { shell, ic } = window.V1_SHELL;
  const SH = () => window.V2A_SHELL;
  const K = () => window.STATE_KIT;
  const R = (id) => `assets/v2-atual/real/${id}.jpg`;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- utilitários ----------
  // desenha outra tela da mesma versão (em tempo de render)
  const draw = (ver, id, ctx, st) => {
    const s = (window.REG[ver] || []).find((x) => x.id === id);
    if (!s) return "";
    return s.render({ ...ctx, state: st || (s.implStates || s.states || ["conteudo"])[0] });
  };
  const over = (html, ov) => K().over(html, ov);
  const toast = (html, t) => over(html, K().OV.toast(t));
  const snack = (html, t, a) => over(html, K().OV.snack(t, a));
  const dom = (html, fn) => K().dom(html, fn);
  const btn = (label, go, cls = "") => `<button class="${cls}" ${go ? `data-go="${go}"` : `data-toast="${esc(label)}"`}>${label}</button>`;

  // PopupDialog (priceComponents): ícone de triângulo, título e botões na cor do tema
  const POPC = { aviso: "#F19718", erro: "#F04D51", confirma: "#0B877D", neutro: "#494949" };
  const popup = (tema, titulo, msg, btns, icon = "warning") => `<div class="scrim"></div><div class="ini-pop" role="dialog" style="--pc:${POPC[tema]}">
    <span class="icon ini-pop-i">${icon}</span><b>${esc(titulo)}</b><p>${esc(msg)}</p>
    <div class="bt">${btns.map(([l, go, k]) => btn(esc(l), go, k === "txt" ? "txt" : "fill")).join("")}</div></div>`;
  // ProgressDialog do legado (CustomProgressDialog)
  const progress = (t = "Carregando") => `<div class="scrim"></div><div class="ini-prog"><span class="ini-spin"></span>${esc(t)}</div>`;

  /* ======================================================================
   * Abertura (splash) — SplashActivity: fundo branco e logo do flavor no centro
   * ====================================================================== */
  const splash = (ctx, root) => `<div class="${root}"><div class="ini-splash">${ctx.brand === "shelf"
    ? `<img src="assets/brand/shelf_icon.png" alt="Shelf" style="width:120px">`
    : `<img src="assets/brand/ic_pricefylogo.svg" alt="Pricefy" style="width:180px">`}</div></div>`;
  REDRAW.add("v1", {
    id: "splash", group: "Acesso", title: "Abertura", cls: "view/login/SplashActivity",
    states: ["conteudo", "sessaoAtiva", "semSessao"],
    render: (ctx) => ctx.state === "sessaoAtiva" ? draw("v1", "atividades", ctx) : ctx.state === "semSessao" ? draw("v1", "login", ctx) : splash(ctx, "v1"),
  });
  REDRAW.add("v2a", {
    id: "splash", group: "Acesso", title: "Abertura", cls: "v2/pricefy/ui/activities/splash/SplashActivity",
    states: ["conteudo", "sessaoAtiva", "termosPendentes", "onboarding", "semSessao"],
    render: (ctx) => ({
      sessaoAtiva: () => draw("v2a", "menu", ctx, "conteudo"),
      termosPendentes: () => draw("v2a", "onboardingTermos", ctx),
      onboarding: () => draw("v2a", "onboarding", ctx),
      semSessao: () => draw("v2a", "login", ctx),
    }[ctx.state] || (() => splash(ctx, "v2a")))(),
  });

  /* ======================================================================
   * Acesso (v2 atual)
   * ====================================================================== */
  REDRAW.add("v2a", {
    id: "problemasAcesso", group: "Acesso", title: "Problemas ao acessar?", cls: "v2/pricefy/ui/activities/login/LoginActivity (MaterialAlertDialog após 5 falhas)", ref: R("problemasAcesso"),
    render: (ctx) => over(draw("v2a", "login", ctx, "erroUsuarioSenha") || SH().loginBody(), `<div class="scrim"></div><div class="ini-m3d" role="dialog"><h3>Problemas ao acessar?</h3>
      <p>Se não conseguir entrar, confirme se o ambiente está correto. Você pode alterar agora ou continuar.</p>
      <div class="bt"><button data-go="ambiente">Trocar ambiente</button><button data-go="login">Continuar</button></div></div>`),
  });

  REDRAW.add("v2a", {
    id: "ambienteAntigo", group: "Acesso", title: "Escolha de ambiente (activity)", cls: "v2/pricefy/ui/activities/login/SelectServerActivity (activity_server.xml, @Deprecated)",
    states: ["conteudo", "botaoDesabilitado", "erroCodigoInvalido"],
    render: (ctx) => {
      const vazio = ctx.state === "botaoDesabilitado", erro = ctx.state === "erroCodigoInvalido";
      return `<div class="v1"><div class="body white ini-srv">
        <img src="assets/brand/ic_pricefylogo.svg" alt="pricefy">
        <div class="tf ${erro ? "ini-tferr" : ""}"><span class="lbl">Digite o código identificador</span><input value="${vazio ? "" : erro ? "XPTO" : M.environment.code}"></div>
        ${erro ? `<div class="ini-errtxt">Código inválido</div>` : ""}
        <button class="btn1" ${vazio ? `disabled style="opacity:.45"` : `data-go="login"`}>Confirmar</button></div></div>`;
    },
  });

  // ChangeFlagActivity do v2: sem toolbar, título, rádios e "Entrar" (primary_300)
  const FLAGS = ["Shelf Supermercados", "Shelf Atacado", "Shelf Express"];
  const bandeira = () => `<div class="v2a"><div class="ini-flag">
    <div class="ini-flag-t">Selecione a bandeira</div>
    <div class="ini-flag-l">${FLAGS.map((n, i) => `<button class="ini-rad" data-toast="Bandeira: ${n}"><span class="rd2 ${i ? "" : "on"}"></span>${n}</button>`).join("")}</div>
    <button class="ini-flag-b" data-go="menu">Entrar</button></div></div>`;
  REDRAW.add("v2a", {
    id: "bandeira", group: "Acesso", title: "Selecione a bandeira", cls: "v2/pricefy/ui/activities/login/ChangeFlagActivity",
    states: ["conteudo", "toastErroLogin", "semPermissaoApp", "dialogErro", "logado"],
    render: (ctx) => ({
      toastErroLogin: () => toast(bandeira(), "Ops:Usuário sem acesso a esta bandeira"),
      dialogErro: () => over(bandeira(), popup("erro", "Oops!", "Não foi possível carregar as lojas da bandeira.", [["OK", "bandeira"]])),
      logado: () => draw("v2a", "menu", ctx, "conteudo"),
    }[ctx.state] || bandeira)(),
  });

  /* ======================================================================
   * MenuActivity (v2 atual): toolbar, fragmento e barra inferior montada em código
   * ====================================================================== */
  // ordem fixa de MenuFragmentsRepository.kt:92-202
  const FEATS = [
    ["cartazes", "Cartazes", "request_quote", "abaCartazes"], ["fitas", "Fitas", "bookmark", "abaFitas"], ["etiquetas", "Etiquetas", "sell", "abaEtiquetas"],
    ["esl", "Etiq. Eletrônicas", "tablet_android", "abaEtiquetasEletronicas"], ["historico", "Histórico", "history", "abaHistorico"], ["pratos", "Pratos", "restaurant", "abaPratos"],
    ["rebaixas", "Rebaixas", "download", "abaRebaixas"], ["comunicados", "Comunicados", "forum", "abaComunicados"], ["facing", "Facing", "menu", "abaFacing"],
    ["consulta", "Produtos", "water_bottle", "abaProdutos"], ["ajuda", "Ajuda", "help", "abaAjuda"],
  ];
  const nav = (items, active) => `<nav class="bnav">${[["atividades", "Atividades", "check_circle"], ...items].map(([id, l, i]) =>
    `<button class="${id === active ? "on" : ""}" data-go="${id}"><span class="p">${ic(i)}</span>${id === active ? `<span class="lb">${l}</span>` : ""}</button>`).join("")}
    <button data-go="mais"><span class="p">${ic("more_horiz")}</span></button></nav>`;
  const hdr = (ctx, o = {}) => `<div class="hdr"><div class="m"><div class="b">${ctx.brandName || "Pricefy"}</div>${o.noStore ? "" : `<div class="s">Acesso: ${M.currentStore.name}</div>`}</div>
    <button data-go="perfil" aria-label="Perfil">${ic("account_circle")}</button>${o.actions || ""}</div>`;
  const DEF3 = () => FEATS.filter((f) => ["cartazes", "etiquetas", "esl"].includes(f[0]));
  const menuShell = (ctx, o = {}) => `<div class="v2a">${hdr(ctx, o)}<div class="body flush">${o.body == null ? atividadesBody("p") : o.body}</div>${o.noNav ? "" : nav(o.items || DEF3(), o.active || "atividades")}${o.overlay || ""}</div>`;
  // conteúdo de um fragmento de outra tela do v2 atual (pega só o miolo)
  const fragBody = (ctx, id) => {
    const h = draw("v2a", id, ctx);
    if (!h) return `<div class="ini-blank"></div>`;
    let body = "";
    dom(h, (d) => { const b = d.querySelector(".body, .pb"); body = b ? b.innerHTML : ""; });
    return body;
  };
  const sheetItems = [["request_quote", "Cartazes", "cartazes"], ["sell", "Etiquetas", "etiquetas"], ["tablet_android", "Etiq. Eletrônicas", "esl"], ["history", "Histórico", "historico"], ["download", "Rebaixas", "rebaixas"], ["menu", "Facing", "facing"], ["help_outline", "Ajuda", "ajuda"]];
  const sheetMais = `<div class="scrim" data-go="menu"></div><div class="sheet2"><div class="hd"></div><div class="lst2">
    ${sheetItems.map(([i, t, go]) => `<button data-go="${go}">${ic(i)}<span class="m">${t}</span>${ic("chevron_right", "color:#777")}</button>`).join("")}</div></div>`;
  // as 3 primeiras abas liberadas, garantindo que a aba do estado esteja entre elas
  const TOP3 = (must) => { const d = DEF3(); if (d.some((f) => f[0] === must)) return d; return [...d.slice(0, 2), FEATS.find((f) => f[0] === must)]; };
  const menuStates = {
    semAbas: (c) => menuShell(c, { body: "", noNav: true }),
    sheetMais: (c) => menuShell(c, { overlay: sheetMais }),
    subtituloLoja: (c) => menuShell(c),
    lojaUnica: (c) => menuShell(c),
    dialogSelecionarLoja: (c) => draw("v2a", "loja", c),
    acoesTopbar: (c) => menuShell(c, { active: "etiquetas", body: fragBody(c, "etiquetas"), actions: `<button data-go="etiquetasImprimirFormato" aria-label="Imprimir">${ic("print")}</button>` }),
    abasComentadas: (c) => menuShell(c),
    ordemEOverflow: (c) => menuShell(c, { items: FEATS.slice(0, 3), overlay: sheetMais }),
  };
  FEATS.forEach(([id, , , st]) => { if (!menuStates[st]) menuStates[st] = (c) => menuShell(c, { items: TOP3(id), active: id, body: fragBody(c, id) }); });
  REDRAW.add("v2a", {
    id: "menu", group: "Início", title: "Início (barra inferior)", cls: "v2/pricefy/ui/activities/MenuActivity", ref: R("posLogin"),
    states: ["conteudo", ...Object.keys(menuStates)],
    notes: ["A barra mostra Atividades + as 3 primeiras abas liberadas (ordem fixa) + Mais; nos estados \"Aba X\" a aba aparece entre as 3 e fica selecionada."],
    render: (ctx) => (menuStates[ctx.state] || ((c) => menuShell(c, { body: atividadesBody("vazio") })))(ctx),
  });

  REDRAW.add("v2a", {
    id: "maisGrade", group: "Início", title: "Mais (grade paginada, antigo)", cls: "v2/pricefy/ui/components/moreOptions/MoreOptionsBottomSheet (more_options_bottomsheet + fragment_grid_page)",
    notes: ["Código morto: nenhuma tela instancia este sheet. 4 colunas (largura ÷ 70dp, máx. 4), 16 itens por página e indicador de pontos."],
    render: (ctx) => menuShell(ctx, { overlay: `<div class="scrim" data-go="menu"></div><div class="ini-grid">
      <div class="g">${sheetItems.map(([i, t, go]) => `<button data-go="${go}"><span class="t">${ic(i)}</span>${t}</button>`).join("")}</div>
      <div class="dots"><i class="on"></i></div></div>` }),
  });

  /* ======================================================================
   * Atividades do v2 atual (UserActivities)
   * ====================================================================== */
  // LabelBatchProgressCard: ícone, título, data, status, Progresso e barra
  const ACTS_P = [
    ["21/12", [["forum", "Comunicado - Troca de gôndola", "21/12 - 08:00", "", 0, 1, "atividadeComunicado"],
      ["print", "Cartazes - 09:10", "21/12 - 09:10", "iniciada", 6, 38, "atividadeLote"],
      ["delete", "Remover - 07:30", "21/12 - 07:30", "iniciada", 2, 5, "atividadeRemocao"]]],
    ["20/12", [["print", "Etiquetas - 17:34", "20/12 - 17:34", "", 0, 3, "atividadeLote"]]],
  ];
  const ACTS_C = [["19/12", [["print", "Cartazes - 14:22", "19/12 - 14:22", "concluída", 12, 12, "atividadeLote"], ["forum", "Comunicado - Horário de Natal", "19/12 - 10:05", "concluída", 1, 1, "atividadeComunicado"]]]];
  const actCard = ([i, t, d, st, v, tot, go]) => `<button class="ini-ac" data-go="${go}"><span class="ini-ic">${ic(i)}</span>
    <span class="m"><b>${t}</b><span class="dt">${ic("schedule")}${d}</span></span>${st ? `<span class="ini-chip">${st}</span>` : ""}
    <span class="pl"><span>Progresso</span><span>${v}/${tot}</span></span><span class="ini-bar"><i style="width:${Math.round((v / tot) * 100)}%"></i></span></button>`;
  const actList = (groups) => `<div class="ini-acl">${groups.map(([day, list]) => `<div class="ini-day">${day}</div>${list.map(actCard).join("")}`).join("")}</div>`;
  const blank = (sub) => `<div class="empty2"><div class="c">!</div><b>Nenhuma atividade</b><div style="color:#5F5F5F;font-size:14px">${sub}</div></div>`;
  const actTabs = (on) => `<div class="ini-tabs"><button class="${on ? "" : "on"}" data-go="atividadesLista">Pendentes</button><button class="${on ? "on" : ""}" data-toast="Aba Concluídas">Concluídas</button></div>`;
  function atividadesBody(mode) {
    if (mode === "vazio") return actTabs(0) + blank("Você não possui atividades pendentes");
    if (mode === "c") return actTabs(1) + actList(ACTS_C);
    return actTabs(0) + actList(ACTS_P);
  }
  REDRAW.add("v2a", {
    id: "atividadesLista", group: "Início", title: "Atividades · lista (Pendentes/Concluídas)", cls: "v2/pricefy/ui/features/userActivities/UserActivitiesListFragment", ref: R("atividadesConcluidas"),
    states: ["conteudo", "concluidas", "carregando", "vazioPendentes", "vazioConcluidas", "erro", "statusCard", "cliqueCard"],
    notes: ["Status vem em minúsculas ('iniciada'/'concluída') e o adapter nunca pinta de verde (divergência registrada no inventário)."],
    render: (ctx) => ({
      concluidas: () => menuShell(ctx, { body: atividadesBody("c") }),
      carregando: () => menuShell(ctx, { body: actTabs(0) + `<div class="empty2"><span class="ini-spin big"></span></div>` }),
      vazioPendentes: () => menuShell(ctx, { body: atividadesBody("vazio") }),
      vazioConcluidas: () => menuShell(ctx, { body: actTabs(1) + blank("Você não possui atividades concluídas") }),
      erro: () => menuShell(ctx, { body: atividadesBody("vazio") }),
      statusCard: () => menuShell(ctx, { body: actTabs(0) + actList([ACTS_P[0]]) }),
      cliqueCard: () => draw("v2a", "atividadeLote", ctx, "conteudo"),
    }[ctx.state] || (() => menuShell(ctx)))(),
  });

  // Detalhes (PrintLotDetailsActivity / CommunicationDetailsActivity): activity_print_lot_details
  const progCard = (o) => `<div class="ini-card ini-pc"><div class="h"><span class="ini-ic">${ic(o.icon)}</span><span class="m"><b>${o.title}</b><span class="dt">${ic("schedule")}${o.when}</span></span>
    <span class="ini-chip ${o.done ? "ok" : ""}">${o.status}</span></div>
    <div class="pl"><span>Progresso</span><span>${o.v}/${o.t}</span></div><span class="ini-bar"><i style="width:${Math.round((o.v / o.t) * 100)}%"></i></span>
    <p>${o.desc}</p></div>`;
  const steps = (list) => `<div class="ini-sl">Passo a passo</div><div class="ini-card">${list.map((s) => `<div class="ini-step"><i></i>${s}</div>`).join("")}</div>`;
  const infoSec = `<div class="ini-sl">Informações</div><div class="ini-card ini-info"><span class="ini-ic ok">${ic("check")}</span><span><b>Concluída</b><small>05/02/26 - 9:30</small></span></div>`;
  const detPage = (title, body, foot) => SH().page(SH().tb(title), body, { cls: "ini-det", foot: foot || "" });
  const mainBtn = (label, go, dis) => `<div class="ini-foot"><button class="ini-btn" ${dis ? `disabled` : go ? `data-go="${go}"` : `data-toast="${label}"`}>${label}</button></div>`;
  const LOT_STEPS = ["Verifique se a impressora esta abastecida", "Confirme a impressao de todos os cartazes", "Remover cartazes antigos", "Aplicar novos cartazes com precos corretos"];
  const LOT_DESC = "Esta atividade consiste em imprimir as sinalizacoes listadas. Apos a impressao, verifique o posicionamento correto e realize a fixacao conforme orientacoes definidas.";
  const lotRow = (t, d, q, baixado, btnTxt, go) => `<div class="ini-lot"><div class="dt">${ic("calendar_today")}${d}</div><div class="r"><span class="m"><b>${t}</b>${baixado ? `<small>Baixado ${baixado}</small>` : ""}</span><span class="q">${q}</span></div>${btnTxt ? `<button class="ini-lb" data-go="${go}">${btnTxt}</button>` : ""}</div>`;
  function lotDetail(st) {
    const etq = st === "loteEtiqueta", done = st === "concluida";
    const t = etq ? 3 : 38, v = done ? t : st === "progressoAtualizado" ? 20 : st === "emAndamento" ? 6 : 0;
    const lots = st === "semLotes" ? "" : etq
      ? lotRow("Etiquetas - Alteração Preços - 90x38mm", "20/12/2026 - 17:34", "3", "", "ENVIAR PARA IMPRESSÃO", "loteEtiquetas") + lotRow("Etiquetas - Ofertas - 90x38mm", "20/12/2026 - 16:44", "3", "20/12/2026", "Download", "loteEtiquetas")
      : lotRow("Cartazes - Ofertas de fim de semana - A4", "21/12/2026 - 09:10", "26", done ? "21/12/2026" : "", "", "") + lotRow("Cartazes - Hortifruti - A6", "21/12/2026 - 09:12", "12", "", "", "");
    // PrintLotDetailsAdapters.kt:87 escreve sempre "cartazes" no total
    const total = `<div class="ini-tot"><b>Total</b><b>${st === "semLotes" ? 0 : etq ? 6 : 38} cartazes</b></div>`;
    const body = progCard({ icon: "print", title: etq ? "Etiquetas - 17:34" : "Cartazes - 09:10", when: etq ? "20/12 - 17:34" : "21/12 - 09:10", status: done ? "Concluída" : v ? "Iniciada" : "Pendente", done, v, t, desc: LOT_DESC })
      + `<div class="ini-sl">Lote(s)</div><div class="ini-card">${lots}${total}</div>` + (done ? infoSec : steps(LOT_STEPS));
    return detPage("Detalhes", body, etq ? "" : mainBtn(v && !done ? "Continuar" : "Iniciar", done ? "" : "loteCartazes", done));
  }
  REDRAW.add("v2a", {
    id: "atividadeLote", group: "Início", title: "Detalhes (lote de cartaz/etiqueta)", cls: "v2/pricefy/ui/features/userActivities/PrintLotDetailsActivity",
    states: ["conteudo", "emAndamento", "concluida", "loteEtiqueta", "semLotes", "toastSemLoja", "toastSemLote", "progressoAtualizado", "fluxoFinalizado"],
    notes: ["O total sempre diz \"cartazes\" (PrintLotDetailsAdapters.kt:87), mesmo em lote de etiquetas.", "Textos sem acento como no código."],
    render: (ctx) => ({
      toastSemLoja: () => toast(lotDetail("conteudo"), "Loja atual indisponivel"),
      toastSemLote: () => toast(lotDetail("semLotes"), "Nenhum lote disponivel"),
      fluxoFinalizado: () => completed("comLembrete"),
    }[ctx.state] || (() => lotDetail(ctx.state)))(),
  });

  const COM_STEPS = ["Verifique se a impressora está abastecida", "Confirme a impressão de todos os comunicados", "Remover comunicados antigos, se necessário", "Aplique os novos comunicados"];
  function comDetail(st) {
    const done = st === "concluida", dis = done || st === "carregandoComunicados";
    const body = progCard({ icon: "forum", title: "Comunicado - Troca de gôndola", when: "21/12 - 08:00", status: done ? "Concluída" : "Pendente", done, v: done ? 1 : 0, t: 1,
      desc: "Esta atividade consiste em imprimir os comunicados listados. Após a impressão, posicione-os nos locais definidos, garantindo a correta visualização." }) + (done ? infoSec : steps(COM_STEPS));
    return detPage("Detalhes", body, mainBtn("Iniciar", dis ? "" : "comunicadoDetalhe", dis));
  }
  REDRAW.add("v2a", {
    id: "atividadeComunicado", group: "Início", title: "Detalhes (comunicado)", cls: "v2/pricefy/ui/features/userActivities/CommunicationDetailsActivity",
    states: ["conteudo", "carregandoComunicados", "concluida", "toasts", "abrirComunicado"],
    render: (ctx) => ({
      toasts: () => toast(comDetail("conteudo"), "Comunicado não encontrado"),
      abrirComunicado: () => comDet("conteudo"),
    }[ctx.state] || (() => comDetail(ctx.state)))(),
  });

  // RemovalDetailsActivity: instruções, resumo, departamentos e produtos com checkbox
  const REM = [["MERCEARIA", 0, [["ARROZ TIO JOÃO TIPO 1 5KG", "102938", "7896006716112"], ["FEIJÃO CARIOCA KICALDO 1KG", "104022", "7896116900029"]]],
    ["Grãos e cereais", 1, [["CAFÉ PILÃO TRADICIONAL 500G", "105511", "7896089011983"]]],
    ["BEBIDAS", 0, [["CERVEJA HEINEKEN LATA 350ML", "301190", "7896045504831"], ["REFRIGERANTE COCA-COLA 2L", "300120", "7894900011517"]]]];
  function removal(st) {
    const etq = st === "etiqueta", all = st === "todosMarcados", vazio = st === "vazio";
    const unit = etq ? ["etiqueta", "etiquetas"] : ["cartaz", "cartazes"];
    const total = vazio ? 0 : 5, marked = vazio ? 0 : all ? 5 : st === "itemMarcado" ? 3 : 2;
    const rest = total - marked;
    const sum = all ? "Todas as sinalizacoes foram marcadas." : rest === 0 ? "Nenhum item restante" : rest === 1 ? `Falta 1 ${unit[0]}` : `Faltam ${rest} ${unit[1]}`;
    let n = 0;
    const deps = vazio ? "" : st === "carregando" ? `<div class="ini-load"><span class="ini-spin big"></span></div>` : REM.map(([d, lvl, ps]) => `<div class="ini-dep" style="padding-left:${4 + lvl * 12}px">${d}</div>${ps.map(([t, c, e]) => {
      const on = n++ < marked;
      return `<button class="ini-sel ${on ? "off" : ""}" data-toast="${on ? "Item desmarcado" : "Item marcado como retirado"}"><span class="ck ${on ? "on" : ""}">${on ? ic("check") : ""}</span><span class="m"><b>${t}</b><small>${c} • ${e}</small></span></button>`;
    }).join("")}`).join("");
    const body = `<div class="ini-card ini-rem"><span class="ini-ic">${ic("lightbulb")}</span><span><b>Instrucoes</b><small>Retire todas as sinalizacoes que trocarao de precos ou que venceram a data da oferta. Marque cada item conforme for retirado.</small></span></div>
      <div class="ini-card ini-sum"><b>Total</b><div class="big">${total}</div><small>${sum}</small><span class="ini-bar"><i style="width:${total ? Math.round((marked / total) * 100) : 0}%"></i></span></div>${deps}`;
    return detPage("Remover", body, mainBtn(all ? "Finalizar" : "Salvar progresso", all ? "atividadeConcluida" : "atividadesLista", st === "carregando"));
  }
  REDRAW.add("v2a", {
    id: "atividadeRemocao", group: "Início", title: "Remover sinalizações", cls: "v2/pricefy/ui/features/userActivities/RemovalDetailsActivity",
    states: ["conteudo", "carregando", "etiqueta", "itemMarcado", "todosMarcados", "vazio", "erroToast", "finalizadoCompleto", "progressoSalvo"],
    render: (ctx) => ({
      erroToast: () => toast(removal("vazio"), "Nao foi possivel carregar os lotes"),
      finalizadoCompleto: () => completed("remocao"),
      progressoSalvo: () => menuShell(ctx),
    }[ctx.state] || (() => removal(ctx.state)))(),
  });

  // UserActivityCompletedActivity
  function completed(st) {
    const [tipo, sin, hora] = st === "remocao" ? ["Remover", "Cartaz", "21/12 - 07:30"] : st === "semModelo" ? ["Impressão", "Cartaz", "-"] : ["Impressão", "Cartaz", "21/12 - 09:10"];
    const row = (l, v, pill) => `<div class="r"><span class="ini-ic sm">${ic("info")}</span><span class="l">${l}</span>${pill ? `<span class="ini-pill">${v}</span>` : `<b>${v}</b>`}</div>`;
    const body = `<div class="ini-done"><span class="ini-ic ok big">${ic("check")}</span><h2>Atividade concluída!</h2></div>
      ${st === "comLembrete" ? `<div class="ini-card ini-rem"><span class="ini-ic">${ic("notifications")}</span><span><b>Lembrete</b><small>Não esqueça de retirar os cartazes da impressora</small></span></div>` : ""}
      <div class="ini-card ini-kv">${row("Tipo", tipo, true)}<i></i>${row("Sinalização", sin)}<i></i>${row("Horário", hora)}</div>`;
    return SH().page(`<div class="tbA mint"><div class="m"></div></div>`, body, { cls: "ini-det", foot: mainBtn("Ir para atividades", "atividadesLista") });
  }
  REDRAW.add("v2a", {
    id: "atividadeConcluida", group: "Início", title: "Atividade concluída!", cls: "v2/pricefy/ui/features/userActivities/UserActivityCompletedActivity",
    states: ["conteudo", "comLembrete", "semModelo"],
    render: (ctx) => completed(ctx.state),
  });

  // DashboardActivity legada no v2 (declarada, nunca aberta): mesmo drawer do v1
  const DRAWER2 = [["atividades", "Atividades", "assignment_turned_in"], ["etiquetas", "Etiquetas", "local_offer"], ["termicas", "Etiquetas Avulsas Termicas", "local_offer"],
    ["auditoria", "Auditoria de Preços", "barcode_reader"], ["auditoriaTermica", "Auditoria de Preços Térmica", "barcode_reader"], ["auditoriaCartazes", "Auditoria de Cartazes", "barcode_reader"],
    ["facing", "Facing", "restore_page"], ["cartazes", "Cartazes Avulsos", "request_quote"], ["fitas", "Fitas", "bookmark"], ["consulta", "Consulta de Produtos", "search"],
    ["comunicados", "Comunicados", "forum"], ["historico", "Histórico de Impressão", "print"], ["rebaixas", "Solicitação de Rebaixa", "trending_down"],
    ["eslAssociar", "Associar Etiqueta Eletrônica", "tablet_android"], ["esl", "Etiquetas Eletrônicas", "tablet_android"], ["pratos", "Associar Pratos", "tablet_android"],
    ["ajuda", "Central de ajuda", "help"], ["impressoras", "Conectar Impressora Portátil", "settings"]];
  const AUD = ["auditoria", "auditoriaTermica", "auditoriaCartazes", "impressoras"];
  const drawer2 = (semAcao) => `<div class="scrim" data-go="menu"></div><nav class="drawer">
    <div class="hd"><img src="assets/brand/ic_logo_pricefy_horizontal.svg" alt=""><div class="store">${M.currentStore.name}</div>
      <div class="links"><button data-go="loja">Trocar loja</button><button data-go="bandeira">Trocar bandeira</button></div>
      <div class="u">${M.user.name}</div><div class="e">${M.user.email}</div></div>
    <div class="items">${DRAWER2.map(([id, t, i], k) => `<button class="it ${k ? "" : "on"}" ${semAcao && !AUD.includes(id) ? `data-toast="Só marca o item (clique comentado no flavor pricefy)"` : `data-go="${id}"`}>${ic(i)}${t}</button>`).join("")}</div>
    <div class="ft"><button data-go="login">${ic("logout")}Sair</button><small>Ver. ${M.version.v2a}</small></div></nav>`;
  const legacyBase = (ctx, empty) => {
    const s = window.REG.v1.find((x) => x.id === "atividades");
    const h = (s._orig || s.render)({ ...ctx, state: "conteudo" });
    return empty ? dom(h, (d) => { const b = d.querySelector(".body"); if (b) b.innerHTML = ""; }) : h;
  };
  REDRAW.add("v2a", {
    id: "menuLegado", group: "Início", title: "Menu lateral (DashboardActivity legada)", cls: "view/menus/dashboard/DashboardActivity (declarada no Manifest; nenhum código do v2 abre)",
    states: ["conteudo", "itensMenuPorPermissao", "conteudoVazio", "itensSemAcao", "auditoriasActivity", "lojaSelecionadaReinicia"],
    render: (ctx) => ({
      conteudoVazio: () => legacyBase(ctx, true),
      itensSemAcao: () => legacyBase(ctx, true).replace(/<\/div>\s*$/, drawer2(true) + "</div>"),
      auditoriasActivity: () => draw("v2a", "auditoria", ctx),
      lojaSelecionadaReinicia: () => menuShell(ctx),
    }[ctx.state] || (() => legacyBase(ctx).replace(/<\/div>\s*$/, drawer2(false) + "</div>")))(),
  });

  /* ======================================================================
   * Vencimentos (SignsActivity) — mesma tela no v1 e no v2 atual
   * ====================================================================== */
  const SIGNS = [[2, 1, 4], [5, 0, 3], [0, 2, 0]]; // [cartazes, comunicados, etiquetas] por aba (Ontem, Hoje, Amanhã)
  function signs(st) {
    const tab = st === "abaHoje" ? 1 : st === "abaAmanha" ? 2 : 0;
    const q = [...SIGNS[tab]];
    const zero = st === "cardDesabilitado" || st === "erroCarregamento";
    if (zero) q[1] = 0;
    const tabs = st === "carregando" ? `<div class="ini-sgt"></div>` : `<div class="ini-sgt">${["Ontem", "Hoje", "Amanhã"].map((t, i) =>
      `<button class="${i === tab ? "on" : ""}" data-toast="Aba ${t}"><span>${t}</span><span class="n">${SIGNS[i].reduce((a, b) => a + b, 0) - (zero && i === tab ? SIGNS[i][1] : 0)}</span></button>`).join("")}</div>`;
    const card = (n, l, key) => st === "carregando" || st === "semPermissao" + key ? "" : `<button class="ini-sgc ${n ? "" : "dis"}" ${n ? `data-toast="Abrindo PDF de ${l}"` : "disabled"}><span>${n} ${l}</span><b>Ver</b></button>`;
    return `<div class="v1"><div class="ini-sgtb"><span class="t">Pricefy</span></div>${tabs}
      <div class="body ini-sgb">${card(q[0], "cartazes", "Cartaz")}${card(q[1], "comunicados", "Comunicado")}${card(q[2], "etiquetas", "Etiqueta")}</div></div>`;
  }
  const signsDef = () => ({
    id: "vencimentos", group: "Início", title: "Vencimentos", cls: "view/menus/signs/SignsActivity (activity_signs, item_signs_card, tab_item)",
    states: ["conteudo", "carregando", "abaHoje", "abaAmanha", "cardDesabilitado", "semPermissaoEtiqueta", "semPermissaoCartaz", "semPermissaoComunicado", "erroCarregamento", "baixandoRelatorio", "toastErroPdf"],
    notes: ["A toolbar não define título nem ícone de voltar: mostra o rótulo do app."],
    render: (ctx) => ({
      carregando: () => over(signs("carregando"), progress()),
      baixandoRelatorio: () => over(signs("conteudo"), progress()),
      toastErroPdf: () => toast(signs("conteudo"), "Erro ao salvar o PDF"),
    }[ctx.state] || (() => signs(ctx.state)))(),
  });
  REDRAW.add("v1", signsDef());
  REDRAW.add("v2a", signsDef());

  // EmptyDashboardFragment (fragment_empty_dashboard): faixa com imagem de pôr do sol e texto
  const edBody = `<div class="ini-ed"><div class="sun">${ic("wb_twilight", "font-size:72px;color:#fff")}</div><div class="t">Nenhuma atividade pendente</div></div>`;
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "atividadesVazioFrag", group: "Início", title: "Nenhuma atividade pendente (fragment avulso)", cls: "view/menus/dashboard/EmptyDashboardFragment (fragment_empty_dashboard.xml, classe sem referência)",
    notes: ["A faixa superior usa o drawable sunset.png (imagem de pôr do sol), aqui aproximada com gradiente."],
    render: () => v === "v1" ? shell("Atividades", edBody) : `<div class="v1"><div class="body">${edBody}</div></div>`,
  }));

  /* ======================================================================
   * Consulta de produto
   * ====================================================================== */
  const HIST = ["7896006716112", "7896116900029", "7891000100103", "7896089011983"];
  const consultaInner = (v, vazio) => `<div class="ini-cq ${v === "v2a" ? "w" : ""}">${vazio
    ? `<div class="ini-cqe">${ic("search", `font-size:48px;color:${v === "v1" ? "#0B877D" : "#494949"}`)}<b>Consulta de Produtos</b><span>Pressione o botão abaixo e busque produtos utilizando a câmera ou campo de busca</span></div>`
    : `<div class="ini-cqt">Ultimas buscas</div>${HIST.map((g) => `<div class="ini-cqr"><button class="g" data-go="consultaDetalhe">${g}</button><button class="x" data-toast="Busca removida" aria-label="Remover">${ic("close")}</button></div>`).join("")}`}
    <button class="ini-efab" data-go="scanner">${ic("search")}Buscar</button></div>`;
  const consulta = (v, ctx, vazio) => v === "v1" ? shell("Consulta de Produtos", consultaInner(v, vazio)) : SH().tabShell(ctx, "", consultaInner(v, vazio), { flush: true });
  const consultaDef = (v) => ({
    id: "consulta", group: v === "v1" ? "Menu lateral" : "Consulta de produto", title: v === "v1" ? "Consulta de Produtos" : "Produtos",
    cls: v === "v1" ? "view/menus/productConsultation/ProductConsultationListFragment" : "v2/pricefy/ui/fragments/ProductConsultationListFragment",
    states: ["conteudo", "vazio", "leitorCodigo", "carregando", "produtoEncontrado", "dialogProdutoNaoEncontrado"],
    render: (ctx) => ({
      vazio: () => consulta(v, ctx, true),
      leitorCodigo: () => scanner(v, "consulta"),
      carregando: () => over(scanner(v, "consulta"), progress()),
      produtoEncontrado: () => detalhe("conteudo"),
      dialogProdutoNaoEncontrado: () => over(consulta(v, ctx), popup("aviso", "Aviso", "Produto não encontrado", [["OK", "consulta"]])),
    }[ctx.state] || (() => consulta(v, ctx)))(),
  });
  REDRAW.add("v1", consultaDef("v1"));
  REDRAW.add("v2a", consultaDef("v2a"));

  // ProductDetailsActivity (mesmo layout nas duas versões)
  function detalhe(st) {
    const img = st === "comImagem"
      ? `<div class="ini-pimg photo"><div class="pk"><b>TIO JOÃO</b><span>ARROZ</span><small>TIPO 1 · 5kg</small></div></div>`
      : `<div class="ini-pimg">${ic("image", "font-size:30px;color:#8F8F8F")}</div>`;
    const cards = st === "semPrecoPromocao"
      ? `<div class="ini-nf">${ic("search", "font-size:36px;color:#8F8F8F")}<b>Preço ou promoção não encontrado</b><span>Este item não possui preço e/ou promoção</span></div>`
      : [["Vigente", "15/12/2026 - 22/12/2026", "15/12/2026 às 08:12", "De/Por", [["Preço De", "R$ 29,90"], ["Preço Por", "R$ 24,90"]]],
        ["Programada", "23/12/2026", "20/12/2026 às 17:40", "Regular", [["Preço", "R$ 26,90"]]]].map(([s, p, e, d, vals]) =>
        `<div class="ini-dc"><span class="ini-chip ${s === "Vigente" ? "ok" : ""}">${s}</span><div class="p">${p}</div><div class="e">Enviado: ${e}</div><div class="d">${d} | ${M.product.gtin}</div>${vals.map(([l, x]) => `<div class="v">${l}: <b>${x}</b></div>`).join("")}</div>`).join("");
    const body = `${img}<div class="ini-pd"><div class="n">${M.product.name}</div><div class="c">${M.product.code} | ${M.product.gtin}</div>
      <div>GTINS: ${M.product.gtin}${st === "gtinsAdicionais" ? ", 7896006716129, 7896006700012" : ""}</div>
      ${st === "semPermissaoLocalizar" ? "" : `<button class="ini-loc" data-toast="Localizando etiqueta…">Localizar posição</button>`}</div><div class="ini-dcl">${cards}</div>`;
    return shell("Detalhes do produto", body, { back: true });
  }
  const detDef = (v) => ({
    id: "consultaDetalhe", group: "Consulta de produto", title: "Detalhes do produto", cls: "view/menus/productConsultation/ProductDetailsActivity (activity_product_details)",
    states: ["conteudo", "carregando", "semBarcode", "comImagem", "semPrecoPromocao", "gtinsAdicionais", "erroProduto", "semPermissaoLocalizar", "localizando", "dialogLocalizarSucesso", "dialogLocalizarErro", "dialogSemConexao"],
    render: (ctx) => ({
      carregando: () => over(shell("Detalhes do produto", "", { back: true }), progress()),
      semBarcode: () => consulta(v, ctx),
      erroProduto: () => toast(consulta(v, ctx), "Produto sem informações"),
      localizando: () => over(detalhe("conteudo"), progress()),
      dialogLocalizarSucesso: () => over(detalhe("conteudo"), popup("neutro", "Identificação", "o LED da etiqueta associada a este item está piscando neste momento.", [["OK", "consultaDetalhe"]], "lightbulb")),
      dialogLocalizarErro: () => over(detalhe("conteudo"), popup("erro", "Ops!", "Nenhuma etiqueta eletrônica associada a este produto.", [["OK", "consultaDetalhe"]])),
      dialogSemConexao: () => over(detalhe("conteudo"), popup("erro", "Ops!", "Sem conexão com a internet", [["OK", "consultaDetalhe"]])),
    }[ctx.state] || (() => detalhe(ctx.state)))(),
  });
  REDRAW.add("v1", detDef("v1"));
  REDRAW.add("v2a", detDef("v2a"));

  /* ======================================================================
   * Comunicados
   * ====================================================================== */
  const COMS = [["Troca de gôndola - Corredor 4", "A4V"], ["Horário de funcionamento - Natal", "A4V"], ["Campanha Doação de Alimentos", "A3V"], ["Aviso de produto em falta", "A5H"]];
  const comList = () => `<div class="ini-cl">${COMS.map(([n, f]) => `<button class="ini-cr" data-go="comunicadoDetalhe"><span class="m"><b>${n}</b><small>Formato: ${f}</small></span>${ic("chevron_right", "color:#8F8F8F")}</button>`).join("")}</div>`;
  const comEmpty = (v) => `<div class="ini-cqe">${ic("campaign", `font-size:48px;color:${v === "v1" ? "#0B877D" : "#494949"}`)}<b>Nenhum comunicado disponível</b><span>A loja não recebeu nenhum comunicado para imprimir até o momento.</span></div>`;
  const printBtn = `<button class="ini-pb" data-go="assistenteComunicados"><span class="i">${ic("print")}</span>Imprimir</button>`;
  const comunicados = (v, ctx, vazio) => v === "v1"
    ? shell("Comunicados", vazio ? comEmpty(v) : comList(), vazio ? {} : { actions: `<button data-go="assistenteComunicados" aria-label="Imprimir">${ic("print")}</button>` })
    : SH().tabShell(ctx, "", `<div class="ini-cq w">${vazio ? comEmpty(v) : printBtn + comList()}</div>`, { flush: true });
  const comDef = (v) => ({
    id: "comunicados", group: v === "v1" ? "Menu lateral" : "Comunicados", title: "Comunicados",
    cls: v === "v1" ? "view/menus/communication/CommunicationFragment" : "v2/pricefy/ui/fragments/CommunicationFragment",
    states: ["conteudo", "vazio", "carregando", "erro", "retornoDetalhe", "assistenteImpressao"],
    render: (ctx) => ({
      vazio: () => comunicados(v, ctx, true),
      carregando: () => over(comunicados(v, ctx, v === "v1"), progress()),
      retornoDetalhe: () => toast(comunicados(v, ctx), "Download realizado com sucesso"),
      assistenteImpressao: () => assist("conteudo"),
    }[ctx.state] || (() => comunicados(v, ctx)))(),
  });
  REDRAW.add("v1", comDef("v1"));
  REDRAW.add("v2a", comDef("v2a"));

  // Assistente de impressão · comunicados (ScreenActivity + CommunicationPrintScreen)
  function assist(st) {
    const list = st === "vazio" ? [] : st === "removidoAposAcao" ? COMS.slice(1) : COMS;
    const semImp = (f) => st === "semImpressoraFormato" || (st !== "comImpressora" && f === "A3V");
    return shell("Assistente de impressão", `<div class="ini-as"><p>Organizamos os comunicados para te ajudar no download</p>
      ${list.map(([n, f]) => `<div class="ini-asc"><button class="m" data-go="comunicadoDetalhe"><b>${n}</b><small>${f}</small></button>
        <button class="b" data-go="comunicadoDetalhe" aria-label="Download">${ic("download")}</button>
        <button class="b ${semImp(f) ? "dis" : ""}" ${semImp(f) ? `data-toast="Sem impressora para o formato ${f}"` : `data-go="comunicadoDetalhe"`} aria-label="Imprimir">${ic("print")}</button></div>`).join("")}</div>`, { back: true });
  }
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "assistenteComunicados", group: "Comunicados", title: "Assistente · comunicados",
    cls: v === "v1" ? "util/printAssist/features/communication/CommunicationPrintScreen" : "v2/pricefy/ui/common/printAssist/features/communication/CommunicationPrintScreen",
    states: ["conteudo", "semImpressoraFormato", "comImpressora", "vazio", "erro", "abrirDetalhe", "removidoAposAcao"],
    notes: ["No estado padrão o comunicado A3V não tem impressora para o formato: botão de imprimir cinza claro e sem ação."],
    render: (ctx) => ({
      erro: () => toast(assist("conteudo"), "Não foi possível carregar os comunicados"),
      abrirDetalhe: () => comDet("conteudo"),
      removidoAposAcao: () => toast(assist("removidoAposAcao"), "Download realizado com sucesso"),
    }[ctx.state] || (() => assist(ctx.state)))(),
  }));

  // CommunicationDetailActivity (activity_communication_detail)
  function comDet(st) {
    const kv = (l, v) => `<div class="kv2"><b>${l}</b><b>${v}</b></div>`;
    const showDl = st !== "somenteImprimir", showPr = st !== "somenteDownload";
    return shell(COMS[0][0], `<div class="ini-cd"><div class="th">${ic("description", "font-size:56px;color:#B0B0B0")}</div>
      ${kv("Formato:", "A4V")}${kv("Criado por:", "Marina Lopes")}${kv("Criação do comunicado:", "18/12/2026 ás 10:32")}${kv("Vigência:", st === "vigenciaIndeterminada" ? "Vigência indeterminada" : "18/12/2026 - 31/12/2026")}
      <div class="bt">${showDl ? `<button class="dl" data-toast="Realizando download do pdf">Download</button>` : ""}${showPr ? `<button class="pr" data-toast="Selecione a impressora">${ic("print")}Imprimir</button>` : ""}</div></div>`, { back: true });
  }
  const selPrinter = `<div class="scrim"></div><div class="ini-m3d" role="dialog"><h3>Selecione qual será a impressora de saída.</h3>
    ${["HP LaserJet · Escritório", "Epson L3250 · Gerência"].map((p, i) => `<button class="ini-rad" data-toast="Impressora: ${p}"><span class="rd2 ${i ? "" : "on"}"></span>${p}</button>`).join("")}
    <div class="bt"><button data-go="comunicadoDetalhe">Cancelar</button><button data-go="comunicados" data-toast="Enviado para impressão">Imprimir</button></div></div>`;
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "comunicadoDetalhe", group: "Comunicados", title: "Detalhe do comunicado", cls: "view/menus/communication/CommunicationDetailActivity (activity_communication_detail)",
    states: ["conteudo", "vigenciaIndeterminada", "somenteDownload", "somenteImprimir", "baixando", "dialogSelecionarImpressora", "impressoSucesso", "erro"],
    render: (ctx) => ({
      baixando: () => over(comDet("conteudo"), progress("Realizando download do pdf")),
      dialogSelecionarImpressora: () => over(comDet("conteudo"), selPrinter),
      impressoSucesso: () => toast(comunicados(v, ctx), `O comunicado ${COMS[0][0]} foi impresso com sucesso!`),
      erro: () => toast(comDet("conteudo"), "Não foi possível baixar o comunicado"),
    }[ctx.state] || (() => comDet(ctx.state)))(),
  }));

  /* ======================================================================
   * Histórico de impressão
   * ====================================================================== */
  const H_LOTES = [["38 cartazes", "A4V | 38 Páginas", "Cartazes - Ofertas de fim de semana", "hml", "21/12/2026 09:14"],
    ["3 etiquetas", "ET90X38 | 1 Páginas", "Etiquetas - Alteração Preços", "hml", "20/12/2026 17:40"],
    ["1 comunicado", "A4V", "Troca de gôndola - Corredor 4", "hml", "20/12/2026 10:02"]];
  const H_AV = [["2 cartazes", "A4V | 2 Páginas", "hml", "21/12/2026 10:42"], ["5 etiquetas", "ET90X38 | 2 Páginas", "hml", "21/12/2026 08:05"], ["1 cartaz", "A6V | 1 Páginas", "hml", "19/12/2026 16:20"]];
  const hRow = (q, p, desc, u, t, go) => `<button class="ini-hr" ${go ? `data-go="${go}"` : `data-toast="Realizando download do pdf"`}><span class="l"><b>${q}</b><small>${p}</small>${desc ? `<span class="ds">${desc}</span>` : ""}</span><span class="rr"><span class="u">${u}</span><span class="t">${t}</span></span></button>`;
  const hEmpty = (v) => `<div class="ini-he">${ic("print", `font-size:48px;color:${v === "v1" ? "#0B877D" : "#444"}`)}<span style="color:${v === "v1" ? "#0B877D" : "#333"}">Não há impressões</span></div>`;
  const more = `<div class="ini-pg"><span class="ini-spin"></span></div>`;
  const hLotes = (st) => st === "vazio" ? null : H_LOTES.concat(st === "paginacao" ? [["12 cartazes", "A5H | 12 Páginas", "Cartazes - Tabloide Natal", "hml", "19/12/2026 14:30"], ["9 cartazes", "A6V | 9 Páginas", "Cartazes - Hortifruti", "hml", "19/12/2026 07:50"]] : [])
    .map(([q, p, d, u, t]) => hRow(q, p, d, u, t, /comunicado/.test(q) ? "" : "loteEtiquetas")).join("") + (st === "paginacao" ? more : "");
  const hAv = (st) => st === "vazio" || st === "carregamentoAoSelecionarAba" ? null : H_AV.concat(st === "paginacao" ? [["4 etiquetas", "ET90X38 | 1 Páginas", "hml", "18/12/2026 11:12"]] : [])
    .map(([q, p, u, t]) => hRow(q, p, "", u, t, "loteEtiquetas")).join("") + (st === "paginacao" ? more : "");
  const histV1 = (tab, inner) => shell("Histórico de Impressão", `<div class="ini-ht1"><button class="${tab ? "" : "on"}" data-go="historicoLotes">Lotes</button><button class="${tab ? "on" : ""}" data-go="historicoAvulsos">Avulsos</button></div><div class="ini-hl">${inner == null ? hEmpty("v1") : inner}</div>`);
  const histV2 = (ctx, tab, inner) => SH().tabShell(ctx, "", `<div class="ini-hl w">${inner == null ? hEmpty("v2a") : inner}</div>`,
    { flush: true, tabs: `<div class="tabsW"><button class="${tab ? "" : "on"}" data-go="historicoLotes">Lotes</button><button class="${tab ? "on" : ""}" data-go="historicoAvulsos">Avulsos</button></div>` });
  const hist = (v, ctx, tab, inner) => v === "v1" ? histV1(tab, inner) : histV2(ctx, tab, inner);

  REDRAW.add("v1", {
    id: "historico", group: "Menu lateral", title: "Histórico de Impressão", cls: "view/menus/printHistoric/PrintHistoryMainFragment (fragment_print_history)",
    states: ["conteudo", "abaAvulsos", "snackbarReimpressao", "vazio"],
    render: (ctx) => ({
      abaAvulsos: () => histV1(1, hAv("conteudo")),
      snackbarReimpressao: () => snack(histV1(0, hLotes("conteudo")), "Reimpressão realizada com sucesso"),
      vazio: () => histV1(0, null),
    }[ctx.state] || (() => histV1(0, hLotes("conteudo"))))(),
  });
  ["v1", "v2a"].forEach((v) => {
    REDRAW.add(v, {
      id: "historicoLotes", group: "Histórico", title: "Histórico · Lotes", cls: "view/menus/printHistoric/TabHistoryLotsFragment (fragment_tab_history, item_historic_print)",
      ref: v === "v2a" ? R("historico") : undefined,
      states: ["conteudo", "vazio", "paginacao", "baixandoComunicado", "abrirLote"],
      render: (ctx) => ({
        baixandoComunicado: () => over(hist(v, ctx, 0, hLotes("conteudo")), progress("Realizando download do pdf")),
        abrirLote: () => draw(v, "loteEtiquetas", ctx),
      }[ctx.state] || (() => hist(v, ctx, 0, hLotes(ctx.state))))(),
    });
    REDRAW.add(v, {
      id: "historicoAvulsos", group: "Histórico", title: "Histórico · Avulsos", cls: "view/menus/printHistoric/TabHistorySingleFragment (fragment_tab_history, item_historic_print_avulsos)",
      states: ["conteudo", "vazio", "carregamentoAoSelecionarAba", "paginacao", "abrirLote"],
      render: (ctx) => ctx.state === "abrirLote" ? draw(v, "loteEtiquetas", ctx) : hist(v, ctx, 1, hAv(ctx.state)),
    });
    // Telas mortas do histórico, desenhadas como o XML as deixa
    REDRAW.add(v, {
      id: "historicoActivityAntiga", group: "Histórico", title: "Histórico de impressão (activity antiga)", cls: "view/menus/printHistoric/PrintHistoryActivity (activity_print_history, não declarada no Manifest)",
      notes: ["Tela morta: TabLayout sem abas, estado vazio com ic_print_empty e rodapé de loja (StoreFooterActivity)."],
      render: () => `<div class="v1"><div class="ini-ht0"></div><div class="body white ini-he">${ic("print_disabled", "font-size:72px;color:#B5B5B5")}<b style="color:#494949;font-size:20px">Não há impressões</b></div>
        <div class="ini-foot1">Você está acessando: ${M.currentStore.name}</div></div>`,
    });
    REDRAW.add(v, {
      id: "historicoAbaItens", group: "Histórico", title: "Histórico · aba de itens (antiga)", cls: "view/menus/printHistoric/PrintHistoryFragmentTabItems (fragment_print_history_tab_items)",
      notes: ["Fragment sem uso: o layout é um FrameLayout com um TextView vazio (modelo do Android Studio). A tela fica em branco."],
      render: () => `<div class="v1"><div class="body white"></div></div>`,
    });
    REDRAW.add(v, {
      id: "historicoAvulsosAntigo", group: "Histórico", title: "Histórico · avulsos (antigo)", cls: "view/menus/printHistoric/ItemHistoricPrintAvulsos (item_historic_print_avulsos)",
      notes: ["Fragment sem uso que infla o layout de uma linha de avulsos sem preencher os textos (só o fundo e o divisor aparecem)."],
      render: () => `<div class="v1"><div class="body white"><div class="ini-hr ini-ghost"><span class="l"><b></b><small></small></span><span class="rr"><span class="u"></span><span class="t"></span></span></div></div></div>`,
    });
  });

  /* ======================================================================
   * Central de ajuda (v1)
   * ====================================================================== */
  const faqDebug = `<div class="ini-web"><p class="warn">ATENÇÃO: Esta página é de testes de debug do modo depuração do aplicativo.</p>
    <p>Prezado cliente,</p><p>A Pricefy faz parte do Grupo Selbetti. Para atendimento, utilize o Portal do Cliente:</p>
    <ol><li>Acesse o site da Selbetti;</li><li>No menu principal, clique em "Portal do Cliente";</li><li>Faça o login com as suas credenciais de acesso.</li></ol>
    <div class="vid">${ic("play_circle", "font-size:40px;color:#fff")}</div><button class="ini-lk" data-toast="Abre o vídeo no navegador">Expandir Vídeo</button></div>`;
  REDRAW.add("v1", {
    id: "faq", group: "Menu lateral", title: "Central de ajuda", cls: "view/menus/faq/FAQHomeFragment (fragment_faq, WebView HTMLMODALAJUDA)", ref: R("ajuda-web"),
    states: ["conteudo", "carregando", "htmlApi", "fallbackDebug", "vazio"],
    notes: ["O conteúdo é HTML do parâmetro HTMLMODALAJUDA (ou da API); aqui aparece a captura real dessa página."],
    render: (ctx) => {
      const web = `<img src="${R("ajuda-web")}" alt="Página de ajuda (web)" style="width:100%;display:block">`;
      return ({
        carregando: () => over(shell("Central de ajuda", ""), progress()),
        fallbackDebug: () => shell("Central de ajuda", faqDebug),
        vazio: () => shell("Central de ajuda", `<div class="white" style="height:100%"></div>`),
      }[ctx.state] || (() => shell("Central de ajuda", web)))();
    },
  });

  /* ======================================================================
   * Outros: rede, scanner, diálogos, telas de teste
   * ====================================================================== */
  const netErr = (ver, exc) => `<div class="v1"><div class="body ini-net"><div class="vr">Ver. ${M.version[ver]}</div>
    <div class="c">${ic("wifi_off", "font-size:64px;color:#0B877D")}<b>Sem conexão com a internet</b><span>Não conseguimos estabelecer uma conexão.<br>Verifique sua internet e tente novamente..</span>
    <small>${exc}</small><button class="ini-try" data-go="${ver === "v1" ? "atividades" : "menu"}">TENTAR NOVAMENTE</button></div></div></div>`;
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "erroRede", group: "Outros", title: "Sem conexão com a internet", cls: "view/networkError/NetworkErrorScreen (activity_network_error_screen)",
    states: ["conteudo", "nomeExcecao", "tentarNovamenteLogado", "tentarNovamenteSemSessao"],
    render: (ctx) => ({
      nomeExcecao: () => netErr(v, "UnknownHostException"),
      tentarNovamenteLogado: () => v === "v1" ? draw("v1", "atividades", ctx, "conteudo") : menuShell(ctx),
      tentarNovamenteSemSessao: () => draw(v, "login", ctx),
    }[ctx.state] || (() => netErr(v, "ConnectException")))(),
  }));

  // MLKitScannerActivity + ml_kit_generic_center (botões no topo, zoom, texto e botão inferiores)
  function scanner(ver, back, o = {}) {
    const b = (i, l, go) => `<button ${go ? `data-go="${go}"` : `data-toast="${l}"`} aria-label="${l}">${ic(i)}</button>`;
    const top = o.hideButtons ? b("arrow_back", "Voltar", back || "back") : [b("arrow_back", "Voltar", back || "back"), b("search", "Buscar"), b("flashlight_on", "Lanterna"), b("flip_camera_android", "Trocar câmera")].join("<i></i>");
    return `<div class="v1"><div class="ini-sc">
      ${o.toolbar ? `<div class="tb ini-sctb"><button data-go="${back || "back"}" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">${o.toolbar}</div></div>` : ""}
      ${o.printer ? `<div class="ini-scp" style="color:${o.printer === "on" ? "#1AAA42" : "#F04D51"}">${ic(o.printer === "on" ? "print_connect" : "print_disabled")}${o.printer === "on" ? "Impressora conectada" : "Impressora desconectada"}</div>` : ""}
      <div class="top">${top}</div>
      <div class="fr"><i></i></div>
      ${o.panel || ""}
      <div class="zm"><button data-toast="Zoom 1x">1x</button><button class="on" data-toast="Zoom 2x">2</button><button data-toast="Zoom 3x">3</button></div>
      <div class="bt"><b>${o.bottom || "Aponte a camera"}</b>${o.finish ? `<button class="fin" data-toast="${o.finish}">${o.finish}</button>` : ""}</div></div></div>`;
  }
  const scannerStates = (v) => ({
    areaInflada: () => scanner(v, "", { panel: `<div class="ini-scpan"><b>Produto</b><span>${M.product.name}</span><small>${M.product.gtin}</small></div>` }),
    semPermissaoCamera: () => over(scanner(v, ""), `<div class="scrim"></div><div class="ini-m3d" role="dialog"><h3>POC RA</h3><p>Se você negar essa permissão, os recursos básicos do seu dispositivo podem não funcionar conforme o esperado</p>
      <div class="bt"><button data-go="back">Fechar</button><button data-toast="Abre as configurações do Android">Ir para configurações</button></div></div>`),
    erroProcessador: () => toast(scanner(v, ""), "Can not create image processor: Barcode Detection"),
    botoesOcultos: () => scanner(v, "", { hideButtons: true }),
    textoInferior: () => scanner(v, "", { bottom: "Aponte a câmera para o QR Code", finish: "VER RELATÓRIO" }),
    toolbarVisivel: () => scanner(v, "", { toolbar: "Auditoria de Preços" }),
    snackbar: () => snack(scanner(v, ""), "Produto não encontrado"),
    impressoraConectada: () => scanner(v, "", { printer: "on" }),
    impressoraDesconectada: () => over(scanner(v, "", { printer: "off" }), popup("aviso", "Impressora desconectada", "A conexão bluetooth com a impressora térmica foi perdida!", [["Conectar", "impressoras"]])),
  });
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "scanner", group: "Outros", title: "Scanner (câmera ML Kit)", cls: "util/mlKit/MLKitScannerActivity (activity_mlkit_scanner + ml_kit_generic_center)",
    states: ["conteudo", ...Object.keys(scannerStates(v))],
    render: (ctx) => (scannerStates(v)[ctx.state] || (() => scanner(v, "")))(),
  }));

  // fundo dos diálogos genéricos: a tela inicial da versão
  const dlgBase = (v, ctx) => {
    if (v === "v2a") return menuShell(ctx);
    const s = window.REG.v1.find((x) => x.id === "atividades");
    return (s._orig || s.render)({ ...ctx, state: "conteudo" });
  };
  // ChoiceDialog (choice_dialog.xml): ícone opcional, título vermelho, subtítulo e dois botões arredondados
  function choice(st) {
    const icon = st !== "semIcone", t1 = st !== "semTitulo1", t2 = st !== "semTitulo2", one = st === "botaoUnico";
    return `<div class="scrim"></div><div class="ini-ch" role="dialog">${icon ? `<span class="ic">${ic("help", "font-size:44px;color:#0B877D")}</span>` : ""}
      ${t1 ? `<b>Concluir auditoria</b>` : ""}${t2 ? `<p>Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?</p>` : ""}
      <div class="bt">${one ? "" : `<button class="l" data-go="back">CANCELAR</button>`}<button class="r" data-go="auditoriaResumo">CONCLUIR</button></div></div>`;
  }
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "dialogEscolha", group: "Outros", title: "Diálogo de escolha", cls: "view/dialog/ChoiceDialog (choice_dialog.xml)",
    states: ["conteudo", "semIcone", "semTitulo1", "semTitulo2", "botaoUnico"],
    render: (ctx) => over(dlgBase(v, ctx), choice(ctx.state)),
  }));

  // CustomDialog (item_list_dialog): título amarelo, mensagem/listas/infos e botões 153×60
  function custom(st) {
    const mid = st === "escolhaUnica" ? ["Pequena", "Media", "Grande"].map((t, i) => `<button class="ini-rad" data-toast="${t}"><span class="rd2 y ${i ? "" : "on"}"></span>${t}</button>`).join("")
      : st === "escolhaMultipla" ? ["Preço divergente", "Etiqueta danificada", "Produto sem etiqueta"].map((t, i) => `<button class="ini-rad" data-toast="${t}"><span class="ck2 ${i ? "" : "on"}">${i ? "" : ic("check")}</span>${t}</button>`).join("")
      : `<p>Deseja gerar uma etiqueta com o preço correto?</p>${st === "infoProduto" ? `<div class="info"><div>ACHOCOLATADO NESCAU 400G</div><div>Preco De: R$ 5,90</div><div>Preco Por: R$ 4,99</div></div>` : ""}`;
    return `<div class="scrim"></div><div class="ini-cdl" role="dialog"><h3>${st === "escolhaUnica" ? "Tipo de etiqueta" : st === "escolhaMultipla" ? "Motivos" : "Imprimir etiqueta"}</h3>${mid}
      <div class="bt"><button class="n" data-go="back">Cancelar</button><button class="p" data-toast="Imprimindo etiqueta">Imprimir</button></div></div>`;
  }
  ["v1", "v2a"].forEach((v) => ["dialogLista", "dialogListaUtil"].forEach((id) => REDRAW.add(v, {
    id, group: "Outros", title: id === "dialogLista" ? "Diálogo de lista" : "Diálogo de lista (util)", cls: (id === "dialogLista" ? "view/CustomDialog" : "util/CustomDialog") + " (item_list_dialog.xml)",
    states: ["conteudo", "escolhaUnica", "escolhaMultipla", "infoProduto"],
    render: (ctx) => over(dlgBase(v, ctx), custom(ctx.state)),
  })));

  // SimpleDialogComp: AlertDialog com título, mensagem, "Ok" (e "Cancelar")
  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "dialogSimples", group: "Outros", title: "Diálogo simples", cls: "view/dialog/SimpleDialogComp (AlertDialog)",
    states: ["conteudo", "comCancelar"],
    render: (ctx) => over(dlgBase(v, ctx), `<div class="scrim"></div><div class="ini-ad" role="dialog"><h3>Aviso</h3><p>Este produto não possui dinâmicas cadastradas.</p>
      <div class="bt">${ctx.state === "comCancelar" ? `<button data-go="back">Cancelar</button>` : ""}<button data-go="back">Ok</button></div></div>`),
  }));

  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "carregando", group: "Outros", title: "Carregando", cls: "view/dialog/CustomProgressDialog (ProgressDialog)",
    render: (ctx) => over(dlgBase(v, ctx), progress()),
  }));

  ["v1", "v2a"].forEach((v) => REDRAW.add(v, {
    id: "popup", group: "Outros", title: "Pop-up (Oops!/Aviso/Confirmação/Detalhes)", cls: "priceComponents: br/com/pricefy/com/components/dialogs/PopupDialog (popup_dialog.xml)",
    notes: ["Temas: aviso #F19718, erro #F04D51, confirmação #0B877D, neutro #494949 — ícone, título e botão principal na cor do tema."],
    render: (ctx) => over(dlgBase(v, ctx), popup("erro", "Oops!", "Não foi possível completar a operação. Tente novamente.", [["Cancelar", "back", "txt"], ["Tentar novamente", "back"]])),
  }));

  // Telas de teste
  REDRAW.add("v1", {
    id: "testeNovaUi", group: "Outros", title: "Teste de componentes (TestNewUIActivity)", cls: "view/TestNewUIActivity (example_components; exportada, sem navegação)",
    render: () => `<div class="v1"><div class="body ini-test"><div class="ini-pie"><div class="m"><span>Etiquetas</span><b>142</b>
      <div class="lg"><i style="background:#0B877D"></i>127 Associadas</div><div class="lg"><i style="background:#D32F2F"></i>15 Não associadas</div></div>
      <div class="ch" style="background:conic-gradient(#D32F2F 0 ${((2 / 7) * 100).toFixed(1)}%, #0B877D 0 100%)"><span></span></div></div></div></div>`,
  });
  REDRAW.add("v2a", {
    id: "testeActivity", group: "Outros", title: "TestActivity", cls: "v2/pricefy/ui/activities/TestActivity (activity_test; código morto)",
    render: () => snack(`<div class="v2a"><div class="body" style="background:#fff"><button class="ini-mbtn" data-toast="Button">BUTTON</button></div></div>`, "test"),
  });
  REDRAW.add("v2a", {
    id: "testeFragment", group: "Outros", title: "TestFragment", cls: "v2/pricefy/ui/fragments/TestFragment (test_fragment; código morto)",
    notes: ["O texto é um UUID aleatório gerado a cada criação do fragment."],
    render: () => `<div class="v2a"><div class="body" style="background:#fff;display:grid;place-items:center;font-size:14px;color:#444">3f2b8c1e-7a4d-4e9b-9c21-5d8f0a6b2e74</div></div>`,
  });
  REDRAW.add("v2a", {
    id: "exemploSheet", group: "Outros", title: "ExampleBottomSheet", cls: "v2/pricefy/ui/components/ExampleBottomSheet (example_bottom_sheet_content; nunca instanciada)",
    render: (ctx) => menuShell(ctx, { overlay: `<div class="scrim" data-go="menu"></div><div class="ini-exs"><div class="hd"></div>
      <h3>Ações rápidas</h3><p>Escolha uma das opções abaixo para continuar.</p><hr>
      <button class="sw" data-toast="Ativar notificações"><span>Ativar notificações</span><span class="tg"></span></button>
      <button class="cb" data-toast="Lembrar minha escolha"><span class="ck2"></span>Lembrar minha escolha</button>
      <div class="tf"><input placeholder="Observações (opcional)"></div></div>` }),
  });
})();
