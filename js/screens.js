/*
 * Shelf V2 — telas do protótipo.
 * Cada tela: id, grupo, título, estados suportados, referência do v1 e do v2 atual (captura ou classe),
 * e render(ctx) com o redesenho ("v2 novo").
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, metricCard, listItem, emptyState, offlineState, printerAction } = window.UI;
  const S = [];
  const add = (s) => S.push(s);
  const ALL = ["conteudo", "carregando", "vazio", "erro", "offline"];

  /* ===================== Acesso ===================== */

  add({
    id: "splash", group: "Acesso", title: "Abertura",
    states: ["conteudo", "atualizando"],
    v1: { cls: "view/login/SplashActivity" },
    v2atual: { cls: "v2.pricefy.ui.activities.splash.SplashActivity" },
    render: (ctx) => `<div class="app no-nav"><main class="main" style="display:grid;place-items:center;background:var(--primary-container)">
      <div class="col" style="align-items:center;gap:20px;text-align:center;padding:24px">
        ${UI.brandSymbol(ctx)}
        <div class="t-title-l" style="color:var(--on-primary-container)">${ctx.brandName}</div>
        ${ctx.state === "atualizando"
          ? `<div class="col" style="align-items:center;gap:8px;max-width:280px"><div class="t-title-s" style="color:var(--on-primary-container)">Atualizando seus dados</div>
             <div class="t-body-s" style="color:var(--on-primary-container)">Isso acontece uma vez só depois da atualização do app. Não feche o aplicativo.</div>
             <div style="width:220px;height:6px;border-radius:3px;background:var(--surface-container-lowest);overflow:hidden"><div style="width:62%;height:100%;background:var(--primary)"></div></div>
             <div class="t-body-s" style="color:var(--on-primary-container)">Cartazes e etiquetas · 62%</div></div>`
          : `<div class="spinner"></div>`}
      </div></main></div>`,
    notes: ["O estado \"Atualizando seus dados\" é a conversão única dos dados do app antigo (LegacyDataImporter)."],
  });

  // Login no modelo do v2 atual (aprovado pelo usuário), com o botão de ambiente do v2 novo
  const loginNovo = (ctx, overlay = "") => {
    const st = ctx.state, err = st === "erro", loading = st === "carregando";
    const banner = st === "sessaoExpirada"
      ? `<div class="notice info">${ic("lock_clock")}<div class="txt"><div class="t1">Sua sessão expirou</div><div class="t2">Por segurança, entre novamente para continuar de onde parou.</div></div></div>`
      : st === "offline"
      ? `<div class="notice error">${ic("wifi_off")}<div class="txt"><div class="t1">Sem internet</div><div class="t2">Conecte-se ao Wi-Fi ou aos dados móveis para entrar.</div></div></div>`
      : "";
    // Ambiente com login da empresa (ADFS/SAML): a página da empresa aparece no lugar do formulário
    if (/^adfs/.test(st)) {
      const page = st === "adfsCarregando"
        ? `<div class="progress-linear" style="border-radius:2px"></div><div class="col" style="gap:10px;padding:16px"><div class="sk line" style="width:50%"></div><div class="sk line" style="width:90%"></div><div class="sk line" style="width:90%"></div><div class="sk line" style="width:40%"></div></div>`
        : `<div class="col" style="gap:12px;padding:16px"><div class="t-title-m">Entrar na Empresa Exemplo</div>
            <div class="field"><div class="box">${ic("badge")}<input value="maria.souza" aria-label="Usuário da empresa"></div><label class="floating">Usuário da rede</label></div>
            <div class="field"><div class="box">${ic("lock")}<input type="password" value="exemplo" aria-label="Senha da empresa"></div><label class="floating">Senha</label></div>
            <button class="btn filled block" data-state="adfsCarregando" data-toast="Entrando com a conta da empresa">Entrar</button></div>`;
      const dlg = st === "adfsErro" ? `<div class="overlay center"><div class="dialog" role="alertdialog" aria-labelledby="adfsE">${ic("error", "hero")}<div class="h" id="adfsE">Não foi possível entrar</div>
          <div class="p">O login da empresa não foi concluído (token de autenticação inválido). Tente de novo; se continuar, fale com o administrador.</div>
          <div class="acts"><button class="btn text" data-go="problemasAcesso">Problemas ao acessar?</button><button class="btn filled" data-state="adfs">Tentar de novo</button></div></div></div>` : "";
      return `<div class="app no-nav"><main class="main ln">
        <div class="ln-ring" aria-hidden="true"></div>
        <div class="ln-wrap">
          <div class="ln-top"><button class="chip" data-go="ambiente" aria-label="Ambiente de acesso: empresa">${ic("dns", "s18")}empresa${ic("edit", "s18")}</button></div>
          <div class="ln-form">
            <h1 class="ln-title">Vamos<br>começar?</h1>
            <p class="ln-sub">Este ambiente usa o login da sua empresa. Entre com o usuário e a senha da rede.</p>
            <div class="card outlined" style="padding:0;overflow:hidden"><div class="row" style="padding:8px 12px;border-bottom:1px solid var(--outline-variant)">${ic("lock", "s18")}<span class="t-body-s muted">adfs.exemplo.com.br</span></div>${page}</div>
          </div>
          <div class="ln-ver">v4.0.0</div>
        </div>${dlg}${overlay}</main></div>`;
    }
    const extra = st === "semPermissao"
      ? `<div class="notice error">${ic("block")}<div class="txt"><div class="t1">Seu usuário não tem acesso ao app</div><div class="t2">Peça ao administrador a permissão de Atividades (MN-APP-ATIVIDADES) e entre de novo.</div></div></div>`
      : "";
    const snack = st === "atualizacao" ? `<div class="snackbar" role="status"><span class="grow">Uma atualização do app foi baixada.</span><button class="btn text" data-toast="Reiniciando para instalar a atualização" style="color:var(--inverse-primary)">Reiniciar</button></div>` : "";
    return `<div class="app no-nav"><main class="main ln">
      <div class="ln-ring" aria-hidden="true"></div>
      <div class="ln-wrap">
        <div class="ln-top"><button class="chip" data-go="ambiente" aria-label="Ambiente de acesso: demo">${ic("dns", "s18")}demo${ic("edit", "s18")}</button></div>
        <div class="ln-form">
          <h1 class="ln-title">Vamos<br>começar?</h1>
          <p class="ln-sub">Informe seu e-mail e senha para entrar. Se não conseguir acessar, verifique o ambiente.</p>
          ${banner}${extra}
          <div class="field pill ${err ? "error" : ""}"><div class="box">${ic("person")}<input value="maria.souza@exemplo.com.br" aria-label="E-mail" autocomplete="username"></div><label class="floating">E-mail</label></div>
          <div class="field pill ${err ? "error" : ""}"><div class="box">${ic("lock")}<input type="password" value="12345678" aria-label="Senha" autocomplete="current-password">${ic("visibility")}</div><label class="floating">Senha</label>
            ${err ? `<div class="support">${ic("error", "s18")} E-mail ou senha incorretos. Confira e tente de novo.</div>` : ""}</div>
          <button class="btn filled lg block ln-go" data-go="loja" ${st === "offline" ? "disabled" : ""}>${loading ? `<span class="spinner" style="width:20px;height:20px;border-width:3px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>Entrando…` : "Entrar"}</button>
        </div>
        <div class="ln-ver">v4.0.0</div>
      </div>${snack}${overlay}</main></div>`;
  };

  add({
    id: "login", group: "Acesso", title: "Login",
    states: ["conteudo", "carregando", "erro", "offline", "sessaoExpirada", "semPermissao", "atualizacao", "adfs", "adfsCarregando", "adfsErro"],
    v1: { img: "assets/v1/login.png", cls: "view/login/LoginActivity" },
    v2atual: { img: "assets/v2-atual/login.png", cls: "v2.pricefy.ui.activities.login.LoginActivity" },
    render: (ctx) => loginNovo(ctx),
    notes: [
      "Mesma composição do login do v2 atual (\"Vamos começar?\", campos arredondados, Entrar e versão no rodapé), com os componentes do v2 novo.",
      "O botão de ambiente mostra o nome do ambiente em uso e abre o popup para digitar outro.",
      "Erro de senha aparece no próprio campo; sem internet, o botão fica desabilitado e o motivo aparece acima.",
      "Em tablet o formulário fica centralizado com largura máxima, sem esticar.",
      "Ambiente com login da empresa (ADFS): a página da empresa aparece no lugar do formulário, com o endereço visível; token inválido mostra o erro com Tentar de novo.",
      "Usuário sem a permissão de Atividades: o v2 atual não mostrava nada; o v2 novo explica o motivo.",
      "Atualização do app baixada em segundo plano: aviso com Reiniciar, como no v2 atual.",
    ],
  });

  add({
    id: "ambiente", group: "Acesso", title: "Ambiente de acesso",
    states: ["conteudo", "vazio", "erro"],
    v1: { img: "assets/v1/ambiente.png", cls: "SelectServerActivity" },
    v2atual: { img: "assets/v2-atual/ambiente.png", cls: "v2.pricefy.ui.activities.login.SelectServerDialogFragment" },
    render: (ctx) => {
      const err = ctx.state === "erro", empty = ctx.state === "vazio";
      const val = empty ? "" : err ? "lojateste" : "demo";
      return loginNovo({ ...ctx, state: "conteudo" }, `<div class="dlg-scrim" data-go="login" data-toast="Diálogo fechado"></div>
        <div class="dlg-n" role="dialog" aria-modal="true" aria-labelledby="ambT">
          <div class="dlg-head"><h2 id="ambT">Ambiente de acesso</h2><button class="icon-btn" data-go="login" aria-label="Fechar">${ic("close")}</button></div>
          <h3>O que é ambiente de acesso?</h3><p>O ambiente define qual servidor você irá acessar. Cada ambiente possui seus próprios dados e configurações.</p>
          <h3>Como obter essa informação?</h3><p>Fale com seu administrador ou contate o suporte.</p>
          <div class="field pill ${err ? "error" : ""}"><div class="box">${ic("dns")}<input id="ambN" value="${val}" data-enable="#ambOkN" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Nome do ambiente"></div><label class="floating">Digite o nome do ambiente</label>
            ${err ? `<div class="support">${ic("error", "s18")} Ambiente inválido. Confira o nome com o administrador.</div>` : ""}</div>
          <button id="ambOkN" class="btn filled lg block" ${empty ? "disabled" : ""} data-go="login" data-toast="Ambiente confirmado">Confirmar</button>
        </div>`);
    },
    notes: [
      "Popup como no v2 atual: explica o que é ambiente e onde conseguir o nome; o ambiente é sempre digitado, sem lista de sugestões.",
      "Confirmar só fica ativo com o campo preenchido; nome inválido mostra o erro no próprio campo e mantém o popup aberto.",
    ],
  });

  add({
    id: "loja", group: "Acesso", title: "Escolha de loja",
    states: ["conteudo", "carregando", "vazio", "erro", "offline"],
    v1: { cls: "view/StoreFooterActivity · seleção de loja após o login" },
    v2atual: { cls: "Perfil → Trocar loja" },
    render: (ctx) => {
      const stores = [
        ["01", "Loja 01", "Av. Paulista, 1000 · São Paulo"],
        ["02", "Doutor Silvio de Campos", "R. Dr. Silvio de Campos, 210 · Sorocaba"],
        ["07", "Centro", "R. XV de Novembro, 55 · Curitiba"],
        ["12", "Shopping Norte", "Av. Otaviano Alves de Lima, 4400"],
        ["18", "Atacado Leste", "Rod. Pres. Dutra, km 210"],
      ];
      const body = `<div class="content">
        <div class="search">${ic("search")}<input placeholder="Buscar por nome, código ou cidade"></div>
        ${sectionHead("Recentes")}
        <div class="list">${listItem({ tile: "storefront", tone: "", t1: "02 · Doutor Silvio de Campos", t2: "Última usada hoje", go: "atividades" })}</div>
        ${sectionHead("Todas as lojas", "5 lojas da bandeira Shelf")}
        <div class="list">${stores.map(([c, n, a]) => listItem({ tile: "store", tone: "neutral", t1: `${c} · ${n}`, t2: a, go: "atividades" })).join("")}</div>
      </div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Escolha a loja", subtitle: "Bandeira Shelf", back: "login" }),
        body: byState(ctx, body, { loading: "list", empty: emptyState({ icon: "store", title: "Nenhuma loja liberada", text: "Seu usuário ainda não tem acesso a lojas. Peça liberação ao administrador." }) }),
      });
    },
  });

  /* ===================== Início ===================== */

  add({
    id: "atividades", group: "Início", title: "Atividades",
    states: ALL,
    v1: { cls: "view/menus/dashboard/DashboardActivity (menu em grade)" },
    v2atual: { img: "assets/v2-atual/atividades.png", cls: "v2.pricefy.ui.activities.MenuActivity · aba Atividades" },
    render: (ctx) => {
      const items = [
        ["Rebaixa de preço", "12 produtos · Corredor 4", "Hoje, 18h", "overdue", "Atrasa em 2h", "trending_down", "secondary", "rebaixas"],
        ["Lote de cartazes \"Ofertas de fim de semana\"", "38 cartazes para imprimir", "Amanhã", "info", "Lote", "request_quote", "tertiary"],
        ["Comunicado: troca de gôndola", "Leia e confirme", "Sex., 20/12", "neutral", "Comunicado", "campaign", ""],
      ];
      const list = `<div class="list">${items.map(([t, d, when, st, stl, icon, tone, go]) =>
        listItem({ tile: icon, tone, t1: t, t2: d, t3: `<span class="row" style="gap:8px;margin-top:4px"><span class="status ${st}">${stl}</span>${when}</span>`, go: go || "" })).join("")}</div>`;
      // Sem abas aqui: a tela inicial é um resumo. Os dois cards abrem a lista completa já na aba certa.
      const body = `<div class="content">
          <div class="grid-2 wide-4">
            ${metricCard({ value: 4, label: "Pendentes", desc: "Nos últimos 5 dias", icon: "pending_actions", tone: "secondary", go: "atividadesLista" })}
            ${metricCard({ value: 2, label: "Concluídas", desc: "Nos últimos 5 dias", icon: "task_alt", tone: "", go: "atividadesLista", goState: "concluidas" })}
          </div>
          ${sectionHead("Para fazer", "Ordenadas por prazo")}
          ${list}
        </div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { kind: "home", title: "Atividades" }),
        nav: "atividades",
        body: byState(ctx, body, {
          offlineCached: true,
          empty: emptyState({ icon: "task_alt", title: "Tudo em dia", text: "Você não tem atividades pendentes. Quando a central enviar uma nova tarefa, ela aparece aqui." }),
        }),
      });
    },
    notes: [
      "Sem internet com dados já carregados: mostra a lista salva com a faixa de aviso no topo, em vez de trocar a tela inteira.",
      "Sem abas Pendentes/Concluídas na tela inicial: elas repetiam os dois cards e não filtravam nada. O card Pendentes abre a lista completa na aba Pendentes, e o card Concluídas abre na aba Concluídas.",
    ],
  });

  add({
    id: "cartazes", group: "Início", title: "Cartazes",
    states: ALL,
    v1: { img: "assets/v1/cartazes.png", cls: "view/menus/posterSeparate/PosterMainActivity" },
    v2atual: { img: "assets/v2-atual/cartazes.png", cls: "v2.pricefy.ui.features.poster (aba Cartazes)" },
    render: (ctx) => {
      const recent = [
        ["Arroz Tio João 5kg", "Oferta · A4 · R$ 24,90", "Hoje, 10:42"],
        ["Ofertas de fim de semana", "Lote · 38 cartazes", "Ontem"],
        ["Cerveja Heineken 350ml", "Leve 3 pague 2 · A5", "16/12"],
      ];
      const body = `<div class="content pad-fab">
        ${sectionHead("Gerenciar", "Cartazes já criados")}
        <div class="grid-2">
          ${metricCard({ value: 0, label: "Avulsos", desc: "Cartazes criados um a um", icon: "description", go: "" })}
          ${metricCard({ value: 3, label: "Lotes", desc: "Grupos para impressão", icon: "print", go: "" })}
        </div>
        ${sectionHead("Recentes", null, `<button class="btn text">Ver todos</button>`)}
        <div class="list">${recent.map(([t, d, w]) => listItem({ tile: "request_quote", tone: "secondary", t1: t, t2: d, t3: w, go: "" })).join("")}</div>
      </div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { kind: "home", title: "Cartazes", printer: true }),
        nav: "cartazes",
        body: byState(ctx, body, { offlineCached: true, empty: emptyState({ icon: "request_quote", title: "Nenhum cartaz ainda", text: "Crie o primeiro cartaz buscando um produto pelo nome ou pelo código de barras.", action: "Novo cartaz" }) }),
      });
    },
  });

  add({
    id: "etiquetas", group: "Início", title: "Etiquetas",
    states: [...ALL, "semImpressora", "erroLotes"],
    v1: { img: "assets/v1/etiquetas.png", cls: "view/menus/tags (SearchTagActivity e afins)" },
    v2atual: { img: "assets/v2-atual/etiquetas.png", cls: "v2.pricefy.ui.features.tags (aba Etiquetas)" },
    render: (ctx) => {
      const noPrinter = ctx.state === "semImpressora" || ctx.printer === "off";
      const c = { ...ctx, printer: ctx.state === "semImpressora" ? "off" : ctx.printer };
      const body = `<div class="content pad-fab">
        ${sectionHead("Gerenciar", "Etiquetas já criadas")}
        <div class="grid-2">
          ${metricCard({ value: 0, label: "Avulsas", desc: "Etiquetas criadas uma a uma", icon: "sell", go: "" })}
          ${metricCard({ value: ctx.state === "erroLotes" ? "—" : 2, label: "Lotes", desc: ctx.state === "erroLotes" ? "Não foi possível contar agora" : "Grupos para impressão", icon: "inventory_2", go: "" })}
        </div>
        ${ctx.state === "erroLotes" ? `<div class="notice">${ic("cloud_off")}<div class="txt"><div class="t1">Não foi possível carregar os lotes</div><div class="t2">O resto da tela funciona normalmente. Os lotes aparecem quando o servidor responder.</div><div class="act"><button class="btn text" data-state="conteudo" data-toast="Lotes carregados">${ic("refresh")}Tentar de novo</button></div></div></div>` : ""}
        <div class="list">${listItem({ tile: "fact_check", t1: "Auditoria de etiquetas", t2: "Confira se o preço da gôndola está certo", go: "" })}</div>
        ${sectionHead("Térmica", "Imprima na hora pela impressora portátil")}
        ${noPrinter ? `<div class="notice">${ic("print_disabled")}<div class="txt"><div class="t1">Nenhuma impressora conectada</div><div class="t2">Conecte uma impressora portátil para criar e auditar etiquetas térmicas.</div>
          <div class="act"><button class="btn filled" data-go="impressoras">${ic("bluetooth")}Conectar impressora</button></div></div></div>` : ""}
        <div class="list">
          ${listItem({ tile: "print", t1: "Criar etiqueta térmica", t2: "Leia o produto e imprima", go: noPrinter ? undefined : "" })}
          ${listItem({ tile: "price_check", t1: "Auditoria térmica", t2: "Valide o preço e imprima a correção", go: noPrinter ? undefined : "" })}
        </div>
      </div>`;
      return scaffold(c, {
        top: topBar(c, { kind: "home", title: "Etiquetas", printer: true }),
        nav: "etiquetas",
        body: ctx.state === "semImpressora" || ctx.state === "erroLotes" ? body : byState(ctx, body, { offlineCached: true, empty: emptyState({ icon: "sell", title: "Nenhuma etiqueta ainda", text: "Crie etiquetas avulsas ou monte um lote para imprimir de uma vez.", action: "Nova etiqueta" }) }),
      });
    },
    notes: [
      "\"Impressora portátil · Configurar\" (card solto no v2 atual) vira a ação fixa de impressora na barra do topo, igual em todas as telas que imprimem.",
      "Sem impressora, o aviso explica e oferece \"Conectar impressora\"; as ações térmicas ficam visíveis, mas não navegam.",
      "Falha só na contagem de lotes (bug P2 do v2 atual, que derrubava o app): o contador mostra \"—\", aparece um aviso discreto e o resto da tela continua funcionando.",
    ],
  });

  add({
    id: "esl", group: "Início", title: "Etiquetas eletrônicas",
    states: ALL,
    v1: { cls: "view/menus/associateEletronicTags/ChooseAssociationModeActivity" },
    v2atual: { img: "assets/v2-atual/esl.png", cls: "MenuActivity · aba Etiquetas eletrônicas" },
    render: (ctx) => {
      const body = `<div class="content pad-fab">
        <div class="grid-2 wide-4">
          ${metricCard({ value: "1.284", label: "Associadas", desc: "Etiquetas ativas na loja", icon: "link", tone: "" })}
          ${metricCard({ value: 7, label: "Pendentes", desc: "Aguardando o servidor", icon: "hourglass_top", tone: "secondary", go: "" })}
        </div>
        ${sectionHead("Ações rápidas", "As operações mais usadas")}
        <div class="grid-2">
          <button class="card" data-go=""><div class="tile">${ic("add_link")}</div><div class="t-title-m" style="margin-top:12px">Associar</div><div class="t-body-s muted">Produto ou família a uma etiqueta</div></button>
          <button class="card" data-go=""><div class="tile error">${ic("link_off")}</div><div class="t-title-m" style="margin-top:12px">Desassociar</div><div class="t-body-s muted">Remover etiqueta de um produto</div></button>
        </div>
        ${sectionHead("Acompanhar")}
        <div class="list">
          ${listItem({ tile: "bar_chart", t1: "Painel", t2: "Resumo em tempo real", go: "" })}
          ${listItem({ tile: "warning", tone: "error", t1: "Erros", t2: "Falhas de associação", trail: `<span class="status err">2</span>${ic("chevron_right")}`, go: "" })}
        </div>
      </div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { kind: "home", title: "Etiquetas eletrônicas" }),
        nav: "esl",
        body: byState(ctx, body, { offlineCached: true }),
      });
    },
    notes: ["Os nomes longos deixam de ser cortados na barra inferior (\"Etiquetas el…\"): a aba usa \"ESL\" e o título completo fica no topo."],
  });

  add({
    id: "mais", group: "Início", title: "Mais opções",
    states: ["conteudo"],
    v1: { cls: "DashboardActivity (grade de ícones)" },
    v2atual: { img: "assets/v2-atual/mais.png", cls: "v2.pricefy.ui.components.moreOptions" },
    render: (ctx) => {
      const g = (t, items) => `${sectionHead(t)}<div class="list">${items.map(([icon, t1, t2, go]) => listItem({ tile: icon, tone: "neutral", t1, t2, go: go || "" })).join("")}</div>`;
      const body = `<div class="content">
        ${g("Precificação", [["trending_down", "Rebaixas", "Registre produtos com preço rebaixado"], ["view_week", "Facing", "Configure frentes de gôndola"], ["restaurant", "Pratos", "Associe placas de restaurante"], ["thumb_up", "Positivação", "Fotos de execução na loja"], ["straighten", "Fitas", "Fitas de gôndola"]])}
        ${g("Consulta", [["search", "Consulta de produto", "Preço, estoque e histórico"], ["campaign", "Comunicados", "Avisos da central"], ["history", "Histórico", "O que foi impresso e enviado"]])}
        ${g("Configurações", [["print", "Impressoras", "Conexões Bluetooth e rede", "impressoras"], ["help", "Ajuda", "Perguntas frequentes"]])}
      </div>`;
      return scaffold(ctx, { top: topBar(ctx, { kind: "home", title: "Mais" }), nav: "mais", body });
    },
    notes: ["\"Conectividade\" passa a se chamar \"Impressoras\" e abre a mesma tela que a ação de impressora do topo."],
  });

  add({
    id: "perfil", group: "Início", title: "Perfil",
    states: ["conteudo"],
    v1: { cls: "ChangeFlagActivity / rodapé de loja" },
    v2atual: { img: "assets/v2-atual/perfil.png", cls: "v2.pricefy.ui.activities.ProfileActivity" },
    render: (ctx) => {
      const body = `<div class="content" style="max-width:640px">
        <div class="card" style="display:flex;gap:16px;align-items:center">
          <span class="avatar" style="width:56px;height:56px;font:var(--title-l)">MS</span>
          <div class="grow"><div class="t-title-m">Maria Souza</div><div class="muted">maria.souza@exemplo.com.br</div></div>
        </div>
        <div class="list">
          ${listItem({ icon: "storefront", t1: "Loja", t2: ctx.store, trail: "Trocar", accent: true, go: "loja" })}
          ${listItem({ icon: "flag", t1: "Bandeira", t2: "Shelf", trail: "Trocar", accent: true, go: "loja", toast: "Escolha a bandeira e a loja" })}
          ${listItem({ icon: "dns", t1: "Ambiente", t2: "demo" })}
        </div>
        <div class="list">
          ${listItem({ icon: "print", t1: "Impressoras", t2: "ZQ520 conectada", go: "impressoras" })}
          ${listItem({ icon: "language", t1: "Idioma", t2: "Português (Brasil)", go: "", toast: "Idioma: abre a escolha entre os 5 idiomas do app" })}
          ${listItem({ icon: "dark_mode", t1: "Tema", t2: ({ auto: "Automático", light: "Claro", dark: "Escuro" })[(window.localStorage && localStorage.getItem("protoTema")) || "auto"] || "Automático", action: "tema" })}
          ${listItem({ icon: "insights", t1: "Dados de uso", t2: "Ajude a melhorar o app", trail: `<span class="status ok">Ativo</span>` })}
        </div>
        <button class="btn danger lg block" data-go="login">${ic("logout")}Sair da conta</button>
        <div class="t-body-s muted" style="text-align:center">Versão 4.0.0</div>
      </div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Perfil", back: "atividades" }), body });
    },
  });

  /* ===================== Impressão ===================== */

  add({
    id: "impressoras", group: "Impressão", title: "Conexões de impressora",
    states: ["conteudo", "buscando", "semImpressora", "btDesligado", "semPermissao", "falha", "manual", "manualErro"],
    v1: { cls: "priceAudit/termic/MobilePrintersConnectActivity · SearchPrintersActivity · ManualPrinterConnectActivity" },
    v2atual: { cls: "As mesmas 3 telas do v1 + PrinterSelectorDialog" },
    render: (ctx) => {
      const st = ctx.state;
      const guided = {
        btDesligado: ["bluetooth_disabled", "O Bluetooth está desligado", "Ligue o Bluetooth para encontrar impressoras por perto.", "Ativar Bluetooth"],
        semPermissao: ["shield_lock", "Permita o acesso a dispositivos próximos", "O app precisa dessa permissão para encontrar e conectar impressoras.", "Permitir"],
        falha: ["error", "Não foi possível conectar à ZQ520", "Confira se a impressora está ligada e perto do aparelho.", "Tentar de novo"],
      }[st];
      const current = st === "conteudo"
        ? `<div class="card" style="display:flex;flex-direction:column;gap:12px">
            <div class="row"><span class="tile">${ic("print")}</span><div class="grow"><div class="t-title-m">Zebra ZQ520</div><div class="t-body-s muted">Bluetooth · AC:3F:A4:11:9C:02</div></div><span class="status ok">${ic("check_circle", "s18")}Pronta</span></div>
            <div class="row" style="flex-wrap:wrap"><button class="btn tonal">${ic("receipt")}Imprimir teste</button><button class="btn text">Desconectar</button></div>
          </div>`
        : guided
        ? `<div class="notice ${st === "falha" ? "error" : ""}">${ic(guided[0])}<div class="txt"><div class="t1">${guided[1]}</div><div class="t2">${guided[2]}</div><div class="act"><button class="btn filled">${guided[3]}</button>${st === "falha" ? `<button class="btn text">Ver diagnóstico</button>` : ""}</div></div></div>`
        : `<div class="notice info">${ic("print_disabled")}<div class="txt"><div class="t1">Nenhuma impressora conectada</div><div class="t2">Escolha uma impressora salva ou procure uma por perto.</div></div></div>`;
      const nearby = st === "btDesligado" || st === "semPermissao" ? "" : `
        ${sectionHead("Encontradas por perto", st === "buscando" ? "Procurando…" : "Ordenadas pelo sinal", `<button class="btn text">${ic("refresh")}Buscar</button>`)}
        ${st === "buscando" ? `<div class="progress-linear" style="border-radius:2px"></div>` : ""}
        <div class="list">
          ${listItem({ tile: "print", t1: "Zebra ZQ620", t2: "Zebra · sinal forte", trail: `${ic("signal_cellular_alt")}<button class="btn tonal">Conectar</button>` })}
          ${listItem({ tile: "print", tone: "neutral", t1: "Honeywell RP4", t2: "Rede · 192.168.0.42", trail: `<button class="btn outlined">Conectar</button>` })}
          ${st === "buscando" ? `<div class="list-item"><div class="sk line" style="width:60%"></div></div>` : ""}
        </div>`;
      const body = `<div class="content">
        <div class="panes">
          <div class="col" style="gap:16px">
            ${sectionHead("Impressora atual")}
            ${current}
            ${sectionHead("Salvas nesta loja")}
            <div class="list">
              ${listItem({ tile: "star", tone: "secondary", t1: "Zebra ZQ520", t2: "Padrão · usada hoje", trail: ic("more_vert") })}
              ${listItem({ tile: "print", tone: "neutral", t1: "Zebra ZQ310", t2: "Usada em 02/12", trail: ic("more_vert") })}
            </div>
            ${nearby}
            <button class="btn outlined block" data-state="manual">${ic("add")}Adicionar por endereço ou IP</button>
          </div>
          <div class="pane-detail">
            <div class="card filled col" style="gap:12px">
              <div class="t-title-m">Ajuda rápida</div>
              <div class="row"><span class="tile sm neutral">${ic("power_settings_new")}</span><div class="t-body-s">Ligue a impressora e deixe a tampa fechada.</div></div>
              <div class="row"><span class="tile sm neutral">${ic("bluetooth_searching")}</span><div class="t-body-s">Fique a até 3 metros dela durante a busca.</div></div>
              <div class="row"><span class="tile sm neutral">${ic("receipt_long")}</span><div class="t-body-s">Use "Imprimir teste" para conferir papel e alinhamento.</div></div>
            </div>
          </div>
        </div>
      </div>`;
      const me = st === "manualErro";
      const manual = st === "manual" || me ? `<div class="overlay"><div class="sheet" role="dialog" aria-labelledby="impM"><div class="handle"></div><div class="sheet-title" id="impM">Adicionar impressora</div>
          <div class="sheet-body">
            <div class="t-body-m muted">Informe um apelido e o endereço Bluetooth (MAC) ou IP da impressora. O endereço fica na etiqueta embaixo dela.</div>
            <div class="field ${me ? "error" : ""}"><div class="box">${ic("label")}<input value="${me ? "" : "Balcão frios"}" aria-label="Apelido"></div><label class="floating">Apelido</label>${me ? `<div class="support">${ic("error", "s18")} Insira um apelido</div>` : ""}</div>
            <div class="field ${me ? "error" : ""}"><div class="box">${ic("bluetooth")}<input value="${me ? "AC:3F:A4:11" : "AC:3F:A4:11:9C:02"}" aria-label="Endereço MAC ou IP"></div><label class="floating">Endereço MAC ou IP</label>${me ? `<div class="support">${ic("error", "s18")} Insira um endereço MAC (AA:BB:CC:DD:EE:FF) ou IP válido</div>` : ""}</div>
            <div class="row" style="justify-content:flex-end"><button class="btn text" data-state="conteudo">Cancelar</button><button class="btn filled" data-state="${me ? "manualErro" : "buscando"}" data-toast="${me ? "Corrija os campos destacados" : "Conectando à impressora…"}">Adicionar</button></div>
          </div></div></div>` : "";
      return scaffold({ ...ctx, printer: st === "conteudo" ? "ok" : "off" }, { top: topBar(ctx, { title: "Impressoras", subtitle: ctx.store, back: "etiquetas" }), body: body + manual });
    },
    notes: [
      "Substitui 3 telas e 2 diálogos do app antigo por uma só, aberta pela ação de impressora do topo de qualquer tela que imprime.",
      "Cada problema tem a ação certa a um toque: ligar Bluetooth, permitir, tentar de novo.",
    ],
  });

  add({
    id: "semInternet", group: "Padrões", title: "Sem internet (tela cheia)",
    states: ["offline"],
    v1: { cls: "view/networkError/NetworkErrorScreen" },
    v2atual: { cls: "view/networkError/NetworkErrorScreen" },
    render: (ctx) => scaffold(ctx, { top: topBar(ctx, { kind: "home", title: "Consulta de produto" }), nav: "mais", body: offlineState() }),
    notes: ["Usada quando a tela ainda não tem nenhum dado salvo. Com dados salvos, aparece só a faixa no topo."],
  });

  // Cada tela do v2 novo leva a captura de referência do v2 atual, quando existe.
  S.forEach((x) => { x.cls = x.v2atual && x.v2atual.cls; x.ref = x.v2atual && x.v2atual.img; });
  window.REG = window.REG || {};
  window.REG.novo = S;
  window.SCREENS = S;
  window.SCREENS_BY_ID = Object.fromEntries(S.map((s) => [s.id, s]));
  window.STATE_LABELS = {
    conteudo: "Conteúdo", carregando: "Carregando", vazio: "Vazio", erro: "Erro", offline: "Sem internet",
    semImpressora: "Sem impressora", sessaoExpirada: "Sessão expirada", adfs: "Login da empresa (ADFS)", adfsCarregando: "ADFS carregando", adfsErro: "Token ADFS inválido", atualizacao: "Atualização baixada", erroLotes: "Erro ao carregar os lotes", manual: "Adicionar por endereço", manualErro: "Endereço inválido", erroPremissa: "Erro ao carregar a premissa", atualizando: "Convertendo dados",
    todosTipos: "Todos os tipos de campo", tecladoAberto: "Teclado aberto", auditoria: "Fluxo de auditoria", download: "Só download", salvar: "Só salvar", semConfigPagina: "Sem configuração de página",
    buscando: "Buscando", btDesligado: "Bluetooth desligado", semPermissao: "Sem permissão", falha: "Falha ao conectar",
  };
})();
