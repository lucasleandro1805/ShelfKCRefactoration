/*
 * Catálogo de parâmetros e features que mudam telas (motor em js/flags.js).
 * Levantado lendo o código do v1 e do v2 (caminhos relativos a app/src).
 *
 * Valores padrão do protótipo = loja e usuário de demonstração (todas as features de tela ligadas).
 * `ausente` diz o que o app faz quando o servidor não manda o item (feature ausente = desligada).
 * `versoes`: onde o item existe (v1, v2a = v2 atual, novo = v2 novo). `novo`: o que o v2 novo faz.
 */
(function () {
  const { item, on } = window.FLAGS;
  const V1 = "main/java/br/com/pricefy/", V2 = "main/java/v2/pricefy/", NAV1 = "shelf/java/br/com/overridables/DashboardNavController.kt";
  const navNovo = (id) => ({ sel: `.nav-bar [data-go="${id}"], .nav-rail [data-go="${id}"]` });
  const navV2 = (id) => ({ sel: `.bnav [data-go="${id}"]` });
  const SAME = "mesmo efeito do v1 e do v2 atual";
  const B = (f, c) => !!f[c];

  /* ======================= FEATURES DE MENU (MN-APP-*) ======================= */

  item("MN-APP-ATIVIDADES", { label: "Acesso ao app (Atividades)", ausente: "login bloqueado", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "viewmodel/LoginViewModel.java:336", v2: "main/java/br/com/pricefy/viewmodel/LoginViewModel.java:354" },
    novo: "mesma regra; o v2 novo explica o motivo em vez de só contar a tentativa falha (o v2 atual não mostra mensagem)" });
  on("v1", "login", "MN-APP-ATIVIDADES", { state: "semPermissaoApp", toast: { on: { sel: '[data-go="loja"]' }, msg: "Usuário sem permissões para acessar o aplicativo" }, desc: "Desligada: o login é recusado com \"usuário sem permissões para acessar o aplicativo\"." });
  on("v2a", "login", "MN-APP-ATIVIDADES", { state: "semPermissaoApp", toast: { on: { sel: '[data-go="loja"]' }, msg: "Login recusado (o v2 atual não mostra mensagem: só conta a tentativa falha)" }, desc: "Desligada: o login é recusado (sem mensagem na tela, só conta a tentativa falha)." });
  on("novo", "login", "MN-APP-ATIVIDADES", { state: "semPermissao", desc: "Desligada: o login é recusado e a tela explica que falta a permissão de Atividades." });

  item("MN-APP-CARTAZ_AVULSO", { label: "Cartazes avulsos", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":61", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:93" }, novo: SAME });
  on("v1", "menu", "MN-APP-CARTAZ_AVULSO", { hide: "Cartazes avulsos", desc: "Desligada: some \"Cartazes avulsos\" do menu lateral." });
  on("v1", "vencimentos", "MN-APP-CARTAZ_AVULSO", { hide: "cartazes", desc: "Desligada: some o card de cartazes (SignsActivity.java:149)." });
  on("v2a", ["menu", "atividades", "cartazes", "etiquetas", "esl", "mais"], "MN-APP-CARTAZ_AVULSO", { hide: navV2("cartazes"), desc: "Desligada: some a aba Cartazes da barra inferior." });
  on("v2a", "mais", "MN-APP-CARTAZ_AVULSO", { hide: { text: "Cartazes", exact: true }, desc: "Desligada: some \"Cartazes\" da lista Mais." });
  on("v2a", "cartazes", "MN-APP-CARTAZ_AVULSO", { hide: ["Avulsos", "Novo cartaz"].map((t) => ({ text: t, exact: true })), desc: "Desligada: somem o botão \"Avulsos\" e \"Novo cartaz\" (PosterHomeComponentFragment.kt:83,86)." });
  on("v2a", "cartazesAvulsos", "MN-APP-CARTAZ_AVULSO", { hide: [{ text: "Avulsos", exact: true }, { text: "Novo cartaz", exact: true }], desc: "Desligada: somem a aba \"Avulsos\" e o botão \"Novo cartaz\" (PosterTabsComponentFragment.kt:53)." });
  on("novo", ["atividades", "cartazes", "etiquetas", "esl", "mais"], "MN-APP-CARTAZ_AVULSO", { hide: navNovo("cartazes"), desc: "Desligada: some Cartazes da navegação principal." });
  on("novo", "cartazes", "MN-APP-CARTAZ_AVULSO", { hide: [{ text: "Avulsos", exact: true }, { text: "Ver todos", exact: true }], desc: "Desligada: some o card \"Avulsos\" e o atalho para a lista." });
  on("novo", "cartazesAvulsos", "MN-APP-CARTAZ_AVULSO", { hide: { text: "Novo cartaz", exact: true }, desc: "Desligada: some o botão \"Novo cartaz\"." });

  item("MN-APP-FITAS", { label: "Fitas", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":64", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:101" }, novo: SAME });
  on("v1", "menu", "MN-APP-FITAS", { hide: { text: "Fitas", exact: true }, desc: "Desligada: some \"Fitas\" do menu lateral." });
  on("novo", "mais", "MN-APP-FITAS", { hide: { text: "Fitas", exact: true }, desc: "Desligada: some \"Fitas\" de Mais opções." });

  item("MN-APP-ETQ-AVULSA", { label: "Etiquetas avulsas", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":54", v2: V2 + "ui/features/tags/TagsCapabilities.kt:39" }, novo: SAME });
  item("AC-APP-PERMITE-CONFERENCIA-ETIQUETA", { label: "Conferência de etiquetas", default: false, ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":50", v2: "main/java/br/com/pricefy/view/menus/tags/eanReader/ReadEanActivityMLKit.java:95" }, novo: SAME });
  item("AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { label: "Lotes de etiquetas", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/dashboard/DashboardListFragment.java:86", v2: V2 + "ui/features/tags/TagsCapabilities.kt:41" }, novo: SAME });
  item("MN-APP-AUDITORIA", { label: "Auditoria de etiquetas", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":46", v2: V2 + "ui/features/tags/TagsCapabilities.kt:42" }, novo: SAME });
  item("MN-APP-AUDITORIA-BLUETOOTH", { label: "Auditoria térmica", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":92", v2: V2 + "ui/features/tags/TagsCapabilities.kt:43" }, novo: SAME });
  item("MN-APP-ETIQUETA-AVULSA-BLUETOOTH", { label: "Etiqueta térmica", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":95", v2: V2 + "ui/features/tags/TagsCapabilities.kt:36" }, novo: SAME });
  const TAG_CODES = ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", "MN-APP-AUDITORIA", "MN-APP-AUDITORIA-BLUETOOTH", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH"];
  const noTags = (v, f) => TAG_CODES.every((c) => !f[c]);
  const avulsasOff = (v, f) => !f["MN-APP-ETQ-AVULSA"] && !f["AC-APP-PERMITE-CONFERENCIA-ETIQUETA"];
  const btOff = (v, f) => !f["MN-APP-AUDITORIA-BLUETOOTH"] && !f["MN-APP-ETIQUETA-AVULSA-BLUETOOTH"];
  const homeOff = (v, f) => !f["MN-APP-AUDITORIA"] && btOff(v, f) && (B(f, "MN-APP-ETQ-AVULSA") || B(f, "AC-APP-PERMITE-CONFERENCIA-ETIQUETA") || B(f, "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE"));

  // v1: menu lateral e cards de lotes do dashboard
  on("v1", "menu", "MN-APP-ETQ-AVULSA", { when: avulsasOff, hide: { text: "Etiquetas", exact: true }, desc: "Desligada (e sem conferência): some \"Etiquetas\" do menu lateral." });
  on("v1", "menu", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", { when: true, text: { on: { text: "Etiquetas", exact: true }, to: "Conferência de etiquetas" }, desc: "Ligada: \"Etiquetas avulsas\" dá lugar a \"Conferência de etiquetas\"." });
  on("v1", "novaEtiqueta", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", { when: true, state: "modoConferencia", desc: "Ligada: a nova etiqueta abre em modo conferência." });
  on("v1", "vencimentos", "MN-APP-ETQ-AVULSA", { hide: "etiquetas", desc: "Desligada: some o card de etiquetas (SignsActivity.java:143)." });
  on("v1", "atividades", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { hide: "Etiquetas - ", desc: "Desligada: somem os lotes de etiqueta pendentes do dashboard." });
  on("v1", "menu", "MN-APP-AUDITORIA", { hide: { text: "Auditoria de preços", exact: true }, desc: "Desligada: some \"Auditoria de preços\" do menu lateral." });
  on("v1", "menu", "MN-APP-AUDITORIA-BLUETOOTH", { hide: "Auditoria de preços térmi", desc: "Desligada: some a auditoria térmica do menu lateral." });
  on("v1", "menu", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH", { hide: "Etiquetas avulsas termicas", desc: "Desligada: some \"Etiquetas avulsas térmicas\" do menu lateral." });
  on("v1", "menu", ["MN-APP-AUDITORIA-BLUETOOTH", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH"], { when: btOff, hide: "Conectar impressora portátil", desc: "Sem as duas features térmicas: some \"Conectar impressora portátil\" (DashboardNavController.kt:104)." });
  // v2 atual: aba Etiquetas, home e abas
  on("v2a", ["menu", "atividades", "cartazes", "etiquetas", "esl", "mais"], TAG_CODES, { when: noTags, hide: navV2("etiquetas"), desc: "Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114)." });
  on("v2a", "etiquetas", ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA"], { when: avulsasOff, hide: [{ text: "Avulsas", exact: true }, { text: "Nova etiqueta", exact: true }], desc: "Sem etiquetas avulsas nem conferência: somem \"Avulsas\" e \"Nova etiqueta\" (TagsHomeComponentFragment.kt:125,128)." });
  on("v2a", "etiquetas", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some o botão \"Lotes\" (TagsHomeComponentFragment.kt:126)." });
  on("v2a", "etiquetas", "MN-APP-AUDITORIA", { hide: { text: "Auditoria de etiquetas", exact: true }, desc: "Desligada: some o card \"Auditoria de etiquetas\"." });
  on("v2a", "etiquetas", "MN-APP-AUDITORIA-BLUETOOTH", { hide: "Auditoria de etiquetas térmica", desc: "Desligada: some o card \"Auditoria térmica\"." });
  on("v2a", "etiquetas", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH", { hide: "Criar etiqueta térmica", desc: "Desligada: some \"Criar etiqueta térmica\"." });
  on("v2a", "etiquetas", ["MN-APP-AUDITORIA-BLUETOOTH", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH"], { when: btOff, hide: "Impressora portátil", desc: "Sem as duas features térmicas: some o card da impressora portátil e a seção térmica." });
  on("v2a", "etiquetas", ["MN-APP-AUDITORIA", "MN-APP-AUDITORIA-BLUETOOTH", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH"], { when: homeOff, state: "abrirDiretoImpressas", desc: "Sem nenhuma auditoria nem térmica (mas com avulsas ou lotes): a aba abre direto nas abas Avulsas/Lotes (TagsHomeFragment.kt:32-33)." });
  on("v2a", "etiquetasAbas", ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA"], { when: avulsasOff, hide: [{ text: "Avulsas", exact: true }, { text: "Nova etiqueta", exact: true }], desc: "Sem avulsas nem conferência: somem a aba \"Avulsas\" e o botão \"Nova etiqueta\" (PrintedTagsTabsComponentFragment.kt:54,105-110)." });
  on("v2a", "etiquetasAbas", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some a aba \"Lotes\"." });
  on("v2a", "etiquetasLotes", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { state: "vazio", desc: "Desligada: a lista de lotes fica vazia (PrintedTagsLotsViewModel.kt:42)." });
  on("v2a", "leitorEtiqueta", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", { when: true, state: "modoConferencia", desc: "Ligada: depois de ler, abre o diálogo de conferência em vez de inserir a etiqueta." });
  // v2 novo
  on("novo", ["atividades", "cartazes", "etiquetas", "esl", "mais"], TAG_CODES, { when: noTags, hide: navNovo("etiquetas"), desc: "Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal." });
  on("novo", "etiquetas", ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA"], { when: avulsasOff, hide: { text: "Avulsas", exact: true }, desc: "Sem avulsas nem conferência: some o card \"Avulsas\"." });
  on("novo", "etiquetas", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some o card \"Lotes\"." });
  on("novo", "etiquetas", ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE"], { when: (v, f) => avulsasOff(v, f) && !f["AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE"], hide: { sel: ".section-head", filter: "Gerenciar" }, desc: "Sem avulsas e sem lotes: some também o título \"Gerenciar\"." });
  on("novo", "etiquetas", "MN-APP-AUDITORIA", { hide: { text: "Auditoria de etiquetas", exact: true }, desc: "Desligada: some \"Auditoria de etiquetas\"." });
  on("novo", "etiquetas", "MN-APP-AUDITORIA-BLUETOOTH", { hide: { text: "Auditoria térmica", exact: true }, desc: "Desligada: some \"Auditoria térmica\"." });
  on("novo", "etiquetas", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH", { hide: { text: "Criar etiqueta térmica", exact: true }, desc: "Desligada: some \"Criar etiqueta térmica\"." });
  on("novo", "etiquetas", ["MN-APP-AUDITORIA-BLUETOOTH", "MN-APP-ETIQUETA-AVULSA-BLUETOOTH"], { when: btOff, hide: { sel: ".section-head:has(.h1)", filter: "Térmica" }, desc: "Sem as duas features térmicas: some a seção \"Térmica\" inteira." });
  on("novo", "etiquetasAbas", ["MN-APP-ETQ-AVULSA", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA"], { when: avulsasOff, hide: [{ text: "Avulsas", up: "button, a, .tab, [data-go]" }, { text: "Nova etiqueta", exact: true }], desc: "Sem avulsas nem conferência: somem a aba \"Avulsas\" e o botão \"Nova etiqueta\"." });
  on("novo", "etiquetasAbas", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { hide: { text: "Lotes", up: "button, a, .tab, [data-go]" }, desc: "Desligada: some a aba \"Lotes\"." });
  on("novo", "etiquetasLotes", "AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE", { state: "vazio", desc: "Desligada: a lista de lotes fica vazia." });
  on("novo", "leitorEtiqueta", "AC-APP-PERMITE-CONFERENCIA-ETIQUETA", { when: true, state: "modoConferencia", desc: "Ligada: depois de ler, a etiqueta passa pela conferência." });

  item("AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE", { label: "Lotes de cartazes", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/dashboard/DashboardListFragment.java:85", v2: V2 + "ui/features/poster/PosterCapabilities.kt:31" }, novo: SAME });
  on("v1", "atividades", "AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE", { hide: "Cartazes - ", desc: "Desligada: somem os lotes de cartaz do dashboard." });
  on("v2a", "cartazes", "AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some o botão \"Lotes\" (PosterHomeComponentFragment.kt:84)." });
  on("v2a", "cartazesAvulsos", "AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some a aba \"Lotes\" (PosterTabsComponentFragment.kt:53)." });
  on("novo", "cartazes", "AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE", { hide: { text: "Lotes", exact: true }, desc: "Desligada: some o card \"Lotes\"." });

  item("MN-APP-AUDITORIA-CARTAZ", { label: "Auditoria de cartazes", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":89", v2: V2 + "ui/features/poster/PosterCapabilities.kt:32" },
    novo: "o card some como no v2 atual; a tela inicial de Cartazes continua aparecendo (o v2 novo não pula direto para as abas)" });
  on("v1", "menu", "MN-APP-AUDITORIA-CARTAZ", { hide: "Auditoria de cartazes", desc: "Desligada: some \"Auditoria de cartazes\" do menu lateral." });
  on("v2a", "cartazes", "MN-APP-AUDITORIA-CARTAZ", { when: true, state: "homeComAuditoria", desc: "Ligada: a home de Cartazes mostra o card \"Auditoria de cartazes\"; desligada, abre direto nas abas (PosterHomeFragment.kt:32-33)." });
  on("novo", "cartazes", "MN-APP-AUDITORIA-CARTAZ", { hide: "Auditoria de cartazes", desc: "Desligada: some o card \"Auditoria de cartazes\"." });

  item("MN-APP-FACING", { label: "Facing", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":58", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:162" }, novo: SAME });
  on("v1", "menu", "MN-APP-FACING", { hide: { text: "Facing", exact: true }, desc: "Desligada: some \"Facing\" do menu lateral." });
  on("v2a", "mais", "MN-APP-FACING", { hide: { text: "Facing", exact: true }, desc: "Desligada: some \"Facing\" da lista Mais." });
  on("novo", "mais", "MN-APP-FACING", { hide: { text: "Facing", exact: true }, desc: "Desligada: some \"Facing\" de Mais opções." });

  item("AC-APP-PERMITE-HISTORICO", { label: "Histórico de impressão", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":67", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:130" }, novo: SAME });
  on("v1", "menu", "AC-APP-PERMITE-HISTORICO", { hide: "Histórico de impressão", desc: "Desligada: some \"Histórico de impressão\" do menu lateral." });
  on("v2a", "mais", "AC-APP-PERMITE-HISTORICO", { hide: { text: "Histórico", exact: true }, desc: "Desligada: some \"Histórico\" da lista Mais." });
  on("novo", "mais", "AC-APP-PERMITE-HISTORICO", { hide: { text: "Histórico", exact: true }, desc: "Desligada: some \"Histórico\" de Mais opções." });

  item("MN-APP-SOLICITACAO-REBAIXA", { label: "Solicitação de rebaixa", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":70", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:146" }, novo: SAME });
  on("v1", "menu", "MN-APP-SOLICITACAO-REBAIXA", { hide: "Solicitação de rebaixa", desc: "Desligada: some \"Solicitação de rebaixa\" do menu lateral." });
  on("v2a", "mais", "MN-APP-SOLICITACAO-REBAIXA", { hide: { text: "Rebaixas", exact: true }, desc: "Desligada: some \"Rebaixas\" da lista Mais." });
  on("novo", "mais", "MN-APP-SOLICITACAO-REBAIXA", { hide: { text: "Rebaixas", exact: true }, desc: "Desligada: some \"Rebaixas\" de Mais opções." });

  item("MN-APP-ASSOCIA-PRATO", { label: "Associar pratos", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":73", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:138" }, novo: SAME });
  on("v1", "menu", "MN-APP-ASSOCIA-PRATO", { hide: "Associar pratos", desc: "Desligada: some \"Associar pratos\" do menu lateral." });
  on("novo", "mais", "MN-APP-ASSOCIA-PRATO", { hide: { text: "Pratos", exact: true }, desc: "Desligada: some \"Pratos\" de Mais opções." });

  item("MN-APP-ASSOCIA-ESL", { label: "Etiquetas eletrônicas", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":79", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:122" }, novo: SAME });
  item("MN-APP-NOVO-ASSOCIA-ESL", { label: "ESL nova (e Localizar na gôndola)", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":77", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:122" },
    novo: "como no v2 atual, os dois códigos abrem a mesma tela de ESL; Localizar na gôndola continua dependendo desta feature" });
  const eslOff = (v, f) => !f["MN-APP-ASSOCIA-ESL"] && !f["MN-APP-NOVO-ASSOCIA-ESL"];
  on("v1", "menu", ["MN-APP-ASSOCIA-ESL", "MN-APP-NOVO-ASSOCIA-ESL"], { when: (v, f) => !f["MN-APP-ASSOCIA-ESL"] || !f["MN-APP-NOVO-ASSOCIA-ESL"], hide: { text: "Etiquetas eletrônicas", exact: true }, desc: "A tela nova de ESL só aparece com as duas features." });
  on("v1", "menu", ["MN-APP-ASSOCIA-ESL", "MN-APP-NOVO-ASSOCIA-ESL"], { when: (v, f) => !f["MN-APP-ASSOCIA-ESL"] || f["MN-APP-NOVO-ASSOCIA-ESL"], hide: "Associar etiqueta eletrôn", desc: "A tela antiga (\"Associar etiqueta eletrônica\") aparece com ASSOCIA-ESL e sem NOVO-ASSOCIA-ESL (DashboardNavController.kt:77-84)." });
  on("v2a", ["menu", "atividades", "cartazes", "etiquetas", "esl", "mais"], ["MN-APP-ASSOCIA-ESL", "MN-APP-NOVO-ASSOCIA-ESL"], { when: eslOff, hide: navV2("esl"), desc: "Sem as duas features de ESL: some a aba Etiquetas eletrônicas." });
  on("v2a", "mais", ["MN-APP-ASSOCIA-ESL", "MN-APP-NOVO-ASSOCIA-ESL"], { when: eslOff, hide: "Etiq. Eletrônicas", desc: "Sem as duas: some da lista Mais." });
  on("novo", ["atividades", "cartazes", "etiquetas", "esl", "mais"], ["MN-APP-ASSOCIA-ESL", "MN-APP-NOVO-ASSOCIA-ESL"], { when: eslOff, hide: navNovo("esl"), desc: "Sem as duas features de ESL: some ESL da navegação principal." });
  on("v1", "consultaDetalhe", "MN-APP-NOVO-ASSOCIA-ESL", { hide: "Localizar posição", desc: "Desligada: some o botão \"Localizar\" (acende a ESL na gôndola) — ProductDetailsActivity.java:212." });
  on("v2a", "consultaDetalhe", "MN-APP-NOVO-ASSOCIA-ESL", { hide: "Localizar posição", desc: "Desligada: some o botão \"Localizar\" (ProductDetailsActivity.java:212,261)." });
  on("novo", "consultaDetalhe", "MN-APP-NOVO-ASSOCIA-ESL", { hide: "Localizar na gôndola", desc: "Desligada: some \"Localizar na gôndola\"." });

  item("MN-SINALIZACAO-COMUNICADOS-ANGULAR", { label: "Comunicados", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: "main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:245", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:154" },
    novo: "mesma regra: Comunicados exige esta feature e AC-APP-PERMITE-DOWNLOAD" });
  const comOff = (v, f) => !f["MN-SINALIZACAO-COMUNICADOS-ANGULAR"] || !f["AC-APP-PERMITE-DOWNLOAD"];
  on("v1", "menu", ["MN-SINALIZACAO-COMUNICADOS-ANGULAR", "AC-APP-PERMITE-DOWNLOAD"], { when: comOff, hide: { text: "Comunicados", exact: true }, desc: "Comunicados só aparece com esta feature e AC-APP-PERMITE-DOWNLOAD." });
  on("v1", "vencimentos", ["MN-SINALIZACAO-COMUNICADOS-ANGULAR", "AC-APP-PERMITE-DOWNLOAD"], { when: comOff, hide: "comunicados", desc: "Sem as duas: some o card de comunicados (SignsActivity.java:155)." });
  on("novo", "mais", ["MN-SINALIZACAO-COMUNICADOS-ANGULAR", "AC-APP-PERMITE-DOWNLOAD"], { when: comOff, hide: { text: "Comunicados", exact: true }, desc: "Sem as duas: some \"Comunicados\" de Mais opções." });
  on("novo", "vencimentos", ["MN-SINALIZACAO-COMUNICADOS-ANGULAR", "AC-APP-PERMITE-DOWNLOAD"], { when: comOff, hide: { sel: ".c-vcard", filter: "comunicado" }, desc: "Sem as duas: some o card de comunicados." });
  on("novo", "vencimentos", "MN-APP-ETQ-AVULSA", { hide: { sel: ".c-vcard", filter: "etiquetas" }, desc: "Desligada: some o card de etiquetas." });
  on("novo", "vencimentos", "MN-APP-CARTAZ_AVULSO", { hide: { sel: ".c-vcard", filter: "cartazes" }, desc: "Desligada: some o card de cartazes." });

  item("MN-APP-CONSULTA-PRECO-PROMOCAO", { label: "Consulta de produto", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: NAV1 + ":109", v2: V2 + "domain/repository/MenuFragmentsRepository.kt:170" }, novo: SAME });
  on("v1", "menu", "MN-APP-CONSULTA-PRECO-PROMOCAO", { hide: "Consulta de produtos", desc: "Desligada: some \"Consulta de produtos\" do menu lateral." });
  on("novo", "mais", "MN-APP-CONSULTA-PRECO-PROMOCAO", { hide: "Consulta de produto", desc: "Desligada: some \"Consulta de produto\" de Mais opções." });

  /* ======================= FEATURES DE AÇÃO (AC-APP-*, AC-CTZ-*) ======================= */

  item("AC-APP-PERMITE-DOWNLOAD", { label: "Baixar PDF (download)", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/tags/PrintTagsActivity.java:166", v2: "main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:166" },
    novo: "mesma regra: sem impressora na loja, o download só aparece com a feature; sem ela o arquivo é salvo para imprimir depois" });
  item("IMPRESSORAS_LOJA", { kind: "premissa", label: "Loja tem impressora cadastrada", ausente: "sem impressora", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "viewmodel/PrintSettingsViewModel.java:267", v2: "main/java/br/com/pricefy/viewmodel/PrintSettingsViewModel.java:267" },
    novo: "sem impressora, o v2 novo mostra o aviso e oferece PDF (com AC-APP-PERMITE-DOWNLOAD) ou salvar" });
  const semImp = (f) => !f["IMPRESSORAS_LOJA"];
  [["v1", "configImpressao"], ["v2a", "configImpressao"]].forEach(([v, id]) => {
    on(v, id, "IMPRESSORAS_LOJA", { when: (x, f) => !x && f["AC-APP-PERMITE-DOWNLOAD"], state: "semImpressoraComDownload", desc: "Sem impressora: mostra \"Download\" (com a feature de download)." });
    on(v, id, ["IMPRESSORAS_LOJA", "AC-APP-PERMITE-DOWNLOAD"], { when: (x, f) => semImp(f) && !f["AC-APP-PERMITE-DOWNLOAD"], state: "semImpressoraSemDownload", desc: "Sem impressora e sem download: mostra \"Salvar\" e esconde o switch de tema (PrintSettingsViewModel.java:261)." });
  });
  [["v1", "etiquetasImprimir"], ["v2a", "etiquetasImprimir"], ["novo", "etiquetasImprimir"]].forEach(([v, id]) => {
    on(v, id, "IMPRESSORAS_LOJA", { when: (x, f) => !x && f["AC-APP-PERMITE-DOWNLOAD"], state: "semImpressoraDownload", desc: "Sem impressora: oferece o download do PDF." });
    on(v, id, ["IMPRESSORAS_LOJA", "AC-APP-PERMITE-DOWNLOAD"], { when: (x, f) => semImp(f) && !f["AC-APP-PERMITE-DOWNLOAD"], state: "semImpressoraSalvar", desc: "Sem impressora e sem download: só \"Salvar\" (PrintTagsActivity.java:166)." });
  });
  [["v1", "auditoriaImprimir"], ["v2a", "auditoriaImprimir"], ["novo", "auditoriaImprimir"]].forEach(([v, id]) => {
    on(v, id, "IMPRESSORAS_LOJA", { when: (x, f) => !x && f["AC-APP-PERMITE-DOWNLOAD"], state: "soDownload", desc: "Sem impressora: só o download (PrintAuditViewModel.java:165)." });
    on(v, id, ["IMPRESSORAS_LOJA", "AC-APP-PERMITE-DOWNLOAD"], { when: (x, f) => semImp(f) && !f["AC-APP-PERMITE-DOWNLOAD"], state: "soSalvar", desc: "Sem impressora e sem download: só \"Salvar\"." });
  });
  [["v1", "loteImprimir"], ["v2a", "loteImprimir"]].forEach(([v, id]) => {
    on(v, id, "IMPRESSORAS_LOJA", { when: (x, f) => !x && f["AC-APP-PERMITE-DOWNLOAD"], state: "downloadSemImpressora", desc: "Sem impressora: entra em modo download (PrintPostersLotActivity.java:137)." });
    on(v, id, ["IMPRESSORAS_LOJA", "AC-APP-PERMITE-DOWNLOAD"], { when: (x, f) => semImp(f) && !f["AC-APP-PERMITE-DOWNLOAD"], state: "semAcao", desc: "Sem impressora e sem download: os botões somem." });
  });
  on("novo", "loteImprimir", "IMPRESSORAS_LOJA", { state: "semImpressora", desc: "Sem impressora: aviso e as opções de PDF ou salvar." });
  on("novo", "loteImprimir", "AC-APP-PERMITE-DOWNLOAD", { hide: { text: "PDF", up: "button" }, desc: "Desligada: some o botão de PDF." });

  item("AC-APP-PERMITE-ASSISTENTE-IMPRESSAO", { label: "Assistente de impressão", ausente: "desligada (em build de debug, sempre ligada)", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/PosterSeparateFragment.java:104", v2: V2 + "ui/features/tags/PrintedTagsTabsComponentFragment.kt:133" },
    novo: "Imprimir abre o assistente com a feature e a impressão direta sem ela, como no v2 atual" });
  on("v1", "cartazes", "AC-APP-PERMITE-ASSISTENTE-IMPRESSAO", { when: true, go: { on: { sel: '[data-go="imprimirFormato"]' }, to: "assistenteInicio" }, tag: { on: { sel: '[data-go="assistenteInicio"]' }, label: "assistente" }, desc: "Ligada: \"Imprimir cartaz\" abre o assistente de impressão; desligada, a escolha de formato." });
  on("v2a", "etiquetasAbas", "AC-APP-PERMITE-ASSISTENTE-IMPRESSAO", { when: true, go: { on: { sel: '[data-go="etiquetasImprimirFormato"]' }, to: "assistenteImprimirGondola" }, desc: "Ligada: Imprimir abre o assistente (PrintOnShelfScreen); desligada, PrintTagsActivity ou o grupo de formatos." });
  on("v2a", "cartazesAbas", "AC-APP-PERMITE-ASSISTENTE-IMPRESSAO", { when: false, state: "imprimirSemAssistente", desc: "Desligada: Imprimir abre a tela de formato em vez do assistente (PosterTabsComponentFragment.kt:115)." });
  on("novo", "etiquetasAbas", "AC-APP-PERMITE-ASSISTENTE-IMPRESSAO", { when: true, go: { on: { text: "Imprimir", up: "button" }, to: "assistenteImprimirGondola" }, tag: { on: { text: "Imprimir", up: "button" }, label: "assistente" }, desc: "Ligada: Imprimir abre o assistente; desligada, a impressão direta." });

  item("AC-CTZ-OPCAO-IMPRIMIR-TEMA", { label: "Opção imprimir com fundo", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "util/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:127", v2: V2 + "ui/common/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:129" }, novo: SAME });
  item("IMPTEMA", { kind: "param", label: "Fundo ligado por padrão", default: false, ausente: "desligado", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/PrintSettingsActivity.java:507", v2: V2 + "ui/common/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:124" }, novo: SAME });
  ["v1", "v2a"].forEach((v) => {
    on(v, "assistenteImprimirGondola", "AC-CTZ-OPCAO-IMPRIMIR-TEMA", { state: "semOpcaoFundo", desc: "Desligada: some o toggle \"Imprimir com fundo\"." });
    on(v, "assistenteImprimirGondola", "IMPTEMA", { when: (x, f) => x && f["AC-CTZ-OPCAO-IMPRIMIR-TEMA"], state: "comFundo", tag: { on: { text: "Imprimir com fundo", exact: true }, label: "ligado por padrão" }, attr: { on: { sel: 'input[type="checkbox"]' }, set: { checked: "" } }, desc: "Ligado: o toggle de fundo já começa ligado." });
  });
  on("novo", "loteImprimir", "AC-CTZ-OPCAO-IMPRIMIR-TEMA", { hide: { text: "Imprimir fundo", up: "label, .row, .list-item, .switch-row, div" }, desc: "Desligada: some a opção \"Imprimir fundo\"." });
  on("novo", "loteImprimir", "IMPTEMA", { when: true, tag: { on: { text: "Imprimir fundo", exact: true }, label: "ligado por padrão" }, desc: "Ligado: a opção de fundo já começa ligada." });

  item("AC-APP-PERMITE-ALTERAR-PRECO", { label: "Alterar preço da etiqueta", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/tags/LooseTagActivity.java:170", v2: "main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:169" }, novo: SAME });
  item("AC-APP-PERMITE-ALTERAR-DINAMICA", { label: "Alterar dinâmica da etiqueta", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/tags/LooseTagActivity.java:179", v2: "main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:178" }, novo: SAME });
  item("AC-APP-PERMITE-ALTERAR-FORMATO", { label: "Alterar formato da etiqueta", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/tags/LooseTagActivity.java:187", v2: "main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:186" }, novo: "mesmo efeito; na etiqueta térmica o formato continua fixo" });
  ["v1", "v2a"].forEach((v) => {
    on(v, ["etiqueta", "etiquetaTermica"], "AC-APP-PERMITE-ALTERAR-PRECO", { state: "semPermissaoAlterarPreco", desc: "Desligada: some \"Alterar preço\" do menu da etiqueta." });
    on(v, ["etiqueta", "etiquetaTermica"], "AC-APP-PERMITE-ALTERAR-DINAMICA", { when: (x, f) => !x && f["AC-APP-PERMITE-ALTERAR-PRECO"], state: "semPermissaoAlterarDinamica", desc: "Desligada: some \"Alterar dinâmica\" do menu da etiqueta." });
    on(v, "etiqueta", "AC-APP-PERMITE-ALTERAR-FORMATO", { hide: "alterar formato", desc: "Desligada: some o botão \"Alterar formato\"." });
  });
  on("novo", ["etiqueta", "etiquetaTermica"], "AC-APP-PERMITE-ALTERAR-PRECO", { hide: "Alterar preço e campos", desc: "Desligada: some \"Alterar preço e campos\"." });
  on("novo", ["etiqueta", "etiquetaTermica"], "AC-APP-PERMITE-ALTERAR-DINAMICA", { hide: { text: "Alterar dinâmica", exact: true }, desc: "Desligada: some \"Alterar dinâmica\"." });
  on("novo", "etiqueta", "AC-APP-PERMITE-ALTERAR-FORMATO", { hide: { text: "Alterar formato", exact: true }, desc: "Desligada: some \"Alterar formato\"." });

  item("AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO", { label: "Campos de dados do produto", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:114", v2: "main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:114" }, novo: SAME });
  item("AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA", { label: "Editar todos os campos da dinâmica", ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:171", v2: "main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:171" }, novo: SAME });
  item("AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS", { label: "Editar só campos vazios", default: false, ausente: "desligada", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:173", v2: "main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:173" }, novo: SAME });
  const roAll = (v, f) => !f["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA"] && !f["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"];
  const roVaz = (v, f) => !f["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA"] && f["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"];
  ["v1", "v2a"].forEach((v) => {
    on(v, "cartazCampos", "AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO", { state: "camposIgnorados", hide: [{ text: "Descrição", exact: true, up: "div" }, { text: "Complemento", exact: true, up: "div" }], desc: "Desligada: os campos de dados do produto não aparecem (só os \"comuns\")." });
    on(v, "cartazCampos", ["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"], { when: roAll, state: "campoSomenteLeitura", desc: "Sem as duas: todos os campos ficam somente leitura." });
    on(v, "cartazCampos", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS", { when: roVaz, state: "desbloqueioPorGrupo", desc: "Só com a de vazios: só os campos vazios ou zerados ficam editáveis." });
    on(v, "fitaConfig", ["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"], { when: roAll, state: "estadosDeCampo", desc: "Sem as duas: os campos da fita ficam somente leitura." });
  });
  on("novo", "cartazCampos", "AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO", { hide: [{ text: "Descrição", up: ".field" }, { text: "Complemento", up: ".field" }], desc: "Desligada: somem os campos de dados do produto (Descrição, Complemento)." });
  on("novo", "cartazCampos", ["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"], { when: roAll, attr: { on: { sel: ".field input" }, set: { readonly: "", "aria-readonly": "true" } }, tag: { on: { text: "Campos do cartaz", exact: true }, label: "somente leitura" }, desc: "Sem as duas: todos os campos ficam somente leitura." });
  on("novo", "cartazCampos", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS", { when: roVaz, tag: { on: { text: "Campos do cartaz", exact: true }, label: "só campos vazios editáveis" }, attr: { on: { sel: ".field input" }, set: { readonly: "" } }, desc: "Só com a de vazios: os campos já preenchidos ficam somente leitura." });
  on("novo", "fitaConfig", ["AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA", "AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS"], { when: roAll, state: "estadosDeCampo", desc: "Sem as duas: os campos da fita ficam somente leitura." });

  item("AC-APP-POSITIVAR", { label: "Positivar cartaz", ausente: "desligada", versoes: ["v1", "novo"],
    origem: { v1: V1 + "view/menus/positivation/PositivationMasonryFragment.java:199" },
    novo: "volta no v2 novo (D15) com a mesma regra; no v2 atual a positivação não é alcançável" });
  on("v1", "positivacaoGrade", "AC-APP-POSITIVAR", { toast: { on: { sel: '[data-go="camera"]' }, msg: "Sem permissão para positivar (AC-APP-POSITIVAR)" }, desc: "Desligada: tocar num cartaz pendente não abre a câmera." });
  on("novo", ["positivacao", "positivacaoGrade"], "AC-APP-POSITIVAR", { state: "semPermissaoPositivar", desc: "Desligada: os cartazes pendentes não abrem a câmera e a tela explica o motivo." });
  item("AC-APP-SUBSTITUIR-POSITIVADA", { label: "Substituir foto positivada", ausente: "desligada", versoes: ["v1", "novo"],
    origem: { v1: V1 + "view/menus/positivation/PositivationImageActivity.java:85" }, novo: "volta no v2 novo (D15) com a mesma regra" });
  on("v1", "positivacaoImagem", "AC-APP-SUBSTITUIR-POSITIVADA", { hide: "SUBSTITUIR FOTO", desc: "Desligada: some \"Substituir foto\"." });
  on("novo", "positivacaoImagem", "AC-APP-SUBSTITUIR-POSITIVADA", { state: "semPermissaoPositivarNovamente", desc: "Desligada: não dá para trocar a foto e a tela explica o motivo." });

  /* ======================= PARÂMETROS (ParamsSingleton / premissa) ======================= */

  item("PRIORIZA_BUSCA_MANUAL_SHELF", { kind: "param", label: "Novo cartaz abre na busca manual", default: false, ausente: "false (abre o leitor)", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/posterSeparate/PosterSeparateFragment.java:232", v2: V2 + "ui/features/poster/PosterHomeComponentFragment.kt:134" },
    novo: "leitor e busca ficam na mesma tela; o parâmetro decide qual começa em foco" });
  on("v1", "cartazes", "PRIORIZA_BUSCA_MANUAL_SHELF", { when: true, go: { on: { sel: '[data-go="leitorCartaz"]' }, to: "buscaCartaz" }, desc: "true: o botão + abre a busca manual em vez do leitor de código." });
  on("v2a", ["cartazes", "cartazesAvulsos"], "PRIORIZA_BUSCA_MANUAL_SHELF", { when: true, go: { on: { sel: '[data-go="leitorCartaz"]' }, to: "buscaCartaz" }, desc: "true: \"Novo cartaz\" abre a busca manual em vez do leitor (PosterAvulsosListFragment.kt:135)." });
  on("novo", "buscaCartaz", "PRIORIZA_BUSCA_MANUAL_SHELF", { when: true, tag: { on: { sel: ".search" }, label: "em foco" }, desc: "true: a busca por texto começa em foco (a câmera continua na tela)." });

  item("PERMITEMULTIASSOCICAOSHELF", { kind: "param", label: "Multiassociação de ESL", default: true, ausente: "false", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/associateEletronicTags/ElectronicTagsFragment.kt:155", v2: V2 + "ui/features/eletronicTags/ElectronicTagsFragment.kt:108" }, novo: SAME });
  on("v1", "esl", "PERMITEMULTIASSOCICAOSHELF", { when: true, state: "multiAssociacao", desc: "true: aparece o botão \"Multi-associar\"." });
  on("v2a", "esl", "PERMITEMULTIASSOCICAOSHELF", { when: true, state: "multiAssociacao", desc: "true: aparece o botão \"Multi-associar\"." });
  on("novo", "esl", "PERMITEMULTIASSOCICAOSHELF", { hide: "Multiassociação", desc: "false: some o card \"Multiassociação\"." });

  item("PERMITEASSOCIARFAMILIASHELF", { kind: "param", label: "Associar ESL por família", default: true, ausente: "false", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/associateEletronicTags/ChooseAssociationModeActivity.java:85", v2: "main/java/br/com/pricefy/view/menus/associateEletronicTags/ChooseAssociationModeActivity.java:85" }, novo: SAME });
  on("v1", "eslModo", "PERMITEASSOCIARFAMILIASHELF", { when: true, state: "comFamilias", desc: "true: Câmera e Busca passam pela escolha entre Produto e Família." });
  on("v2a", "eslModo", "PERMITEASSOCIARFAMILIASHELF", { when: true, state: "comFamilias", desc: "true: Câmera e Busca passam pela escolha entre Produto e Família." });
  on("novo", "eslModo", "PERMITEASSOCIARFAMILIASHELF", { hide: { text: "Família", up: ".card, .list, section, .col" }, desc: "false: some a opção \"Família\"." });

  item("SOMENTEDINAMICASCOMDADOSDEINTEGRACAO", { kind: "param", label: "Só dinâmicas com dados integrados", default: false, ausente: "false (lista todas)", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "viewmodel/ProductViewModel.java:353", v2: "main/java/br/com/pricefy/viewmodel/ProductViewModel.java:353" },
    novo: "mesma regra; o v2 novo avisa na escolha de dinâmica em vez de só recusar o produto" });
  on("v1", "buscaCartazAntiga", "SOMENTEDINAMICASCOMDADOSDEINTEGRACAO", { when: true, state: "dialogSemDinamicas", desc: "true: produto sem dinâmica integrada mostra \"produto sem dinâmicas\" e não gera cartaz." });
  ["v1", "v2a"].forEach((v) => on(v, "cartazDinamica", "SOMENTEDINAMICASCOMDADOSDEINTEGRACAO", { when: true, hide: ["LEVE X PAGUE", "CLUBE"].map((t) => ({ sel: '[data-go="cartazCampos"]', filter: t })), desc: "true: somem as dinâmicas sem dados de integração do produto (no exemplo, Leve x Pague y e Clube)." }));
  on("novo", "cartazDinamica", "SOMENTEDINAMICASCOMDADOSDEINTEGRACAO", { when: true, tag: { on: { sel: ".t-title-m, h2, .section-head .h1" }, label: "só com dados integrados" }, desc: "true: só aparecem dinâmicas com dados de integração." });

  item("FORMATOPADRAOPARADINAMICA", { kind: "param", type: "enum", label: "Formato fixo por dinâmica", default: "", ausente: "não configurado (escolha livre)", versoes: ["v1", "v2a", "novo"],
    options: [{ v: "", label: "não configurado" }, { v: "oferta", label: "OFERTA → formato do campo integrado" }],
    origem: { v1: V1 + "viewmodel/PosterPreviewViewModel.java:328", v2: "main/java/br/com/pricefy/viewmodel/PosterPreviewViewModel.java:328" }, novo: SAME });
  ["v1", "v2a"].forEach((v) => {
    on(v, ["cartazFormato", "cartazFundo"], "FORMATOPADRAOPARADINAMICA", { when: "oferta", state: "formatoTravado", desc: "Configurado: o formato fica travado no valor integrado (radios desabilitados)." });
    on(v, "cartazDinamica", "FORMATOPADRAOPARADINAMICA", { when: "oferta", state: "snackSemDadosIntegrados", toast: { on: { sel: '[data-go="cartazCampos"]', filter: "Preço" }, msg: "Dinâmica sem formato integrado: escolha outra" }, desc: "Configurado e sem formato integrado: a dinâmica é recusada com aviso." });
  });
  on("novo", "cartazFormato", "FORMATOPADRAOPARADINAMICA", { when: "oferta", attr: { on: { sel: "button, .card, [data-go]", filter: " x " }, set: { disabled: "", "aria-disabled": "true" } }, tag: { on: { text: "A4 Vertical", up: "button, .card, [data-go]" }, label: "travado pela integração" }, desc: "Configurado: o formato vem travado pelo dado integrado." });

  item("CONFIGURACAOMOTORINTEGRACAO", { kind: "param", type: "enum", label: "Configuração do motor (facing)", default: "configurado", ausente: "lista completa", versoes: ["v1", "v2a", "novo"],
    options: [{ v: "configurado", label: "configurado (filtra modelos)" }, { v: "", label: "ausente" }],
    origem: { v1: V1 + "view/menus/facing/FacingConfigActivity.java:175", v2: "main/java/br/com/pricefy/view/menus/facing/FacingConfigActivity.java:175" }, novo: SAME });
  ["v1", "v2a", "novo"].forEach((v) => on(v, "facingConfig", "CONFIGURACAOMOTORINTEGRACAO", { when: "", state: "semParametroMotor", tag: { on: { text: "Configurar Facing", exact: true }, label: "lista sem filtro do motor" }, desc: "Ausente: a lista não é filtrada pelo motor de integração." }));

  item("HTMLMODALAJUDA", { kind: "param", type: "enum", label: "HTML da Central de ajuda", default: "parametro", ausente: "busca na API (getHtmlAjuda)", versoes: ["v1", "v2a", "novo"],
    options: [{ v: "parametro", label: "configurado no parâmetro" }, { v: "", label: "vazio (busca na API)" }],
    origem: { v1: V1 + "view/menus/faq/FAQHomeFragment.java:121", v2: V2 + "ui/features/faq/FAQHomeFragment.kt:87" }, novo: SAME });
  on("v1", "faq", "HTMLMODALAJUDA", { when: "", state: "htmlApi", tag: { on: { text: "Central de ajuda", exact: true }, label: "conteúdo da API" }, desc: "Vazio: o conteúdo vem da API de ajuda." });
  on("v2a", "ajuda", "HTMLMODALAJUDA", { when: "", state: "htmlApi", tag: { on: { sel: ".hdr .b" }, label: "ajuda: conteúdo da API" }, desc: "Vazio: o conteúdo vem da API de ajuda." });
  on("novo", ["faq", "ajuda"], "HTMLMODALAJUDA", { when: "", state: "htmlApi", desc: "Vazio: o conteúdo vem da API de ajuda." });

  item("CONSULTAPRODUTOCODIGONUMERICO", { kind: "param", label: "Busca de etiqueta só com números", default: false, ausente: "false", versoes: ["v1", "v2a"],
    origem: { v1: V1 + "view/menus/tags/SearchTagActivity.java:394", v2: "main/java/br/com/pricefy/view/menus/tags/SearchTagActivity.java:349" },
    novo: "não existe no v2 novo: a busca de etiqueta aceita nome, código ou GTIN no mesmo campo (decisão em js/correspondencia.js, buscaEtiqueta → leitorEtiqueta)" });
  on("v1", "buscaEtiqueta", "CONSULTAPRODUTOCODIGONUMERICO", { when: true, state: "somenteNumeros", desc: "true: o campo de busca aceita só números (teclado numérico)." });
  on("v2a", "buscaEtiqueta", "CONSULTAPRODUTOCODIGONUMERICO", { when: true, state: "somenteNumeros", desc: "true: o campo de busca aceita só números (tela legada, sem chamador no v2)." });

  item("PERMITECHECAGEMDEVERSAODOAPP", { kind: "param", label: "Checar atualização do app", default: true, ausente: "ligado", versoes: ["v1"],
    origem: { v1: V1 + "view/menus/dashboard/DashboardActivity.java:225", v2: "main/java/br/com/pricefy/view/menus/dashboard/DashboardActivity.java:226" },
    novo: "o v2 novo checa atualização no login, como o v2 atual (sem parâmetro); no v2 o parâmetro só é lido pela DashboardActivity legada, que não abre" });
  on("v1", "atividades", "PERMITECHECAGEMDEVERSAODOAPP", { when: false, tag: { on: { text: "Atividades", exact: true }, label: "sem checagem de atualização" }, desc: "Desligado: o app não procura versão nova na loja ao abrir o dashboard; o aviso de atualização (estado \"Atualização\" do login) nunca aparece." });

  item("LINGUA", { kind: "param", type: "enum", label: "Idioma do app", default: "pt", ausente: "idioma do aparelho", versoes: ["v1", "v2a", "novo"],
    options: [{ v: "pt", label: "Português (pt)" }, { v: "es", label: "Espanhol (es)" }, { v: "en", label: "Inglês (en)" }],
    origem: { v1: V1 + "view/login/LoginActivity.java:469", v2: V2 + "ui/activities/login/LoginActivity.java:512" },
    novo: "5 idiomas (D8); o protótipo só tem textos em pt-BR, então o idioma aparece como selo" });
  ["v1", "v2a", "novo"].forEach((v) => on(v, "login", "LINGUA", { when: (x) => x !== "pt", tag: { on: { text: "Entrar", up: "button" }, label: "textos no idioma escolhido" }, desc: "Troca o idioma de todos os textos do app depois do login." }));

  item("tiposEtiquetasAvulsas", { kind: "premissa", type: "enum", label: "Tipos de etiqueta avulsa da loja", default: "varios", ausente: "lista vazia",
    options: [{ v: "varios", label: "vários tipos" }, { v: "um", label: "um tipo só" }, { v: "nenhum", label: "nenhum" }], versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/menus/tags/NewTagActivity.java:95", v2: "main/java/br/com/pricefy/view/menus/tags/NewTagActivity.java:70" }, novo: SAME });
  [["v1", ["novaEtiqueta", "termicas", "auditoriaTipoEtiqueta", "auditoriaTermicaTipoEtiqueta"]], ["v2a", ["novaEtiqueta", "termicas"]], ["novo", ["novaEtiqueta", "termicas"]]].forEach(([v, ids]) => {
    on(v, ids, "tiposEtiquetasAvulsas", { when: "um", state: "tipoUnico", desc: "Um tipo só: a escolha é pulada e abre o leitor direto." });
    on(v, ids, "tiposEtiquetasAvulsas", { when: "nenhum", state: "vazio", desc: "Nenhum tipo: mostra o estado vazio." });
  });

  /* ======================= CONFIGURAÇÃO LOCAL ======================= */

  item("AMBIENTE_ADFS", { kind: "local", label: "Ambiente com login da empresa (ADFS)", default: false, ausente: "login com usuário e senha", versoes: ["v1", "v2a", "novo"],
    origem: { v1: V1 + "view/login/LoginActivity.java:208", v2: V2 + "ui/activities/login/LoginActivity.java:205" }, novo: SAME });
  on("v1", "login", "AMBIENTE_ADFS", { when: true, state: "modoAdfs", desc: "Ligado: somem usuário, senha e Entrar e aparece a página de login da empresa (SAML)." });
  on("v2a", "login", "AMBIENTE_ADFS", { when: true, state: "modoAdfs", desc: "Ligado: somem usuário, senha e Entrar e aparece a página de login da empresa (SAML)." });
  on("novo", "login", "AMBIENTE_ADFS", { when: true, state: "adfs", desc: "Ligado: o formulário dá lugar à página de login da empresa." });
})();

/* Itens lidos pelo app que não mudam nenhuma tela: ficam fora do editor e aparecem só na documentação. */
window.FLAGS_SEM_EFEITO = [
  { code: "AC-APP-PERMITE-CACHE-PRODUTOS", kind: "feature", motivo: "liga o cache local de produtos; muda desempenho, não a tela",
    origem: { v1: "main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:112", v2: "main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:113" } },
  { code: "AC-APP-PERMITE-ALTERAR-TEMA", kind: "feature", motivo: "declarada, mas o código que a usava está comentado",
    origem: { v1: "main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:76", v2: "main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:77" } },
  { code: "LEITURA_ETIQUETA_BALANCA", kind: "param", motivo: "configura como o código de balança é decodificado na leitura",
    origem: { v1: "main/java/br/com/pricefy/view/login/LoginActivity.java:480", v2: "main/java/v2/pricefy/ui/activities/login/LoginActivity.java:523" } },
  { code: "CompletaPesquisaGTINComZeroEsquerda", kind: "param", motivo: "completa o GTIN com zeros à esquerda antes da busca",
    origem: { v1: "main/java/br/com/pricefy/usecases/GetUserDataUseCases.java:363", v2: "main/java/br/com/pricefy/usecases/GetUserDataUseCases.java:379" } },
  { code: "CARACTERESEPARADORAUDITORIA", kind: "param", motivo: "separador usado para ler o QR code da auditoria",
    origem: { v1: "main/java/br/com/pricefy/model/menus/priceAudit/AuditProductQrCode.java:46", v2: "main/java/br/com/pricefy/model/menus/priceAudit/AuditProductQrCode.java:46" } },
  { code: "IMPTEMAETQ", kind: "param", motivo: "imprime etiquetas com fundo; não há controle na tela de impressão de etiquetas",
    origem: { v1: "main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:585", v2: "main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:576" } },
];
