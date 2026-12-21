/*
 * v2 atual (branch feature/v2-refactor, 3.3.1) — telas reproduzidas a partir das capturas de "Documento migracao".
 * Navegação: login → MenuActivity com barra inferior (Atividades, Cartazes, Etiquetas, Etiquetas eletrônicas, Mais).
 * Telas que o v2 ainda herda do legado (ex.: impressoras) usam o visual do v1.
 */
(function () {
  const M = window.MOCK;
  const ic = (n, s = "") => `<span class="icon" style="${s}">${n}</span>`;
  const S = [];
  const add = (s) => S.push(s);

  const TABS = [
    ["atividades", "Atividades", "check_circle"],
    ["cartazes", "Cartazes", "request_quote"],
    ["etiquetas", "Etiquetas", "sell"],
    ["esl", "Etiq. Eletrônicas", "tablet_android"],
  ];
  const header = (ctx) => `<div class="hdr"><div class="m"><div class="b">${ctx.brandName}</div><div class="s">Acesso: ${M.currentStore.name}</div></div>
    <button data-go="perfil" aria-label="Perfil">${ic("account_circle")}</button></div>`;
  const bnav = (active) => `<nav class="bnav">${TABS.map(([id, l, i]) => `<button class="${id === active ? "on" : ""}" data-go="${id}"><span class="p">${ic(i)}</span>${id === active ? `<span class="lb">${l}</span>` : ""}</button>`).join("")}
    <button class="${active === "mais" ? "on" : ""}" data-go="mais"><span class="p">${ic("more_horiz")}</span></button></nav>`;
  const tabShell = (ctx, active, body, o = {}) => `<div class="v2a">${header(ctx)}${o.tabs || ""}<div class="body ${o.flush ? "flush" : ""}">${body}</div>${o.fab ? `<button class="efab" data-go="${o.fab[2] || ""}">${ic(o.fab[1])}${o.fab[0]}</button>` : ""}${bnav(active)}${o.overlay || ""}</div>`;
  const todo = (cls) => `<div class="todo">${ic("construction")}Tela do v2 atual ainda não reproduzida no protótipo.<br><small>${cls}</small></div>`;

  /* ---------- Acesso ---------- */
  const loginBody = (o = {}) => `<div class="v2a"><div class="login2"><div class="ring"></div>
    <button class="amb" data-go="ambiente">${ic("sync")}Ambiente</button>
    <h1>Vamos<br>começar?</h1>
    <p>Informe seu e-mail e senha para entrar. Se não conseguir acessar, verifique o ambiente.</p>
    ${o.filled ? `<div class="tf2 focus"><span class="lbl">E-mail</span>${ic("person")}<input value="${M.user.email}"></div>
    <div class="tf2"><span class="lbl">Senha</span>${ic("lock")}<input type="password" value="exemplo">${ic("visibility")}</div>`
    : `<div class="tf2">${ic("person")}<input placeholder="E-mail" aria-label="E-mail"></div>
    <div class="tf2">${ic("lock")}<input type="password" placeholder="Senha" aria-label="Senha">${ic("visibility")}</div>`}
    <button class="pill-btn" data-go="loja">Entrar</button>
    <div class="vr">v${M.version.v2a}</div></div>${o.overlay || ""}</div>`;

  add({ id: "login", group: "Acesso", title: "Login", cls: "v2.pricefy.ui.activities.login.LoginActivity", ref: "assets/v2-atual/real/login.jpg",
    refs: { erroUsuarioSenha: "assets/v2-atual/real/loginErroUsuarioSenha.jpg", dialogSugerirTrocaAmbiente: "assets/v2-atual/real/problemasAcesso.jpg" }, render: () => loginBody() });

  add({
    id: "ambiente", group: "Acesso", title: "Ambiente de acesso", cls: "v2.pricefy.ui.activities.login.SelectServerDialogFragment (diálogo, aberto pelo botão Ambiente do login)", ref: "assets/v2-atual/real/ambiente.jpg",
    refs: { botaoDesabilitado: "assets/v2-atual/real/ambienteVazio.jpg", erroAmbienteInvalido: "assets/v2-atual/real/ambienteInvalido.jpg" },
    states: ["conteudo", "botaoDesabilitado", "erroAmbienteInvalido"],
    render: (ctx) => {
      const st = ctx.state, empty = st === "botaoDesabilitado", err = st === "erroAmbienteInvalido";
      const val = empty ? "" : err ? "lojateste" : "demo";
      return loginBody({ overlay: `<div class="scrim" data-go="login" data-toast="Diálogo fechado"></div><div class="dlgA" role="dialog" aria-label="Ambiente de acesso">
      <h2>Ambiente de acesso <button class="x" data-go="login" aria-label="Fechar">${ic("close", "font-size:26px;color:#333")}</button></h2>
      <h4>O que é ambiente de acesso?</h4><p>O ambiente define qual servidor você irá acessar. Cada ambiente possui seus próprios dados e configurações.</p>
      <h4>Como obter essa informação?</h4><p>Fale com seu administrador ou contate o suporte.</p>
      <div class="tf2 focus ${err ? "err" : ""}" style="border-radius:28px;margin-top:14px"><span class="lbl" style="background:#fff">Digite o nome do ambiente</span><input id="amb" value="${val}" data-enable="#ambOk" autocomplete="off" spellcheck="false"></div>
      ${err ? `<div class="errA">Ambiente inválido</div>` : ""}
      <button id="ambOk" class="pill-btn" ${empty ? "disabled" : ""} data-go="login" data-toast="Ambiente confirmado">Confirmar</button></div>` });
    },
  });

  // Onboarding (OnboardingActivity + ViewPager2 com 3 passos e termos) — activity_onboarding*.xml, fragment_onboarding_terms.xml
  const OB_PAGES = ["onboarding", "onboardingPasso2", "onboardingPasso3", "onboardingTermos"];
  const OB_STEPS = {
    onboarding: ["foto1", "Tire uma foto e atualize preços", "Fotografe a gôndola e identifique rapidamente o que precisa ser ajustado."],
    onboardingPasso1: ["foto1", "Tire uma foto e atualize preços", "Fotografe a gôndola e identifique rapidamente o que precisa ser ajustado."],
    onboardingPasso2: ["foto2", "Imprima cartazes em segundos", "Gere e imprima etiquetas e ofertas direto do celular."],
    onboardingPasso3: ["foto3", "Garanta preços corretos no PDV", "Confira divergências e mantenha sua loja sempre alinhada."],
  };
  const OB_TERMS = `1. Uso do aplicativo
O aplicativo é destinado ao uso profissional pelas equipes de loja dos clientes Pricefy, para consultar produtos, imprimir etiquetas e cartazes, auditar preços e realizar as demais atividades disponíveis no menu. O acesso é pessoal e depende das permissões definidas pela sua empresa.

2. Dados de uso coletados
Para melhorar o aplicativo, medir a adoção dos recursos e corrigir falhas, coletamos dados de uso enquanto você usa o aplicativo, entre eles: telas e recursos acessados, leituras de código de barras, consultas de produto, impressões e conexões com impressoras, auditorias, erros e falhas de conexão, tempos de resposta, modelo e versão do aparelho, versão do Android e do aplicativo, tipo de rede e localização aproximada estimada pelo endereço de rede.

3. Identificação
Os dados são associados ao seu usuário, ao ambiente, ao cliente e à loja em que você está conectado. Senhas, tokens de acesso e o conteúdo das requisições não são coletados.

4. Finalidade e compartilhamento
Os dados são usados somente para operação, suporte, segurança e melhoria do produto, e ficam disponíveis para as equipes responsáveis pelo aplicativo. Eles não são vendidos nem usados para publicidade.`;
  const obShell = (page, body, o = {}) => {
    const i = Math.max(0, OB_PAGES.indexOf(page));
    const next = i < OB_PAGES.length - 1 ? OB_PAGES[i + 1] : "login";
    const dots = o.termsOnly ? "" : `<div class="ob-dots" aria-hidden="true">${OB_PAGES.map((_, k) => `<span class="${k === i ? "on" : ""}"></span>`).join("")}</div>`;
    return `<div class="v2a"><div class="ob2"><div class="ob-page">${body}</div>
      <div class="ob-bar">${dots}<button id="obNext" class="ob-next" aria-label="Avançar" data-go="${next}" ${o.disabled ? "disabled" : ""}>${ic("chevron_right", "color:#fff;font-size:30px")}</button></div></div></div>`;
  };
  const obStep = (id) => {
    const [img, t, d] = OB_STEPS[id];
    return { id, group: "Acesso", title: id === "onboarding" ? "Onboarding" : t, ...(id !== "onboardingPasso1" ? { ref: `assets/v2-atual/real/${id}.jpg` } : {}), cls: id === "onboarding" ? "v2.pricefy.ui.activities.splash.OnboardingActivity (ViewPager2: 3 passos + termos)" : `v2.pricefy.ui.activities.splash.OnboardingStep${id.slice(-1)}Fragment`,
      ...(id === "onboarding" ? { states: ["conteudo", "somenteTermos", "jaConcluido"] } : {}),
      render: (ctx) => {
        if (id === "onboarding" && ctx.state === "somenteTermos") return obShell("onboardingTermos", obTermsBody(false), { termsOnly: true, disabled: true });
        if (id === "onboarding" && ctx.state === "jaConcluido") return loginBody();
        return obShell(id === "onboardingPasso1" ? "onboarding" : id, `<div class="ob-img"><img src="assets/v2-atual/onboarding/${img}.jpg" alt="Foto da gôndola"></div>
          <h1 class="ob-t">${t}</h1><p class="ob-d">${d}</p>`);
      } };
  };
  const obTermsBody = (checked) => `<h1 class="ob-t tt">Termos e condições de uso</h1><p class="ob-d tt">Leia e aceite para continuar usando o aplicativo.</p>
    <div class="ob-terms">${OB_TERMS.replace(/\n/g, "<br>")}</div>
    <label class="ob-check"><input type="checkbox" data-enable="#obNext" ${checked ? "checked" : ""}><span>Li e concordo com os termos e condições de uso, incluindo a coleta de dados de uso descrita acima.</span></label>`;
  ["onboarding", "onboardingPasso1", "onboardingPasso2", "onboardingPasso3"].forEach((id) => add(obStep(id)));
  add({
    id: "onboardingTermos", group: "Acesso", title: "Termos e condições de uso", ref: "assets/v2-atual/real/onboardingTermos.jpg", refs: { termosAceitos: "assets/v2-atual/real/onboardingTermosAceitos.jpg" }, cls: "v2.pricefy.ui.activities.splash.OnboardingTermsFragment",
    states: ["termosNaoAceitos", "termosAceitos"],
    render: (ctx) => obShell("onboardingTermos", obTermsBody(ctx.state === "termosAceitos"), { disabled: ctx.state !== "termosAceitos" }),
  });

  add({
    id: "loja", group: "Acesso", title: "Selecione a loja", cls: "view/menus/selectStore/StoresDialog (herdado do v1) — confirmar no app",
    render: (ctx) => S.find((s) => s.id === "atividades").render(ctx).replace(/<\/div>$/, `<div class="scrim"></div>
      <div class="v1" style="position:absolute;inset:0;background:transparent;z-index:6"><div class="dlg">
        <h3>Loja</h3><div style="color:#666">Selecione a loja que deseja entrar</div>
        <div class="search1"><input placeholder="Buscar por nome">${ic("search", "color:#777")}</div>
        <div class="lst">${M.stores.map((s) => `<button data-go="atividades">${s.code} - ${s.name.toUpperCase()}</button>`).join("")}</div>
      </div></div></div>`),
  });

  /* ---------- Abas ---------- */
  add({
    id: "atividades", group: "Início", title: "Atividades", states: ["conteudo", "vazio", "concluidasVazio"], cls: "MenuActivity · aba Atividades", ref: "assets/v2-atual/real/atividades.jpg",
    render: (ctx) => {
      const conc = ctx.state === "concluidasVazio";
      const tabs = `<div class="tabs2"><button class="${conc ? "" : "on"}">Pendentes</button><button class="${conc ? "on" : ""}">Concluídas</button></div>`;
      if (conc) return tabShell(ctx, "atividades", `<div class="empty2"><div class="c">!</div><b>Nenhuma atividade</b><div style="color:#666">Você não possui atividades concluídas</div></div>`, { tabs, flush: true });
      const list = ctx.state === "vazio"
        ? `<div class="empty2"><div class="c">!</div><b>Nenhuma atividade</b><div style="color:#666">Você não possui atividades pendentes</div></div>`
        : `<div class="lc" style="margin:16px">${[...M.pendingTagLots.map((l) => [l.name, `${l.count} etiquetas`, "atividadeLote"]), ...M.pendingPosterLots.map((l) => [l.name, `${l.count} cartazes`, "loteCartazes"])]
            .map(([t, d, go]) => `<button class="r" data-go="${go}"><span class="tile2 soft">${ic("description")}</span><span class="m"><span class="t1" style="font-size:15px">${t}</span><br><span class="t2">${d}</span></span>${ic("chevron_right", "color:#999")}</button>`).join("")}</div>`;
      return tabShell(ctx, "atividades", list, { tabs, flush: true });
    },
  });

  add({
    id: "cartazes", group: "Início", title: "Cartazes", cls: "v2.pricefy.ui.features.poster.PosterHomeFragment · aba Cartazes", ref: "assets/v2-atual/real/cartazes.jpg",
    states: ["abasDiretas", "conteudo"],
    notes: ["PosterHomeFragment abre direto nas abas Avulsos/Lotes quando capabilities.shouldOpenPosterTabsDirectly (caso do usuário de teste no ambiente demo); senão mostra os cards Gerenciar."],
    render: (ctx) => ctx.state === "abasDiretas" ? S.find((x) => x.id === "cartazesAvulsos").render({ ...ctx, state: "vazio" }) : tabShell(ctx, "cartazes", `<div class="h1">Gerenciar</div><div class="h2">Cartazes já criados</div>
      <div class="cards">
        <button class="mc" data-go="cartazesAvulsos"><span class="n">${M.loosePostersCount}</span><span class="tile2">${ic("request_quote")}</span><span class="l">Avulsos</span><span class="d">Lista de todos os cartazes avulsos criados</span></button>
        <button class="mc" data-go="cartazesLotes"><span class="n">${M.posterLotsCount}</span><span class="tile2">${ic("print")}</span><span class="l">Lotes</span><span class="d">Lista de todos os lotes de cartazes criados</span></button>
      </div>`, { fab: ["Novo cartaz", "add", "leitorCartaz"] }),
  });

  // Abas Avulsos / Lotes (PosterTabsComponentFragment), dentro do menu
  const posterTabs = (on) => `<div class="tabs3"><button class="${on === "a" ? "on" : ""}" data-go="cartazesAvulsos">Avulsos</button><button class="${on === "l" ? "on" : ""}" data-go="cartazesLotes">Lotes</button></div>`;
  add({
    id: "cartazesAvulsos", group: "Cartazes", title: "Cartazes · Avulsos", states: ["conteudo", "vazio"], ref: "assets/v2-atual/cartazes-lotes.png",
    cls: "v2.pricefy.ui.features.poster.avulsos.PosterAvulsosListFragment (fragment_poster_avulsos_list.xml)",
    render: (ctx) => tabShell(ctx, "cartazes", ctx.state === "vazio"
      ? `<div class="empty2"><span class="icon" style="font-size:56px;color:#444">request_quote</span><b>Nenhum cartaz criado</b><div style="color:#555">Crie novos cartazes e<br>divulgue melhor os seus produtos.</div></div>`
      : `<div class="lc" style="margin:12px">${M.loosePosters.map((p) => `<button class="r" data-go="cartazVisualizar"><span class="tile2 soft">${ic("request_quote")}</span><span class="m"><span class="t1">${p.product}</span><br><span class="t2">${p.theme} · ${p.format} · ${p.time}</span></span><span style="color:#035E57;font:500 13px Roboto">R$ ${p.price}</span></button>`).join("")}</div>`,
      { tabs: posterTabs("a"), flush: true, fab: ["Novo cartaz", "add", "leitorCartaz"], actions: true }),
  });
  add({
    id: "cartazesLotes", group: "Cartazes", title: "Cartazes · Lotes", states: ["conteudo", "vazio"],
    cls: "v2.pricefy.ui.features.poster.lots.PosterLotsFragment (fragment_poster_lots.xml · PriceChangeHistoryCard)",
    render: (ctx) => tabShell(ctx, "cartazes", ctx.state === "vazio"
      ? `<div class="empty2"><div class="c">!</div><b>Nenhum lote de cartaz pendente</b><div style="color:#666">Você não possui lotes de cartazes pendentes.</div></div>`
      : `<div style="padding:12px;display:flex;flex-direction:column;gap:8px">${M.pendingPosterLots.map((l) => `<button class="hist2" data-go="loteCartazes"><span class="tile2">${ic("print")}</span><span class="m"><b>${l.name.split(" - ")[1]}</b><small>${l.name.split(" - ")[2]} · ${l.name.split(" - ").pop()}</small><small>${l.count} cartazes</small></span><span class="dt">${l.date}</span></button>`).join("")}</div>`,
      { tabs: posterTabs("l"), flush: true }),
  });

  // Telas herdadas do v1 (mesmas Activities, abertas pelo v2 atual)
  ["buscaCartaz", "cartazDinamica", "cartazCampos", "cartazFormato", "cartazFundo", "cartazVisualizar", "imprimirFormato", "configImpressao", "loteCartazes", "loteFormato", "loteImprimir"].forEach((id) => {
    const v = () => window.REG.v1.find((x) => x.id === id);
    add({ id, group: "Cartazes (herdadas do v1)", title: v().title, states: v().states, notes: v().notes, cls: v().cls + " — herdada do v1", render: (ctx) => v().render(ctx) });
  });

  add({
    id: "etiquetas", group: "Início", title: "Etiquetas", cls: "v2.pricefy.ui.features.tags · aba Etiquetas", ref: "assets/v2-atual/real/etiquetas.jpg",
    render: (ctx) => tabShell(ctx, "etiquetas", `<div class="h1">Gerenciar</div><div class="h2">Sinalizações já criadas</div>
      <div class="cards">
        <button class="mc" data-go="etiquetasAvulsas"><span class="n">${M.looseTagsCount}</span><span class="tile2">${ic("sell")}</span><span class="l">Avulsas</span><span class="d">Lista de todas as etiquetas criadas</span></button>
        <button class="mc" data-go="etiquetasLotes"><span class="n">${M.tagLotsCount}</span><span class="tile2">${ic("sell")}</span><span class="l">Lotes</span><span class="d">Lista de todos os lotes criados</span></button>
      </div>
      <div class="lc"><button class="r" data-go="auditoria"><span class="tile2 plain">${ic("sell")}</span><span class="m"><span class="t1">Auditoria de etiquetas</span><br><span class="t2">Valide o preço das etiquetas</span></span>${ic("chevron_right", "color:#999")}</button></div>
      <div class="sect">Térmica</div>
      <div class="lc"><button class="r" data-go="buscarImpressoras"><span class="tile2 plain">${ic("print")}</span><span class="m"><span class="t1">Impressora portátil</span><br><span class="t2">${ctx.printer === "ok" ? "ZQ520 conectada" : "Não conectada"}</span></span><span class="cfg">Configurar</span>${ic("chevron_right", "color:#035E57")}</button></div>
      <div class="lc">
        <button class="r" data-go="termicas"><span class="tile2 plain">${ic("print")}</span><span class="m"><span class="t1">Criar etiqueta térmica</span><br><span class="t2">Crie e imprima na hora</span></span>${ic("chevron_right", "color:#999")}</button>
        <button class="r" data-go="auditoriaTermica"><span class="tile2 plain">${ic("sell")}</span><span class="m"><span class="t1">Auditoria de etiquetas térmica</span><br><span class="t2">Valide o preço e imprima na hora</span></span>${ic("chevron_right", "color:#999")}</button>
      </div>`, { fab: ["Nova etiqueta", "add", "novaEtiqueta"] }),
  });

  add({
    id: "esl", group: "Início", title: "Etiquetas eletrônicas", cls: "MenuActivity · aba Etiquetas eletrônicas", ref: "assets/v2-atual/real/esl.jpg",
    render: (ctx) => tabShell(ctx, "esl", `<div class="h1">Ações rápidas</div><div class="h2">Operações mais usadas na associação</div>
      <div class="cards"><button class="mc" data-go="leitorEslDesassociar" style="display:block"><span class="tile2" style="background:#F8D1D5;color:#D43D4C;display:grid">${ic("link_off")}</span><span class="l" style="display:block">Desassociar</span><span class="d" style="display:block">Desassocie as etiquetas dos produtos</span></button></div>
      <div class="sect">Mais</div>
      <div class="lc">
        <button class="r" data-go="eslDashboard"><span class="tile2">${ic("bar_chart")}</span><span class="m"><span class="t1">Dashboard</span><br><span class="t2">Resumo dos dados em tempo real</span></span>${ic("chevron_right", "color:#999")}</button>
        <button class="r" data-go="eslAssociarErros"><span class="tile2 red">${ic("warning")}</span><span class="m"><span class="t1">Erros</span><br><span class="t2">Histórico de falhas e associações</span></span>${ic("chevron_right", "color:#999")}</button>
      </div>`, { fab: ["Associar", "add", "eslAssociar"] }),
  });

  add({
    id: "mais", group: "Início", title: "Mais (outras opções)", cls: "v2.pricefy.ui.components.moreOptions (bottom sheet)", ref: "assets/v2-atual/real/mais.jpg",
    render: (ctx) => {
      const from = ctx.from && ctx.from !== "mais" ? ctx.from : "esl";
      const base = S.find((s) => s.id === from) || S.find((s) => s.id === "esl");
      const items = [["request_quote", "Cartazes", "cartazes"], ["sell", "Etiquetas", "etiquetas"], ["tablet_android", "Etiq. Eletrônicas", "esl"], ["history", "Histórico", "historico"], ["download", "Rebaixas", "rebaixas"], ["menu", "Facing", "facing"], ["help_outline", "Ajuda", "ajuda"]];
      return base.render(ctx).replace(/<\/div>$/, `<div class="scrim" data-go="back"></div><div class="sheet2"><div class="hd"></div><div class="lst2">
        ${items.map(([i, t, go]) => `<button data-go="${go}">${ic(i)}<span class="m">${t}</span>${ic("chevron_right", "color:#777")}</button>`).join("")}</div></div></div>`);
    },
  });

  add({
    id: "perfil", group: "Início", title: "Perfil", cls: "v2.pricefy.ui.activities.ProfileActivity", ref: "assets/v2-atual/real/perfil.jpg",
    render: () => `<div class="v2a"><div class="hdr back"><button data-go="back">${ic("arrow_back", "font-size:28px")}</button><span class="t">Perfil</span></div>
      <div class="body flush" style="background:#fff"><div class="pf">
        <div class="av">${ic("broken_image")}</div>
        <div class="nm">${M.user.email}</div><div class="em">${M.user.email}</div>
        <div class="box"><div class="m"><small>Loja</small><b>${M.currentStore.name}</b></div><button data-go="loja">Trocar</button></div>
        <div class="box"><div class="m"><small>Bandeira</small><b>${M.flag} (não utilizar)</b></div></div>
        <button class="pill-btn ghost" data-go="login">Sair da conta</button>
      </div></div></div>`,
  });

  /* ---------- Telas redesenhadas a partir das capturas reais (emulador, 21/12/2026, ambiente demo) ---------- */
  const R = (id) => `assets/v2-atual/real/${id}.jpg`;
  // barra superior: mint (padrão do app), clara (telas novas do v2), teal (herdadas do v1) e escura (impressoras)
  const tb = (title, o = {}) => `<div class="tbA ${o.tone || "mint"}"><button data-go="${o.back || "back"}" aria-label="Voltar">${ic("arrow_back")}</button>
    <div class="m"><div class="t">${title}</div>${o.sub ? `<div class="s">${o.sub}</div>` : ""}</div>${o.right || ""}</div>`;
  const page = (top, body, o = {}) => `<div class="v2a"><div class="pg">${top}<div class="pb ${o.cls || ""}">${body}</div>${o.foot || ""}${o.overlay || ""}</div></div>`;
  const chev = ic("chevron_right", "color:#9A9A9A");

  // Etiquetas → Avulsas / Lotes (PrintedTagsTabsActivity)
  const tagTabs = (on) => `<div class="tabsW"><button class="${on === "a" ? "on" : ""}" data-go="etiquetasAvulsas">Avulsas</button><button class="${on === "l" ? "on" : ""}" data-go="etiquetasLotes">Lotes</button></div>`;
  add({
    id: "etiquetasAvulsas", group: "Etiquetas", title: "Etiquetas · Avulsas", states: ["vazio", "conteudo"], ref: R("etiquetasAvulsas"),
    cls: "v2.pricefy.ui.features.tags.PrintedTagsTabsActivity · aba Avulsas",
    notes: ["Bug do v2 atual reproduzido: a aba Avulsas vazia mostra o texto de lotes (\"Nenhum lote de etiquetas\")."],
    render: (ctx) => page(tb("Etiquetas", { tone: "light" }) + tagTabs("a"), ctx.state === "vazio"
      ? `<div class="empty2"><b>Nenhum lote de etiquetas</b><div style="color:#555;font-size:14px">Quando houver lotes pendentes, eles aparecerão aqui.</div></div>`
      : `<div class="lotA">${M.looseTags ? "" : ""}${[["ARROZ TIO JOÃO TIPO 1 5KG", "7896006716112", "24,90"], ["FEIJÃO CARIOCA KICALDO 1KG", "7896116900029", "8,49"], ["CAFÉ PILÃO TRADICIONAL 500G", "7896089011983", "18,90"]]
          .map(([n, e, p]) => `<button class="cardA" data-go="etiqueta"><div class="m"><b>${n}</b><div class="d">${e} · R$ ${p}</div></div>${chev}</button>`).join("")}</div>`,
      { cls: "flush", overlay: `<button class="efab" style="bottom:20px" data-go="novaEtiqueta">${ic("add")}Nova etiqueta</button>` }),
  });
  add({
    id: "etiquetasLotes", group: "Etiquetas", title: "Etiquetas · Lotes", states: ["conteudo", "vazio"], ref: R("etiquetasLotes"),
    cls: "v2.pricefy.ui.features.tags.PrintedTagsTabsActivity · aba Lotes",
    render: (ctx) => page(tb("Etiquetas", { tone: "light" }) + tagTabs("l"), ctx.state === "vazio"
      ? `<div class="empty2"><b>Nenhum lote de etiquetas</b><div style="color:#555;font-size:14px">Quando houver lotes pendentes, eles aparecerão aqui.</div></div>`
      : `<div class="lotA">${[["04/04", "04/04 a 04/04", M.pendingTagLots[0]], ["20/02", "20/02 a 20/02", M.pendingTagLots[1]]].map(([d, r, l]) =>
          `<button class="cardA" data-go="loteEtiquetas"><div class="m"><div class="dt"><span class="chipA">${d}</span>${r}</div><b class="n">${l.name.replace(/ (\d\d:\d\d:\d\d)/, "<br>$1")}</b><div class="d">${l.count} etiquetas</div></div>${chev}</button>`).join("")}</div>`, { cls: "flush" }),
  });

  // Lote de etiquetas (PrintTagsLotActivity, visual herdado do v1)
  add({
    id: "loteEtiquetas", group: "Etiquetas", title: "Lote de etiquetas", ref: R("etiquetaLote"), cls: "view/menus/printLot/PrintTagsLotActivity (visual do v1)",
    render: () => page(tb("Etiquetas - Alteração Preços -", { tone: "teal", sub: "04 de abr." }), `
      ${[["1", "Número de Páginas"], ["3", "Quantidade de Etiquetas"], ["3", "Quantidade de Produtos"]].map(([n, l]) => `<div class="bigA"><span>${n}</span><small>${l}</small></div>`).join("")}
      <div class="lblA">CONFIGURAÇÃO DA PÁGINA</div><button class="ddA" data-toast="Lista de opções aberta">A4V${ic("arrow_drop_down")}</button>
      <div class="lblA">IMPRESSORAS DISPONÍVEIS</div><button class="ddA" data-toast="Lista de opções aberta">Teste${ic("arrow_drop_down")}</button>`,
      { cls: "padA", foot: `<div class="footA"><button class="sqBtn" data-go="loteEtiquetasConfirmacao" data-toast="Enviado para impressão">ENVIAR PARA IMPRESSÃO</button><div class="acc">Você está acessando: ${M.stores[0].name}</div><div class="navTeal"></div></div>` }),
  });

  // Nova etiqueta e etiqueta térmica (NewTagActivity / TermicTagTypeActivity)
  const tipo = (id, title, cls, opts) => add({ id, group: "Etiquetas", title, ref: R(id), cls,
    render: () => page(tb("Nova Etiqueta"), `<div class="lblB">SELECIONE O TIPO</div>${opts.map((o) => `<button class="optA" data-go="leitorEtiqueta" data-toast="Tipo: ${o}"><b>${o}</b>${chev}</button>`).join("")}`, { cls: "padA" }) });
  tipo("novaEtiqueta", "Nova etiqueta · tipo", "view/menus/tags/NewTagActivity", ["Pequena", "Media", "Grande"]);
  tipo("termicas", "Etiqueta térmica · tipo", "TermicTagTypeActivity", ["Pequena", "Grande"]);

  // Auditorias (CommonAuditActivity / TermicAuditActivity): carga de preços e início
  const audit = (id, title, cls) => add({ id, group: "Auditoria", title, ref: R(id), cls, states: ["conteudo", "carregando"],
    render: (ctx) => {
      const load = ctx.state === "carregando";
      return page(tb(title, { tone: "teal" }), `<div class="audA">${load ? `<div class="spin"></div>` : `<span class="okc">${ic("check")}</span>`}
        <h2>Iniciar auditoria</h2><p>${load ? "Aguarde enquanto carregamos os produtos no seu dispositivo" : "Auditoria pronta para começar"}</p><p>${load ? "Realizando carga de preços<br>0%" : "100%"}</p></div>`,
        { foot: `<div class="footA"><button class="sqBtn ${load ? "dis" : "soft"}" data-go="leitorAuditoria">INICIAR AUDITORIA</button></div>` });
    } });
  audit("auditoria", "Auditoria de Preços", "v2/pricefy/ui/features/audit/CommonAuditActivity");
  audit("auditoriaTermica", "Auditoria de Preços Térmica", "v2/pricefy/ui/features/audit/TermicAuditActivity");

  // Buscar nova impressora (SearchPrintersActivity) — "Configurar" na aba Etiquetas
  add({
    id: "buscarImpressoras", group: "Impressão", title: "Buscar nova impressora", ref: R("impressoras"), states: ["conteudo", "verificandoBluetooth"],
    cls: "view/menus/priceAudit/termic/SearchPrintersActivity",
    render: (ctx) => page(tb("Buscar nova impressora", { tone: "dark" }), ctx.state === "verificandoBluetooth" ? "" :
      `<div class="lstP">${[["ZQ520", "AC:3F:A4:12:9B:01"], ["ZQ220", "AC:3F:A4:55:10:7C"]].map(([n, m]) => `<button class="r" data-toast="Conectando ${n}…">${ic("print")}<span class="m"><b>${n}</b><small>${m}</small></span></button>`).join("")}</div>`,
      { overlay: ctx.state === "verificandoBluetooth" ? `<div class="scrim"></div><div class="ldA"><span class="spin sm"></span>Verificando se o seu bluetooth está ligado</div>` : "" }),
  });
  add({ id: "impressoras", group: "Impressão", title: "Conectar Impressora Portátil", cls: "priceAudit/termic/MobilePrintersConnectActivity (herdada do v1)",
    render: (ctx) => window.REG.v1.find((s) => s.id === "impressoras").render(ctx) });

  // ESL
  add({
    id: "eslModo", group: "Etiquetas eletrônicas", title: "Associar · modo", ref: R("eslAssociarEscolha"), cls: "view/menus/associateEletronicTags/ChooseAssociationModeActivity",
    render: () => page(tb("Associar", { tone: "light" }), [["photo_camera", "Câmera", "Associe as etiquetas com os produtos desejados utilizando a câmera.", "leitorEslProduto"], ["search", "Busca", "Associe as etiquetas com os produtos desejados utilizando o campo de busca.", "eslBuscaProduto"]]
      .map(([i, t, d, go]) => `<button class="modeA" data-go="${go}">${ic(i, "font-size:30px;color:#444")}<b>${t}</b><span>${d}</span></button>`).join(""), { cls: "padA" }),
  });
  add({
    id: "eslBuscaProduto", group: "Etiquetas eletrônicas", title: "Associar · busca", ref: R("eslBuscaProduto"), states: ["vazio", "conteudo"], cls: "view/menus/associateEletronicTags/ProductSearchForAssociationActivity",
    render: (ctx) => page(`<div class="tbA light"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><input class="srch" placeholder="Descrição, código do produto ou GTIN" aria-label="Buscar"></div>`,
      `<div class="lblC">Pesquisa um produto ou familia</div>${ctx.state === "conteudo" ? `<div class="lstP">${[["ARROZ TIO JOÃO TIPO 1 5KG", "7896006716112"], ["FEIJÃO CARIOCA KICALDO 1KG", "7896116900029"]].map(([n, e]) => `<button class="r" data-go="leitorEslProduto">${ic("inventory_2")}<span class="m"><b>${n}</b><small>${e}</small></span></button>`).join("")}</div>` : ""}`),
  });
  add({
    id: "eslDashboard", group: "Etiquetas eletrônicas", title: "Dashboard", ref: R("eslDashboard"), cls: "view/menus/associateEletronicTags/statistic/DashboardStatisticActivity",
    render: () => {
      const dot = (c, t) => `<div class="dotA"><i style="background:${c}"></i>${t}</div>`;
      return page(tb("Dashboard", { tone: "light" }), `
        <div class="dashA"><h3>Etiquetas</h3><div class="big">0</div>${dot("#0B877D", "0 Associadas")}${dot("#F39C12", "0 Não associadas")}</div>
        <div class="dashA"><h3>Status</h3><br>${dot("#0B877D", "0% atualizada")}${dot("#F39C12", "0% processando")}${dot("#E74C3C", "0% erro")}</div>
        <div class="dashA"><h3>Produtos</h3><br>${dot("#0B877D", "0 Cadastrados")}${dot("#F39C12", "0 Associados")}</div>
        <div class="dashA gw"><h4>Gateway</h4><div class="g3"><span>Total<br>0</span><span>Online<br>0</span><span>Offline<br>0</span></div></div>
        <div class="acc" style="text-align:center;padding:10px">Você está acessando: ${M.stores[0].name}</div>`, { cls: "padA" });
    },
  });
  add({
    id: "eslHistorico", group: "Etiquetas eletrônicas", title: "Histórico (erros)", ref: R("eslAssociarErros"), states: ["vazio", "conteudo"], cls: "view/menus/associateEletronicTags/ErrorsActivity",
    render: (ctx) => page(tb("Histórico", { tone: "light" }), ctx.state === "vazio" ? `<div class="lblC" style="font-weight:500">0 ações</div>`
      : `<div class="lblC" style="font-weight:500">2 ações</div><div class="lotA">${[["Associação", "ARROZ TIO JOÃO TIPO 1 5KG", "Etiqueta 0A3F99 não encontrada no gateway"], ["Desassociação", "CAFÉ PILÃO 500G", "Tempo esgotado"]]
          .map(([t, p, e]) => `<div class="cardA"><div class="m"><b>${t}</b><div class="d">${p}</div><div class="d" style="color:#C62828">${e}</div></div></div>`).join("")}</div>`),
  });

  // Leitor de código (MLKitScannerActivity): cartaz, produto ESL e desassociação em massa
  const scanner = (o = {}) => `<div class="v2a"><div class="scA">
    <div class="top"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button>${o.search === false ? "" : `<button data-toast="Digitar código" aria-label="Buscar">${ic("search")}</button>`}<button data-toast="Lanterna" aria-label="Lanterna">${ic("flashlight_on")}</button>${o.search === false ? "" : `<button data-toast="Galeria" aria-label="Galeria">${ic("add_photo_alternate")}</button>`}</div>
    ${o.hint === false ? "" : `<div class="hint">Aponte a câmera para o código de barras</div>`}
    <div class="zm" style="${o.panel ? "bottom:auto;top:58%" : ""}"><button class="on" data-toast="Zoom 1x">1x</button><button data-toast="Zoom 2x">2</button><button data-toast="Zoom 3x">3</button></div>
    ${o.panel || ""}</div></div>`;
  add({ id: "leitorCartaz", group: "Cartazes", title: "Leitor de código (cartaz)", ref: R("leitorCartaz"), cls: "util/mlKit/MLKitScannerActivity (Novo cartaz)",
    notes: ["No emulador (Android 37) a câmera fecha o app: NullPointerException em MLKitScannerActivity.bindPreviewUseCase (Dynamic range profile 8192)."],
    render: () => scanner() });
  add({ id: "leitorEslProduto", group: "Etiquetas eletrônicas", title: "Associar · câmera", cls: "util/mlKit/MLKitScannerActivity (associação)", render: () => scanner() });
  add({ id: "leitorEslDesassociar", group: "Etiquetas eletrônicas", title: "Desassociar (câmera)", ref: R("eslDesassociar"), cls: "util/mlKit/MLKitScannerActivity (desassociação em massa)",
    render: () => scanner({ search: false, hint: false, panel: `<div class="pnl"><div class="warn">${ic("warning", "color:#E6A100")}Desassocie em massa sem fechar a câmera: repita o passo abaixo.</div>
      <div class="h">Desassociar</div><div class="card">${ic("sell")}<b>Etiqueta</b><small>Escaneie o código da etiqueta</small></div></div>` }) });

  // Mais → Histórico, Rebaixas, Facing, Ajuda (fragments dentro do MenuActivity: barra de topo e navegação continuam)
  add({ id: "historico", group: "Mais", title: "Histórico", ref: R("historico"), cls: "v2/pricefy/ui/fragments/PrintHistoryMainFragment",
    render: (ctx) => tabShell(ctx, "", `<div class="empty2">${ic("print", "font-size:52px;color:#444")}<div style="font-size:16px;color:#333">Não há impressões</div></div>`,
      { tabs: `<div class="tabsW"><button class="on">Lotes</button><button>Avulsos</button></div>`, flush: true }) });
  add({ id: "rebaixas", group: "Mais", title: "Rebaixas", ref: R("rebaixas"), cls: "v2/pricefy/ui/fragments/RequestDemoteFragment",
    render: (ctx) => tabShell(ctx, "", `<div class="empty2">${ic("select_all", "font-size:84px;color:#14A08F")}<b style="color:#0B877D">Nenhuma Solicitação</b></div>`,
      { flush: true, overlay: `<button class="sqFab" data-go="leitorRebaixa" aria-label="Nova solicitação">${ic("add")}</button>` }) });
  add({ id: "facing", group: "Mais", title: "Facing", ref: R("facing"), cls: "v2/pricefy/ui/fragments/FacingFragment",
    render: (ctx) => tabShell(ctx, "", `<div class="fcA"><div class="sb"><input placeholder="Pesquise por código ou ean" aria-label="Pesquisar">${ic("search", "color:#fff")}</div>
      <div class="tip">${ic("north_west", "color:#7FCAC1;font-size:30px")}Pesquise por código ou ean</div>
      <button class="sqBtn soft" style="margin:auto 12px 12px" data-go="leitorFacing">${ic("barcode")}LER CÓDIGO DE BARRAS</button></div>`, { flush: true }) });
  add({ id: "ajuda", group: "Mais", title: "Ajuda", ref: R("ajuda"), cls: "v2/pricefy/ui/fragments (WebView da página de ajuda)",
    notes: ["Conteúdo é uma página web carregada do servidor; aqui aparece a captura real dessa página."],
    render: (ctx) => tabShell(ctx, "", `<img src="assets/v2-atual/real/ajuda-web.jpg" alt="Página de ajuda (web)" style="width:100%;display:block">`, { flush: true }) });

  window.REG = window.REG || {};
  window.REG.v2a = S;
  window.V2A_SHELL = { header, bnav, tabShell, page, tb, loginBody };
})();
