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
    ["esl", "Etiquetas eletrônicas", "tablet_android"],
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
    <div class="tf2 focus"><span class="lbl">E-mail</span>${ic("person")}<input value="${M.user.email}"></div>
    <div class="tf2">${ic("lock")}<input type="password" placeholder="Senha">${ic("visibility")}</div>
    <button class="pill-btn" data-go="loja">Entrar</button>
    <div class="vr">v${M.version.v2a}</div></div>${o.overlay || ""}</div>`;

  add({ id: "login", group: "Acesso", title: "Login", cls: "v2.pricefy.ui.activities.login.LoginActivity", ref: "assets/v2-atual/login.png", render: () => loginBody() });

  add({
    id: "ambiente", group: "Acesso", title: "Ambiente de acesso", cls: "v2.pricefy.ui.activities.login.SelectServerDialogFragment (diálogo, aberto pelo botão Ambiente do login)", ref: "assets/v2-atual/ambiente.png",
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
      <div class="ob-bar">${dots}<button id="obNext" class="ob-next" aria-label="Avançar" data-go="${next}" ${o.disabled ? "disabled" : ""}>${ic("arrow_forward", "color:#fff;font-size:26px")}</button></div></div></div>`;
  };
  const obStep = (id) => {
    const [img, t, d] = OB_STEPS[id];
    return { id, group: "Acesso", title: id === "onboarding" ? "Onboarding" : t, cls: id === "onboarding" ? "v2.pricefy.ui.activities.splash.OnboardingActivity (ViewPager2: 3 passos + termos)" : `v2.pricefy.ui.activities.splash.OnboardingStep${id.slice(-1)}Fragment`,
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
    id: "onboardingTermos", group: "Acesso", title: "Termos e condições de uso", cls: "v2.pricefy.ui.activities.splash.OnboardingTermsFragment",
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
    id: "atividades", group: "Início", title: "Atividades", states: ["conteudo", "vazio"], cls: "MenuActivity · aba Atividades", ref: "assets/v2-atual/atividades.png",
    render: (ctx) => {
      const tabs = `<div class="tabs2"><button class="on">Pendentes</button><button>Concluídas</button></div>`;
      const list = ctx.state === "vazio"
        ? `<div class="empty2"><div class="c">!</div><b>Nenhuma atividade</b><div style="color:#666">Você não possui atividades pendentes</div></div>`
        : `<div class="lc" style="margin:16px">${[...M.pendingTagLots.map((l) => [l.name, `${l.count} etiquetas`, "atividadeLote"]), ...M.pendingPosterLots.map((l) => [l.name, `${l.count} cartazes`, "loteCartazes"])]
            .map(([t, d, go]) => `<button class="r" data-go="${go}"><span class="tile2 soft">${ic("description")}</span><span class="m"><span class="t1" style="font-size:15px">${t}</span><br><span class="t2">${d}</span></span>${ic("chevron_right", "color:#999")}</button>`).join("")}</div>`;
      return tabShell(ctx, "atividades", list, { tabs, flush: true });
    },
  });

  add({
    id: "cartazes", group: "Início", title: "Cartazes", cls: "v2.pricefy.ui.features.poster · aba Cartazes", ref: "assets/v2-atual/cartazes.png",
    render: (ctx) => tabShell(ctx, "cartazes", `<div class="h1">Gerenciar</div><div class="h2">Cartazes já criados</div>
      <div class="cards">
        <button class="mc" data-go="cartazesAvulsos"><span class="n">${M.loosePostersCount}</span><span class="tile2">${ic("request_quote")}</span><span class="l">Avulsos</span><span class="d">Lista de todos os cartazes avulsos criados</span></button>
        <button class="mc" data-go="cartazesLotes"><span class="n">${M.posterLotsCount}</span><span class="tile2">${ic("print")}</span><span class="l">Lotes</span><span class="d">Lista de todos os lotes de cartazes criados</span></button>
      </div>`, { fab: ["Novo Cartaz", "add", "leitorCartaz"] }),
  });

  // Abas Avulsos / Lotes (PosterTabsComponentFragment), dentro do menu
  const posterTabs = (on) => `<div class="tabs3"><button class="${on === "a" ? "on" : ""}" data-go="cartazesAvulsos">Avulsos</button><button class="${on === "l" ? "on" : ""}" data-go="cartazesLotes">Lotes</button></div>`;
  add({
    id: "cartazesAvulsos", group: "Cartazes", title: "Cartazes · Avulsos", states: ["conteudo", "vazio"], ref: "assets/v2-atual/cartazes-lotes.png",
    cls: "v2.pricefy.ui.features.poster.avulsos.PosterAvulsosListFragment (fragment_poster_avulsos_list.xml)",
    render: (ctx) => tabShell(ctx, "cartazes", ctx.state === "vazio"
      ? `<div class="empty2"><span class="icon" style="font-size:56px;color:#444">request_quote</span><b>Nenhum cartaz criado</b><div style="color:#555">Crie novos cartazes e<br>divulgue melhor os seus produtos.</div></div>`
      : `<div class="lc" style="margin:12px">${M.loosePosters.map((p) => `<button class="r" data-go="cartazVisualizar"><span class="tile2 soft">${ic("request_quote")}</span><span class="m"><span class="t1">${p.product}</span><br><span class="t2">${p.theme} · ${p.format} · ${p.time}</span></span><span style="color:#035E57;font:500 13px Roboto">R$ ${p.price}</span></button>`).join("")}</div>`,
      { tabs: posterTabs("a"), flush: true, fab: ["Novo Cartaz", "add", "leitorCartaz"], actions: true }),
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
  ["leitorCartaz", "buscaCartaz", "cartazDinamica", "cartazCampos", "cartazFormato", "cartazFundo", "cartazVisualizar", "imprimirFormato", "configImpressao", "loteCartazes", "loteFormato", "loteImprimir"].forEach((id) => {
    const v = () => window.REG.v1.find((x) => x.id === id);
    add({ id, group: "Cartazes (herdadas do v1)", title: v().title, states: v().states, notes: v().notes, cls: v().cls + " — herdada do v1", render: (ctx) => v().render(ctx) });
  });

  add({
    id: "etiquetas", group: "Início", title: "Etiquetas", cls: "v2.pricefy.ui.features.tags · aba Etiquetas", ref: "assets/v2-atual/etiquetas.png",
    render: (ctx) => tabShell(ctx, "etiquetas", `<div class="h1">Gerenciar</div><div class="h2">Sinalizações já criadas</div>
      <div class="cards">
        <button class="mc" data-go="etiquetasAvulsas"><span class="n">${M.looseTagsCount}</span><span class="tile2">${ic("sell")}</span><span class="l">Avulsas</span><span class="d">Lista de todas as etiquetas criadas</span></button>
        <button class="mc" data-go="etiquetasLotes"><span class="n">${M.tagLotsCount}</span><span class="tile2">${ic("sell")}</span><span class="l">Lotes</span><span class="d">Lista de todos os lotes criados</span></button>
      </div>
      <div class="lc"><button class="r" data-go="auditoria"><span class="tile2" style="border-radius:50%">${ic("sell")}</span><span class="m"><span class="t1">Auditoria de etiquetas</span><br><span class="t2">Valide o preço das etiquetas</span></span>${ic("chevron_right", "color:#999")}</button></div>
      <div class="sect">Térmica</div>
      <div class="lc"><button class="r" data-go="impressoras"><span class="tile2">${ic("print")}</span><span class="m"><span class="t1">Impressora portátil</span><br><span class="t2">${ctx.printer === "ok" ? "ZQ520 conectada" : "Não conectada"}</span></span><span class="cfg">Configurar</span>${ic("chevron_right", "color:#035E57")}</button></div>
      <div class="lc">
        <button class="r" data-go="termicas"><span class="tile2 soft">${ic("print")}</span><span class="m"><span class="t1">Criar etiqueta térmica</span><br><span class="t2">Crie e imprima na hora</span></span>${ic("chevron_right", "color:#999")}</button>
        <button class="r" data-go="auditoriaTermica"><span class="tile2 soft">${ic("sell")}</span><span class="m"><span class="t1">Auditoria de etiquetas térmica</span><br><span class="t2">Valide o preço e imprima na hora</span></span>${ic("chevron_right", "color:#999")}</button>
      </div>`, { fab: ["Nova etiqueta", "add", "novaEtiqueta"] }),
  });

  add({
    id: "esl", group: "Início", title: "Etiquetas eletrônicas", cls: "MenuActivity · aba Etiquetas eletrônicas", ref: "assets/v2-atual/esl.png",
    render: (ctx) => tabShell(ctx, "esl", `<div class="h1">Ações rápidas</div><div class="h2">Operações mais usadas na associação</div>
      <div class="cards"><button class="mc" data-go="leitorEslDesassociar" style="display:block"><span class="tile2" style="background:#F8D1D5;color:#D43D4C;display:grid">${ic("link_off")}</span><span class="l" style="display:block">Desassociar</span><span class="d" style="display:block">Desassocie as etiquetas dos produtos</span></button></div>
      <div class="sect">Mais</div>
      <div class="lc">
        <button class="r" data-go="eslDashboard"><span class="tile2">${ic("bar_chart")}</span><span class="m"><span class="t1">Dashboard</span><br><span class="t2">Resumo dos dados em tempo real</span></span>${ic("chevron_right", "color:#999")}</button>
        <button class="r" data-go="eslAssociarErros"><span class="tile2 red">${ic("warning")}</span><span class="m"><span class="t1">Erros</span><br><span class="t2">Histórico de falhas e associações</span></span>${ic("chevron_right", "color:#999")}</button>
      </div>`, { fab: ["Associar", "add", "eslAssociar"] }),
  });

  add({
    id: "mais", group: "Início", title: "Mais (outras opções)", cls: "v2.pricefy.ui.components.moreOptions (bottom sheet)", ref: "assets/v2-atual/mais.png",
    render: (ctx) => {
      const from = ctx.from && ctx.from !== "mais" ? ctx.from : "esl";
      const base = S.find((s) => s.id === from) || S.find((s) => s.id === "esl");
      const items = [["request_quote", "Cartazes", "cartazes"], ["sell", "Etiquetas", "etiquetas"], ["tablet_android", "Etiquetas eletrônicas", "esl"], ["history", "Histórico", "historico"], ["download", "Rebaixas", "rebaixas"], ["menu", "Facing", "facing"], ["bluetooth", "Conectividade", "impressoras"], ["help", "Ajuda", "ajuda"]];
      return base.render(ctx).replace(/<\/div>$/, `<div class="scrim" data-go="back"></div><div class="sheet2"><div class="hd"></div><div class="lst2">
        ${items.map(([i, t, go]) => `<button data-go="${go}">${ic(i)}<span class="m">${t}</span>${ic("chevron_right", "color:#777")}</button>`).join("")}</div></div></div>`);
    },
  });

  add({
    id: "perfil", group: "Início", title: "Perfil", cls: "v2.pricefy.ui.activities.ProfileActivity", ref: "assets/v2-atual/perfil.png",
    render: () => `<div class="v2a"><div class="hdr back"><button data-go="back">${ic("arrow_back", "font-size:28px")}</button><span class="t">Perfil</span></div>
      <div class="body flush" style="background:#fff"><div class="pf">
        <div class="av">${ic("broken_image")}</div>
        <div class="nm">${M.user.email}</div><div class="em">${M.user.email}</div>
        <div class="box"><div class="m"><small>Loja</small><b>${M.currentStore.name}</b></div><button data-go="loja">Trocar</button></div>
        <div class="box"><div class="m"><small>Bandeira</small><b>${M.flag} (não utilizar)</b></div></div>
        <button class="pill-btn ghost" data-go="login">Sair da conta</button>
      </div></div></div>`,
  });

  // Tela herdada do legado (mesma Activity do v1)
  add({
    id: "impressoras", group: "Impressão", title: "Conectar Impressora Portátil", cls: "priceAudit/termic/MobilePrintersConnectActivity (herdada do v1)",
    render: (ctx) => window.REG.v1.find((s) => s.id === "impressoras").render(ctx),
  });

  const LATER = { historico: "Histórico", rebaixas: "Rebaixas", facing: "Facing", ajuda: "Ajuda" };
  Object.entries(LATER).forEach(([id, t]) =>
    add({ id, group: "Mais", title: t, cls: `Mais → ${t}`, stub: true, render: () => `<div class="v2a"><div class="hdr back"><button data-go="back">${ic("arrow_back", "font-size:28px")}</button><span class="t">${t}</span></div><div class="body flush">${todo(`Mais → ${t}`)}</div></div>` })
  );

  window.REG = window.REG || {};
  window.REG.v2a = S;
  window.V2A_SHELL = { header, bnav };
})();
