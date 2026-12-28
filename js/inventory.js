/* Inventário de telas (gerado a partir do código; ver v2/docs/prototipo/inventario-telas.md). */
window.INVENTORY = {
 "v1": [
  {
   "id": "splash",
   "title": "Abertura",
   "group": "Acesso",
   "kind": "activity",
   "cls": "view/login/SplashActivity",
   "layout": "activity_splash (flavor shelf/pricefy)",
   "from": [],
   "reachable": true,
   "note": "launcher",
   "states": [
    {
     "id": "conteudo",
     "label": "Splash",
     "when": "padrão, por 2 s (SPLASH_DELAY) — SplashActivity.java:44-46,74",
     "shows": "Fundo branco com logo do flavor (shelf: splashscreen_icon; pricefy: ic_pricefylogo — app/src/<flavor>/res/layout/activity_splash.xml:17)",
     "hides": ""
    },
    {
     "id": "sessaoAtiva",
     "label": "Sessão ativa",
     "when": "SessionManager.isActive() e getUserContent com sucesso — SplashActivity.java:48-59",
     "shows": "Abre DashboardActivity limpando a pilha",
     "hides": "Splash"
    },
    {
     "id": "semSessao",
     "label": "Sem sessão / falha",
     "when": "sessão inativa ou getUserContent falhou — SplashActivity.java:61-72",
     "shows": "Abre LoginActivity (sem mensagem de erro)",
     "hides": "Splash"
    }
   ]
  },
  {
   "id": "login",
   "title": "Login",
   "group": "Acesso",
   "kind": "activity",
   "cls": "view/login/LoginActivity",
   "layout": "activity_login",
   "from": [
    "splash",
    "menu",
    "erroRede"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Login usuário/senha",
     "when": "padrão, SelectServerProvider.getLoginIsAdfs() == false — LoginActivity.java:217-221",
     "shows": "Versão \"Ver. x.y\" (139), logo, campo usuário (preenchido com o último login salvo, 386-387), campo senha, botão \"Entrar\", link sublinhado \"Escolher ambiente de acesso\"",
     "hides": "WebView ADFS e progress bar"
    },
    {
     "id": "modoAdfs",
     "label": "Login ADFS (WebView)",
     "when": "SelectServerProvider.getLoginIsAdfs() == true — LoginActivity.java:208-213",
     "shows": "WebView carregando <host>/Login/SamlLogin (fundo #E5E5E5)",
     "hides": "Campos usuário/senha e botão \"Entrar\""
    },
    {
     "id": "adfsCarregando",
     "label": "ADFS carregando",
     "when": "progresso da WebView < 100 — LoginActivity.java:353-361",
     "shows": "ProgressBar progressBarLogin",
     "hides": "ProgressBar ao chegar em 100%"
    },
    {
     "id": "dialogTokenAdfsInvalido",
     "label": "Token ADFS inválido",
     "when": "getUserContent falhou após capturar token — LoginActivity.java:318-334",
     "shows": "PopupDialog de erro \"Oops!\" / \"Token de autenticação inválido, tente novamente por favor.\" com botão OK (reabre o ADFS)",
     "hides": "WebView"
    },
    {
     "id": "carregando",
     "label": "Autenticando",
     "when": "ao tocar Entrar/IME done — LoginActivity.java:633 (fechado em 425/439 e no onResume 393-394)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "erroSenha",
     "label": "Senha inválida",
     "when": "errorType 0 (usuário e senha vazios, ou erro de rede/servidor onCallbackError) — LoginActivity.java:448-451; LoginViewModel.java:125-131,365-371",
     "shows": "Erro vermelho \"Senha inválida\" no campo senha (limpo ao digitar, 599)",
     "hides": ""
    },
    {
     "id": "erroUsuario",
     "label": "Usuário incorreto",
     "when": "errorType 1 (usuário vazio) — LoginActivity.java:443-446; LoginViewModel.java:132-138",
     "shows": "Erro vermelho \"Usuário incorreto\" no campo usuário",
     "hides": ""
    },
    {
     "id": "erroUsuarioSenha",
     "label": "Credenciais inválidas",
     "when": "errorType 2 (senha vazia ou falha de autenticação) — LoginActivity.java:443-451; LoginViewModel.java:139-145,307-313",
     "shows": "Erros \"Usuário incorreto\" e \"Senha inválida\" nos dois campos",
     "hides": ""
    },
    {
     "id": "semPermissaoApp",
     "label": "Sem permissão MN-APP-ATIVIDADES",
     "when": "errorType -1 (usuário sem MN-APP-ATIVIDADES) — LoginActivity.java:441; LoginViewModel.java:333-343",
     "shows": "Nada além de fechar o progresso (sem mensagem visível)",
     "hides": "Diálogo de progresso"
    },
    {
     "id": "toastTokenExpirado",
     "label": "Token expirado",
     "when": "extra tokenExpired == true — LoginActivity.java:202-204",
     "shows": "Toast longo \"Token de autenticação expirada\"",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado ocupa > 15% da tela — LoginActivity.java:525-529",
     "shows": "",
     "hides": "Logo image_pricefy_loginscreen"
    },
    {
     "id": "snackbarAtualizacao",
     "label": "Atualização baixada",
     "when": "InstallStatus.DOWNLOADED no onResume — LoginActivity.java:403-404,192-198",
     "shows": "Snackbar indefinida \"Uma atualização acabou de ser baixada.\" com ação RESTART",
     "hides": ""
    },
    {
     "id": "saasRedirecionaAdfs",
     "label": "Whitelist SaaS → ADFS",
     "when": "servidor SaaS e login na whitelist de outro ambiente ADFS — LoginActivity.java:614-622",
     "shows": "Troca para o modo ADFS (WebView)",
     "hides": "Campos de login"
    },
    {
     "id": "escolherBandeira",
     "label": "Escolher bandeira",
     "when": "usuário com várias bandeiras (chooseFlagLD) — LoginActivity.java:415-421",
     "shows": "Abre ChangeFlagActivity",
     "hides": ""
    },
    {
     "id": "atualizacaoFlexivel",
     "label": "Atualização disponível",
     "when": "Play Core UPDATE_AVAILABLE e FLEXIBLE permitido — LoginActivity.java:170-185",
     "shows": "Fluxo de atualização flexível do Google Play",
     "hides": ""
    }
   ]
  },
  {
   "id": "ambiente",
   "title": "Escolha de ambiente",
   "group": "Acesso",
   "kind": "activity",
   "cls": "SelectServerActivity",
   "layout": "activity_server",
   "from": [
    "login"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — SelectServerActivity.java:22-29",
     "shows": "Toolbar com seta voltar (sem título), logo, campo de código do ambiente preenchido com o host atual (SelectServerProvider.getHostName()), botão \"Confirmar\"",
     "hides": ""
    },
    {
     "id": "botaoDesabilitado",
     "label": "Confirmar desabilitado",
     "when": "campo de ambiente vazio — SelectServerActivity.java:51-56 (layout activity_server.xml:72 já começa enabled=false)",
     "shows": "Botão \"Confirmar\" desabilitado; erro do campo limpo a cada digitação",
     "hides": ""
    },
    {
     "id": "erroCodigoInvalido",
     "label": "Código inválido",
     "when": "SelectServerProvider.isValidServer(...) == false ao confirmar — SelectServerActivity.java:65-73",
     "shows": "Mensagem de erro vermelha \"Código inválido\" abaixo do campo (textInputEdtServer)",
     "hides": ""
    },
    {
     "id": "ambienteValido",
     "label": "Ambiente válido",
     "when": "isValidServer == true — SelectServerActivity.java:67-70",
     "shows": "Tela fecha com RESULT_OK; LoginActivity reavalia modo ADFS (LoginActivity.java:565-566)",
     "hides": "Tela inteira"
    }
   ]
  },
  {
   "id": "bandeira",
   "title": "Bandeiras",
   "group": "Acesso",
   "kind": "activity",
   "cls": "view/login/ChangeFlagActivity",
   "layout": "change_flag_activity (item_selectable_radio_button)",
   "from": [
    "login",
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar bandeira",
     "when": "padrão — ChangeFlagActivity.java:193-223",
     "shows": "Toolbar com voltar, título \"Selecione a bandeira\", lista de RadioButtons inflados (item_selectable_radio_button) com o nome de cada bandeira — a primeira já marcada — e botão \"Entrar\"",
     "hides": ""
    },
    {
     "id": "toastErroLogin",
     "label": "Erro ao continuar login",
     "when": "loginError com errorType != -1 — ChangeFlagActivity.java:121-127",
     "shows": "Toast curto \"Ops:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "semPermissaoApp",
     "label": "Sem permissão",
     "when": "loginError com errorType -1 — ChangeFlagActivity.java:125",
     "shows": "Nenhuma mensagem",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Erro do ViewModel",
     "when": "ChangeFlagActivityViewModel.singleErrorLD — ChangeFlagActivity.java:98-109",
     "shows": "PopupDialog de erro \"Oops!\" com a mensagem",
     "hides": ""
    },
    {
     "id": "logado",
     "label": "Login concluído",
     "when": "isLogged == true — ChangeFlagActivity.java:131-143",
     "shows": "Abre DashboardActivity (afterLogin) limpando a pilha",
     "hides": ""
    }
   ]
  },
  {
   "id": "menu",
   "title": "Menu lateral (home)",
   "group": "Início",
   "kind": "activity",
   "cls": "view/menus/dashboard/DashboardActivity",
   "layout": "activity_dashboard (app_bar_dashboard, nav_header_dashboard, menu activity_dashboard_drawer)",
   "from": [
    "splash",
    "login",
    "bandeira"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Dashboard com drawer",
     "when": "padrão — DashboardActivity.java:125-147,388-442; fragmento inicial via DashboardNavController.kt:210-219",
     "shows": "Toolbar com hambúrguer e título \"Atividades\"; conteúdo DashboardListFragment; drawer com cabeçalho (logo do cliente, nome da loja ou \"Selecione a loja\", link \"Trocar loja\", nome e e-mail do usuário), itens de menu permitidos (títulos normalizados: só a 1ª letra maiúscula, DashboardNavController.kt:314-330) e rodapé com \"Sair\" e versão \"Ver. x\"",
     "hides": "\"Trocar bandeira\" (444)"
    },
    {
     "id": "menuAtividades",
     "label": "Item Atividades",
     "when": "sempre visível — app/src/shelf/res/menu/activity_dashboard_drawer.xml:9-11",
     "shows": "\"Atividades\" → DashboardListFragment",
     "hides": ""
    },
    {
     "id": "menuEtiquetas",
     "label": "Item Etiquetas",
     "when": "oculto se AC-APP-PERMITE-CONFERENCIA-ETIQUETA ou sem MN-APP-ETQ-AVULSA — DashboardNavController.kt:50-57",
     "shows": "\"Etiquetas\" → LooseTagsListFragment",
     "hides": "Item quando sem permissão"
    },
    {
     "id": "menuConferenciaEtiquetas",
     "label": "Item Etiquetas (conferência)",
     "when": "visível só com AC-APP-PERMITE-CONFERENCIA-ETIQUETA — DashboardNavController.kt:50-53",
     "shows": "\"Etiquetas\" (mesmo título) → LooseTagsListFragment com Params(true) (modo conferência)",
     "hides": "Item quando sem a permissão"
    },
    {
     "id": "menuEtiquetasTermicas",
     "label": "Item Etiquetas avulsas térmicas",
     "when": "oculto sem MN-APP-ETIQUETA-AVULSA-BLUETOOTH — DashboardNavController.kt:95-100",
     "shows": "\"Etiquetas avulsas termicas\" → ChoseTagTypeActivity",
     "hides": ""
    },
    {
     "id": "menuAuditoriaPrecos",
     "label": "Item Auditoria de preços",
     "when": "oculto sem MN-APP-AUDITORIA — DashboardNavController.kt:46-48",
     "shows": "\"Auditoria de preços\" → CommonAuditFragment",
     "hides": ""
    },
    {
     "id": "menuAuditoriaTermica",
     "label": "Item Auditoria de preços térmica",
     "when": "oculto sem MN-APP-AUDITORIA-BLUETOOTH — DashboardNavController.kt:92-94",
     "shows": "\"Auditoria de preços térmica\" → TermicAuditFragment",
     "hides": ""
    },
    {
     "id": "menuAuditoriaCartazes",
     "label": "Item Auditoria de cartazes",
     "when": "oculto sem MN-APP-AUDITORIA-CARTAZ — DashboardNavController.kt:89-91",
     "shows": "\"Auditoria de cartazes\" → PosterAuditFragment",
     "hides": ""
    },
    {
     "id": "menuFacing",
     "label": "Item Facing",
     "when": "oculto sem MN-APP-FACING — DashboardNavController.kt:58-60",
     "shows": "\"Facing\" → FacingFragment",
     "hides": ""
    },
    {
     "id": "menuCartazesAvulsos",
     "label": "Item Cartazes avulsos",
     "when": "oculto sem MN-APP-CARTAZ_AVULSO — DashboardNavController.kt:61-63",
     "shows": "\"Cartazes avulsos\" → PosterSeparateFragment",
     "hides": ""
    },
    {
     "id": "menuFitas",
     "label": "Item Fitas",
     "when": "oculto sem MN-APP-FITAS — DashboardNavController.kt:64-66",
     "shows": "\"Fitas\" → FitasHomeFragment",
     "hides": ""
    },
    {
     "id": "menuConsultaProdutos",
     "label": "Item Consulta de produtos",
     "when": "oculto sem MN-APP-CONSULTA-PRECO-PROMOCAO — DashboardNavController.kt:109-111",
     "shows": "\"Consulta de produtos\" → ProductConsultationListFragment",
     "hides": ""
    },
    {
     "id": "menuComunicados",
     "label": "Item Comunicados",
     "when": "oculto sem MN-SINALIZACAO-COMUNICADOS-ANGULAR E AC-APP-PERMITE-DOWNLOAD — DashboardNavController.kt:101-103; FeaturePermissionsSingleton.java:244-246",
     "shows": "\"Comunicados\" → CommunicationFragment",
     "hides": ""
    },
    {
     "id": "menuHistoricoImpressao",
     "label": "Item Histórico de impressão",
     "when": "oculto sem AC-APP-PERMITE-HISTORICO — DashboardNavController.kt:67-69",
     "shows": "\"Histórico de impressão\" → PrintHistoryMainFragment",
     "hides": ""
    },
    {
     "id": "menuSolicitacaoRebaixa",
     "label": "Item Solicitação de rebaixa",
     "when": "oculto sem MN-APP-SOLICITACAO-REBAIXA — DashboardNavController.kt:70-72",
     "shows": "\"Solicitação de rebaixa\" → RequestDemoteFragment",
     "hides": ""
    },
    {
     "id": "menuAssociarEsl",
     "label": "Item Associar etiqueta eletrônica",
     "when": "visível só se MN-APP-ASSOCIA-ESL e NÃO MN-APP-NOVO-ASSOCIA-ESL — DashboardNavController.kt:77-87",
     "shows": "\"Associar etiqueta eletrônica\" → AssociateElectronicTagsFragmentParent",
     "hides": ""
    },
    {
     "id": "menuEtiquetasEletronicas",
     "label": "Item Etiquetas eletrônicas (novo)",
     "when": "visível só se MN-APP-ASSOCIA-ESL e MN-APP-NOVO-ASSOCIA-ESL — DashboardNavController.kt:77-81",
     "shows": "\"Etiquetas eletrônicas\" → ElectronicTagsFragment",
     "hides": ""
    },
    {
     "id": "menuAssociarPratos",
     "label": "Item Associar pratos",
     "when": "oculto sem MN-APP-ASSOCIA-PRATO — DashboardNavController.kt:73-75",
     "shows": "\"Associar pratos\" → AssociatePlatesFragmentParent",
     "hides": ""
    },
    {
     "id": "menuCentralAjuda",
     "label": "Item Central de ajuda",
     "when": "sempre visível — activity_dashboard_drawer.xml:83-85",
     "shows": "\"Central de ajuda\" → FAQHomeFragment",
     "hides": ""
    },
    {
     "id": "menuImpressoraPortatil",
     "label": "Item Conectar impressora portátil",
     "when": "oculto se não tiver MN-APP-AUDITORIA-BLUETOOTH nem MN-APP-ETIQUETA-AVULSA-BLUETOOTH — DashboardNavController.kt:104-107",
     "shows": "\"Conectar impressora portátil\" → MobilePrintersConnectActivity",
     "hides": ""
    },
    {
     "id": "lojaUnica",
     "label": "Loja única",
     "when": "DashboardStoresSingleton com 1 loja — DashboardActivity.java:435-438",
     "shows": "Loja definida automaticamente",
     "hides": "Link \"Trocar loja\""
    },
    {
     "id": "nomeLoja",
     "label": "Nome da loja",
     "when": "loja salva em SharedPreferences ou ObserverStore — DashboardActivity.java:544-555",
     "shows": "Nome da loja no cabeçalho (senão fica \"Selecione a loja\")",
     "hides": ""
    },
    {
     "id": "trocarBandeira",
     "label": "Trocar bandeira",
     "when": "checkFlagsExistence retorna várias bandeiras — DashboardActivity.java:444-454; clique 467-482",
     "shows": "Link \"Trocar bandeira\" no cabeçalho → ChangeFlagActivity",
     "hides": ""
    },
    {
     "id": "dialogSelecionarLoja",
     "label": "Selecionar loja pós-login",
     "when": "extra afterLogin, mais de uma loja e loja já resolvida (texto ≠ \"Selecione a loja\") — DashboardActivity.java:498-509",
     "shows": "StoresDialog aberto automaticamente",
     "hides": ""
    },
    {
     "id": "dialogTrocarLoja",
     "label": "Trocar loja",
     "when": "toque em \"Trocar loja\" — DashboardActivity.java:426-429",
     "shows": "StoresDialog",
     "hides": ""
    },
    {
     "id": "toolbarImpressao",
     "label": "Toolbar com imprimir",
     "when": "título = Etiquetas / Conferência de etiquetas / Comunicados — DashboardActivity.java:656-663",
     "shows": "Ícone de impressora",
     "hides": "Sino, scanner e menu"
    },
    {
     "id": "toolbarFacing",
     "label": "Toolbar Facing",
     "when": "título = Facing — DashboardActivity.java:665-671",
     "shows": "Ícone de scanner (abre ReadEanFacingMLKit, 644-646)",
     "hides": "Sino, impressora e menu"
    },
    {
     "id": "toolbarSemAcoes",
     "label": "Toolbar sem ações",
     "when": "título = Cartazes avulsos ou qualquer outro — DashboardActivity.java:672-691",
     "shows": "Só o título",
     "hides": "Sino, impressora, scanner e menu"
    },
    {
     "id": "botoesDinamicos",
     "label": "Botões ligados pelo fragmento",
     "when": "fragmento chama activatePrintButton/activateMenuButton/printBtnSetVisible — DashboardActivity.java:696-721",
     "shows": "Impressora e/ou botão de menu conforme o fragmento",
     "hides": "Idem"
    },
    {
     "id": "imprimirAssistente",
     "label": "Imprimir com assistente",
     "when": "clique em imprimir sem fragmento tratando, após permissão de armazenamento, com AC-APP-PERMITE-ASSISTENTE-IMPRESSAO — DashboardActivity.java:615-623",
     "shows": "Pede permissão WRITE_EXTERNAL_STORAGE e abre o assistente de impressão (TagPrintAssist)",
     "hides": ""
    },
    {
     "id": "imprimirSemAssistente",
     "label": "Imprimir sem assistente",
     "when": "sem AC-APP-PERMITE-ASSISTENTE-IMPRESSAO — DashboardActivity.java:624-631",
     "shows": "PrintTagsActivity se só 1 formato de etiqueta; senão FormatTagsGroupActivity",
     "hides": ""
    },
    {
     "id": "snackbarAtualizacao",
     "label": "Atualização baixada",
     "when": "InstallStatus.DOWNLOADED no onResume, exceto flavor grupoCasasBahia ou parâmetro PERMITECHECAGEMDEVERSAODOAPP = false/nao — DashboardActivity.java:222-228,284-295,268-278",
     "shows": "Snackbar \"Uma atualização acabou de ser baixada.\" com RESTART",
     "hides": ""
    },
    {
     "id": "deepLinkFragType",
     "label": "Fragmento por fragType",
     "when": "extra fragType 2..10 — DashboardNavController.kt:222-306",
     "shows": "2 Etiquetas, 3 Auditoria, 4 Facing, 5/6 Cartazes avulsos, 7 Rebaixa, 8 Associar ESL, 9 Comunicados, 10 Associar pratos; outro valor → Atividades",
     "hides": ""
    },
    {
     "id": "sessaoPerdida",
     "label": "Sessão perdida",
     "when": "UserSingleton ou DashboardStoresSingleton vazio — DashboardActivity.java:131-132,204-215,402-408,431-433",
     "shows": "Volta para SplashActivity limpando a pilha",
     "hides": "Dashboard"
    },
    {
     "id": "logout",
     "label": "Sair",
     "when": "toque em \"Sair\" — DashboardActivity.java:416-421",
     "shows": "Logout e limpeza da sessão",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividades",
   "title": "Atividades",
   "group": "Início",
   "kind": "fragment",
   "cls": "view/menus/dashboard/DashboardListFragment",
   "layout": "fragment_dashboard_list / fragment_empty_dashboard",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de atividades",
     "when": "há itens em algum grupo — DashboardListFragment.java:178-218",
     "shows": "Toolbar \"Atividades\"; ExpandableListView com grupos expandidos (cabeçalho group_dashboard com seta para cima/baixo, DashboardAdapter.java:102-108) e itens item_dashboard (nome do lote, quantidade, tempo \"há N dia(s)/hora(s)/minuto(s)\", \"ontem\", \"agora\", \"semana\" ou data \"dd de MMM\", DashboardAdapter.java:140-156,172-243)",
     "hides": "Layout vazio"
    },
    {
     "id": "grupoPositivacoes",
     "label": "Positivações pendentes (tipo 0)",
     "when": "dashboardList.positivacoes não vazio (sem permissão exigida) — DashboardListFragment.java:123-134,197-200",
     "shows": "Grupo \"Positivações Pendentes\"; itens com \"%d positivação/positivações\"; toque abre PositivationActivity",
     "hides": ""
    },
    {
     "id": "grupoLotesEtiquetas",
     "label": "Lotes de etiquetas (tipo 1)",
     "when": "loteImpressao não vazio, AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE e lote não emImpressao — DashboardListFragment.java:101-121,202-205",
     "shows": "Grupo \"Lotes de Etiquetas Pendentes\"; itens \"%d etiqueta(s)\"; toque abre PrintTagsLotActivity",
     "hides": "Grupo sem a permissão"
    },
    {
     "id": "grupoLotesCartazes",
     "label": "Lotes de cartazes (tipo 2)",
     "when": "loteCartazes não vazio e AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE — DashboardListFragment.java:136-161,207-210",
     "shows": "Grupo \"Lotes de Cartazes Pendentes\"; itens \"%d cartaz/cartazes\"; toque abre ListPostersLotActivity",
     "hides": "Grupo sem a permissão"
    },
    {
     "id": "cardSinalizacoes",
     "label": "Card de sinalizações",
     "when": "dashboardViewModel.hasSign() (cartazes, etiquetas ou comunicados vencendo ontem/hoje/amanhã) — DashboardListFragment.java:188-192",
     "shows": "Card \"Veja sinalizações vencidas e próximas do vencimento.\" com botão \"Ver mais\" (abre SignsActivity, 241-246)",
     "hides": "Card quando não há sinalização (padrão GONE, 349)"
    },
    {
     "id": "soSinalizacoes",
     "label": "Só sinalizações",
     "when": "nenhum lote/positivação mas hasSign() — DashboardListFragment.java:167-168,182-186",
     "shows": "Card de sinalizações",
     "hides": "Lista expansível"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "até a resposta de getDashboard — DashboardListFragment.java:69,237 (o progressDialog é criado mas nunca exibido)",
     "shows": "Tela em branco (sem indicador)",
     "hides": "Card de sinalizações"
    },
    {
     "id": "vazio",
     "label": "Sem atividades",
     "when": "sem itens e sem sinalizações — DashboardListFragment.java:164-177",
     "shows": "fragment_empty_dashboard inflado com \"Nenhuma atividade pendente\"",
     "hides": "Lista e card de sinalizações"
    },
    {
     "id": "erroRede",
     "label": "Erro de carregamento",
     "when": "errorDash com errorType 1 (falha de API ou sem loja) — DashboardListFragment.java:224-234; DashboardViewModel.java:305-313,160",
     "shows": "Layout vazio \"Nenhuma atividade pendente\" + Toast longo com a mensagem (ex. \" Nenhuma loja selecionada.\")",
     "hides": "Lista e card"
    },
    {
     "id": "erroInesperado",
     "label": "Payload nulo",
     "when": "errorType 0 — DashboardListFragment.java:233-234; DashboardViewModel.java:294-298",
     "shows": "Toast \"Ocorreu um erro inesperado.\" (layout não muda)",
     "hides": ""
    },
    {
     "id": "sessaoPerdida",
     "label": "Sessão perdida",
     "when": "UserSingleton vazio no onResume — DashboardListFragment.java:329-334",
     "shows": "Abre SplashActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetas",
   "title": "Etiquetas (avulsas / conferência)",
   "group": "Etiquetas",
   "kind": "fragment",
   "cls": "view/menus/tags/LooseTagsListFragment",
   "layout": "fragment_loose_tags_list / fragment_loose_tags_conference",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de etiquetas avulsas",
     "when": "padrão: GenericDAO.getEtiquetas() com itens — LooseTagsListFragment.java:130",
     "shows": "layoutList visível com lstLooseTags (SwipeMenuListView, LooseTagsAdapter: um card por etiqueta salva localmente); FAB fbAdd (+) no canto inferior; título da toolbar do Dashboard \"Etiquetas\" (R.string.loose_tags, setado em LooseTagsListFragment.java:145); botão Imprimir (ibtnToolbarPrint) visível na toolbar via ObserverPrintBtn.setVisible(true) (LooseTagsListFragment.java:136)",
     "hides": "layoutEmptyList"
    },
    {
     "id": "modoConferencia",
     "label": "Modo conferência de etiquetas",
     "when": "argumento \"parameters\" = Params(isConference=true) — enviado pelo menu nav_tags_conference do DashboardNavController (flavors shelf/pricefy, DashboardNavController.kt:132) quando FeaturePermissionsSingleton.haveAcAppPermiteConferenciaEtiqueta() (AC-APP-PERMITE-CONFERENCIA-ETIQUETA; DashboardNavController.kt:50 esconde nav_tags e mantém nav_tags_conference); lido em LooseTagsListFragment.java:93-96",
     "shows": "Visualmente idêntica ao modo normal: o título continua \"Etiquetas\" (o setToolbarTitle(loose_tags_conference) está comentado em LooseTagsListFragment.java:149-155 e o item de menu também usa @string/loose_tags). A única diferença é propagada: o FAB repassa o Params para NewTagActivity (LooseTagsListFragment.java:187) → ReadEanActivityMLKit, que passa a exibir o diálogo \"Deseja criar a etiqueta?\" antes de inserir (ver eanReader/ReadEanActivityMLKit.modoConferencia)",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Nenhuma etiqueta criada",
     "when": "GenericDAO.getEtiquetas() vazio (após deleteAllOldTags) — LooseTagsListFragment.java:124-129",
     "shows": "layoutEmptyList (include fragment_empty_tags_list): \"Nenhuma etiqueta criada\" + \"Crie novas etiquetas e divulgue melhor os seus produtos.\"; FAB (+) continua visível",
     "hides": "layoutList; botão Imprimir da toolbar (ObserverPrintBtn.setVisible(false), LooseTagsListFragment.java:128)"
    },
    {
     "id": "carregando",
     "label": "Carregando premissa",
     "when": "initFragment: progressDialog.show() antes de printTagViewModel.getPremise() — LooseTagsListFragment.java:83 (fecha em :65 ou :79)",
     "shows": "CustomProgressDialog modal \"Carregando\" sobre a lista",
     "hides": ""
    },
    {
     "id": "erroPremissa",
     "label": "Erro ao carregar premissa",
     "when": "SingleError observado — LooseTagsListFragment.java:71-81; se error.getErrorType()==0 (:72)",
     "shows": "Toast longo com error.getErrorMessage() (:80); se errorType==0, layoutEmptyList é esvaziado e recebe fragment_empty_dashboard inflado (\"Nenhuma atividade pendente\") (:73-77)",
     "hides": "layoutList (somente quando errorType==0)"
    },
    {
     "id": "swipeExcluir",
     "label": "Excluir etiqueta por swipe",
     "when": "arrastar item para a esquerda (SwipeMenuCreator, LooseTagsListFragment.java:101-115) e tocar no ícone — :173-180",
     "shows": "Botão vermelho com ícone de lixeira (ic_remove, fundo backgroundRed) à direita do item; ao tocar exclui sem confirmação e recarrega a lista (pode cair no estado vazio)",
     "hides": ""
    },
    {
     "id": "reabrirFormatos",
     "label": "Reabrir seleção de formatos",
     "when": "onResume com extra \"haveMoreItem\"=true na Intent da Activity hospedeira — LooseTagsListFragment.java:205-210",
     "shows": "Abre FormatTagsGroupActivity automaticamente (CLEAR_TOP|SINGLE_TOP)",
     "hides": ""
    }
   ]
  },
  {
   "id": "termicas",
   "title": "Etiquetas Avulsas Térmicas (tipo)",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "view/menus/termicTags/ChoseTagTypeActivity",
   "layout": "activity_new_tag",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Etiqueta térmica — seleção do tipo",
     "when": "padrão: ≥2 tipos de etiqueta avulsa compatíveis com impressora térmica — ChoseTagTypeActivity.java:116-121",
     "shows": "Layout activity_new_tag: \"SELECIONE O TIPO\" e lista (NewTagAdapter); toque abre TermicReadEanActivityMLKit do tipo (:131-138)",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "filtroTermica",
     "label": "Somente tipos de impressora térmica",
     "when": "tipos com impressoraTermica == false são removidos — ChoseTagTypeActivity.java:85-103 / :124-127",
     "shows": "Apenas tipos com impressoraTermica true ou nulo",
     "hides": "tipos marcados como não térmicos"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia após o filtro — ChoseTagTypeActivity.java:105-107",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\", \"Verifique com a administração do setor\" e botão \"IR PARA ATIVIDADES\" (:140-144)",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "tagTypeLst.size()==1 — ChoseTagTypeActivity.java:108-115",
     "shows": "Abre direto TermicReadEanActivityMLKit; ao retornar fecha (:61-66)",
     "hides": "lista"
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "menu nav_termic_tags do DashboardNavController (visível só com haveMnAppEtiquetaAvulsaBluetooth) — DashboardNavController.kt (shelf/pricefy)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoria",
   "title": "Auditoria de preços",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/CommonAuditFragment",
   "layout": "fragment_price_audit",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:102-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:192-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:198-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:105-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:209-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:93-99",
     "shows": "Relança DashboardActivity com fragType=1 limpando a pilha",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "menu price_audit (visível com haveMnAuditPermission) — DashboardNavController.kt (shelf/pricefy) do v1",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTermica",
   "title": "Auditoria de preços térmica",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/TermicAuditFragment",
   "layout": "fragment_price_audit",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:102-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:192-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:198-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:105-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:209-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:93-99",
     "shows": "Relança DashboardActivity com fragType=1 limpando a pilha",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "menu price_audit_termic (visível com haveMnAppAuditoriaBlueetooth) — DashboardNavController.kt (shelf/pricefy) do v1",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaCartazes",
   "title": "Auditoria de cartazes",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/PosterAuditFragment",
   "layout": "fragment_price_audit",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:102-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:192-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:198-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:105-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:209-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:93-99",
     "shows": "Relança DashboardActivity com fragType=1 limpando a pilha",
     "hides": ""
    },
    {
     "id": "carregandoDinamicas",
     "label": "Baixando dinâmicas de cartaz",
     "when": "premissa de cartazes ou Dynamic ausente ao iniciar — PosterAuditFragment.java:41-63",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha nas dinâmicas",
     "when": "premiseFounded == false — PosterAuditFragment.java:51-52",
     "shows": "Toast curto \"Não foi possível baixar as dinamicas\"",
     "hides": ""
    },
    {
     "id": "iniciar",
     "label": "Iniciar",
     "when": "premissa disponível — PosterAuditFragment.java:69-79",
     "shows": "Abre a câmera PosterAuditMLKit; ao terminar relança DashboardActivity (fragType=1)",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazes",
   "title": "Cartazes Avulsos",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateFragment",
   "layout": "fragment_poster_separate (fragment_empty_poster_separate_list)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de cartazes avulsos",
     "when": "padrão: há cartazes salvos localmente (viewModel.showPoster()) — PosterSeparateFragment.java:175-182",
     "shows": "Toolbar 'Cartazes Avulsos' (PosterSeparateFragment.java:190); lista lstSeparatePosters (SwipeMenuListView com ProductCartazItemAdapter; arrastar à esquerda revela botão vermelho de excluir com ícone ic_remove, PosterSeparateFragment.java:128-146); FAB fbAdd; item de menu de impressão action_print_poster visível (PosterSeparateFragment.java:97)",
     "hides": "layoutEmptyList"
    },
    {
     "id": "vazio",
     "label": "Nenhum cartaz criado",
     "when": "viewModel.showPoster() == false (nenhum cartaz no repositório local) — PosterSeparateFragment.java:185",
     "shows": "layoutEmptyList (include fragment_empty_poster_separate_list): ícone, 'Nenhum cartaz criado' e 'Crie novos cartazes e divulgue melhor os seus produtos.'; FAB fbAdd",
     "hides": "item de menu action_print_poster (PosterSeparateFragment.java:97). Obs.: o código não esconde layoutDataList (XML visível por padrão, fragment_poster_separate.xml:35) — após apagar o último cartaz a lista antiga pode continuar visível sob o vazio"
    },
    {
     "id": "carregandoDinamicas",
     "label": "Carregando premissa/dinâmicas",
     "when": "PremiseSingleton.getPremiseCartazes()==null ou Dynamic.getInstance()/getContent()==null — PosterSeparateFragment.java:208-225",
     "shows": "CustomProgressDialog 'Carregando' (não cancelável)",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha ao baixar dinâmicas",
     "when": "observer getLoadPremisePoster recebe false — PosterSeparateFragment.java:216-218",
     "shows": "Toast 'Não foi possível baixar as dinamicas'",
     "hides": "progress dialog"
    },
    {
     "id": "buscaManualPriorizada",
     "label": "Novo cartaz por busca manual",
     "when": "FAB clicado e parâmetro PRIORIZA_BUSCA_MANUAL_SHELF == true — PosterSeparateFragment.java:232-237",
     "shows": "abre ProductPosterSearchActivity (busca por texto); ao voltar com SHOW_SNACK_BAR=true mostra Snackbar 'Cartaz salvo com sucesso.' (PosterSeparateFragment.java:164-170)",
     "hides": ""
    },
    {
     "id": "leituraCodigoBarras",
     "label": "Novo cartaz por câmera",
     "when": "FAB clicado e PRIORIZA_BUSCA_MANUAL_SHELF ausente/false — PosterSeparateFragment.java:239-250",
     "shows": "leitor ReadEanPosterActivityMLKit (câmera ML Kit); ao finalizar com SHOW_SNACK_BAR=true mostra Snackbar 'Cartaz salvo com sucesso.'",
     "hides": ""
    },
    {
     "id": "imprimirComAssistente",
     "label": "Imprimir via assistente",
     "when": "menu action_print_poster e permissão AC-APP-PERMITE-ASSISTENTE-IMPRESSAO (haveAcPermiteAssistentImpressao) — PosterSeparateFragment.java:104-116",
     "shows": "LocalRepositoryPosterPrintAssist → PrintAssistActivity/StartupScreen ('Assistente de impressão'); ao parar, recarrega a lista após 750 ms",
     "hides": ""
    },
    {
     "id": "imprimirSemAssistente",
     "label": "Imprimir por formato",
     "when": "menu action_print_poster sem permissão AC-APP-PERMITE-ASSISTENTE-IMPRESSAO — PosterSeparateFragment.java:117-120",
     "shows": "abre FormatScreenActivity (escolha de formato)",
     "hides": ""
    },
    {
     "id": "excluirCartaz",
     "label": "Excluir cartaz (swipe)",
     "when": "swipe à esquerda + toque no botão vermelho (index 0) — PosterSeparateFragment.java:261-269",
     "shows": "cartaz removido do DAO e lista recarregada sem confirmação (pode cair no estado vazio)",
     "hides": "item excluído"
    }
   ]
  },
  {
   "id": "fitas",
   "title": "Fitas",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitasHomeFragment",
   "layout": "fragment_fitas",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Fitas",
     "when": "padrão (menu nav_fitas dos flavors shelf/pricefy) — FitasHomeFragment.java:82-90",
     "shows": "toolbar 'Fitas'; ilustração 'Fitas personalizadas' / 'Crie novas fitas e personalize seus produtos'; FAB fbAdd",
     "hides": ""
    },
    {
     "id": "carregandoDinamicas",
     "label": "Carregando dinâmicas",
     "when": "premissa de cartazes ou Dynamic nulos — FitasHomeFragment.java:101-119",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha ao baixar",
     "when": "premiseFounded false — FitasHomeFragment.java:109-111",
     "shows": "Toast 'Não foi possível baixar as dinamicas'",
     "hides": ""
    },
    {
     "id": "semDinamicaFita",
     "label": "Sem dinâmica FITA",
     "when": "fillPosterWithoutProductForFitas() nulo/vazio — FitasHomeFragment.java:125-129",
     "shows": "Toast 'Nenhuma dinâmica tipo fita encontrada.'",
     "hides": ""
    },
    {
     "id": "novaFita",
     "label": "Nova fita",
     "when": "FAB com dinâmica FITA — FitasHomeFragment.java:131-133",
     "shows": "abre FitasMainActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "facing",
   "title": "Facing",
   "group": "Facing",
   "kind": "fragment",
   "cls": "view/menus/facing/FacingFragment",
   "layout": "fragment_facing",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingFragment.java:41-49, 131-135",
     "shows": "Título \"Facing\" na toolbar da activity; campo de busca (limpo em onResume, linha 53), ícone de busca e botão de ler código de barras",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "performSearch — FacingFragment.java:87-92",
     "shows": "Diálogo \"Carregando\" (show seguido de hide imediato)",
     "hides": ""
    },
    {
     "id": "toastCampoVazio",
     "label": "Campo de busca vazio",
     "when": "toque na lupa com texto vazio — FacingFragment.java:124-126",
     "shows": "Toast \"Preencha o campo de busca antes!\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "facingLD — FacingFragment.java:60-71",
     "shows": "Abre FacingConfigActivity (extra Id)",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — FacingFragment.java:73-82",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "leitorCodigo",
     "label": "Leitor de código",
     "when": "toque em facing_readBarCodeBtn — FacingFragment.java:95-102",
     "shows": "Abre ReadEanFacingMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "consulta",
   "title": "Consulta de Produtos",
   "group": "Consulta de produto",
   "kind": "fragment",
   "cls": "view/menus/productConsultation/ProductConsultationListFragment",
   "layout": "fragment_product_consultation",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Últimas buscas",
     "when": "padrão — histórico local do usuário com itens — ProductConsultationListFragment.java:107-120",
     "shows": "Título \"Ultimas buscas\" + lista (mais recentes primeiro) com GTIN e ícone X para remover; FAB \"Buscar\"",
     "hides": "layoutEmptyList"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "histórico vazio (inclusive após remover o último) — ProductConsultationListFragment.java:87-88, :112-115",
     "shows": "Ícone + \"Consulta de Produtos\" + \"Pressione o botão abaixo e busque produtos utilizando a câmera ou campo de busca\"; FAB \"Buscar\"",
     "hides": "layoutList"
    },
    {
     "id": "leitorCodigo",
     "label": "Leitor de código",
     "when": "clique no FAB — ProductConsultationListFragment.java:139-166",
     "shows": "GenericMLBarcodeReader (câmera/campo de busca); ao fechar a lista é recarregada",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Consultando produto",
     "when": "código lido/produto escolhido — ProductConsultationListFragment.java:169-172",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "getDadosProduto sucesso — ProductConsultationListFragment.java:185-190",
     "shows": "Abre ProductDetailsActivity com extra barcode",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "falha em getHistorico/getDadosProduto — ProductConsultationListFragment.java:200-213, :218-238",
     "shows": "PopupDialog tema aviso \"Aviso\" / \"Produto não encontrado\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "comunicados",
   "title": "Comunicados",
   "group": "Comunicados",
   "kind": "fragment",
   "cls": "view/menus/communication/CommunicationFragment",
   "layout": "fragment_communication (item_communication)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de comunicados",
     "when": "padrão — comunicados vigentes não impressos da loja (>0) — CommunicationFragment.kt:93-97, :110-117",
     "shows": "Toolbar \"Comunicados\"; RecyclerView com nome do lote + formato e divisor (exceto no último item, :175-179); botão de impressão global da Dashboard visível (ObserverPrintBtn)",
     "hides": "emptyListCommunication"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "lista vazia — CommunicationFragment.kt:98-99, :119-126 (também é o estado inicial do layout)",
     "shows": "Ícone + \"Nenhum comunicado disponível\" / \"A loja não recebeu nenhum comunicado para imprimir até o momento.\"",
     "hides": "recycle_view_communications; botão de impressão global (ObserverPrintBtn.setVisible(false))"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "getValidCommunicates (abertura, troca de loja, retorno do detalhe, assistente com remoção) — CommunicationFragment.kt:128-129, :224-226",
     "shows": "CustomProgressDialog \"Carregando\" (não cancelável)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationFragment.kt:103-107",
     "shows": "Apenas fecha o progress (Toast criado sem .show(), nunca aparece); mantém estado anterior",
     "hides": ""
    },
    {
     "id": "retornoDetalhe",
     "label": "Retorno do detalhe",
     "when": "CommunicationDetailActivity retorna RESULT_OK — CommunicationFragment.kt:63-72",
     "shows": "Toast com \"resultado\" (\"Download realizado com sucesso\") e lista recarregada",
     "hides": ""
    },
    {
     "id": "assistenteImpressao",
     "label": "Assistente de impressão",
     "when": "botão de impressão global pressionado — CommunicationFragment.kt:87-88, :201-217",
     "shows": "CommunicationPrintAssist (CommunicationPrintScreen); ao fechar recarrega se algo foi baixado/impresso",
     "hides": ""
    }
   ]
  },
  {
   "id": "historico",
   "title": "Histórico de impressão",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/PrintHistoryMainFragment",
   "layout": "fragment_print_history",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Abas do histórico",
     "when": "padrão — PrintHistoryMainFragment.java:120-129, :152-155",
     "shows": "Toolbar \"Histórico de Impressão\"; TabLayout com abas \"Lotes\" (TabHistoryLotsFragment, selecionada) e \"Avulsos\" (TabHistorySingleFragment) em ViewPager com swipe",
     "hides": ""
    },
    {
     "id": "abaAvulsos",
     "label": "Aba Avulsos",
     "when": "aba posição 1 selecionada — PrintHistoryMainFragment.java:133-136",
     "shows": "Dispara o carregamento dos avulsos (ConfigureLiveDate)",
     "hides": "Conteúdo da aba Lotes"
    },
    {
     "id": "snackbarReimpressao",
     "label": "Reimpressão concluída",
     "when": "onActivityResult RESULT_OK, requestCode 19 e IMPRIMIU_LOTE=true — PrintHistoryMainFragment.java:79-85, :95-98",
     "shows": "Snackbar \"Reimpressão realizada com sucesso\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixa",
   "title": "Solicitação de Rebaixa",
   "group": "Rebaixa",
   "kind": "fragment",
   "cls": "view/menus/demote/RequestDemoteFragment",
   "layout": "fragment_request_demote (fragment_empty_request_demote)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "pendentes → aprovadas → reprovadas carregadas e existAnyDemoteRequest — RequestDemoteFragment.java:153-199",
     "shows": "ExpandableListView com grupos montados em código só para status com itens: \"Pendentes de Aprovação\", \"Aprovadas\", \"Reprovadas\"; item com descrição, GTIN e data (aprovação se concluída, senão solicitação — DemoteAdapter.java:144-150); FAB \"+\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "getListItems() — RequestDemoteFragment.java:64-71",
     "shows": "Diálogo \"Carregando\" (cancelável); título \"Solicitação de Rebaixa\" (linha 264)",
     "hides": "layoutEmptyListDemote; botão de impressão da activity (ObserverPrintBtn, linhas 89, 177-181)"
    },
    {
     "id": "vazio",
     "label": "Nenhuma solicitação",
     "when": "todas as 3 respostas vazias — RequestDemoteFragment.java:196-197",
     "shows": "layoutEmptyListDemote com \"Nenhuma Solicitação\"",
     "hides": "ExpandableListView"
    },
    {
     "id": "erroRede",
     "label": "Erro de rede",
     "when": "errorDash com errorType == 1 — RequestDemoteFragment.java:102-119",
     "shows": "fragment_empty_dashboard (\"Nenhuma atividade pendente\") inflado no lugar do vazio; Toast com a mensagem de erro (linha 107); as chamadas seguintes não são feitas, então o diálogo pode ficar aberto até ser cancelado",
     "hides": ""
    },
    {
     "id": "detalhe",
     "label": "Abrir detalhe",
     "when": "toque em item — RequestDemoteFragment.java:187-205",
     "shows": "Abre DetailDemoteActivity (extra id)",
     "hides": ""
    },
    {
     "id": "novaSolicitacao",
     "label": "Nova solicitação",
     "when": "toque no FAB — RequestDemoteFragment.java:229-233; ao voltar (requestCode 100) recarrega — linhas 79-85",
     "shows": "Abre SearchProductDemoteActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "esl",
   "title": "Etiquetas Eletrônicas",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/ElectronicTagsFragment",
   "layout": "fragment_electronic_tags",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ElectronicTagsFragment.kt:61-70 (aberto pelo item de menu nav_associate_electronic_tag_v2 \"Etiquetas Eletrônicas\")",
     "shows": "Toolbar \"Etiquetas Eletrônicas\" (ElectronicTagsFragment.kt:52); seção \"Ações\" com cards \"Associar\" (→ ChooseAssociationModeActivity) e \"Desassociar\" (→ DisassociateMLKit); seção \"Análise\" com cards \"Dashboard\" (→ DashboardStatisticActivity) e \"Histórico\" (→ ErrorsActivity)",
     "hides": "card de pendências cardDePendencias (GONE em ElectronicTagsFragment.kt:66 até a 1ª resposta)"
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu (permissões)",
     "when": "item nav_associate_electronic_tag_v2 só fica visível com MN-APP-NOVO-ASSOCIA-ESL **e** MN-APP-ASSOCIA-ESL — DashboardNavController.kt:77-81 (flavors shelf/pricefy)",
     "shows": "item de menu \"Etiquetas Eletrônicas\" que abre esta tela",
     "hides": "item antigo \"Associar Etiqueta Eletrônica\" (nav_associate_electronic_tag) é ocultado quando há MN-APP-NOVO-ASSOCIA-ESL"
    },
    {
     "id": "comPendencias",
     "label": "Com pendências",
     "when": "polling a cada 1 s de PendingAssociationViewModel.loadPendingAssociations(1,1,…) e content.totalRecords > 0 — ElectronicTagsFragment.kt:31-36,78-81,166",
     "shows": "card cardDePendencias com contador \"[N] pendências\" (electronic_tag_pending_count), legenda \"Associar/Desassociar\" e botão \"Ver\" (→ PendingAssociationActivity)",
     "hides": ""
    },
    {
     "id": "semPendencias",
     "label": "Sem pendências",
     "when": "totalRecords == 0 ou resposta nula — ElectronicTagsFragment.kt:79-81",
     "shows": "",
     "hides": "card cardDePendencias (GONE)"
    },
    {
     "id": "multiAssociacao",
     "label": "Multiassociação habilitada",
     "when": "parâmetro PERMITEMULTIASSOCICAOSHELF == \"true\" — ElectronicTagsFragment.kt:96-104,154-157",
     "shows": "card btnMultiAssociar \"Multiassociação — Associe diversos produtos a uma única etiqueta.\" (abre MultiAssociateMLKit)",
     "hides": ""
    },
    {
     "id": "semMultiAssociacao",
     "label": "Multiassociação desabilitada",
     "when": "parâmetro PERMITEMULTIASSOCICAOSHELF ausente ou != \"true\" — ElectronicTagsFragment.kt:105-107",
     "shows": "",
     "hides": "card btnMultiAssociar"
    },
    {
     "id": "snackbarDesassociacao",
     "label": "Snackbar desassociação finalizada",
     "when": "DisassociateMLKit.onFinished (após confirmar na RevisionActivity) — ElectronicTagsFragment.kt:110-117,56-58,159-163",
     "shows": "Snackbar curto \"Desassociação finalizada.\" ancorado em positionSnackBar",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslImplantar",
   "title": "Implantar etiqueta eletrônica",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "(removida) ImplementElectronicTagsFragment",
   "layout": "fragment_implement_electronic",
   "from": [],
   "reachable": false,
   "note": "item nav_implement_electronic_tag comentado no drawer; a classe não existe mais, só o layout",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratos",
   "title": "Associar Pratos",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "view/menus/associatePlates/AssociatePlatesFragmentParent",
   "layout": "fragment_associate_electronic_parent",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — AssociatePlatesFragmentParent.kt:41-63 (item de menu nav_associate_plates)",
     "shows": "TabLayout com abas \"Principal\" (AssociatePlatesFragment) e \"Erros\" (AssociatePlatesErrorsFragment), com swipe entre abas",
     "hides": ""
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu",
     "when": "item nav_associate_plates oculto sem MN-APP-ASSOCIA-PRATO — DashboardNavController.kt:73-75",
     "shows": "item \"Associar Pratos\" no drawer",
     "hides": ""
    }
   ]
  },
  {
   "id": "faq",
   "title": "Central de ajuda",
   "group": "Ajuda",
   "kind": "fragment",
   "cls": "view/menus/faq/FAQHomeFragment",
   "layout": "fragment_faq (WebView HTMLMODALAJUDA)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Central de ajuda",
     "when": "padrão — parâmetro HTMLMODALAJUDA (ParamsSingleton) preenchido — FAQHomeFragment.java:121-126",
     "shows": "Toolbar \"Central de ajuda\"; WebView com o HTML do parâmetro (zoom habilitado, escala 200%); links abrem no navegador externo",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "parâmetro vazio → busca getHtmlAjuda na API — FAQHomeFragment.java:128-131",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "htmlApi",
     "label": "HTML da API",
     "when": "getHtmlAjuda sucesso — FAQHomeFragment.java:133-138",
     "shows": "WebView com htmlModalAjuda da resposta",
     "hides": ""
    },
    {
     "id": "fallbackDebug",
     "label": "Página de debug",
     "when": "HTML vazio/erro/sem rede e BuildConfig.IS_RELEASE=false (debug e hml) — FAQHomeFragment.java:141-150, :168-197",
     "shows": "Faixa vermelha \"ATENÇÃO: Esta página é de testes de debug do modo depuração do aplicativo.\" + texto Portal do Cliente Selbetti, passos, iframes de vídeo/folheto",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Em branco",
     "when": "HTML vazio/erro/sem rede em release — FAQHomeFragment.java:200-202",
     "shows": "WebView em branco (sem mensagem)",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteImpressao",
   "title": "Assistente de impressão (host)",
   "group": "Impressão",
   "kind": "activity",
   "cls": "util/printAssist/PrintAssistActivity",
   "layout": "activity_print_assist",
   "from": [
    "cartazes",
    "fitas",
    "menu",
    "auditoriaCartazResumo",
    "comunicados"
   ],
   "reachable": true,
   "note": "aberto via AssistController/PrintAssist; depende de AC-APP-PERMITE-ASSISTENTE-IMPRESSAO",
   "states": [
    {
     "id": "conteudo",
     "label": "Host do assistente de impressão",
     "when": "padrão — PrintAssistActivity.java:117-150",
     "shows": "container vazio (activity_print_assist) onde o assistente (BasePrintAssist) abre StartupScreen via ScreenActivity",
     "hides": ""
    },
    {
     "id": "semConexao",
     "label": "Sem conexão do assistente",
     "when": "AssistController.findConnection(resultCode) == null — PrintAssistActivity.java:124-127",
     "shows": "fecha imediatamente",
     "hides": ""
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "back — PrintAssistActivity.java:196-203",
     "shows": "notifica o assistente e fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteTela",
   "title": "Assistente · tela",
   "group": "Impressão",
   "kind": "activity",
   "cls": "util/printAssist/screen/ScreenActivity",
   "layout": "activity_screen",
   "from": [
    "assistenteImpressao"
   ],
   "reachable": true,
   "note": "hospeda as telas (Screen) do assistente",
   "states": [
    {
     "id": "conteudo",
     "label": "Tela genérica do assistente",
     "when": "padrão — ScreenActivity.java:70-105",
     "shows": "toolbar com seta voltar e título definido pela Screen (setTitleBarText, ex. 'Assistente de impressão'); conteúdo da Screen inflado em contentLayout (addView)",
     "hides": ""
    },
    {
     "id": "semScreen",
     "label": "Sem conexão/tela",
     "when": "connection ou screen nulos — ScreenActivity.java:82-92",
     "shows": "fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteInicio",
   "title": "Qual caminho você quer seguir?",
   "group": "Impressão",
   "kind": "fragment",
   "cls": "util/printAssist/features/posterAndTags/screens/StartupScreen",
   "layout": "screen_start_poster",
   "from": [
    "assistenteTela"
   ],
   "reachable": true,
   "note": "Screen (view) do assistente, não Fragment Android",
   "states": [
    {
     "id": "conteudo",
     "label": "Qual caminho você quer seguir?",
     "when": "padrão — StartupScreen.java:43-90",
     "shows": "título 'Assistente de impressão'; 'Qual caminho você quer seguir?'; M3BigCard 'Imprimir com Shelf' (ícone mobile-notch) e M3BigCard 'Salvar no Pricefy Store' (ícone floppy-disk)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando no Store",
     "when": "clique em 'Salvar no Pricefy Store' — StartupScreen.java:74-87",
     "shows": "CustomProgressDialog 'Salvando cartazes' (ou 'Salvando etiquetas' no assistente de etiquetas)",
     "hides": ""
    },
    {
     "id": "sucessoSalvar",
     "label": "Salvo",
     "when": "getSaveTagLD — StartupScreen.java:119-127",
     "shows": "Toast 'Cartazes salvos com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "dialogErrosParciais",
     "label": "Alguns com inconsistência",
     "when": "erros < total enviados — StartupScreen.java:98-107 (BaseScreen)",
     "shows": "AlertDialog savetag_modal 'Encontramos N cartazes com inconsistências.' / 'Deseja continuar?' com 'Ver detalhes de erros' (ShowPosterErrors), NÃO/SIM",
     "hides": ""
    },
    {
     "id": "dialogErrosTotais",
     "label": "Todos com inconsistência",
     "when": "nenhum sucesso — StartupScreen.java:108-114 (BaseScreen)",
     "shows": "AlertDialog tags_error_modal 'Foram encontradas inconsistências' + OK",
     "hides": ""
    },
    {
     "id": "imprimirComShelf",
     "label": "Imprimir com Shelf",
     "when": "clique em 'Imprimir com Shelf' — StartupScreen.java:61-72",
     "shows": "abre PrintOnShelfScreen",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteImprimirGondola",
   "title": "Imprimir na gôndola",
   "group": "Impressão",
   "kind": "fragment",
   "cls": "util/printAssist/features/posterAndTags/screens/PrintOnShelfScreen",
   "layout": "screen_print_on_shelf",
   "from": [
    "assistenteInicio"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo para imprimir",
     "when": "padrão — PrintOnShelfScreen.java:76-103 e 132-288",
     "shows": "título 'Assistente de impressão'; 'Organizamos os cartazes para te ajudar na impressão'; linha 'Imprimir com fundo' / 'O fundo do cartaz será impresso' com switch (inicial = parâmetro IMPTEMA); lista montada em código: para cada grupo um título 'Saida de impressão <formato>' (+ '\\n - Papel micro serrilhado' se houver) e, para cada lote, um card M3MediumCard com formato, 'N cartaz(es) | N página(s)' e cor do papel",
     "hides": ""
    },
    {
     "id": "semOpcaoFundo",
     "label": "Sem opção de fundo",
     "when": "sem permissão AC-CTZ-OPCAO-IMPRIMIR-TEMA — PrintOnShelfScreen.java:127-129",
     "shows": "",
     "hides": "linha 'Imprimir com fundo' (printBackLayout)"
    },
    {
     "id": "semFundo",
     "label": "Imprimir sem fundo",
     "when": "switch desligado (isPrintWithBackground false) — PrintOnShelfScreen.java:197-199 e 235-281",
     "shows": "botões download/imprimir em cada card de lote (imprimir desabilitado se não houver impressora para o formato)",
     "hides": "botões download/imprimir do título do grupo"
    },
    {
     "id": "comFundo",
     "label": "Imprimir com fundo",
     "when": "switch ligado — PrintOnShelfScreen.java:200-205 e 282-285",
     "shows": "botões download e imprimir no título do grupo (imprimir oculto se não houver impressora)",
     "hides": "botões dos cards de lote (desabilitados)"
    },
    {
     "id": "dialogSelecaoImpressora",
     "label": "Escolher impressora",
     "when": "clique em imprimir — PrintOnShelfScreen.java:174-192 e 256-274",
     "shows": "PrinterSelectorDialog",
     "hides": ""
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF / download",
     "when": "download — PrintOnShelfScreen.java:393-424 e 436-440",
     "shows": "progresso 'Gerando PDF: página(s) X de Y' e 'Realizando download do pdf'",
     "hides": ""
    },
    {
     "id": "erroPdf",
     "label": "Erro no PDF",
     "when": "URL vazia — PrintOnShelfScreen.java:349-351",
     "shows": "Toast 'Ocorreu erro na geracao do pdf, tente novamente'",
     "hides": ""
    },
    {
     "id": "impresso",
     "label": "Enviado para impressão",
     "when": "getPrintLD — PrintOnShelfScreen.java:364-373",
     "shows": "Toast 'Cartazes enviados para impressão com sucesso'; fecha quando não restam elementos",
     "hides": ""
    },
    {
     "id": "dialogInconsistencias",
     "label": "Inconsistências",
     "when": "getSaveTagFailedLD com erros — PrintOnShelfScreen.java:311-328",
     "shows": "diálogos savetag_modal (parcial) ou tags_error_modal (total)",
     "hides": ""
    },
    {
     "id": "semPremissa",
     "label": "Sem premissa de cartazes",
     "when": "PremiseSingleton.getPremiseCartazes() nulo — PrintOnShelfScreen.java:80-83",
     "shows": "fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteComunicados",
   "title": "Assistente · comunicados",
   "group": "Comunicados",
   "kind": "fragment",
   "cls": "util/printAssist/features/communication/CommunicationPrintScreen",
   "layout": "screen_communication_list",
   "from": [
    "assistenteTela"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista do assistente",
     "when": "padrão — comunicados vigentes não impressos — CommunicationPrintScreen.java:54-58, :143-151",
     "shows": "Título \"Assistente de impressão\"; texto \"Organizamos os comunicados para te ajudar no download\"; cards (nome, formato) com botão esquerdo download (cinza) e botão direito impressora",
     "hides": ""
    },
    {
     "id": "semImpressoraFormato",
     "label": "Sem impressora para o formato",
     "when": "PremiseSingleton sem impressoras para o formato do item — CommunicationPrintScreen.java:118-121",
     "shows": "Botão de impressão do card acinzentado (lightGray2) e sem ação",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Com impressora",
     "when": "há impressoras para o formato — CommunicationPrintScreen.java:122-129",
     "shows": "Botão de impressão ativo (abre detalhe com singleButtonRequest=2)",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "nenhum comunicado retornado (sem layout de vazio) — CommunicationPrintScreen.java:146-151",
     "shows": "Apenas título e texto; lista vazia",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationPrintScreen.java:159-166",
     "shows": "Toast com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "abrirDetalhe",
     "label": "Abrir detalhe",
     "when": "clique no card (0), download (1) ou impressão (2) — CommunicationPrintScreen.java:104-129, :170-174",
     "shows": "CommunicationDetailActivity com singleButtonRequest 0/1/2 (1 só Download, 2 só Imprimir)",
     "hides": ""
    },
    {
     "id": "removidoAposAcao",
     "label": "Removido após baixar/imprimir",
     "when": "retorno com onDownloadedOrPrinted==1 — CommunicationPrintScreen.java:179-182",
     "shows": "Toast \"Download realizado com sucesso\"; card removido da lista",
     "hides": "Card do comunicado"
    }
   ]
  },
  {
   "id": "seletorImpressora",
   "title": "Impressora (seletor)",
   "group": "Impressão",
   "kind": "dialog",
   "cls": "util/printAssist/utils/PrinterSelectorDialog",
   "layout": "dialog_printer_selector",
   "from": [
    "fitaVisualizar",
    "comunicadoDetalhe",
    "assistenteImprimirGondola"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar impressora",
     "when": "padrão — PrinterSelectorDialog.java:51-116",
     "shows": "MaterialAlertDialog: título 'Impressora', subtítulo trocado por código para 'Selecione qual será a impressora de saída.'; RadioButtons criados em código com o identificador de cada impressora da loja para o formato (primeira marcada); botões Cancelar e Imprimir",
     "hides": ""
    },
    {
     "id": "semImpressoras",
     "label": "Sem impressoras",
     "when": "getPrintersByStoreByFormat vazio — PrinterSelectorDialog.java:94-110",
     "shows": "diálogo sem opções; Imprimir equivale a cancelar",
     "hides": "rádios"
    }
   ]
  },
  {
   "id": "testeNovaUi",
   "title": "Teste de componentes (TestNewUIActivity)",
   "group": "Outros",
   "kind": "activity",
   "cls": "view/TestNewUIActivity",
   "layout": "example_components",
   "from": [],
   "reachable": false,
   "note": "exportada no Manifest; sem navegação no app",
   "states": [
    {
     "id": "conteudo",
     "label": "Demo de componentes",
     "when": "padrão — TestNewUIActivity.java:20-33 (tela de teste exportada no AndroidManifest.xml:284-289, sem navegação no app; layout example_components vem de lib externa)",
     "shows": "DashboardPieChartCard com donut vermelho (2) / verde (5) e legendas \"15 Associadas\" e \"127 Não associadas\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "loja",
   "title": "Selecione a loja",
   "group": "Acesso",
   "kind": "dialog",
   "cls": "view/menus/selectStore/StoresDialog",
   "layout": "dialog_store (item_stores_list)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de lojas",
     "when": "padrão — StoresDialog.java:47-57,121-127",
     "shows": "Diálogo arredondado \"Loja\" / \"Selecione a loja que deseja entrar\", campo \"Buscar por nome\" com lupa e lista de lojas (DashboardStoresSingleton) com rádio marcado na loja salva (StoresAdapter.java:99-103)",
     "hides": ""
    },
    {
     "id": "filtrado",
     "label": "Filtro por nome",
     "when": "texto digitado — StoresDialog.java:85-92; StoresAdapter.java:113-133",
     "shows": "Só lojas cujo nome contém o texto, com o trecho destacado em amarelo (StoresAdapter.java:84-92)",
     "hides": "Lojas que não casam"
    },
    {
     "id": "filtroSemResultado",
     "label": "Filtro sem resultado",
     "when": "nenhum nome contém o texto — StoresAdapter.java:126-133",
     "shows": "Lista vazia (sem mensagem de vazio)",
     "hides": "Todas as lojas"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "getDashboardStores — StoresDialog.java:122-126",
     "shows": "CustomProgressDialog \"Carregando\" (aberto e fechado em seguida, dados vêm do singleton)",
     "hides": ""
    },
    {
     "id": "lojaSelecionada",
     "label": "Loja escolhida",
     "when": "toque num item — StoresDialog.java:95-108",
     "shows": "Salva loja, notifica ObserverStore e fecha o diálogo",
     "hides": "Diálogo"
    }
   ]
  },
  {
   "id": "erroRede",
   "title": "Sem conexão com a internet",
   "group": "Outros",
   "kind": "activity",
   "cls": "view/networkError/NetworkErrorScreen",
   "layout": "activity_network_error_screen",
   "from": [],
   "reachable": true,
   "note": "aberta por serviços de rede (NetworkHandlerCallback, PosterService, TagService, AnalyticsApi, CommunicateService) a partir de qualquer tela",
   "states": [
    {
     "id": "conteudo",
     "label": "Sem conexão",
     "when": "aberta por NetworkHandlerCallback em NoConnectivity/SocketTimeout/SSL/Connect/UnknownHost — NetworkHandlerCallback.java:26-43; NetworkErrorScreen.java:31-49",
     "shows": "Versão \"Ver. x\", ícone wifi desligado, \"Sem conexão com a internet\", \"Não conseguimos estabelecer uma conexão. Verifique sua internet e tente novamente..\", nome da exceção e botão \"TENTAR NOVAMENTE\"",
     "hides": ""
    },
    {
     "id": "nomeExcecao",
     "label": "Nome da exceção",
     "when": "extra exceptionName — NetworkErrorScreen.java:38-42",
     "shows": "Nome simples da exceção (ex. UnknownHostException) no lugar do texto padrão \"ConnectException\"",
     "hides": ""
    },
    {
     "id": "tentarNovamenteLogado",
     "label": "Tentar novamente (sessão ok)",
     "when": "token, usuário e lojas em memória — NetworkErrorScreen.java:71-75",
     "shows": "Abre DashboardActivity limpando a pilha",
     "hides": ""
    },
    {
     "id": "tentarNovamenteSemSessao",
     "label": "Tentar novamente (sem sessão)",
     "when": "algum singleton nulo — NetworkErrorScreen.java:76-81",
     "shows": "Abre LoginActivity limpando a pilha",
     "hides": ""
    }
   ]
  },
  {
   "id": "vencimentos",
   "title": "Vencimentos",
   "group": "Início",
   "kind": "activity",
   "cls": "view/menus/signs/SignsActivity",
   "layout": "activity_signs (tab_item, item_signs_card)",
   "from": [
    "atividades"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (aba Ontem)",
     "when": "onDataLoaded() após cartazes → etiquetas → comunicados (erros também seguem a cadeia) — SignsActivity.java:302-310",
     "shows": "TabLayout com abas montadas em código \"Ontem\", \"Hoje\", \"Amanhã\", cada uma com contador (soma dos 3 tipos) — SignsActivity.java:312-320, 351-359; cards \"N cartazes\", \"N comunicados\", \"N etiquetas\" da aba Ontem",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate → getData(): progressDialog.show() e cards GONE até as 3 chamadas terminarem — SignsActivity.java:137-139, 219-221",
     "shows": "Diálogo \"Carregando\"",
     "hides": "Cards Cartazes, Etiquetas e Comunicados; abas ainda não criadas"
    },
    {
     "id": "abaHoje",
     "label": "Aba Hoje",
     "when": "tab == 1 — SignsActivity.java:172-182",
     "shows": "Cards com as quantidades de hoje; download usa VALIDADE_HOJE",
     "hides": ""
    },
    {
     "id": "abaAmanha",
     "label": "Aba Amanhã",
     "when": "tab == 2 — SignsActivity.java:183-193",
     "shows": "Cards com as quantidades de amanhã; download usa VALIDADE_AMANHA",
     "hides": ""
    },
    {
     "id": "cardDesabilitado",
     "label": "Card com zero itens",
     "when": "quantidade do tipo na aba == 0 → enableDisable(false) — SignsActivity.java:195-207",
     "shows": "Título e \"Ver\" do card em cinza claro; card não clicável",
     "hides": ""
    },
    {
     "id": "semPermissaoEtiqueta",
     "label": "Sem permissão de etiqueta avulsa",
     "when": "!haveMnLooseTagPermission() — SignsActivity.java:143-147",
     "shows": "",
     "hides": "Card Etiquetas"
    },
    {
     "id": "semPermissaoCartaz",
     "label": "Sem permissão de cartaz",
     "when": "!haveMnPosterPermission() — SignsActivity.java:149-153",
     "shows": "",
     "hides": "Card Cartazes"
    },
    {
     "id": "semPermissaoComunicado",
     "label": "Sem permissão de comunicados",
     "when": "!haveMnCommunicationPermission() — SignsActivity.java:155-159",
     "shows": "",
     "hides": "Card Comunicados"
    },
    {
     "id": "erroCarregamento",
     "label": "Erro ao buscar quantidades",
     "when": "onCallbackError de qualquer chamada apenas avança a cadeia — SignsActivity.java:244-246, 270-272, 296-298",
     "shows": "Quantidade 0 para o tipo que falhou (card desabilitado); nenhuma mensagem",
     "hides": ""
    },
    {
     "id": "baixandoRelatorio",
     "label": "Baixando PDF",
     "when": "toque em card habilitado → downloadRelatorio — SignsActivity.java:104-110",
     "shows": "Diálogo \"Carregando\"; em sucesso abre o PDF em visualizador externo (ACTION_VIEW) — SignsActivity.java:121-130",
     "hides": ""
    },
    {
     "id": "toastErroPdf",
     "label": "Erro ao salvar PDF",
     "when": "onFailed do download — SignsActivity.java:114-116",
     "shows": "Toast \"Erro ao salvar o PDF\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "positivacao",
   "title": "Positivação",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/menus/positivation/PositivationActivity",
   "layout": "activity_positivation",
   "from": [
    "atividades"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "positivationLD — PositivationActivity.java:85-99",
     "shows": "TabLayout (com.google.android.material TabLayout) + ViewPager com 2 abas: \"PENDENTES (n)\" e \"POSITIVADOS (n)\" (PositivationSectionsAdapter.java:63-64), cada uma com PositivationMasonryFragment",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate → getPositivation() — PositivationActivity.java:56-58",
     "shows": "Diálogo \"Carregando\"; título e data do lote (extras positivationName/positivationTime) — PositivationActivity.java:47-48",
     "hides": ""
    },
    {
     "id": "recarregandoAposPositivar",
     "label": "Recarregando após positivar",
     "when": "requestPositivationLD → getPositivation() — PositivationActivity.java:103-108",
     "shows": "Diálogo \"Carregando\" e contadores das abas atualizados",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — PositivationActivity.java:112-118",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "positivacaoGrade",
   "title": "Positivação · grade de fotos",
   "group": "Positivação",
   "kind": "fragment",
   "cls": "view/menus/positivation/PositivationMasonryFragment",
   "layout": "fragment_positivation_masonry (positivation_masonry_view)",
   "from": [
    "positivacao"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (grade masonry)",
     "when": "padrão — PositivationMasonryFragment.java:63-69",
     "shows": "RecyclerView em StaggeredGrid de 2 colunas; cada card: imagem, descrição principal, descrição secundária, etiquetas de departamento, dinâmica e formato — PositivationMasonryFragment.java:118-138",
     "hides": ""
    },
    {
     "id": "abaPendentes",
     "label": "Aba Pendentes (isTab0)",
     "when": "isTab0 == true (posição 0 do PositivationSectionsAdapter.java:70-71) — PositivationMasonryFragment.java:120-121",
     "shows": "Imagem inicial GIF de carregamento e depois a miniatura do cartaz (thumbnail) — PositivationMasonryFragment.java:154-167",
     "hides": ""
    },
    {
     "id": "abaPositivados",
     "label": "Aba Positivados",
     "when": "isTab0 == false — PositivationMasonryFragment.java:122-123",
     "shows": "Foto da positivação (urlFotoPositivacao)",
     "hides": ""
    },
    {
     "id": "carregandoMiniaturas",
     "label": "Carregando miniaturas",
     "when": "onCreateViewHolder chama progressDialog.show(); fecha ao receber thumbnail — PositivationMasonryFragment.java:113, 163",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "semMiniatura",
     "label": "Miniatura indisponível",
     "when": "thumbnail == null — PositivationMasonryFragment.java:161-162",
     "shows": "Imagem padrão \"no_image\" no card",
     "hides": ""
    },
    {
     "id": "semDescricaoSecundaria",
     "label": "Sem descrição secundária",
     "when": "getDescricaoSecundaria() == null — PositivationMasonryFragment.java:127-131",
     "shows": "",
     "hides": "masory_secondary_description"
    },
    {
     "id": "semDepartamento",
     "label": "Sem departamento",
     "when": "nomeDepartamento vazio — PositivationMasonryFragment.java:140-152",
     "shows": "Etiqueta de dinâmica com fundo laranja e de formato com fundo verde escuro (cores reorganizadas)",
     "hides": "text_department"
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "positivations.getContent().size() == 0 — PositivationMasonryFragment.java:171-173",
     "shows": "Grade vazia (não há layout de vazio)",
     "hides": ""
    },
    {
     "id": "cliquePendenteSemPermissao",
     "label": "Pendente sem permissão de positivar",
     "when": "isTab0 && !haveAcPositivatePermission() — PositivationMasonryFragment.java:199-201",
     "shows": "Nada acontece ao tocar no card",
     "hides": ""
    },
    {
     "id": "cliquePendenteComPermissao",
     "label": "Positivar (câmera)",
     "when": "isTab0 && haveAcPositivatePermission() e câmera concedida — PositivationMasonryFragment.java:201-218",
     "shows": "Abre CameraActivity com miniatura/formato/orientação do cartaz",
     "hides": ""
    },
    {
     "id": "toastSemPermissaoCamera",
     "label": "Câmera negada",
     "when": "permissão de câmera negada — PositivationMasonryFragment.java:220-223",
     "shows": "Toast \"Você deve autorizar o uso da câmera para fazer positivações\"",
     "hides": ""
    },
    {
     "id": "cliquePositivado",
     "label": "Abrir positivação",
     "when": "!isTab0 — PositivationMasonryFragment.java:226-236",
     "shows": "Abre PositivationImageActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "positivacaoImagem",
   "title": "Positivação · foto",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/menus/positivation/PositivationImageActivity",
   "layout": "activity_positivation_image",
   "from": [
    "positivacaoGrade"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PositivationImageActivity.java:71-73",
     "shows": "Foto da positivação, descrição principal e secundária (extras de intent), botões \"Trocar foto\" (positivation_image_changebutton) e voltar",
     "hides": ""
    },
    {
     "id": "semPermissaoPositivarNovamente",
     "label": "Sem permissão de positivar novamente",
     "when": "!haveAcPositivateAgainPermission() — PositivationImageActivity.java:85-88",
     "shows": "",
     "hides": "Botão de trocar foto (positivation_image_changebutton)"
    },
    {
     "id": "toastSemPermissaoCamera",
     "label": "Câmera negada",
     "when": "permissão de câmera negada — PositivationImageActivity.java:139-142",
     "shows": "Toast \"Você deve autorizar o uso da câmera para fazer positivações\"",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Enviando nova foto",
     "when": "retorno da câmera → requestPositivation — PositivationImageActivity.java:121-126",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "fotoAtualizada",
     "label": "Foto atualizada",
     "when": "requestPositivationLD — PositivationImageActivity.java:151-157",
     "shows": "Nova foto da positivação na imagem",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — PositivationImageActivity.java:162-167",
     "shows": "Toast longo com a mensagem de erro do servidor",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "camera",
   "title": "Câmera",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/camera/CameraActivity",
   "layout": "activity_camera (+ layout-land)",
   "from": [
    "positivacaoGrade",
    "positivacaoImagem"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (retrato)",
     "when": "padrão — CameraActivity.java:97-110",
     "shows": "Preview da câmera ocupando a tela, linhas-guia em retrato, nome do formato (extra nomeFormato), botão tirar foto e voltar",
     "hides": ""
    },
    {
     "id": "carregandoMiniatura",
     "label": "Carregando miniatura",
     "when": "loadThumbnail() — CameraActivity.java:112-115",
     "shows": "",
     "hides": "Miniatura do cartaz (INVISIBLE)"
    },
    {
     "id": "miniaturaCarregada",
     "label": "Miniatura carregada",
     "when": "thumbnailLD — CameraActivity.java:134-139",
     "shows": "Miniatura do cartaz (VISIBLE)",
     "hides": ""
    },
    {
     "id": "semMiniatura",
     "label": "Miniatura nula",
     "when": "thumbnailImage == null — CameraActivity.java:135-137",
     "shows": "Imagem \"no_image\" (mas a linha 137 é executada em seguida e acessa thumbnailImage nulo — possível crash)",
     "hides": ""
    },
    {
     "id": "modeloPaisagem",
     "label": "Modelo em paisagem",
     "when": "extra orientacaoModelo == \"P\" — CameraActivity.java:107-109",
     "shows": "Linhas-guia de paisagem (camera_lines_landscape)",
     "hides": ""
    },
    {
     "id": "orientacaoPaisagemDispositivo",
     "label": "Dispositivo em paisagem",
     "when": "layout-land/activity_camera.xml (recurso alternativo)",
     "shows": "Layout de câmera em paisagem",
     "hides": ""
    },
    {
     "id": "semPermissaoCamera",
     "label": "Sem permissão de câmera",
     "when": "checkSelfPermission(CAMERA) != GRANTED → openCamera retorna — CameraActivity.java:358-360",
     "shows": "Preview vazio (câmera não abre)",
     "hides": ""
    },
    {
     "id": "toastFalhaConfiguracao",
     "label": "Falha ao configurar câmera",
     "when": "onConfigureFailed — CameraActivity.java:315-317",
     "shows": "Toast \"Configuration change\"",
     "hides": ""
    },
    {
     "id": "fotoCapturada",
     "label": "Foto capturada",
     "when": "onCaptureCompleted — CameraActivity.java:268-276",
     "shows": "Abre ConfirmationActivity com a foto e a miniatura",
     "hides": ""
    }
   ]
  },
  {
   "id": "cameraConfirmacao",
   "title": "Confirmar foto",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/camera/ConfirmationActivity",
   "layout": "activity_confirmation",
   "from": [
    "camera"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ConfirmationActivity.java:23-36",
     "shows": "Foto capturada (extra urlFotoAtual), miniatura do cartaz (urlFotoThumb), nome do formato, botões voltar e confirmar",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadesVazioFrag",
   "title": "Nenhuma atividade pendente (fragment avulso)",
   "group": "Início",
   "kind": "fragment",
   "cls": "view/menus/dashboard/EmptyDashboardFragment",
   "layout": "fragment_empty_dashboard",
   "from": [],
   "reachable": false,
   "note": "classe sem referência; o layout de vazio é inflado direto pelas listas",
   "states": [
    {
     "id": "conteudo",
     "label": "Sem atividades",
     "when": "padrão — EmptyDashboardFragment.java:62-66 (classe não referenciada; o layout é inflado direto pelo DashboardListFragment)",
     "shows": "\"Nenhuma atividade pendente\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "novaEtiqueta",
   "title": "Nova etiqueta (selecione o tipo)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/NewTagActivity",
   "layout": "activity_new_tag (new_tag_item)",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção do tipo de etiqueta",
     "when": "padrão: premissa com ≥2 tipos de etiqueta avulsa para o grupo de modelos da loja — NewTagActivity.java:112-116",
     "shows": "new_tag_linear_lst com \"SELECIONE O TIPO\" e lista new_tag_type_lst (NewTagAdapter, um item por TiposEtiquetasAvulsa); toque abre o leitor ReadEanActivityMLKit do tipo (repassando Params) — :122-130",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "tagTypeLst vazio (premissa nula ou sem tipos) — NewTagActivity.java:98-100",
     "shows": "new_tag_linear_empty: \"SELECIONE O TIPO\", \"Não há nenhum TIPO cadastrado no sistema.\", \"Verifique com a administração do setor\" e botão \"IR PARA ATIVIDADES\" (fecha e seleciona o Dashboard — :133-137)",
     "hides": "new_tag_linear_lst"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "tagTypeLst.size()==1 — NewTagActivity.java:102-111",
     "shows": "Abre direto o leitor de EAN (ReadEanActivityMLKit) sem mostrar a lista; ao voltar (onResume com flagWillReturn) a Activity fecha sozinha (:77-79)",
     "hides": "lista de tipos"
    },
    {
     "id": "modoConferencia",
     "label": "Conferência",
     "when": "extra \"params\" = Params(isConference=true) vindo de LooseTagsListFragment — NewTagActivity.java:68-71",
     "shows": "Nada muda nesta tela; o Params é repassado ao ReadEanActivityMLKit (:104/:123), que mostra o diálogo de conferência",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEtiqueta",
   "title": "Leitor de código (etiqueta)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/eanReader/ReadEanActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "novaEtiqueta"
   ],
   "reachable": true,
   "note": "painel sobre MLKitScannerActivity",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de EAN — criar etiqueta",
     "when": "padrão (instanciado por NewTagActivity/SearchTagActivity com o tipo de etiqueta) — ReadEanActivityMLKit.java:57-68",
     "shows": "Tela de câmera do GenericMLBarcodeReader: botões voltar/buscar/lanterna/trocar câmera, zoom 1x/2/3, texto \"Aponte a câmera para o código de barras\", botão \"CONCLUIR\"; bip ao ler",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando produto",
     "when": "leitura ou busca manual — ReadEanActivityMLKit.java:270 / :290",
     "shows": "CustomProgressDialog \"Carregando\" e scanner pausado",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Etiqueta criada",
     "when": "produto ativo e fora do modo conferência — ReadEanActivityMLKit.java:99-101 / :254-263",
     "shows": "Snackbar \"Etiqueta criada com sucesso\" (soma +1 se já houver etiqueta igual); scanner reativado após 2 s",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "conteúdo nulo ou SingleError — ReadEanActivityMLKit.java:81-84 / :104-106 / :298-301",
     "shows": "Snackbar \"O produto (<EAN>) não foi encontrado\"",
     "hides": ""
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "produto.getAtivo()==false — ReadEanActivityMLKit.java:86-94",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\" (Ok)",
     "hides": ""
    },
    {
     "id": "modoConferencia",
     "label": "Conferência de etiqueta",
     "when": "params != null && params.isConference (Params(true) vindo do menu nav_tags_conference / AC-APP-PERMITE-CONFERENCIA-ETIQUETA) — ReadEanActivityMLKit.java:97-98",
     "shows": "BigTextDialog não cancelável \"Deseja criar a etiqueta?\" com a descrição do produto e, para cada dado dinâmico com exibirRelatorio e tipo \"monetario\", \"<rótulo>: R$ x,xx\" (:122-187); botões \"Fechar\" (volta a ler) e \"Criar etiqueta\" (insere e mostra o snackbar de sucesso)",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaEtiqueta",
   "title": "Pesquisar etiqueta",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/SearchTagActivity",
   "layout": "activity_search_tag",
   "from": [],
   "reachable": false,
   "note": "declarada no Manifest; nenhum código abre",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca de produto para etiqueta",
     "when": "padrão (tela sem chamador no código — ver observação) — SearchTagActivity.java:119-127",
     "shows": "Toolbar layout_toolbar_tag com botão de scan (ibtnToolbarPrint usado como scan, visível via setToolbarIcon — :404); campo search_tag_text (hint \"Pesquise por código ou ean\"), botão buscar, lista new_tag_lst e botão grande \"LER CÓDIGO DE BARRAS\" (abre ReadEanActivityMLKit)",
     "hides": ""
    },
    {
     "id": "somenteNumeros",
     "label": "Busca numérica",
     "when": "parâmetro de sistema CONSULTAPRODUTOCODIGONUMERICO=true (SystemParam via loginVM) — SearchTagActivity.java:365 / :378-385",
     "shows": "Teclado numérico no campo de busca (InputType.TYPE_CLASS_NUMBER)",
     "hides": ""
    },
    {
     "id": "campoVazio",
     "label": "Busca sem texto",
     "when": "campo vazio ao buscar — SearchTagActivity.java:130-133",
     "shows": "Toast curto \"Campo é obrigatório.\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando",
     "when": "performSearch — SearchTagActivity.java:134",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "resultado",
     "label": "Produto encontrado",
     "when": "SearchTag com produto ativo — SearchTagActivity.java:333-339",
     "shows": "new_tag_lst visível com 1 item (SearchTagAdapter); toque cria/agrupa a etiqueta e abre LooseTagActivity (createdNow/addTag)",
     "hides": "no_results_layout"
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "produto.getAtivo()==false — SearchTagActivity.java:327-331",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\" com botão Ok",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "SingleError — SearchTagActivity.java:344-350",
     "shows": "no_results_layout visível + Toast longo \"O produto (<texto>) não foi encontrado\"",
     "hides": "new_tag_lst"
    }
   ]
  },
  {
   "id": "etiqueta",
   "title": "Detalhe da etiqueta",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/LooseTagActivity",
   "layout": "activity_loose_tag (loose_tag_information_item, layout_item_type)",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da etiqueta avulsa",
     "when": "padrão: extra tagID ≠ -1 — LooseTagActivity.java:81-85",
     "shows": "Código, EAN e descrição do produto (txtCode/txtEan/txtProduct; descrição usa produtoDescricaoEtiqueta ou, se nula, descricaoPrincipalCartaz — :378); lista tag_information_list com os dados dinâmicos exibidos no relatório (dadosDinamica com exibirRelatorio=0 removidos — :380; TagInformationAdapter formata tipo \"Monetario\" como moeda); 2 chips inflados em layoutTypes (layout_item_type): 1º com o rótulo da dinâmica comercial (tint colorPrimaryDark) e 2º com o rótulo do formato (tint laranja) — :396-410; quantidade com botões −/+ (1..99) e botão OK; link sublinhado \"alterar formato\" (:393); menu overflow com \"Alterar Dinâmica\" e \"Alterar Preço\"",
     "hides": ""
    },
    {
     "id": "semPermissaoAlterarPreco",
     "label": "Sem permissão para alterar preço",
     "when": "!FeaturePermissionsSingleton.haveAcChangePrice() — LooseTagActivity.java:170-174",
     "shows": "",
     "hides": "item de menu \"Alterar Preço\""
    },
    {
     "id": "semPermissaoAlterarDinamica",
     "label": "Sem permissão para alterar dinâmica",
     "when": "!FeaturePermissionsSingleton.haveAcChangeDynamic() — LooseTagActivity.java:179-183",
     "shows": "",
     "hides": "item de menu \"Alterar Dinâmica\""
    },
    {
     "id": "semPermissaoAlterarFormato",
     "label": "Sem permissão para alterar formato",
     "when": "!FeaturePermissionsSingleton.haveAcChangeFormat() — LooseTagActivity.java:187-191",
     "shows": "",
     "hides": "link \"alterar formato\" (updateFormatButton)"
    },
    {
     "id": "quantidadeIncrementada",
     "label": "Quantidade +1 ao abrir",
     "when": "extra addTag=true — LooseTagActivity.java:91-94",
     "shows": "txtQty inicia com quantidadeImpressao+1",
     "hides": ""
    },
    {
     "id": "quantidadeLimite",
     "label": "Limite de quantidade",
     "when": "digitar 3+ dígitos ou tocar + em 99 — LooseTagActivity.java:283 / :316-318",
     "shows": "txtQty travado em \"99\" (mínimo 1 no botão −)",
     "hides": ""
    },
    {
     "id": "descartarNova",
     "label": "Voltar descarta etiqueta recém-criada",
     "when": "extra createdNow=true e voltar — LooseTagActivity.java:228-230",
     "shows": "Etiqueta é apagada do banco ao sair (sem diálogo)",
     "hides": ""
    },
    {
     "id": "retornoAlteracao",
     "label": "Recarregar após alteração",
     "when": "onActivityResult RESULT_OK com extras (de UpdateTagSelectDynamic/UpdateTagFields/UpdateTagSelectFormat) — LooseTagActivity.java:100-112",
     "shows": "layoutTypes é esvaziado e os chips de dinâmica/formato e a lista de dados são reconstruídos com os novos valores",
     "hides": ""
    },
    {
     "id": "confirmar",
     "label": "Confirmar quantidade",
     "when": "toque em OK — LooseTagActivity.java:293-303",
     "shows": "Salva quantidade e volta ao DashboardActivity com fragType=2 (lista de etiquetas) limpando a pilha",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaDinamica",
   "title": "Escolha a dinâmica",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagSelectDynamicActivity",
   "layout": "activity_update_tag_select_dynamic",
   "from": [
    "etiqueta",
    "etiquetaTermica"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção da dinâmica comercial",
     "when": "padrão — UpdateTagSelectDynamicActivity.java:172-201",
     "shows": "Toolbar \"Seleção Dinâmica\" (:290); texto \"Escolha a dinâmica\"; RadioGroup listRadios com um RadioButton criado em código por dinâmica comercial (rótulo da dinâmica), já marcando a dinâmica atual da etiqueta (:196-198); botão \"Avançar\"",
     "hides": ""
    },
    {
     "id": "filtroGrupoModelo",
     "label": "Dinâmicas filtradas pelo grupo de modelos da loja",
     "when": "loja atual possui GrupoModelos e há templates vinculados (dynamicsAllowed não vazio) — UpdateTagSelectDynamicActivity.java:108-123 / :175-179",
     "shows": "Somente as dinâmicas permitidas pelos templates do grupo de modelos aparecem como RadioButtons",
     "hides": "dinâmicas fora do grupo"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — UpdateTagSelectDynamicActivity.java:88-89 (some em :203)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogConfirmarDinamica",
     "label": "Confirmar troca de dinâmica",
     "when": "toque em \"Avançar\" — UpdateTagSelectDynamicActivity.java:253-263",
     "shows": "ChoiceDialog: título \"Deseja alterar a dinâmica?\", texto \"Para essa operação é necessário o preenchimento de todos os campos obrigatórios\", botões \"CANCELAR\" e \"SIM\" (verde); SIM abre UpdateTagSelectFormatActivity (:276-283)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaFormato",
   "title": "Escolha o formato",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagSelectFormatActivity",
   "layout": "activity_update_tag_select_format",
   "from": [
    "etiqueta",
    "etiquetaDinamica",
    "etiquetaTermica"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção do formato",
     "when": "padrão (changeType ≠ CHANGE_FORMAT, fluxo de troca de dinâmica) — UpdateTagSelectFormatActivity.java:134-175",
     "shows": "Toolbar \"Seleção do Formato\" (:371); \"Escolha o Formato\"; RadioButtons criados em código, um por formato (rótulo), com o formato atual pré-marcado (:165-169); botão \"Avançar\" (@string/next)",
     "hides": "txt_validacao (oculto ao haver seleção)"
    },
    {
     "id": "nenhumSelecionado",
     "label": "Nenhum formato selecionado",
     "when": "nenhum RadioButton corresponde ao formato atual (estado inicial do layout) — activity_update_tag_select_format.xml:53/68",
     "shows": "Texto de validação \"Escolha um formato\" e botão \"Avançar\" desabilitado (enabled=false no XML) até tocar num formato (UpdateTagSelectFormatActivity.java:157-158)",
     "hides": ""
    },
    {
     "id": "filtroGrupoModelo",
     "label": "Formatos filtrados por template",
     "when": "há templates da dinâmica escolhida (sem grupo de modelos ou com o grupo da loja) — UpdateTagSelectFormatActivity.java:230-245 / :139-142",
     "shows": "Apenas formatos compatíveis com a dinâmica escolhida aparecem",
     "hides": "formatos não vinculados"
    },
    {
     "id": "modoSoFormato",
     "label": "Alterar apenas o formato",
     "when": "extra changeType == ChangeTagTypeConstant.CHANGE_FORMAT (link \"alterar formato\" da LooseTagActivity) — UpdateTagSelectFormatActivity.java:103-105",
     "shows": "Botão passa a \"Concluir\"; ao tocar grava o novo formato e volta com CHANGE_FORMAT (:331-332 / :340-349)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "UpdateTagSelectFormatActivity.java:98-99 (some em :177)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaCampos",
   "title": "Alterar campos",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagFieldsActivity",
   "layout": "activity_update_tag_fields",
   "from": [
    "etiqueta",
    "etiquetaFormato",
    "etiquetaTermica"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Assistente de campos da dinâmica (passo a passo)",
     "when": "padrão: DinamicaComercial carregada com campos exibirRelatorio=true — UpdateTagFieldsActivity.java:194-212",
     "shows": "Toolbar \"Alterar Campos\" (:365); barra de progresso (step/total); fieldTitle com o rótulo do campo atual; um único EditText fieldValue reconfigurado por passo; botão \"Avançar\" (no penúltimo passo vira \"SALVAR\" — :389-393); um passo por campo da dinâmica, pré-preenchido com o valor antigo da etiqueta (monetário convertido — :200-205)",
     "hides": "txt_validacao (até haver erro)"
    },
    {
     "id": "campoData",
     "label": "Campo tipo DATA",
     "when": "typeField contém \"DATA\" — UpdateTagFieldsActivity.java:532-533 / :565-595",
     "shows": "fieldValue não editável; toque abre DatePickerDialog e grava dd/MM/yyyy; DataMask mostra \"Data inválida\" ou \"Campo é obrigatório.\" em txt_validacao e desabilita o botão",
     "hides": ""
    },
    {
     "id": "campoNumerico",
     "label": "Campo NUMERICO/PERCENTUAL",
     "when": "typeField contém \"NUMERICO\" ou \"PERCENTUAL\" — UpdateTagFieldsActivity.java:534-535 / :557-563 / :597-603",
     "shows": "Teclado numérico (só dígitos), valor inicial \"0\" se vazio; NumericMask: \"O valor deve ser entre X e Y\" ou \"Valor inválido\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "campoMonetario",
     "label": "Campo MONETARIO/DECIMAL",
     "when": "typeField contém \"MONETARIO\" ou \"DECIMAL\" — UpdateTagFieldsActivity.java:536-537 / :549-555",
     "shows": "Teclado decimal com sinal, máscara monetária; MonetaryMask: \"O valor deve ser entre X e Y\" ou \"valor invalido\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "campoTexto",
     "label": "Campo TEXTO/TEXTAREA/BUSCAPRODUTO",
     "when": "typeField contém \"BUSCAPRODUTO\", \"TEXTO\" ou \"TEXTAREA\" — UpdateTagFieldsActivity.java:538-539 / :543-547",
     "shows": "Teclado de texto; TextMask: \"O tamanho deve ser entre X e Y\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "semCampos",
     "label": "Dinâmica sem campos exibíveis",
     "when": "fieldsApi vazio — UpdateTagFieldsActivity.java:211",
     "shows": "Wizard não é montado: tela fica com título/campo vazios",
     "hides": ""
    },
    {
     "id": "dadosNaoEncontrados",
     "label": "Dinâmica não encontrada",
     "when": "dc.getContent()==null — UpdateTagFieldsActivity.java:181-182",
     "shows": "Toast longo \"Dados não encontrados\"",
     "hides": ""
    },
    {
     "id": "erroRede",
     "label": "Erro de API",
     "when": "SingleError — UpdateTagFieldsActivity.java:155-162",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando / salvando",
     "when": "UpdateTagFieldsActivity.java:261 e :401",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "voltarPasso",
     "label": "Voltar",
     "when": "ibtnBack — UpdateTagFieldsActivity.java:286-290",
     "shows": "No 1º passo fecha a tela; nos demais volta ao campo anterior",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasImprimirFormato",
   "title": "Imprimir (formatos de etiqueta)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/FormatTagsGroupActivity",
   "layout": "activity_format_tags_group (format_tag_group_masonry_view)",
   "from": [
    "etiquetas",
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — escolha do formato",
     "when": "padrão: etiquetas locais agrupadas por formato — FormatTagsGroupActivity.java:167-215",
     "shows": "Toolbar \"Imprimir\" (:161); grade (RecyclerView) com um card por formato: nome (truncado em 29 caracteres se >30 — :183-187), \"<n> Etiqueta (s)\" e \"<altura> X <largura>\"; toque abre PrintTagsActivity do grupo (:244-259)",
     "hides": ""
    },
    {
     "id": "cardHorizontal",
     "label": "Card de formato horizontal",
     "when": "formato com altura < largura — FormatTagsGroupActivity.java:192-194 / :199-211",
     "shows": "Variante horizontal do card (formatNameH/pageNumberH/formatSizeH/formatImageH visíveis)",
     "hides": "versão vertical do nome, quantidade, tamanho e imagem"
    },
    {
     "id": "todosImpressos",
     "label": "Todos os formatos impressos",
     "when": "retorno RESULT_OK de PrintTagsActivity e lista recarregada vazia — FormatTagsGroupActivity.java:138-141",
     "shows": "Tela fecha sozinha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasImprimir",
   "title": "Imprimir etiquetas",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/PrintTagsActivity",
   "layout": "activity_print (savetag_modal, tags_error_modal)",
   "from": [
    "etiquetasImprimirFormato",
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir Etiquetas — com impressora",
     "when": "padrão: loja com impressoras compatíveis com o formato (getStoreContent) — PrintTagsActivity.java:352-356 / :463-483",
     "shows": "Toolbar \"Imprimir Etiquetas\" (:768); \"Número de Páginas\" (txtQtyPages, atualizado pela API — :382) e \"Quantidade de Produtos\"; \"CONFIGURAÇÃO DA PÁGINA\" com spinner de formatos de impressão; \"IMPRESSORAS DISPONÍVEIS\" com spinner; botão \"IMPRIMIR\" (configurePrintButton, :193-199)",
     "hides": "botões Download e SALVAR"
    },
    {
     "id": "semImpressoraDownload",
     "label": "Sem impressora — com permissão de download",
     "when": "lista de impressoras vazia e FeaturePermissionsSingleton.haveDownloadPermission() — PrintTagsActivity.java:156-158 / :166-167 / :200-206",
     "shows": "Botão \"Download\" (gera PDF e baixa)",
     "hides": "botão IMPRIMIR, spinner e rótulo de impressoras, SALVAR"
    },
    {
     "id": "semImpressoraSalvar",
     "label": "Sem impressora e sem permissão de download",
     "when": "lista de impressoras vazia e !haveDownloadPermission() — PrintTagsActivity.java:168-169 / :208-214",
     "shows": "Botão \"SALVAR\" (apenas registra; Toast \"Etiquetas salvas com sucesso\")",
     "hides": "IMPRIMIR, spinner/rótulo de impressoras, Download"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Formato sem configuração de página",
     "when": "nenhum mosaico/formato de impressão para as etiquetas (formatLstName vazio) — PrintTagsActivity.java:221-224 / :229-233",
     "shows": "layout_page_error \"Configuração de página não cadastrada\", texto \"Contate o administrador do setor\"; botão IMPRIMIR vira \"Voltar para Etiquetas Avulsas\" e só fecha a tela",
     "hides": "layout_page_configuration"
    },
    {
     "id": "carregando",
     "label": "Carregando / salvando etiquetas",
     "when": "saveTag/getStoreContent/print — PrintTagsActivity.java:241, :668, :748, :870-871",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF",
     "when": "status do PDF com páginas — PrintTagsActivity.java:531-540 / :603-616",
     "shows": "CustomProgressDialog determinado (0–100) com mensagem \"Gerando PDF: página(s) X de Y\"; depois \"Realizando download do pdf\" (:782)",
     "hides": ""
    },
    {
     "id": "dialogInconsistencias",
     "label": "Etiquetas com inconsistência",
     "when": "saveTag retornou null e há getTagsErrorResponse() — PrintTagsActivity.java:342-343 / :266-299",
     "shows": "AlertDialog (savetag_modal, não cancelável): ícone de alerta, \"Encontramos N etiqueta(s) com inconsistência(s).\", \"Deseja continuar?\", link sublinhado \"Ver detalhes de erros\" (abre ShowPosterErrors \"Etiquetas com problemas\"), botões \"NÃO\" (fecha a tela) e \"SIM\" (reenvia)",
     "hides": ""
    },
    {
     "id": "dialogErroImpressao",
     "label": "Erro ao salvar etiquetas",
     "when": "saveTag null sem detalhes — PrintTagsActivity.java:344-345 / :309-323",
     "shows": "AlertDialog tags_error_modal: \"Foram encontradas inconsistências nas etiquetas selecionadas.\", \"Entre em contato com o seu administrador.\", botão \"OK\" (fecha a tela)",
     "hides": "link \"Ver detalhes de erros\" (showDetails2 GONE)"
    },
    {
     "id": "erroRede",
     "label": "Erro de API",
     "when": "SingleError (exceto tipo 29) — PrintTagsActivity.java:443-457 / :585-591",
     "shows": "Toast longo com a mensagem; esconde \"CONFIGURAÇÃO DA PÁGINA\", spinner de formatos e todos os botões (hiddenSaveButtons)",
     "hides": "configuração de página e botões"
    },
    {
     "id": "erroLimitePdf",
     "label": "Limite de tentativas do PDF",
     "when": "erro tipo 29 repetido ≥ maxTryGeneratePdf — PrintTagsActivity.java:491-497",
     "shows": "Toast \"Erro na geração do pdf, limite de tentativas excedida\"",
     "hides": ""
    },
    {
     "id": "sucessoImpressao",
     "label": "Impressão enviada",
     "when": "printLD — PrintTagsActivity.java:363-372",
     "shows": "Toast \"Etiquetas enviadas para impressão com sucesso\"; apaga as etiquetas impressas e fecha (com o grupo de formato, se houver)",
     "hides": ""
    },
    {
     "id": "grupoFormato",
     "label": "Impressão de um grupo de formato",
     "when": "extra \"tagGroupsByFormat\" (vindo de FormatTagsGroupActivity) — PrintTagsActivity.java:178-185",
     "shows": "\"Quantidade de Produtos\" = quantidade do grupo; somente as etiquetas daquele formato são salvas/impressas",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorTermico",
   "title": "Leitor de código (etiqueta térmica)",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "view/menus/termicTags/TermicReadEanActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_printer_toolbar",
   "from": [
    "termicas"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de EAN — etiqueta térmica",
     "when": "padrão — TermicReadEanActivityMLKit.java:42-53",
     "shows": "Câmera do GenericMLBarcodeReader (sem toolbar de impressora): voltar/buscar/lanterna/trocar câmera, zoom, \"Aponte a câmera para o código de barras\", botão \"CONCLUIR\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando produto",
     "when": "leitura/busca — TermicReadEanActivityMLKit.java:162 / :181",
     "shows": "CustomProgressDialog \"Carregando\"; bip e scanner desligados até 2 s após a resposta",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "conteúdo nulo ou SingleError — TermicReadEanActivityMLKit.java:65-68 / :142-152 / :191-194",
     "shows": "Snackbar \"O produto (<EAN>) não foi encontrado\"",
     "hides": ""
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "getAtivo()==false — TermicReadEanActivityMLKit.java:70-74",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\"",
     "hides": ""
    },
    {
     "id": "encontrado",
     "label": "Produto encontrado",
     "when": "produto ativo — TermicReadEanActivityMLKit.java:76-139",
     "shows": "Apaga todas as etiquetas locais, grava a nova e abre TermicLooseTagActivity (tagID + EtiquetaImpressaoPojo)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaTermica",
   "title": "Etiqueta térmica",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "view/menus/termicTags/TermicLooseTagActivity",
   "layout": "activity_loose_tag",
   "from": [
    "leitorTermico"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da etiqueta térmica",
     "when": "padrão — TermicLooseTagActivity.java:112-128",
     "shows": "Mesmo layout de LooseTagActivity (activity_loose_tag): código, EAN, descrição, lista de dados dinâmicos exibíveis, chips inflados de dinâmica e formato (:694-707), quantidade −/+ (1..99); botão principal com texto trocado para \"Imprimir\" (:272); menu overflow \"Alterar Dinâmica\"/\"Alterar Preço\"",
     "hides": "link \"alterar formato\" — sempre GONE (:247)"
    },
    {
     "id": "semPermissaoAlterarPreco",
     "label": "Sem permissão para alterar preço",
     "when": "!haveAcChangePrice() — TermicLooseTagActivity.java:225-229",
     "shows": "",
     "hides": "item \"Alterar Preço\""
    },
    {
     "id": "semPermissaoAlterarDinamica",
     "label": "Sem permissão para alterar dinâmica",
     "when": "!haveAcChangeDynamic() — TermicLooseTagActivity.java:234-238",
     "shows": "",
     "hides": "item \"Alterar Dinâmica\""
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora conectada",
     "when": "ZebraPrinter.getActiveService()==null — TermicLooseTagActivity.java:140-141",
     "shows": "Tela fecha imediatamente",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Salvando / imprimindo",
     "when": "saveTag no onCreate e printTag — TermicLooseTagActivity.java:405 / :536",
     "shows": "CustomProgressDialog com mensagem dinâmica do progresso da impressão (msg do ZebraPrinter ou vazio — :576-581)",
     "hides": ""
    },
    {
     "id": "erroSalvar",
     "label": "Erro ao salvar etiqueta",
     "when": "resposta de erro/exceção/falha do saveTag — TermicLooseTagActivity.java:439-446 / :449-455 / :471-477 / :493-499",
     "shows": "PopupDialog tema de erro \"Oops!\" com: a descrição do erro da etiqueta, a exceção, \"Ocorreu um erro inesperado.\" ou \"Null save tag list\"",
     "hides": ""
    },
    {
     "id": "erroImpressao",
     "label": "Erro ao imprimir",
     "when": "falha no download/impressão do PDF térmico — TermicLooseTagActivity.java:565-571 / :588-594 / :623-629 / :637-643",
     "shows": "PopupDialog \"Oops!\" com \"Houve um erro ao imprimir a tag, entre em contato com o administrador.\", \"Download canceled\", \"Nenhuma impressora conectada foi encontrada\" ou \"Error: <exceção>\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Etiqueta impressa",
     "when": "PDF convertido em ZPL e enviado — TermicLooseTagActivity.java:603-612",
     "shows": "Toast curto \"Etiqueta impressa com sucesso\" e a tela fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTipoEtiqueta",
   "title": "Auditoria · tipo de etiqueta",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/tagReader/SelectTagTypeActivity",
   "layout": "activity_new_tag",
   "from": [
    "auditoria"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Auditoria — seleção do tipo de etiqueta",
     "when": "padrão: ≥2 tipos de etiqueta avulsa — SelectTagTypeActivity.java:98-103",
     "shows": "Layout activity_new_tag com \"SELECIONE O TIPO\" e lista (NewTagAdapter); toque abre a câmera de auditoria CameraAuditPortableActivityMLKit do tipo (:108-110 / :126-136)",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia — SelectTagTypeActivity.java:91-93",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\", \"Verifique com a administração do setor\" e botão \"IR PARA ATIVIDADES\" (fecha e seleciona o Dashboard, ou vai à SplashActivity se o singleton morreu — :112-123)",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "size()==1 — SelectTagTypeActivity.java:95-97",
     "shows": "Abre direto a câmera de auditoria; fecha ao retornar (:67-73)",
     "hides": "lista"
    },
    {
     "id": "fimAuditoria",
     "label": "Auditoria encerrada",
     "when": "onFinishAudit da câmera — SelectTagTypeActivity.java:128-134",
     "shows": "Relança DashboardActivity com fragType=1 (limpa a pilha)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTermicaTipoEtiqueta",
   "title": "Auditoria térmica · tipo de etiqueta",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/SelectTagTypeActivity",
   "layout": "activity_new_tag",
   "from": [
    "auditoriaTermica"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Auditoria térmica — seleção do tipo de etiqueta",
     "when": "padrão: ≥2 tipos — SelectTagTypeActivity.java:96-101",
     "shows": "Layout activity_new_tag com \"SELECIONE O TIPO\" e lista (NewTagAdapter); toque abre TermicCameraAuditPortableActivityMLKit (:124-134). Obs.: diferente de ChoseTagTypeActivity, NÃO filtra tipos por impressoraTermica",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia — SelectTagTypeActivity.java:89-91",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\", \"Verifique com a administração do setor\" e botão \"IR PARA ATIVIDADES\" (:110-121)",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "size()==1 — SelectTagTypeActivity.java:93-95",
     "shows": "Abre direto a câmera térmica; fecha ao retornar",
     "hides": "lista"
    },
    {
     "id": "fimAuditoria",
     "label": "Auditoria encerrada",
     "when": "onFinishAudit — SelectTagTypeActivity.java:126-132",
     "shows": "Relança DashboardActivity com fragType=1",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoria",
   "title": "Leitor da auditoria de preços",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/tagReader/CameraAuditPortableActivityMLKit",
   "layout": "activity_mlkit_scanner (painel de auditoria)",
   "from": [
    "auditoriaTipoEtiqueta"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria (QR Code)",
     "when": "padrão — CameraAuditPortableActivityMLKit.kt:32-49",
     "shows": "Câmera GenericMLBarcodeReader lendo só QR Code; botão de busca manual oculto (:34); texto inferior \"Aponte a câmera para o QR Code\" (:37); botão inferior \"VER RELATÓRIO\" (:41); sobreposição AuditCanvasDrawer desenhada sobre cada QR lido",
     "hides": "botão buscar"
    },
    {
     "id": "cardPrecoOk",
     "label": "Card verde \"Preço OK\"",
     "when": "preço da etiqueta confere com preço/oferta da carga — AuditCanvasDrawer.java:385-399",
     "shows": "Card verde sobre o QR com ícone ✓, \"Preço OK\" e \"R$ <preço>\"; bip ok",
     "hides": ""
    },
    {
     "id": "cardDivergente",
     "label": "Card amarelo \"Enviado para impressão\"",
     "when": "preço divergente — AuditCanvasDrawer.java:365-383",
     "shows": "Card amarelo com ícone de impressora, \"Enviado para impressão\", \"Preço correto: R$ x\" e \"Preço atual: R$ y\"; bip de impressão",
     "hides": ""
    },
    {
     "id": "cardNaoEncontrado",
     "label": "Card vermelho \"Produto não encontrado\"",
     "when": "produto do QR não está na carga — AuditCanvasDrawer.java:402-416",
     "shows": "Card vermelho com ícone, \"Produto não encontrado\" e \"Código: <código>\"; bip de erro",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR Code inválido",
     "when": "executeBeep(3) — CameraAuditPortableActivityMLKit.kt:78-94",
     "shows": "Bip de erro + Toast longo \"QRcode com dados inválidos\" (debounce de 5 s)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar / botão voltar — CameraAuditPortableActivityMLKit.kt:98-125",
     "shows": "ChoiceDialog com ícone de alerta: \"Sair da auditoria\", \"As leituras realizadas até o momento serão perdidas\", botões \"NÃO\" e \"SIM\" (vermelho); SIM apaga leituras e encerra",
     "hides": ""
    },
    {
     "id": "verRelatorio",
     "label": "Ver relatório",
     "when": "botão \"VER RELATÓRIO\" — CameraAuditPortableActivityMLKit.kt:127-134",
     "shows": "Abre PriceAuditReportActivity com tagType",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoriaTermica",
   "title": "Leitor da auditoria térmica",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/TermicCameraAuditPortableActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_printer_toolbar",
   "from": [
    "auditoriaTermicaTipoEtiqueta"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria térmica",
     "when": "padrão — TermicCameraAuditPortableActivityMLKit.kt:56-86",
     "shows": "PrinterGenericMLBarcodeReader: toolbar superior com ícone e status da impressora (\"Verificando impressora\" laranja → \"Impressora conectada\" verde / \"Impressora desconectada\" vermelho); câmera de QR; busca oculta (:58); \"Aponte a câmera para o QR Code\" (:61); botão inferior \"CONCLUIR\" (texto padrão) que apaga as leituras e encerra (:65-70); cards do TermicAuditCanvasDrawer (verde \"Preço OK\", amarelo \"Enviado para impressão\", vermelho \"Produto não encontrado\")",
     "hides": "botão buscar"
    },
    {
     "id": "dialogImprimirDePor",
     "label": "Imprimir etiqueta — dinâmica DE-POR",
     "when": "divergência e codeDynamic == \"DE-POR\" — TermicCameraAuditPortableActivityMLKit.kt:191-215",
     "shows": "CustomDialog não cancelável com título amarelo \"Imprimir etiqueta\", \"Deseja gerar uma etiqueta com o preço correto?\", bloco info: descrição, \"Preco De: R$ x\", \"Preco Por: R$ y\"; botões \"Cancelar\" e \"Imprimir\"",
     "hides": ""
    },
    {
     "id": "dialogImprimirFidelidade",
     "label": "Imprimir etiqueta — FIDELIDADE",
     "when": "codeDynamic == \"FIDELIDADE\" — TermicCameraAuditPortableActivityMLKit.kt:217-242",
     "shows": "Mesmo diálogo com \"Preco Regular: R$ x\" e \"Preco Fidelidade: R$ y\"",
     "hides": ""
    },
    {
     "id": "dialogImprimirRegular",
     "label": "Imprimir etiqueta — REGULAR",
     "when": "codeDynamic == \"REGULAR\" — TermicCameraAuditPortableActivityMLKit.kt:243-266",
     "shows": "Mesmo diálogo só com \"Preco Regular: R$ x\"",
     "hides": ""
    },
    {
     "id": "buscandoDescricao",
     "label": "Buscando descrição do produto",
     "when": "produto sem descrição — TermicCameraAuditPortableActivityMLKit.kt:174-179 / :88-104",
     "shows": "CustomProgressDialog \"Carregando\" até obter o produto; depois abre o diálogo de impressão",
     "hides": ""
    },
    {
     "id": "imprimindo",
     "label": "Gerando/enviando etiqueta",
     "when": "\"Imprimir\" — TermicCameraAuditPortableActivityMLKit.kt:275-283 / :296-321",
     "shows": "Toasts \"Etiqueta sendo gerada\" e \"Pdf pronto e sendo enviado para impressão\"; progress dialog durante o download/impressão",
     "hides": ""
    },
    {
     "id": "erroPdf",
     "label": "Erros de impressão",
     "when": "PDF sem URL / falhas após 3 tentativas / SingleError — TermicCameraAuditPortableActivityMLKit.kt:115 / :144-160 / :72-77",
     "shows": "Toasts \"Ocorreu erro na geracao do pdf, tente novamente\", \"Não foi possível imprimir a etiqueta térmica mesmo após 3 tentativas.\" ou a mensagem de erro",
     "hides": ""
    },
    {
     "id": "impressoraDesconectada",
     "label": "Impressora desconectada",
     "when": "ZebraPrinter onPrinterDisconnected com requestActiveConnectionToProceed — PrinterGenericMLBarcodeReader.java:76-100",
     "shows": "PopupDialog de alerta \"Impressora desconectada\" / \"A conexão bluetooth com a impressora térmica foi perdida!\" com botão \"Conectar\" (fecha a câmera)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar — TermicCameraAuditPortableActivityMLKit.kt:326-352",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR inválido",
     "when": "executeBeep(3) — TermicCameraAuditPortableActivityMLKit.kt:384-398",
     "shows": "Toast \"QRcode com dados inválidos\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoriaCartaz",
   "title": "Leitor da auditoria de cartazes",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/poster/PosterAuditMLKit",
   "layout": "activity_mlkit_scanner",
   "from": [
    "auditoriaCartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria de cartazes",
     "when": "padrão — PosterAuditMLKit.java:65-107",
     "shows": "Câmera de QR; busca oculta (:68); botão inferior \"VER RELATÓRIO\" (:69) → PosterAuditReportActivity (:174-177); \"Aponte a câmera para o QR Code\" (:77); cards do PosterAuditCanvasDrawer",
     "hides": "botão buscar"
    },
    {
     "id": "dialogDivergencia",
     "label": "Divergência no cartaz",
     "when": "PosterAuditCanvasDrawer.onChangesDetected — PosterAuditMLKit.java:217-251",
     "shows": "MaterialAlertDialog não cancelável \"Divergência\" / \"Produto deste cartaz possui divergência, será necessário criar um novo.\" + código; botões \"Cancelar\" e \"Criar cartaz\" (busca dados e abre PosterMainActivity com isAudit=true — :139-144)",
     "hides": ""
    },
    {
     "id": "erroProduto",
     "label": "Erro ao buscar produto",
     "when": "SingleError do ProductViewModel — PosterAuditMLKit.java:115-122",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar — PosterAuditMLKit.java:157-160 / :188-214",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR inválido",
     "when": "executeBeep(3) — PosterAuditMLKit.java:287-305",
     "shows": "Toast \"QRcode com dados inválidos\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaResumo",
   "title": "Auditoria de Preços (resumo)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditReportActivity",
   "layout": "activity_price_audit_report",
   "from": [
    "leitorAuditoria"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo da auditoria (preços)",
     "when": "padrão — PriceAuditReportActivity.java:190-200",
     "shows": "Toolbar \"Auditoria de Preços\"; blocos com contadores formatados em código: \"<n> auditados\", \"<n> corretos\", \"<n> divergentes\", \"<n> não encontrados\"; botão \"Concluir auditoria\" (finish_audit_btn)",
     "hides": ""
    },
    {
     "id": "semLeituras",
     "label": "Nada auditado",
     "when": "totalQty < 1 — PriceAuditReportActivity.java:196-199",
     "shows": "",
     "hides": "botão de concluir auditoria"
    },
    {
     "id": "dialogConcluir",
     "label": "Confirmar conclusão",
     "when": "toque em concluir — PriceAuditReportActivity.java:86-100",
     "shows": "ChoiceDialog \"Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?\" com \"CANCELAR\" e \"CONCLUIR\" (verde)",
     "hides": ""
    },
    {
     "id": "nadaParaImprimir",
     "label": "Nada para imprimir",
     "when": "confirmar com 0 divergentes — PriceAuditReportActivity.java:210-222",
     "shows": "Toast \"Não há nada gerado para impressão nesta auditoria\" e volta ao DashboardActivity (fragType=1)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Gerando lote",
     "when": "confirmar com divergentes — PriceAuditReportActivity.java:209-212",
     "shows": "CustomProgressDialog; depois abre PriceAuditPrintListActivity (:176-183)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Falha ao enviar relatório",
     "when": "SingleError — PriceAuditReportActivity.java:168-172 / :185-188",
     "shows": "SimpleDialogComp \"Aviso\" / \"Não foi possível completar o processo de auditoria, entre em contato com o administrador.\" (Ok)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair após envio",
     "when": "voltar com auditFinishId ≠ 0 — PriceAuditReportActivity.java:113-118 / :124-154",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaCartazResumo",
   "title": "Resumo da auditoria (cartazes)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/poster/PosterAuditReportActivity",
   "layout": "activity_poster_audit_report",
   "from": [
    "leitorAuditoriaCartaz"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo da auditoria (cartazes)",
     "when": "padrão — PosterAuditReportActivity.java:296-305",
     "shows": "Toolbar \"Resumo da auditoria\"; contadores \"<n> auditados\", \"<n> corretos\", \"<n> divergentes\", \"<n> não encontrados\"; botão concluir",
     "hides": ""
    },
    {
     "id": "semLeituras",
     "label": "Nada auditado",
     "when": "totalQty < 1 — PosterAuditReportActivity.java:302-305",
     "shows": "",
     "hides": "botão concluir"
    },
    {
     "id": "dialogConcluir",
     "label": "Confirmar conclusão",
     "when": "toque em concluir — PosterAuditReportActivity.java:97-131",
     "shows": "ChoiceDialog \"Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?\" (CANCELAR/CONCLUIR)",
     "hides": ""
    },
    {
     "id": "nadaParaImprimir",
     "label": "Nada para imprimir",
     "when": "0 divergentes — PosterAuditReportActivity.java:112-120",
     "shows": "Toast \"Não há nada gerado para impressão nesta auditoria\" e volta ao DashboardActivity",
     "hides": ""
    },
    {
     "id": "assistenteImpressao",
     "label": "Assistente de impressão de cartazes",
     "when": "há divergentes — PosterAuditReportActivity.java:156-210",
     "shows": "Abre GenericPosterPrintAssist com os cartazes candidatos; ao voltar com tudo impresso (onResume printedAll — :215-228) envia relatório e volta ao DashboardActivity",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Falha",
     "when": "SingleError — PosterAuditReportActivity.java:274-278 / :291-294",
     "shows": "SimpleDialogComp \"Aviso\" / \"Não foi possível completar o processo de auditoria, entre em contato com o administrador.\"",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair após envio",
     "when": "voltar com auditFinishId ≠ 0 — PosterAuditReportActivity.java:144-152 / :231-259",
     "shows": "ChoiceDialog \"Sair da auditoria\" (NÃO/SIM)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaListaImpressao",
   "title": "Lista de impressão da auditoria",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditPrintListActivity",
   "layout": "activity_price_audit_print_list (layout_toolbar_audit_list, item_price_audit)",
   "from": [
    "auditoriaResumo",
    "auditoriaCartazResumo"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de etiquetas a imprimir",
     "when": "padrão — PriceAuditPrintListActivity.java:85-89",
     "shows": "Toolbar com \"<n> etiquetas\" (:98-101); lista AuditListAdapter (descrição, GTIN, dinâmica, quantidade editável); botão imprimir → PriceAuditFormatTagsGroupActivity",
     "hides": ""
    },
    {
     "id": "comData",
     "label": "Data na toolbar",
     "when": "há itens preparados para impressão — PriceAuditPrintListActivity.java:91-96 / :108-111",
     "shows": "Subtítulo com a data/descrição da auditoria (audit_list_date)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PriceAuditPrintListActivity.java:77-81",
     "shows": "Toast longo com a mensagem ou \"Ocorreu um erro inesperado.\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaFormato",
   "title": "Imprimir (formato da auditoria)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditFormatTagsGroupActivity",
   "layout": "activity_price_audit_format_tags_group",
   "from": [
    "auditoriaListaImpressao"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — formatos da auditoria",
     "when": "padrão — PriceAuditFormatTagsGroupActivity.java:68-82",
     "shows": "Toolbar \"Imprimir\"; \"Selecione o formato que deseja enviar para impressão:\"; RecyclerView com um card por formato (SignalingFormatGroupAdapter) → PrintAuditActivity",
     "hides": ""
    },
    {
     "id": "todosImpressos",
     "label": "Tudo impresso",
     "when": "grupos vazios ao (re)carregar — PriceAuditFormatTagsGroupActivity.java:58-59",
     "shows": "Apaga o conteúdo da auditoria e fecha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaImprimir",
   "title": "Configuração de impressão (auditoria)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PrintAuditActivity",
   "layout": "activity_print_settings",
   "from": [
    "auditoriaFormato"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir (auditoria)",
     "when": "padrão — PrintAuditActivity.java:106-123",
     "shows": "Toolbar com título \"Imprimir Etiquetas\" ou \"Imprimir Cartazes\" conforme a sinalização (getToolBarTitle — :84); \"TIPO DE PAPEL\" com spinner de formatos",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Com impressora do formato",
     "when": "showPrinter (impressoras da loja compatíveis — :331-337) — PrintAuditActivity.java:107-112",
     "shows": "\"IMPRESSORAS DISPONÍVEIS\" + spinner + botão \"IMPRIMIR\"",
     "hides": "Download"
    },
    {
     "id": "soDownload",
     "label": "Download",
     "when": "sem impressora e haveDownloadPermission() — PrintAuditActivity.java:113-118",
     "shows": "Botão \"DOWNLOAD\"",
     "hides": "IMPRIMIR, spinner e rótulo de impressoras"
    },
    {
     "id": "soSalvar",
     "label": "Somente salvar",
     "when": "sem impressora e sem permissão de download — PrintAuditActivity.java:119-122",
     "shows": "Botão \"SALVAR\"",
     "hides": "switch \"Imprimir Fundo?\""
    },
    {
     "id": "switchFundo",
     "label": "Imprimir fundo",
     "when": "canSelectedTheme(): há etiquetas e sinalização é cartaz — PrintAuditActivity.java:125-130",
     "shows": "Switch \"Imprimir Fundo?\"",
     "hides": ""
    },
    {
     "id": "resultado",
     "label": "Retornos",
     "when": "saveTag/print — PrintAuditActivity.java:259-275",
     "shows": "Toasts \"Serviço indisponível, tente novamente mais tarde.\", \"Etiquetas salvas com sucesso\" ou \"Etiquetas enviadas para impressão com sucesso\"",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PrintAuditActivity.java:151-162",
     "shows": "Toast com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "opcoesImpressora",
   "title": "Você irá utilizar qual impressora?",
   "group": "Auditoria",
   "kind": "sheet",
   "cls": "view/menus/priceAudit/OptionsPrinterBottomSheet",
   "layout": "options_printer_bottom_sheet",
   "from": [],
   "reachable": false,
   "note": "showOptionsPrinter() está comentado em BaseAuditFragment",
   "states": [
    {
     "id": "conteudo",
     "label": "Opções de impressora (bottom sheet)",
     "when": "padrão — OptionsPrinterBottomSheet.kt:14-18 — ATENÇÃO: só é instanciado em código comentado (BaseAuditFragment.java:230-257); tela morta",
     "shows": "Bottom sheet com opções \"impressora portátil\", \"impressora comum\" e \"cancelar\"; cada toque é repassado ao listener",
     "hides": ""
    }
   ]
  },
  {
   "id": "impressoras",
   "title": "Impressora Portátil",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/MobilePrintersConnectActivity",
   "layout": "activity_mobile_printers_connect (item_mobile_printer, menu_add_printer)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Impressora Portátil",
     "when": "padrão: permissão bluetooth concedida e há impressoras salvas — MobilePrintersConnectActivity.kt:138-149 / :192-238",
     "shows": "Toolbar \"Impressora Portátil\" com ação de menu (ícone) \"adicionar impressora\" → ManualPrinterConnectActivity (:151-162); seção \"Dispositivos Pareados anteriormente\" com lista recycle_mobilePrinters (item_mobile_printer: nome, endereço MAC, ação \"Conectar\"); botão \"Buscar nova impressora\" (SearchPrintersActivity)",
     "hides": "\"Impressoras pareadas\" e sua lista (até haver impressora conectada)"
    },
    {
     "id": "impressoraConectada",
     "label": "Com impressora conectada",
     "when": "viewModel.getAllConnectPrinters() não vazio — MobilePrintersConnectActivity.kt:195-216",
     "shows": "\"Impressoras pareadas\" + recycle_mobilePrintersConnect visíveis; o item conectado mostra ícone de impressora ativo e ação \"Desconectar\" (MobilePrintersConnectAdapter.kt:47-54); toque desconecta",
     "hides": ""
    },
    {
     "id": "semImpressoraSalva",
     "label": "Nenhuma impressora salva",
     "when": "hasPrinterDatabase == false na 1ª vez — MobilePrintersConnectActivity.kt:143-146",
     "shows": "Abre automaticamente SearchPrintersActivity",
     "hides": ""
    },
    {
     "id": "desconectada",
     "label": "Desconectada",
     "when": "STATE_DISCONNECTED/STATE_ERROR_CONNECT ou removePairedDevice — MobilePrintersConnectActivity.kt:84-92 / :287-292",
     "shows": "",
     "hides": "\"Impressoras pareadas\" e sua lista"
    },
    {
     "id": "carregando",
     "label": "Carregando / conectando",
     "when": "loadItems, connectPrint, reconnectPrint — MobilePrintersConnectActivity.kt:193-194 / :314 / :359",
     "shows": "CustomProgressDialog \"Carregando\" (cancelável)",
     "hides": ""
    },
    {
     "id": "semPermissaoBluetooth",
     "label": "Permissão bluetooth negada",
     "when": "BluetoothPermission.PERMISSION_DENIED — MobilePrintersConnectActivity.kt:107-112",
     "shows": "PopupDialog \"Ops!\" / \"Não é possível conectar impressoras sem a permissão bluetooth!\" (OK)",
     "hides": ""
    },
    {
     "id": "bluetoothDesligado",
     "label": "Bluetooth desligado",
     "when": "REQUEST_ENABLE — MobilePrintersConnectActivity.kt:113-116 / :166-173",
     "shows": "Diálogo do sistema para ligar o bluetooth; se recusado: PopupDialog \"Tente outra conexão\" / \"Não foi possível conectar nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    },
    {
     "id": "erroConexao",
     "label": "Falha ao conectar",
     "when": "connectPrint (flavor sem ALLOW_NON_ZEBRA_BLUETOOTH_CONNECTIONS) ou reconnectPrint após 3 tentativas — MobilePrintersConnectActivity.kt:317 / :344-352 / :376-385",
     "shows": "PopupDialog \"Tente outra conexão\" com \"Não foi possível conectar na impressora previamente conectada\" ou \"...nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscarImpressoras",
   "title": "Buscar nova impressora",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/SearchPrintersActivity",
   "layout": "activity_search_printers",
   "from": [
    "impressoras"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Buscar nova impressora",
     "when": "padrão: descoberta bluetooth encontrou dispositivos — SearchPrintersActivity.kt:120-129 / :205-221",
     "shows": "Toolbar \"Buscar nova impressora\"; lista recycle_printers com os dispositivos encontrados (nome/MAC, \"Conectar\")",
     "hides": "printer_not_fount_container"
    },
    {
     "id": "verificandoBluetooth",
     "label": "Verificando bluetooth",
     "when": "hasPrinter == false — SearchPrintersActivity.kt:53 / :56-61",
     "shows": "CustomProgressDialog \"Verificando se o seu bluetooth está ligado\"",
     "hides": ""
    },
    {
     "id": "procurando",
     "label": "Procurando impressoras",
     "when": "DISCOVERY_STARTED — SearchPrintersActivity.kt:116-119 / :184-187",
     "shows": "CustomProgressDialog \"Procurando impressoras ao redor\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Nenhuma impressora encontrada",
     "when": "DISCOVERY_FINISH sem dispositivos — SearchPrintersActivity.kt:125-126 / :189-203",
     "shows": "printer_not_fount_container: \"Nenhuma impressora encontrada\" + texto (reaproveitado) \"Você não criou nenhuma etiqueta até o momento...\"; também PopupDialog \"Nenhuma impressora encontrada\" / \"Verifique se o bluetooth da impressora portátil está ligada e tente novamente\" (:64-67)",
     "hides": "lista"
    },
    {
     "id": "naoEhImpressora",
     "label": "Dispositivo não é impressora",
     "when": "getPrinterZebra()==null — SearchPrintersActivity.kt:223-243",
     "shows": "PopupDialog \"Tente outra conexão\" / \"O dispositivo que você tentou se conectar não é uma impressora portátil.\" (Ok)",
     "hides": ""
    },
    {
     "id": "bluetoothRecusado",
     "label": "Bluetooth não ligado",
     "when": "usuário recusa ligar o bluetooth — SearchPrintersActivity.kt:168-175",
     "shows": "PopupDialog \"Tente outra conexão\" / \"Não foi possível conectar nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    },
    {
     "id": "conectado",
     "label": "Conectado",
     "when": "STATE_CONNECTED — SearchPrintersActivity.kt:132-139",
     "shows": "Fecha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "impressoraManual",
   "title": "Adicionar impressora",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/ManualPrinterConnectActivity",
   "layout": "activity_manual_printer_connect",
   "from": [
    "impressoras"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Adicionar impressora (manual)",
     "when": "padrão — ManualPrinterConnectActivity.kt:31-65",
     "shows": "Toolbar \"Adicionar impressora\"; \"Preencha os campos\"; campos \"Apelido\" e \"Mac address\"; botão \"Adicionar\"",
     "hides": ""
    },
    {
     "id": "erroApelido",
     "label": "Apelido vazio",
     "when": "apelido vazio (digitação ou ao adicionar) — ManualPrinterConnectActivity.kt:36-41 / :69-71",
     "shows": "Erro vermelho no campo: \"Insira um apelido\"",
     "hides": ""
    },
    {
     "id": "erroMac",
     "label": "MAC inválido",
     "when": "!ZebraPrinterService.isMac — ManualPrinterConnectActivity.kt:54-59 / :73-77",
     "shows": "Erro vermelho: \"Insira um mac address válido\"",
     "hides": ""
    },
    {
     "id": "conectando",
     "label": "Conectando",
     "when": "addPrinter válido — ManualPrinterConnectActivity.kt:95-104",
     "shows": "CustomProgressDialog; sucesso fecha a tela",
     "hides": ""
    },
    {
     "id": "erroConexao",
     "label": "Falha ao conectar",
     "when": "connectPrint falhou — ManualPrinterConnectActivity.kt:105-111 / :119-130",
     "shows": "PopupDialog de alerta \"Tente outra conexão\" / \"O dispositivo que você tentou se conectar não é uma impressora portátil.\" (OK) — o texto passado como parâmetro é ignorado",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaCartaz",
   "title": "Busca de produto (cartaz)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/ProductPosterSearchActivity",
   "layout": "activity_product_search_poster (item_esl_search_product)",
   "from": [
    "cartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Busca manual de produto",
     "when": "padrão (aberta quando PRIORIZA_BUSCA_MANUAL_SHELF=true na lista/home de cartazes) — ProductPosterSearchActivity.java:125-148",
     "shows": "barra com voltar, campo editText (hint 'Descrição, código do produto ou GTIN') com foco e teclado aberto, botão câmera; contador 'Pesquisa um produto ou familia'; RecyclerView de resultados (ProductSearchAdapter)",
     "hides": "progressBar, botão limpar (cancel), layout_sarch_product ('Buscando produtos…', nunca exibido por esta tela)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "editText não vazio — ProductPosterSearchActivity.java:449-453",
     "shows": "botão limpar (cancel) — X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "appendSearch com texto não vazio (debounce 400 ms) — ProductPosterSearchActivity.java:536-539",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD retorna — ProductPosterSearchActivity.java:523-534",
     "shows": "contador 'N Resultados para <texto>'; lista ordenada (exato > parcial por código, EAN, sub-GTIN, descrição); item com imagem do produto ou ícone padrão, título, 'código | EAN' (ou 'Sem Gtin'), linha 'GTINs: …' só se houver GTINs adicionais (ProductSearchAdapter.java:88-93)",
     "hides": "progressBar"
    },
    {
     "id": "campoVazio",
     "label": "Busca vazia",
     "when": "texto em branco — ProductPosterSearchActivity.java:540-543",
     "shows": "contador 'Pesquisa um produto ou familia'",
     "hides": "itens da lista"
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "ENTER/IME_DONE ou leitor (autoSelect/fromBip) e exatamente 1 resultado — ProductPosterSearchActivity.java:529-533",
     "shows": "seleciona o produto automaticamente",
     "hides": ""
    },
    {
     "id": "carregandoProduto",
     "label": "Carregando dados do cartaz",
     "when": "produto selecionado — ProductPosterSearchActivity.java:201-209",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "getPosterResponseMutableLiveData nulo/vazio — ProductPosterSearchActivity.java:255-258 e 302-307",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto não encontrado'",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "produto.ativo == false — ProductPosterSearchActivity.java:261-263 e 285-292",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    },
    {
     "id": "dialogProdutoBloqueado",
     "label": "Produto bloqueado p/ cartaz",
     "when": "bloqueioSinalizacaoJson.bloqueiaCartaz — ProductPosterSearchActivity.java:265-268 e 293-300",
     "shows": "SimpleDialogComp 'Aviso' / 'Este produto está bloqueado para criação de cartaz.'",
     "hides": ""
    },
    {
     "id": "erroBusca",
     "label": "Erro do ProductViewModel",
     "when": "getSingleErrorLD — ProductPosterSearchActivity.java:242-249 (ex.: parâmetro SOMENTEDINAMICASCOMDADOSDEINTEGRACAO=true e produto sem dinâmicas integradas, ProductViewModel.java:353-359)",
     "shows": "Toast longo com a mensagem (ex. 'Não há preço ou promoção para o produto', 'Produto não encontrado', 'Registro não encontrado.', 'Ocorreu um erro inesperado.')",
     "hides": "progress"
    },
    {
     "id": "cartazSalvoContinuar",
     "label": "Voltou do cartaz (continuar)",
     "when": "PosterMainActivity devolve CONTINUE_READING com SHOW_SNACK_BAR — ProductPosterSearchActivity.java:110-117",
     "shows": "Snackbar 'Cartaz salvo com sucesso.'; campo de busca limpo",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Voltou do cartaz (finalizar)",
     "when": "FLUXO_FINALIZADO — ProductPosterSearchActivity.java:104-109",
     "shows": "fecha a busca devolvendo SHOW_SNACK_BAR à lista",
     "hides": ""
    },
    {
     "id": "leitorCamera",
     "label": "Leitor pela câmera",
     "when": "botão camera — ProductPosterSearchActivity.java:484-499",
     "shows": "ReadEanPosterActivityMLKit",
     "hides": "botão de busca manual do leitor (setSearchButtonVisible(false))"
    }
   ]
  },
  {
   "id": "leitorCartaz",
   "title": "Leitor de código (cartaz)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/eanReader/ReadEanPosterActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "cartazes",
    "buscaCartaz"
   ],
   "reachable": true,
   "note": "painel sobre MLKitScannerActivity",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código (cartaz)",
     "when": "padrão — ReadEanPosterActivityMLKit.java:57-64",
     "shows": "câmera ML Kit com bip habilitado; botão de busca manual do topo (da base GenericMLBarcodeReader)",
     "hides": "botão Finalizar (setFinishButtonVisible(false))"
    },
    {
     "id": "semBuscaManual",
     "label": "Sem botão de busca",
     "when": "aberto a partir de ProductPosterSearchActivity — ProductPosterSearchActivity.java:493-496",
     "shows": "",
     "hides": "botão de busca do topo"
    },
    {
     "id": "carregando",
     "label": "Lendo/buscando",
     "when": "código lido (onUpdate) ou produto escolhido na busca (onSearchProduct) — ReadEanPosterActivityMLKit.java:157-194",
     "shows": "CustomProgressDialog 'Carregando'; leitura pausada",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "resposta vazia — ReadEanPosterActivityMLKit.java:87-90 e 119-124",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto não encontrado' (OK reabilita leitura)",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "ativo == false — ReadEanPosterActivityMLKit.java:93-96 e 207-224",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    },
    {
     "id": "dialogProdutoBloqueado",
     "label": "Produto bloqueado",
     "when": "bloqueiaCartaz — ReadEanPosterActivityMLKit.java:97-100 e 225-241",
     "shows": "SimpleDialogComp 'Aviso' / 'Este produto está bloqueado para criação de cartaz.'",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "getSingleErrorLD — ReadEanPosterActivityMLKit.java:75-83",
     "shows": "Toast longo com a mensagem; leitura reabilitada",
     "hides": ""
    },
    {
     "id": "snackCartazSalvo",
     "label": "Cartaz salvo (continuar lendo)",
     "when": "retorno CONTINUE_READING com SHOW_SNACK_BAR — ReadEanPosterActivityMLKit.java:144-150",
     "shows": "Snackbar 'Cartaz salvo com sucesso.' sobre a câmera",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Fluxo finalizado",
     "when": "retorno FLUXO_FINALIZADO — ReadEanPosterActivityMLKit.java:140-143",
     "shows": "leitor fecha e chama onFinishScanning",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazEditor",
   "title": "Novo cartaz (editor)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterMainActivity",
   "layout": "activity_poster_main",
   "from": [
    "buscaCartaz",
    "leitorCartaz",
    "leitorAuditoriaCartaz",
    "cartazes"
   ],
   "reachable": true,
   "note": "hospeda as abas Dinâmica, Campos, Formato, Fundo e Visualizar",
   "states": [
    {
     "id": "conteudo",
     "label": "Edição de cartaz (abas)",
     "when": "padrão — PosterMainActivity.java:220-244",
     "shows": "Toolbar com título = descrição do produto (getDescricao) e seta voltar (PosterMainActivity.java:206-217); TabLayout com 5 abas fixas em ViewPager: DINÂMICA (ProductDescriptionFragment), CAMPOS (PosterFieldsFragment), FORMATO (CartazSelectFragment(true)), FUNDO (CartazSelectFragment()), VISUALIZAR (PosterPreviewFragment(isAudit))",
     "hides": "container_info (CÓDIGO/GTIN) começa GONE no XML (activity_poster_main.xml:47)"
    },
    {
     "id": "semGtin",
     "label": "Produto sem GTIN",
     "when": "TextUtils.isEmpty(viewModelPoster.getEanDisplay()) — PosterMainActivity.java:208-212",
     "shows": "txtGtin = 'Sem código' (senão mostra o EAN); txtCode = código do produto",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado ocupa >15% da tela (OnGlobalLayoutListener) — PosterMainActivity.java:134-142",
     "shows": "apenas o conteúdo da aba atual",
     "hides": "abas print_tabs_poster, container_info e toolbar"
    },
    {
     "id": "tecladoFechado",
     "label": "Teclado fechado (após ter aberto)",
     "when": "teclado fecha depois de ter aberto — PosterMainActivity.java:143-147",
     "shows": "abas, toolbar e também container_info (CÓDIGO/GTIN), que fica visível a partir daí",
     "hides": ""
    },
    {
     "id": "carregandoCampos",
     "label": "Carregando campos",
     "when": "timer a cada 500 ms: algum BaseFieldElement com isLoaded()==false, ou mudança de dinâmica (getOnDynamicChangedLD) — PosterMainActivity.java:61-102 e 181-189",
     "shows": "CustomProgressDialog 'Carregando' (fecha após >4 ciclos com tudo carregado)",
     "hides": ""
    },
    {
     "id": "dialogErroModelo",
     "label": "Erro na geração do cartaz",
     "when": "getDialogErrorContent()==true (ex.: FORMATOPADRAOPARADINAMICA configurado mas formato não resolvido / erro de template) — PosterMainActivity.java:166-178",
     "shows": "PopupDialog tema de erro: título 'Oops!', mensagem 'Erro no geração de cartaz avulso'",
     "hides": ""
    },
    {
     "id": "modoAuditoria",
     "label": "Aberta pela auditoria",
     "when": "extra isAudit=true (enviado por PosterAuditMLKit) — PosterMainActivity.java:154 e 233-235",
     "shows": "aba VISUALIZAR em modo auditoria (botão único 'Salvar e continuar')",
     "hides": "botões 'Salvar cartaz'/'Salvar e Finalizar'"
    },
    {
     "id": "edicaoCartazExistente",
     "label": "Editando cartaz salvo",
     "when": "extra idCartaz não vazio (vindo da lista de avulsos) — PosterMainActivity.java:190-193",
     "shows": "mesmas abas; salvar atualiza o cartaz local existente",
     "hides": ""
    },
    {
     "id": "memoriaPerdida",
     "label": "Singletons perdidos",
     "when": "SingletonFailChecker (premissa/loja/usuário nulos) — PosterMainActivity.java:157 e 321-327",
     "shows": "redireciona para SplashActivity (limpa a pilha)",
     "hides": "a tela inteira"
    }
   ]
  },
  {
   "id": "cartazDinamica",
   "title": "Cartaz · Dinâmica",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/ProductDescriptionFragment",
   "layout": "activity_product_description (item_poster_dinamica*)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba DINÂMICA",
     "when": "padrão — ProductDescriptionFragment.java:61-170",
     "shows": "lista (SimpleRecyclerAdapter, item_poster_dinamica) com um card por dinâmica comercial do produto: rádio, título (rótulo da dinâmica), seta e, dentro de contentLayout, linhas 'rótulo: valor' adicionadas por código (addView) para cada dado da dinâmica com exibirRelatorio=true e valor não vazio, exceto tipo json; valores monetários formatados em moeda do locale; rótulo vazio vira 'Parcelas' (quantidadeDeParcelas) ou 'Valor à Vista' (valorOferta)",
     "hides": ""
    },
    {
     "id": "dinamicaSelecionada",
     "label": "Card da dinâmica selecionada",
     "when": "getOldDynamicSelected() == dinâmica do card — ProductDescriptionFragment.java:77, 89-90, 141-149",
     "shows": "rádio marcado, título/stroke/seta em verde #075952, fundo poster_card_selected; linhas com layout item_poster_selected_dinamica_content",
     "hides": ""
    },
    {
     "id": "dinamicaNaoSelecionada",
     "label": "Card não selecionado",
     "when": "demais dinâmicas — ProductDescriptionFragment.java:150-159",
     "shows": "rádio desmarcado, cinza #494949, fundo branco; linhas com item_poster_dinamica_content",
     "hides": ""
    },
    {
     "id": "dinamicaSemDadosIntegrados",
     "label": "Dinâmica sem dados (só rótulo)",
     "when": "posterSeparate.ocultarCamposNaLista == true (dinâmicas da loja acrescentadas sem dados integrados do produto, ProductViewModel.java:373) — ProductDescriptionFragment.java:84",
     "shows": "card apenas com rádio e título",
     "hides": "linhas de valores (contentLayout vazio)"
    },
    {
     "id": "semDinamicasTelefonia",
     "label": "Dinâmicas de telefonia filtradas",
     "when": "a dinâmica possui algum campo tipo 'telefonia' — ProductDescriptionFragment.java:187-213",
     "shows": "",
     "hides": "o card dessa dinâmica"
    },
    {
     "id": "snackSemDadosIntegrados",
     "label": "Dinâmica exige dado integrado",
     "when": "setDynamicPoster(posterSeparate, true) retorna false (FORMATOPADRAOPARADINAMICA configurado para a dinâmica mas sem valor no campo de origem ou formato inexistente) — ProductDescriptionFragment.java:128-134",
     "shows": "Snackbar 'Dinâmica sem informações integradas'; rádio volta ao estado anterior",
     "hides": ""
    },
    {
     "id": "selecionarAvanca",
     "label": "Seleção avança",
     "when": "clique no card/rádio com sucesso — ProductDescriptionFragment.java:135",
     "shows": "vai para a aba CAMPOS",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazCampos",
   "title": "Cartaz · Campos",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/posterFields/PosterFieldsFragment",
   "layout": "tab_poster_fields (campos inflados por tipo)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Campos da dinâmica",
     "when": "padrão — PosterFieldsFragment.java:303-338 e 340-385",
     "shows": "texto dynamicNameText = 'Dinâmica <rótulo da dinâmica>' (PosterFieldsFragment.java:378); RecyclerView (PosterFieldsAdapter/MultiViewRecyclerAdapter) com um item inflado por campo da dinâmica (FieldBuilder.getFieldsForDynamic); botão 'PRÓXIMO' (btn_select) que vai para a aba FORMATO",
     "hides": ""
    },
    {
     "id": "campoTexto",
     "label": "Campo tipo Texto",
     "when": "Campo.tipo == 'Texto' — FieldBuilder.java:261-262",
     "shows": "TextFieldElement → item_poster_text_field (TextFieldView, linha única, hint = rótulo do campo); erro interno 'Campo não pode ser menor que N'/'maior que N' por tamanho mínimo/máximo (TextFieldElement.java:102-118)",
     "hides": ""
    },
    {
     "id": "campoTextArea",
     "label": "Campo tipo TextArea",
     "when": "Campo.tipo == 'TextArea' — FieldBuilder.java:263-264",
     "shows": "TextAreaFieldElement → item_poster_text_area_field (multilinha, TextAreaFieldView setSingleLine(false)); mesmos erros de tamanho",
     "hides": ""
    },
    {
     "id": "campoNumerico",
     "label": "Campo tipo Numerico",
     "when": "Campo.tipo == 'Numerico' — FieldBuilder.java:265-266",
     "shows": "NumericFieldElement → item_poster_numeric_field (teclado numérico); erros 'Campo não pode ser maior que X'/'menor que X' por valor mín./máx.",
     "hides": ""
    },
    {
     "id": "campoMonetario",
     "label": "Campo tipo Monetario",
     "when": "Campo.tipo == 'Monetario' — FieldBuilder.java:267-268",
     "shows": "MonetaryFieldElement → item_poster_monetary_field (MonetaryFieldView com máscara de moeda do locale, ex. 'R$ 0,00', 2 casas); erros de faixa de valor",
     "hides": "helper text quando sem erro e não obrigatório (setHelperTextEnabled(false))"
    },
    {
     "id": "campoData",
     "label": "Campo tipo Data",
     "when": "Campo.tipo == 'Data' — FieldBuilder.java:269-270",
     "shows": "DateFieldElement → item_poster_date_field (máscara dd/MM/yyyy + ícone openDate que abre DatePickerDialog, DateFieldView.java:53-66)",
     "hides": ""
    },
    {
     "id": "campoLista",
     "label": "Campo tipo Lista",
     "when": "Campo.tipo == 'Lista' — FieldBuilder.java:271-272",
     "shows": "ListFieldElement → item_poster_list_field (campo não editável com seta; toque abre PopupMenu com os itens de Campo.lista, ListFieldView.java:41-71)",
     "hides": ""
    },
    {
     "id": "campoDecimal",
     "label": "Campo tipo Decimal",
     "when": "Campo.tipo == 'Decimal' — FieldBuilder.java:273-274",
     "shows": "DecimalFieldElement → item_poster_decimal_field (número com casas decimais, sem símbolo de moeda)",
     "hides": ""
    },
    {
     "id": "campoPercentual",
     "label": "Campo tipo Percentual",
     "when": "Campo.tipo == 'Percentual' — FieldBuilder.java:275-276",
     "shows": "PercentualFieldElement → item_poster_percentual_field (número decimal percentual)",
     "hides": ""
    },
    {
     "id": "campoCondicaoPagamento",
     "label": "Campo tipo CondicaoPagamento (inflação dinâmica)",
     "when": "Campo.tipo == 'CondicaoPagamento' — FieldBuilder.java:277-278; CondicaoPagamentoFieldElement.java",
     "shows": "lista (layout item_poster_list_field) com condições vindas da API PosterService.getCondicaoPagamento; ao carregar insere campo monetário 'Valor à Vista' (inflateValorAvista, CondicaoPagamentoFieldElement.java:204-237); ao escolher condição insere logo abaixo 'Parcelas' como Lista (se a condição tem parcelas) ou Numérico com valor 12 (CondicaoPagamentoFieldElement.java:530-620); após calcular juros (getFees, com CustomProgressDialog 'Carregando') insere/atualiza campos simulados de Valor total, CET a.a., CET, Taxa a.m. e Valor da parcela (FieldBuilder.simulateField, CondicaoPagamentoFieldElement.java:332-455)",
     "hides": "campo de parcelas anterior é removido ao trocar a condição (CondicaoPagamentoFieldElement.java:531-534)"
    },
    {
     "id": "erroCondicaoPagamento",
     "label": "Falha na condição de pagamento",
     "when": "getCondicaoPagamento onFailure/onProductFailure — CondicaoPagamentoFieldElement.java:115-125; getFees falha — :308-321",
     "shows": "Toast com a mensagem da API ou 'failure'; erro no campo 'Não foram encontrados dados com a parcela informada' (feesfailed) e '-' nos campos dependentes",
     "hides": ""
    },
    {
     "id": "camposIgnorados",
     "label": "Campos não exibidos",
     "when": "nome produtoDepartamento/produtoDepartamentoCodigo/codigoBarras, tipo BuscaProduto ou tipo desconhecido — FieldBuilder.java:252-287; campo.visible==false ou subTipo 'produto' sem AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO — FieldBuilder.java:113-116",
     "shows": "",
     "hides": "o campo não é inflado"
    },
    {
     "id": "campoSomenteLeitura",
     "label": "Campo desabilitado",
     "when": "sem AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA; ou com AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS e valor já preenchido (≠ vazio/0/0,00); ou campo.readOnly — FieldBuilder.java:170-189",
     "shows": "campo cinza não editável (setEnabled(false) no ViewHolder)",
     "hides": ""
    },
    {
     "id": "desbloqueioPorGrupo",
     "label": "Campo liberado por grupo de acesso",
     "when": "usuário pertence a um grupo listado em campo.desbloqueioPorGrupoAcesso — FieldBuilder.java:191-209",
     "shows": "campo editável mesmo sem as permissões acima",
     "hides": ""
    },
    {
     "id": "campoObrigatorio",
     "label": "Campo obrigatório sem erro",
     "when": "e.isMandatory() e sem erro — TextFieldViewHolder.java:62-66 (idem demais ViewHolders)",
     "shows": "helper text 'Campo obrigatório' sob o campo",
     "hides": ""
    },
    {
     "id": "erroValidacao",
     "label": "Campo inválido",
     "when": "validação Lua (campo.validacao) falha ou isValid() falso — FieldValidatorEngine.java:117-143",
     "shows": "erro no TextInputLayout 'Campo inválido!' (ou erro interno de tamanho/faixa)",
     "hides": "helper 'Campo obrigatório'"
    },
    {
     "id": "proximoDesabilitado",
     "label": "PRÓXIMO desabilitado",
     "when": "campo obrigatório vazio, erro de validação ou elemento bloqueando (isShouldBlockSaveButton, ex. cálculo de juros) — PosterFieldsFragment.java:146-162, 394, 419, 472",
     "shows": "botão 'PRÓXIMO' desabilitado",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado >15% da tela — PosterFieldsFragment.java:288-297",
     "shows": "",
     "hides": "botão 'PRÓXIMO'"
    }
   ]
  },
  {
   "id": "cartazFormato",
   "title": "Cartaz · Formato",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "note": "mesma classe de cartazFundo, modo formato",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO",
     "when": "isFormat == true (new CartazSelectFragment(true)) — CartazSelectFragment.java:45-52 e 63-106",
     "shows": "título 'Escolha o formato:'; RadioGroup rdSelectFormt montado em código com um RadioButton por formato (rótulo do formato); marca o formato atual ou, se nenhum, o último da lista; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "fundo",
     "label": "Aba FUNDO (tema)",
     "when": "isFormat == false (construtor vazio) — CartazSelectFragment.java:54-59 e 108-147",
     "shows": "título trocado por código para 'Escolha um tema:' (CartazSelectFragment.java:112); um RadioButton por tema (rótulo); marca o tema atual ou o último; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoTravado",
     "label": "Formato travado por parâmetro",
     "when": "viewModel.isFormatLocked() — parâmetro FORMATOPADRAOPARADINAMICA aplica-se à dinâmica (PosterPreviewViewModel) — CartazSelectFragment.java:69, 79, 81, 89-91, 99",
     "shows": "RadioButtons de formato desabilitados, com o formato travado marcado; 'PRÓXIMO' só avança",
     "hides": ""
    },
    {
     "id": "listaVazia",
     "label": "Sem formatos/temas",
     "when": "lista recebida vazia — CartazSelectFragment.java:70/114",
     "shows": "apenas o título e o botão 'PRÓXIMO' (sem opções)",
     "hides": "opções de rádio"
    }
   ]
  },
  {
   "id": "cartazFundo",
   "title": "Cartaz · Fundo",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "note": "mesma classe de cartazFormato, modo tema/fundo",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO",
     "when": "isFormat == true (new CartazSelectFragment(true)) — CartazSelectFragment.java:45-52 e 63-106",
     "shows": "título 'Escolha o formato:'; RadioGroup rdSelectFormt montado em código com um RadioButton por formato (rótulo do formato); marca o formato atual ou, se nenhum, o último da lista; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "fundo",
     "label": "Aba FUNDO (tema)",
     "when": "isFormat == false (construtor vazio) — CartazSelectFragment.java:54-59 e 108-147",
     "shows": "título trocado por código para 'Escolha um tema:' (CartazSelectFragment.java:112); um RadioButton por tema (rótulo); marca o tema atual ou o último; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoTravado",
     "label": "Formato travado por parâmetro",
     "when": "viewModel.isFormatLocked() — parâmetro FORMATOPADRAOPARADINAMICA aplica-se à dinâmica (PosterPreviewViewModel) — CartazSelectFragment.java:69, 79, 81, 89-91, 99",
     "shows": "RadioButtons de formato desabilitados, com o formato travado marcado; 'PRÓXIMO' só avança",
     "hides": ""
    },
    {
     "id": "listaVazia",
     "label": "Sem formatos/temas",
     "when": "lista recebida vazia — CartazSelectFragment.java:70/114",
     "shows": "apenas o título e o botão 'PRÓXIMO' (sem opções)",
     "hides": "opções de rádio"
    }
   ]
  },
  {
   "id": "cartazVisualizar",
   "title": "Cartaz · Visualizar",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterPreviewFragment",
   "layout": "activity_poster_preview (WebView)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Visualizar (modo normal)",
     "when": "isAudit == false — PosterPreviewFragment.java:70-73",
     "shows": "WebView de pré-visualização do cartaz (WebViewSingleton inserido em containerWebView); bloco 'QUANTIDADE' com botões −/+ e campo edtQuantity; posterSeparateButtons: 'Salvar cartaz' (btnSavePoster) e 'Salvar e Finalizar' (btnFinish)",
     "hides": "auditButtons ('Salvar e continuar')"
    },
    {
     "id": "modoAuditoria",
     "label": "Visualizar (auditoria)",
     "when": "isAudit == true — PosterPreviewFragment.java:67-69",
     "shows": "WebView, QUANTIDADE e botão único 'Salvar e continuar' (btnSaveAudit) que salva e devolve o corpo do cartaz para a auditoria (SAVE_AND_RETURN_DATA)",
     "hides": "posterSeparateButtons ('Salvar cartaz', 'Salvar e Finalizar')"
    },
    {
     "id": "carregandoPreview",
     "label": "Carregando pré-visualização",
     "when": "página do WebView ainda não carregada — PosterPreviewFragment.java:81-90",
     "shows": "ProgressBar central; botões − e + desabilitados (XML enabled=false)",
     "hides": ""
    },
    {
     "id": "previewCarregado",
     "label": "Pré-visualização pronta",
     "when": "webViewSingleton.isPageLoaded() / OnPageLoadedCallback — PosterPreviewFragment.java:216-222",
     "shows": "edtQuantity com a quantidade do cartaz; − e + habilitados",
     "hides": "ProgressBar"
    },
    {
     "id": "salvarDesabilitado",
     "label": "'Salvar cartaz' desabilitado",
     "when": "campos inválidos (getIsFieldsValidLD false), quantidade vazia ou bloqueio de salvar (getSaveBlockLD) — PosterPreviewFragment.java:245-252",
     "shows": "btnSavePoster desabilitado (só ele; 'Salvar e Finalizar' e 'Salvar e continuar' não são controlados)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em qualquer botão de salvar — PosterPreviewFragment.java:167-188",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErroSalvarDetalhado",
     "label": "Erro ao salvar (lista)",
     "when": "getSaveTagFailedLD com array de erros — PosterPreviewFragment.java:100-101 e 191-208",
     "shows": "PopupDialog neutro 'Erro' com as mensagens traduzidas (ErrorTranslate.translateCompact), não cancelável por toque fora",
     "hides": ""
    },
    {
     "id": "dialogErroSalvar",
     "label": "Erro ao salvar (genérico)",
     "when": "getSaveTagFailedLD com null — PosterPreviewFragment.java:102-110",
     "shows": "PopupDialog 'Erro' / 'Erro ao salvar o cartaz'",
     "hides": ""
    },
    {
     "id": "salvoContinuar",
     "label": "Salvo e continuar lendo",
     "when": "SAVE_AND_STAY (Salvar cartaz) — PosterPreviewFragment.java:117-118",
     "shows": "fecha a tela devolvendo CONTINUE_READING + SHOW_SNACK_BAR (tela anterior mostra 'Cartaz salvo com sucesso.')",
     "hides": ""
    },
    {
     "id": "salvoFinalizar",
     "label": "Salvo e finalizar",
     "when": "SAVE_AND_FINISH (Salvar e Finalizar) — PosterPreviewFragment.java:119-120",
     "shows": "fecha devolvendo FLUXO_FINALIZADO + SHOW_SNACK_BAR",
     "hides": ""
    }
   ]
  },
  {
   "id": "imprimirFormato",
   "title": "Imprimir (escolher formato)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/FormatScreenActivity",
   "layout": "activity_format_screen (item_format_screen)",
   "from": [
    "cartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — escolha de formato",
     "when": "padrão (aberta por PosterSeparateFragment sem AC-APP-PERMITE-ASSISTENTE-IMPRESSAO) — FormatScreenActivity.java:49-76",
     "shows": "título 'Imprimir' / 'Escolha o formato que deseja imprimir:'; RecyclerView (FormatScreenAdpter) com um card por formato distinto dos cartazes salvos: rótulo do formato e 'N Cartaz' (≤1) ou 'N Cartazes' (FormatScreenAdpter.java:46-53); botão voltar",
     "hides": ""
    },
    {
     "id": "semCartazes",
     "label": "Sem formatos",
     "when": "repositorio.getFormatsDistinct() vazio — FormatScreenActivity.java:62-64",
     "shows": "tela fecha imediatamente",
     "hides": "tudo"
    },
    {
     "id": "retornoImpressao",
     "label": "Volta da impressão",
     "when": "PrintSettingsActivity retorna RESULT_OK — FormatScreenActivity.java:136-139",
     "shows": "fecha; caso contrário recarrega a lista de formatos",
     "hides": ""
    },
    {
     "id": "memoriaPerdida",
     "label": "Singletons perdidos",
     "when": "SingletonFailChecker — FormatScreenActivity.java:142-144",
     "shows": "redireciona para Splash",
     "hides": ""
    }
   ]
  },
  {
   "id": "configImpressao",
   "title": "Configurações de impressão",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PrintSettingsActivity",
   "layout": "activity_print_settings",
   "from": [
    "imprimirFormato"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir Cartazes",
     "when": "padrão — PrintSettingsActivity.java:136-150",
     "shows": "toolbar 'Imprimir Cartazes' com subtítulo 'N Cartaz' ou 'N Cartazes' (>1); 'TIPO DE PAPEL' + spinner (mosaicos/ladrilhos do formato ou o próprio formato, PrintSettingsActivity.java:569-606); switch 'Imprimir Fundo?' (marcado conforme parâmetro IMPTEMA, :512-516)",
     "hides": "'IMPRESSORAS DISPONÍVEIS', spinner de impressoras e botões IMPRIMIR/DOWNLOAD/SALVAR até a loja responder (XML gone)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "busca de parâmetros e impressoras — PrintSettingsActivity.java:131-134 e 553-563",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Há impressora para o formato",
     "when": "loja retorna impressora com o formato selecionado (setShowPrinter(true)) — PrintSettingsActivity.java:153-156 e 317-331",
     "shows": "'IMPRESSORAS DISPONÍVEIS', spinner de impressoras e botão 'IMPRIMIR'",
     "hides": ""
    },
    {
     "id": "semImpressoraComDownload",
     "label": "Sem impressora, com download",
     "when": "sem impressora e permissão AC-APP-PERMITE-DOWNLOAD — PrintSettingsActivity.java:157-158",
     "shows": "botão 'DOWNLOAD'",
     "hides": "seção de impressoras"
    },
    {
     "id": "semImpressoraSemDownload",
     "label": "Somente salvar",
     "when": "sem impressora e sem AC-APP-PERMITE-DOWNLOAD — PrintSettingsActivity.java:159-162",
     "shows": "botão 'SALVAR'",
     "hides": "switch 'Imprimir Fundo?'"
    },
    {
     "id": "enviando",
     "label": "Processando ação",
     "when": "clique IMPRIMIR / DOWNLOAD / SALVAR — PrintSettingsActivity.java:174-188",
     "shows": "progress com 'Enviando cartaz para impressão...', 'Realizando download do pdf' ou 'Salvando cartazes'; download mostra progresso de geração do PDF",
     "hides": ""
    },
    {
     "id": "sucessoImpressao",
     "label": "Enviado para impressão",
     "when": "getPrintLD — PrintSettingsActivity.java:233-238",
     "shows": "Toast 'Cartazes enviados para impressão com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "sucessoSalvar",
     "label": "Salvo",
     "when": "getSaveTagLD sem erros — PrintSettingsActivity.java:227-231",
     "shows": "Toast 'Cartazes salvos com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "erroServico",
     "label": "Serviço indisponível",
     "when": "saveTags == null — PrintSettingsActivity.java:223-226",
     "shows": "Toast '“Serviço indisponível, tente novamente mais tarde.”'",
     "hides": ""
    },
    {
     "id": "dialogInconsistenciasVarias",
     "label": "Vários cartazes com erro",
     "when": "getTagsErrorResponse().size() > 1 — PrintSettingsActivity.java:216-218 e 398-433",
     "shows": "AlertDialog (savetag_modal) 'Encontramos N cartazes com inconsistências.' / 'Deseja continuar?', link sublinhado 'Ver detalhes de erros' (abre ShowPosterErrors 'Cartazes com problemas'), botões NÃO (fecha a tela) e SIM (salva novamente)",
     "hides": ""
    },
    {
     "id": "dialogInconsistenciaUnica",
     "label": "Um cartaz com erro",
     "when": "getTagsErrorResponse() com 1 item — PrintSettingsActivity.java:219-221 e 435-464",
     "shows": "AlertDialog (tags_error_modal) 'Foram encontradas inconsistências', 'Entre em contato com o seu administrador.', link 'Ver detalhes de erros', botão OK (fecha a tela)",
     "hides": ""
    },
    {
     "id": "erroPdfLimite",
     "label": "Limite de geração de PDF",
     "when": "currentTry >= maxTryGeneratePdf — PrintSettingsActivity.java:242-245 e 347-350",
     "shows": "Toast 'Erro na geração do pdf, limite de tentativas excedida'",
     "hides": ""
    },
    {
     "id": "erroGenerico",
     "label": "Erro",
     "when": "getSingleErrorLD (tipo ≠ 29) — PrintSettingsActivity.java:190-203",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "errosCartaz",
   "title": "Cartazes/Etiquetas com problemas",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/utils/ShowPosterErrors",
   "layout": "activity_show_poster_errors (format_poster_lot_error_view)",
   "from": [
    "configImpressao",
    "etiquetasImprimir",
    "assistenteInicio"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "padrão (aberta por 'Ver detalhes de erros') — ShowPosterErrors.java:63-90 e 108-112",
     "shows": "toolbar com o título recebido (ex. 'Cartazes com problemas'); lista com uma linha por erro (ErrorTranslate.translate ou dump bruto se falhar); botão 'Copiar detalhes dos erros'",
     "hides": ""
    },
    {
     "id": "semArgs",
     "label": "Sem argumentos",
     "when": "falha ao ler extra / args null — ShowPosterErrors.java:54-61",
     "shows": "fecha (exceção) ou tela vazia (args null)",
     "hides": "lista"
    },
    {
     "id": "toastCopiado",
     "label": "Copiado",
     "when": "clique em btnCopy — ShowPosterErrors.java:93-101",
     "shows": "Toast 'Conteudo copiado com sucesso' (JSON na área de transferência)",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaCartazAntiga",
   "title": "Novo Cartaz (busca antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/SearchPosterSeparateActivity",
   "layout": "activity_search_poster_separate",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Novo Cartaz (busca antiga) — sem chamador no código",
     "when": "padrão — SearchPosterSeparateActivity.java:125-129 (registrada no manifest, mas nenhuma classe a abre: tela morta)",
     "shows": "toolbar 'Novo Cartaz' com ícone de código de barras no menu; campo 'Pesquise por código, ean ou nome'; lista de produtos",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Com resultados",
     "when": "productContent.getProducts().size() > 0 — SearchPosterSeparateActivity.java:180-183",
     "shows": "recyclerView",
     "hides": "noResultsLayout"
    },
    {
     "id": "semResultados",
     "label": "Sem resultados",
     "when": "lista vazia, erro ou texto vazio — SearchPosterSeparateActivity.java:184-200 e 377-381",
     "shows": "noResultsLayout; em erro Toast com a mensagem; texto vazio Toast 'Registro não encontrado.'",
     "hides": "recyclerView"
    },
    {
     "id": "dialogSemDinamicas",
     "label": "Produto sem dinâmicas",
     "when": "resposta vazia/nula ou sem dinâmica — SearchPosterSeparateActivity.java:218-233",
     "shows": "SimpleDialogComp 'Aviso' / 'Não há preço ou promoção para o produto'",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "produto.ativo == false — SearchPosterSeparateActivity.java:346-350",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAbasAntigo",
   "title": "Descrição do Produto (abas antigas)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterSeparateTabsActivity",
   "layout": "activity_product_description",
   "from": [],
   "reachable": false,
   "note": "usa PosterSeparateAdapter com as 4 abas abaixo",
   "states": [
    {
     "id": "conteudo",
     "label": "Cartaz avulso em abas (antiga) — sem chamador",
     "when": "padrão (registrada no manifest, nenhuma classe abre: tela morta) — PosterSeparateTabsActivity.java:75-80",
     "shows": "abas fixas PROMOÇÃO, FORMATO, TEMA, SALVAR (PosterSeparateAdapter) para o extra codigoProduto",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoFormato",
   "title": "Cartaz antigo · formato",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateFormatFragment",
   "layout": "fragment_poster_separate_format",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO (antiga)",
     "when": "padrão — PosterSeparateFormatFragment.java:90-112",
     "shows": "um botão por formato (rótulo) adicionado por código",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica escolhida",
     "when": "aba visível sem dinâmica — PosterSeparateFormatFragment.java:62-66",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoTema",
   "title": "Cartaz antigo · tema",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateThemeFragment",
   "layout": "fragment_poster_separate_theme",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba TEMA (antiga)",
     "when": "padrão — PosterSeparateThemeFragment.java:106-123",
     "shows": "um botão por tema (rótulo) adicionado por código",
     "hides": ""
    },
    {
     "id": "semFormato",
     "label": "Sem formato",
     "when": "dinâmica ok e formato vazio — PosterSeparateThemeFragment.java:68-73",
     "shows": "Toast 'É necessário selecionar um formato!'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "dinâmica vazia — PosterSeparateThemeFragment.java:82",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoPromocao",
   "title": "Cartaz antigo · promoção",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparatePromotionFragment",
   "layout": "fragment_poster_separate_promotion",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba PROMOÇÃO (antiga, só via PosterSeparateTabsActivity)",
     "when": "padrão — PosterSeparatePromotionFragment.java:200-232",
     "shows": "lista expansível de grupos de dinâmicas com atributos rótulo/valor adicionados por código (addView)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreateView — PosterSeparatePromotionFragment.java:69-70",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "resposta vazia — PosterSeparatePromotionFragment.java:102-105",
     "shows": "Toast 'Não há nenhuma Dinâmica cadastrada para este produto!' e fecha a activity",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoSalvar",
   "title": "Cartaz antigo · salvar",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateSaveFragment",
   "layout": "fragment_poster_separate_save",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba SALVAR (antiga)",
     "when": "dinâmica, formato e tema escolhidos — PosterSeparateSaveFragment.java:123-148",
     "shows": "WebView de pré-visualização (progress 'Carregando' até 100%) e botão salvar",
     "hides": ""
    },
    {
     "id": "semTema",
     "label": "Sem tema",
     "when": "PosterSeparateSaveFragment.java:187",
     "shows": "Toast 'É necessário selecionar um tema!'",
     "hides": ""
    },
    {
     "id": "semFormato",
     "label": "Sem formato",
     "when": "PosterSeparateSaveFragment.java:197",
     "shows": "Toast 'É necessário selecionar um formato!'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "PosterSeparateSaveFragment.java:207",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "imprimirCartazAntigo",
   "title": "Imprimir cartaz avulso (antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PrintPosterSeparateActivity",
   "layout": "activity_separate_posters_print",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir cartaz avulso (antiga) — sem chamador",
     "when": "padrão (registrada no manifest, nenhuma classe abre: tela morta) — PrintPosterSeparateActivity.java:73-108",
     "shows": "cabeçalho do formato (nome e 'N página(s)'), 'CONFIGURAÇÃO DA PÁGINA' + spinner, 'IMPRESSORAS DISPONÍVEIS' + spinner, botão imprimir",
     "hides": "layouts de erro"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Sem configuração de página",
     "when": "formatLstName.size()==0 — PrintPosterSeparateActivity.java:87-90",
     "shows": "'Configuração de página não cadastrada'",
     "hides": "pageLayout"
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora",
     "when": "lstPrinters.size()==0 — PrintPosterSeparateActivity.java:95-98",
     "shows": "'Nenhuma impressora cadastrada'",
     "hides": "printerLayout"
    },
    {
     "id": "erroConfiguracao",
     "label": "Erro de configuração",
     "when": "flagError — PrintPosterSeparateActivity.java:104-106",
     "shows": "'Contate o administrador do setor'; botão passa a 'Voltar para Cartazes Avulsos'",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "sem impressoras ao imprimir / getSingleErrorLD — PrintPosterSeparateActivity.java:166-167 e 200-202",
     "shows": "Toast 'Ocorreu um erro inesperado.' ou mensagem da API",
     "hides": ""
    }
   ]
  },
  {
   "id": "dinamicaLista",
   "title": "Detalhes da Dinâmica",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/DynamicListActivity",
   "layout": "activity_dynamic_list2",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhes da Dinâmica — sem chamador",
     "when": "padrão (manifest, nenhuma classe abre) — DynamicListActivity.java:28-46",
     "shows": "toolbar 'Detalhes da Dinâmica' com voltar; lista (DynamicAdapter) dos DadosDinamica do extra 'dynamic', removendo os de tipo json",
     "hides": ""
    }
   ]
  },
  {
   "id": "dinamicaInfoLista",
   "title": "Lista de dinâmicas (info)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/DynamicInfoListActivity",
   "layout": "activity_dynamic_list",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Layout estático — sem chamador",
     "when": "padrão — DynamicInfoListActivity.java:13-16",
     "shows": "layout activity_dynamic_list sem nenhuma lógica",
     "hides": ""
    }
   ]
  },
  {
   "id": "produtoDescricaoLista",
   "title": "Detalhes do Produto",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/ProductDescriptionListActivity",
   "layout": "activity_product_description_list",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhes do Produto — sem chamador",
     "when": "padrão — ProductDescriptionListActivity.java:20-51",
     "shows": "'Detalhes do Produto' com CÓDIGO, EAN e DESCRIÇÃO preenchidos do extra product",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazPreviewAntigo",
   "title": "Pré-visualização de cartaz (antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterPreviewActivity",
   "layout": "activity_poster_preview",
   "from": [],
   "reachable": false,
   "note": "não declarada no Manifest",
   "states": [
    {
     "id": "conteudo",
     "label": "Classe inteiramente comentada",
     "when": "todo o corpo está comentado — PosterPreviewActivity.java:31-256",
     "shows": "nada (não há Activity compilada; usaria PosterFormatSelectDialog/PosterThemeSelectDialog)",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogFormatoCartaz",
   "title": "Escolha o formato (diálogo)",
   "group": "Cartazes",
   "kind": "dialog",
   "cls": "view/dialog/PosterFormatSelectDialog",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazPreviewAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar formato (diálogo) — só usado pela PosterPreviewActivity comentada",
     "when": "PosterFormatSelectDialog.java:40-60 (tela morta)",
     "shows": "AlertDialog com título recebido (ex. 'Selecione um formato:'), rádios de formatos criados em código, botões Cancelar/Ok",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogTemaCartaz",
   "title": "Escolha o tema (diálogo)",
   "group": "Cartazes",
   "kind": "dialog",
   "cls": "view/dialog/PosterThemeSelectDialog",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazPreviewAntigo"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar tema (diálogo) — só usado pela PosterPreviewActivity comentada",
     "when": "PosterThemeSelectDialog.java:38-58 (tela morta)",
     "shows": "AlertDialog com título recebido (ex. 'Selecione um tema:'), rádios de temas, Cancelar/Ok",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteCartazes",
   "title": "Lote de cartazes",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/ListPostersLotActivity",
   "layout": "activity_list_posters_lot (poster_lot_masonry_view)",
   "from": [
    "atividades"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Cartazes do lote",
     "when": "API retorna totalRecords > 0 — ListPostersLotActivity.java:400-407",
     "shows": "toolbar com nome do lote (lotName) e subtítulo data (lotTime); botão 'Filtros' (btn_filters, texto '  Filtro N'/'  Filtros N' conforme quantidade, :347-355); grade de cards com descrição principal (ou descrição de etiqueta), tema, dinâmica, código do formato, 'código | EAN' ou 'Sem Gtin', ícone de seleção; menu overflow: 'Selecionar todos', 'Imprimir todos'",
     "hides": "blank_slate; itens de menu 'Imprimir selecionados', 'Cancelar seleção', 'Editar lote' (XML visible=false)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "antes da resposta — ListPostersLotActivity.java:337-341",
     "shows": "lista vazia",
     "hides": "btn_filters (GONE em findViews)"
    },
    {
     "id": "loteVazio",
     "label": "Lote sem cartazes",
     "when": "resposta nula ou totalRecords == 0 — ListPostersLotActivity.java:408-411",
     "shows": "tela fecha com RESULT_OK",
     "hides": "tudo"
    },
    {
     "id": "selecionados",
     "label": "Com cartazes selecionados",
     "when": "listaCartazes não vazia — ListPostersLotActivity.java:295-317",
     "shows": "título 'N Selecionado'/'N Selecionados', subtítulo vazio; menu 'Imprimir selecionados', 'Cancelar seleção' e 'Editar' (1 cartaz) ou 'Editar lote' (vários)",
     "hides": ""
    },
    {
     "id": "semSelecao",
     "label": "Nenhum selecionado",
     "when": "listaCartazes vazia — ListPostersLotActivity.java:318-324",
     "shows": "título lotName / subtítulo lotTime",
     "hides": "'Imprimir selecionados', 'Cancelar seleção', 'Editar lote'"
    },
    {
     "id": "cartazEmImpressao",
     "label": "Cartaz em impressão",
     "when": "content.getEmImpressao() == true — ListPostersLotActivity.java:505-506 e 534-539",
     "shows": "etiquetas de tema/dinâmica/formato esmaecidas (alpha 84)",
     "hides": "ícone de seleção (INVISIBLE); card não selecionável"
    },
    {
     "id": "filtroSemResultado",
     "label": "Filtro sem cartazes",
     "when": "filtro de departamentos aplicado e lista resultante vazia — ListPostersLotActivity.java:425-429",
     "shows": "blank_slate 'Não existem cartazes para o filtro aplicado'",
     "hides": ""
    },
    {
     "id": "dialogFiltro",
     "label": "Filtro de departamentos",
     "when": "clique em btn_filters — ListPostersLotActivity.java:361-380",
     "shows": "DepartmentsFilter (seleção de departamentos)",
     "hides": ""
    },
    {
     "id": "imprimir",
     "label": "Imprimir",
     "when": "Imprimir selecionados/todos — ListPostersLotActivity.java:230-245",
     "shows": "abre FormatPostersLotActivity (vários formatos) ou PrintPostersLotActivity (um formato)",
     "hides": ""
    },
    {
     "id": "snackEdicaoLote",
     "label": "Edição em lote salva",
     "when": "EditPosterBatchChooseActivity retorna RESULT_OK — ListPostersLotActivity.java:84-96",
     "shows": "Snackbar 'Edição em lote salva com sucesso'; recarrega e limpa seleção",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "getSingleErrorLD — ListPostersLotActivity.java:389-396",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteFormato",
   "title": "Lote · escolher formato",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/FormatPostersLotActivity",
   "layout": "activity_format_posters_lot (format_poster_lot_masonry_view)",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Formatos do lote",
     "when": "padrão — FormatPostersLotActivity.java:33-41 e 98-99",
     "shows": "toolbar lotName/lotTime; grade (2 colunas) com um card por formato: rótulo (cortado em 17 chars se >18), 'N cartaz(es)' (plural dashboard_posters), 'altura X largura' e ícone vertical",
     "hides": ""
    },
    {
     "id": "formatoHorizontal",
     "label": "Card de formato horizontal",
     "when": "altura <= largura — FormatPostersLotActivity.java:131-135 e changeToHorizontalFormatCard",
     "shows": "ícone ic_format_h e textos nas views _h (format_name_h, page_number_h, format_size_h)",
     "hides": "format_name, page_number, format_size verticais"
    },
    {
     "id": "formatoImpresso",
     "label": "Formato impresso",
     "when": "PrintPostersLotActivity retorna OK — FormatPostersLotActivity.java:64-80",
     "shows": "card do formato removido; se acabar a lista a tela fecha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteImprimir",
   "title": "Lote · imprimir",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintPostersLotActivity",
   "layout": "activity_lot_posters_print",
   "from": [
    "loteCartazes",
    "loteFormato"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir formato do lote",
     "when": "padrão — PrintPostersLotActivity.java:582-593",
     "shows": "cabeçalho com lotName e data; card do formato (nome, 'altura X largura', ícone vertical ou horizontal conforme proporção, 'N página(s)' após cálculo); 'CONFIGURAÇÃO DA PÁGINA' + spinner",
     "hides": "layout_printers, botões Download/IMPRIMIR (XML gone)"
    },
    {
     "id": "comImpressora",
     "label": "Com impressora",
     "when": "loja tem impressora para o formato (lstPrinters.size()>0) — PrintPostersLotActivity.java:700-701 e 146-155",
     "shows": "'IMPRESSORAS DISPONÍVEIS' + spinner e botão 'IMPRIMIR'",
     "hides": "botão Download, aviso de administrador, erro de impressora"
    },
    {
     "id": "downloadSemImpressora",
     "label": "Download (sem impressora)",
     "when": "sem impressoras e AC-APP-PERMITE-DOWNLOAD — PrintPostersLotActivity.java:135-141 e 157-163",
     "shows": "botão 'Download'",
     "hides": "IMPRIMIR e seção de impressoras"
    },
    {
     "id": "semAcao",
     "label": "Sem impressora e sem download",
     "when": "sem impressoras e sem permissão de download — PrintPostersLotActivity.java:143 e 165-171",
     "shows": "",
     "hides": "todos os botões e seção de impressoras"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Configuração de página não cadastrada",
     "when": "formatLstName vazio — PrintPostersLotActivity.java:183-186",
     "shows": "'Configuração de página não cadastrada' + 'Contate o administrador do setor'",
     "hides": "layout_page_configuration"
    },
    {
     "id": "semImpressoraCadastrada",
     "label": "Nenhuma impressora cadastrada",
     "when": "lstPrinters vazio e não está em modo download — PrintPostersLotActivity.java:190-193 e 200-203",
     "shows": "'Nenhuma impressora cadastrada' + 'Contate o administrador do setor'",
     "hides": "layout_printers"
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF",
     "when": "download com status ainda não finalizado — PrintPostersLotActivity.java:519-553",
     "shows": "diálogo de progresso determinado 'Gerando PDF: página(s) X de Y'; depois 'Realizando download do pdf'",
     "hides": ""
    },
    {
     "id": "impresso",
     "label": "Enviado",
     "when": "printLotResponse — PrintPostersLotActivity.java:420-430",
     "shows": "fecha devolvendo o formato impresso",
     "hides": ""
    },
    {
     "id": "erros",
     "label": "Erros",
     "when": "PrintPostersLotActivity.java:304, 383, 462, 475",
     "shows": "Toast 'Ocorreu um erro inesperado.', mensagem da API ou 'Erro na geração do pdf, limite de tentativas excedida'",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditar",
   "title": "Editar em lote",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/whatyouwant/EditPosterBatchChooseActivity",
   "layout": "activity_edit_poster_batch_choose",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote (Etapa 1 de 2)",
     "when": "padrão — EditPosterBatchChooseActivity.kt:26-61",
     "shows": "'Editar em lote' / '(Etapa 1 de 2)' / 'Selecione o que você deseja editar em lote' e opções 'Editar formato em lote' e 'Editar fundo em lote'",
     "hides": ""
    },
    {
     "id": "retornoSucesso",
     "label": "Edição concluída",
     "when": "etapa 2 retorna RESULT_OK — EditPosterBatchChooseActivity.kt:18-24",
     "shows": "fecha repassando RESULT_OK (lista mostra Snackbar 'Edição em lote salva com sucesso')",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditarFormato",
   "title": "Editar em lote · formato",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/format/EditPosterBatchFormatActivity",
   "layout": "activity_edit_poster_batch_format",
   "from": [
    "loteEditar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote — formato (Etapa 2 de 2)",
     "when": "padrão — EditPosterBatchFormatActivity.kt:30-58",
     "shows": "'Selecione o formato'; lista de todos os formatos da premissa (item_edit_poster_batch); botão 'Salvar' (desabilitado no XML)",
     "hides": ""
    },
    {
     "id": "itemSelecionado",
     "label": "Formato selecionado",
     "when": "selectedFormat == item — EditPosterBatchFormatAdapter.kt:34-42",
     "shows": "borda verde clara (custom_border_10dp_light_green) no item escolhido; demais com borda cinza",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Salvar habilitado",
     "when": "todosFormato.id != null — EditPosterBatchFormatActivity.kt:61-69",
     "shows": "botão 'Salvar' habilitado com estilo AppTheme_Button",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em Salvar — EditPosterBatchFormatActivity.kt:103-106",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Formato inexistente",
     "when": "changeFormatSuccess == false — EditPosterBatchFormatActivity.kt:94-100 e 109-123",
     "shows": "PopupDialog 'Desculpe' / 'Esse formato não existe para alguns modelos selecionados'",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditarFundo",
   "title": "Editar em lote · fundo",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/background/EditPosterBatchBackgroundActivity",
   "layout": "activity_edit_poster_batch_background",
   "from": [
    "loteEditar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote — fundo (Etapa 2 de 2)",
     "when": "padrão — EditPosterBatchBackgroundActivity.kt:50-58",
     "shows": "'Selecione o fundo'; lista de todos os temas da premissa; botão 'Salvar' (desabilitado no XML)",
     "hides": ""
    },
    {
     "id": "itemSelecionado",
     "label": "Fundo selecionado",
     "when": "item == selecionado — EditPosterBatchBackgroundAdapter.kt",
     "shows": "borda verde clara no item escolhido",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Salvar habilitado",
     "when": "tema.id != null — EditPosterBatchBackgroundActivity.kt:65-73",
     "shows": "botão 'Salvar' habilitado (estilo AppTheme_Button)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em Salvar — EditPosterBatchBackgroundActivity.kt:112-115",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Fundo inexistente",
     "when": "changeFormatSuccess == false — EditPosterBatchBackgroundActivity.kt:100-109 e 118-134",
     "shows": "PopupDialog 'Desculpe' / 'Esse fundo não existe para alguns modelos selecionados'",
     "hides": ""
    }
   ]
  },
  {
   "id": "filtros",
   "title": "Filtros",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "util/filter/FilterActivity",
   "layout": "activity_filter (tree_list_item_element)",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Filtros",
     "when": "padrão — FilterActivity.java:74-122,153",
     "shows": "Toolbar \"Filtros\"; campo \"Buscar\"; árvore de elementos (título com 1ª letra maiúscula, checkbox tri-estado, seta se houver filhos, ícone se houver — ItemViewHolder.java:82-121); botão \"Aplicar\"",
     "hides": ""
    },
    {
     "id": "semConexao",
     "label": "Sem conexão",
     "when": "FilterController sem conexão para resultCode — FilterActivity.java:80-85",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "nenhumFiltro",
     "label": "Nenhum filtro",
     "when": "checkedElementsCount == 0 — FilterActivity.java:262-268",
     "shows": "\"Nenhum filtro selecionado\"; botão Limpar desabilitado (borda cinza)",
     "hides": ""
    },
    {
     "id": "filtrosSelecionados",
     "label": "Filtros selecionados",
     "when": "checkedElementsCount >= 1 — FilterActivity.java:251-261",
     "shows": "\"[N] filtro(s) selecionado(s)\"; botão Limpar habilitado",
     "hides": ""
    },
    {
     "id": "buscaFiltro",
     "label": "Busca na árvore",
     "when": "texto de busca — FilterActivity.java:175-238",
     "shows": "árvore filtrada por título com nós correspondentes expandidos",
     "hides": ""
    },
    {
     "id": "itemSemCheckbox",
     "label": "Elemento sem checkbox",
     "when": "!element.isAllowCheckbox() — ItemViewHolder.java:105-107",
     "shows": "",
     "hides": "checkbox do item"
    }
   ]
  },
  {
   "id": "loteEtiquetas",
   "title": "Lote de etiquetas · imprimir",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintTagsLotActivity",
   "layout": "activity_lot_tags_print",
   "from": [
    "atividades",
    "historicoLotes",
    "historicoAvulsos"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir lote",
     "when": "padrão: lote com formato configurado e impressoras da loja compatíveis — PrintTagsLotActivity.java:163-166",
     "shows": "Toolbar com nome do lote (truncado em 30) e data (:410-411); \"Número de Páginas\", \"Quantidade de Etiquetas\", \"Quantidade de Produtos\" (extras — :412-414); \"CONFIGURAÇÃO DA PÁGINA\" + spinner; \"IMPRESSORAS DISPONÍVEIS\" + spinner; botão \"ENVIAR PARA IMPRESSÃO\"",
     "hides": "Download"
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora",
     "when": "lstPrinters vazio — PrintTagsLotActivity.java:168-171",
     "shows": "Botão \"Download\"",
     "hides": "bloco de impressoras e botão de imprimir"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Sem configuração de página",
     "when": "formatLstName vazio — PrintTagsLotActivity.java:155-158 / :177-180",
     "shows": "\"Configuração de página não cadastrada\" (e, se também sem impressora, \"Contate o administrador do setor\" + botão \"Voltar para Etiquetas Avulsas\")",
     "hides": "layout_page_configuration"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate / imprimir / download — PrintTagsLotActivity.java:113-123 / :223 / :253",
     "shows": "CustomProgressDialog \"Carregando\"; no download, ProgressDialog horizontal \"Realizando download do pdf\" (:284)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PrintTagsLotActivity.java:309-316",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Impresso",
     "when": "printLotResponse — PrintTagsLotActivity.java:333-346",
     "shows": "Abre PrintTagsLotConfirmationActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEtiquetasConfirmacao",
   "title": "Lote de etiquetas · enviado",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintTagsLotConfirmationActivity",
   "layout": "activity_print_tags_lot_confirmation",
   "from": [
    "loteEtiquetas"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Confirmação de impressão do lote",
     "when": "padrão — PrintTagsLotConfirmationActivity.java:49-54",
     "shows": "Toolbar com nome e data do lote; texto plural \"N etiqueta(s) impressa(s) com sucesso!\" (\"Nenhuma etiqueta impressa!\" para 0); botão \"Voltar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaNova",
   "title": "Nova fita",
   "group": "Fitas",
   "kind": "activity",
   "cls": "view/menus/fitas/FitasMainActivity",
   "layout": "activity_poster_main",
   "from": [
    "fitas"
   ],
   "reachable": true,
   "note": "abas CONFIGURAR/VISUALIZAR",
   "states": [
    {
     "id": "conteudo",
     "label": "Nova fita (abas)",
     "when": "padrão — FitasMainActivity.java:239-279",
     "shows": "toolbar 'Nova fita' com voltar; abas CONFIGURAR (FitasConfigFragment) e VISUALIZAR (FitaPreviewFragment)",
     "hides": "container_info (CÓDIGO/GTIN) sempre GONE"
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado >15% — FitasMainActivity.java:164-176",
     "shows": "",
     "hides": "abas e toolbar (voltam ao fechar o teclado; container_info continua oculto)"
    },
    {
     "id": "carregandoCampos",
     "label": "Carregando",
     "when": "campos não carregados / troca de dinâmica — FitasMainActivity.java:61-104 e 218-226",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "semDinamicaFita",
     "label": "Sem dinâmica FITA",
     "when": "FitaDynamicNotFoundException em initiatePreviewForFitas — FitasMainActivity.java:209-216",
     "shows": "Toast 'Nenhuma dinâmica tipo fita encontrada.' e fecha",
     "hides": ""
    },
    {
     "id": "dialogErroModelo",
     "label": "Erro de geração",
     "when": "getDialogErrorContent true — FitasMainActivity.java:196-208",
     "shows": "PopupDialog de erro 'Oops!' / 'Erro na geração de cartaz avulso'",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Sucesso de impressão",
     "when": "FitasSuccessActivity retorna OK — FitasMainActivity.java:335-341",
     "shows": "fecha o fluxo (finishFlow)",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaDinamica",
   "title": "Fita · Dinâmica",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/ProductDescriptionFragment",
   "layout": "activity_product_description",
   "from": [
    "fitaNova"
   ],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Dinâmicas (fitas, @Deprecated) — não instanciado",
     "when": "uso comentado em FitasMainActivity.java:261 (tela morta) — ProductDescriptionFragment.java",
     "shows": "cards de dinâmica com linhas de valores (oculta se ocultarCamposNaLista, :83), selecionado em verde (:136); sem snackbar de dado integrado",
     "hides": "dinâmicas de telefonia (:193)"
    }
   ],
   "note": "aba DINÂMICA comentada em FitasMainActivity.java:261: o fragment não aparece"
  },
  {
   "id": "fitaConfig",
   "title": "Fita · Configurar",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitasConfigFragment",
   "layout": "tab_fitas_config",
   "from": [
    "fitaNova"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba CONFIGURAR",
     "when": "padrão — FitasConfigFragment.java:248-306",
     "shows": "seção 'Campos' com os campos da dinâmica FITA inflados por tipo (mesmo FieldBuilder/PosterFieldsAdapter dos cartazes: Texto, TextArea, Numerico, Monetario, Data, Lista, Decimal, Percentual, CondicaoPagamento); 'Escolha o formato:' e 'Escolha um tema:' com RadioButtons criados em código; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoUnico",
     "label": "Só um formato",
     "when": "formatIds.size() <= 1 — FitasConfigFragment.java:456-460",
     "shows": "formato aplicado automaticamente (:352-358)",
     "hides": "título 'Escolha o formato:' e o grupo de rádios"
    },
    {
     "id": "temaUnico",
     "label": "Só um tema",
     "when": "themeIds.size() <= 1 — FitasConfigFragment.java:462-466",
     "shows": "tema aplicado automaticamente (:426-432)",
     "hides": "título 'Escolha um tema:' e o grupo de rádios"
    },
    {
     "id": "proximoDesabilitado",
     "label": "PRÓXIMO desabilitado",
     "when": "campos inválidos, bloqueio, sem formato ou sem tema selecionado — FitasConfigFragment.java:721-724",
     "shows": "botão 'PRÓXIMO' desabilitado",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "FitasConfigFragment.java:705-716",
     "shows": "",
     "hides": "botão 'PRÓXIMO'"
    },
    {
     "id": "estadosDeCampo",
     "label": "Estados de cada campo",
     "when": "mesmas regras de PosterFieldsFragment/FieldBuilder (permissões AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA[-VAZIOS], readOnly, obrigatório, 'Campo inválido!') — FieldBuilder.java:113-209",
     "shows": "campos desabilitados, helper 'Campo obrigatório', erros de validação",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaVisualizar",
   "title": "Fita · Visualizar",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitaPreviewFragment",
   "layout": "activity_fita_preview",
   "from": [
    "fitaNova"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Aba VISUALIZAR (fita)",
     "when": "padrão — FitaPreviewFragment.java:96-115",
     "shows": "WebView de pré-visualização; botão 'Imprimir'",
     "hides": "bloco QUANTIDADE (container gone no XML activity_fita_preview.xml:55)"
    },
    {
     "id": "carregandoPreview",
     "label": "Carregando pré-visualização",
     "when": "página não carregada — FitaPreviewFragment.java:122-131",
     "shows": "ProgressBar",
     "hides": ""
    },
    {
     "id": "imprimirDesabilitado",
     "label": "Imprimir desabilitado",
     "when": "campos inválidos, quantidade vazia ou bloqueio — FitaPreviewFragment.java:487-495",
     "shows": "botão 'Imprimir' desabilitado",
     "hides": ""
    },
    {
     "id": "dialogSelecaoImpressora",
     "label": "Selecionar impressora",
     "when": "clique em Imprimir — FitaPreviewFragment.java:208-209",
     "shows": "PrinterSelectorDialog ('Selecione qual será a impressora de saída.', rádios com identificadores das impressoras do formato, Cancelar/Imprimir)",
     "hides": ""
    },
    {
     "id": "imprimindo",
     "label": "Imprimindo",
     "when": "impressora escolhida — FitaPreviewFragment.java:212-313",
     "shows": "CustomProgressDialog 'Carregando' (checa status Honeywell, baixa PDF, converte ZPL e envia)",
     "hides": ""
    },
    {
     "id": "dialogErroImpressora",
     "label": "Erro de impressora",
     "when": "porta inválida, sem porta, sem conexão, status ≠ ready, falha ZPL ou envio — FitaPreviewFragment.java:223-318 e 372-431",
     "shows": "PopupDialog de erro 'Atenção' com a mensagem (ex. 'Não encontramos a impressora na rede da loja. Tente novamente.', 'Impressora sem papel ou etiquetas…', 'Ribbon não encontrado…', 'A impressão está pausada…', 'Cabeçote da impressora levantado…', 'Impressora não está pronta para impressão…')",
     "hides": ""
    },
    {
     "id": "erroPrepararFita",
     "label": "Erro ao preparar fita",
     "when": "downloadPosterPDF onError — FitaPreviewFragment.java:283-295",
     "shows": "Toast 'Erro ao preparar a fita Tente novamente.' ou 'Erro ao preparar a fita Revise os dados e tente novamente.'",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Impresso",
     "when": "envio RAW ok — FitaPreviewFragment.java:255-260",
     "shows": "abre FitasSuccessActivity",
     "hides": ""
    },
    {
     "id": "dialogErroSalvar",
     "label": "Erro ao salvar",
     "when": "getSaveTagFailedLD — FitaPreviewFragment.java:137-153",
     "shows": "PopupDialog 'Erro' com mensagens ou 'Erro ao salvar o cartaz'",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaSucesso",
   "title": "Enviado para impressão (fita)",
   "group": "Fitas",
   "kind": "activity",
   "cls": "view/menus/fitas/FitasSuccessActivity",
   "layout": "activity_fitas_success",
   "from": [
    "fitaVisualizar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Enviado para impressão",
     "when": "padrão — FitasSuccessActivity.java:15-25",
     "shows": "'Enviado para impressão' e botão 'Finalizar'",
     "hides": ""
    },
    {
     "id": "mensagemCustomizada",
     "label": "Texto do botão via extra",
     "when": "extra extra_success_message != null — FitasSuccessActivity.java:30-35",
     "shows": "texto do botão substituído pela mensagem",
     "hides": ""
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "back físico — FitasSuccessActivity.java:46-53",
     "shows": "mesmo efeito de Finalizar (RESULT_OK)",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaCampos",
   "title": "Fita · Campos (sem uso)",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitasFieldsFragment",
   "layout": "tab_fitas_fields",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Campos de fita (cópia antiga) — não instanciado",
     "when": "nenhuma classe cria este fragment (tela morta); lógica idêntica a PosterFieldsFragment — FitasFieldsFragment.java",
     "shows": "lista de campos por tipo + botão PRÓXIMO",
     "hides": "PRÓXIMO com teclado aberto (FitasFieldsFragment.java:292-294)"
    }
   ]
  },
  {
   "id": "fitaFormato",
   "title": "Fita · Formato (sem uso)",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção de formato/tema (fitas) — não instanciado",
     "when": "nenhuma classe cria este fragment (tela morta); mesma lógica do CartazSelectFragment de cartazes sem trava de formato — CartazSelectFragment.java",
     "shows": "isFormat: 'Escolha o formato:' + rádios; senão título trocado para 'Escolha um tema:' (CartazSelectFragment.java:104) + rádios; PRÓXIMO",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorFacing",
   "title": "Leitor de código (facing)",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/eanReader/ReadEanFacingMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "facing",
    "menu"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código de barras (câmera)",
     "when": "padrão do leitor ML Kit — GenericMLBarcodeReader.java:78-144",
     "shows": "Pré-visualização da câmera; botões superiores voltar, lupa (busca manual), lanterna e trocar câmera; zoom 1x/2/3 (selecionado mostra \"1x\"); texto inferior \"Aponte a câmera para o código de barras\"; botão inferior \"CONCLUIR\" (fecha o leitor)",
     "hides": "Toolbar superior do leitor (GONE em GenericMLBarcodeReader.java:81)"
    },
    {
     "id": "zoomSelecionado",
     "label": "Zoom alterado",
     "when": "toque em 1x/2/3 — GenericMLBarcodeReader.java:153-199",
     "shows": "Botão escolhido com fundo selecionado e sufixo \"x\" (ex.: \"2x\"); demais só o número",
     "hides": ""
    },
    {
     "id": "buscaManual",
     "label": "Busca manual de produto",
     "when": "toque na lupa — GenericMLBarcodeReader.java:113-121",
     "shows": "Abre ProductSearchActivity sobre o leitor",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando produto",
     "when": "código lido (debounce de 3 s) — ReadEanFacingMLKit.java:79-100",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "facingLD — ReadEanFacingMLKit.java:53-64",
     "shows": "Abre FacingConfigActivity (extra Id) e fecha o leitor",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro/produto não encontrado",
     "when": "singleErrorLD — ReadEanFacingMLKit.java:68-74",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "facingConfig",
   "title": "Configurar Facing",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/FacingConfigActivity",
   "layout": "activity_facing_config (item_facing_cfg)",
   "from": [
    "facing",
    "leitorFacing"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingConfigActivity.java:77-92",
     "shows": "Toolbar, nome da loja (preferência persistida ou loja atual — FacingConfigActivity.java:133-143), nome do produto, lista de formatos com contador +/- (FacingAdapter), botão \"SALVAR\" desabilitado (layout)",
     "hides": ""
    },
    {
     "id": "listaCarregada",
     "label": "Lista de formatos",
     "when": "facingLD + systemParamLD (CONFIGURACAOMOTORINTEGRACAO) — FacingConfigActivity.java:159-198, 305-326",
     "shows": "Um item por formato: rótulo e quantidade; lista montada em código",
     "hides": ""
    },
    {
     "id": "filtradoPorParametroMotor",
     "label": "Formatos filtrados pelo parâmetro do motor",
     "when": "paramMotorConfiguration != null (parâmetro CONFIGURACAOMOTORINTEGRACAO parseável) — FacingConfigActivity.java:186-195, 222-260",
     "shows": "Apenas formatos presentes nos departamentos/grupos/modelos do parâmetro",
     "hides": "Formatos não configurados no motor"
    },
    {
     "id": "semParametroMotor",
     "label": "Sem parâmetro do motor",
     "when": "parâmetro nulo ou JSON inválido — FacingConfigActivity.java:281-303",
     "shows": "Todos os formatos do produto",
     "hides": ""
    },
    {
     "id": "limiteMinimo",
     "label": "Quantidade zero",
     "when": "quantidade <= 0 — FacingAdapter.java:51-53",
     "shows": "Botão \"-\" cinza e desabilitado",
     "hides": ""
    },
    {
     "id": "limiteMaximo",
     "label": "Quantidade 99",
     "when": "quantidade >= 99 — FacingAdapter.java:58-60",
     "shows": "Botão \"+\" cinza e desabilitado",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Alteração pendente",
     "when": "alguma quantidade != quantidadeAnterior — FacingConfigActivity.java:145-153",
     "shows": "Botão \"SALVAR\" habilitado",
     "hides": ""
    },
    {
     "id": "salvo",
     "label": "Salvo",
     "when": "facingResponseLD — FacingConfigActivity.java:200-207",
     "shows": "Abre FacingConfirmationActivity e fecha a tela",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — FacingConfigActivity.java:211-219",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado ocupa >15% da tela — StoreFooterActivity.java:97-106",
     "shows": "",
     "hides": "Rodapé da loja"
    }
   ]
  },
  {
   "id": "facingConfirmacao",
   "title": "Alteração salva (facing)",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/FacingConfirmationActivity",
   "layout": "activity_facing_confirmation",
   "from": [
    "facingConfig"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingConfirmationActivity.java:18-24",
     "shows": "Mensagem \"Dados Atualizados com sucesso\" e botão \"LER OUTRO CÓDIGO\" (fecha a tela)",
     "hides": ""
    }
   ]
  },
  {
   "id": "consultaDetalhe",
   "title": "Detalhes do produto",
   "group": "Consulta de produto",
   "kind": "activity",
   "cls": "view/menus/productConsultation/ProductDetailsActivity",
   "layout": "activity_product_details (item_product_details_element)",
   "from": [
    "consulta"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — extra \"barcode\" presente e histórico/dados carregados (ProductDetailsActivity.java:132-192)",
     "shows": "Toolbar \"Detalhes do produto\"; placeholder de imagem (ícone \"image\" em noIcon); nome do produto; \"código | GTIN principal\"; \"GTINS: …\"; botão \"Localizar posição\" (se permissão); lista montada em código (addView) com um M3DetailsCard por item de histórico: status da vigência, período (dd/MM/yyyy - dd/MM/yyyy ou só início), \"Enviado: dd/MM/yyyy às HH:mm\", \"dinâmica | GTIN\" e uma linha \"Label: valor\" por valor (type money formatado como moeda)",
     "hides": "iconView (invisível)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate até getDadosProduto responder — ProductDetailsActivity.java:60-61, :191",
     "shows": "CustomProgressDialog \"Carregando\" (não cancelável)",
     "hides": ""
    },
    {
     "id": "semBarcode",
     "label": "Sem código de barras",
     "when": "intent sem extra \"barcode\" — ProductDetailsActivity.java:67-70",
     "shows": "Tela fecha imediatamente (finish)",
     "hides": "Tudo"
    },
    {
     "id": "comImagem",
     "label": "Com imagem do produto",
     "when": "getImageURl sucesso e Glide carregou — ProductDetailsActivity.java:112-123",
     "shows": "iconView com a foto do produto",
     "hides": "noIcon (INVISIBLE)"
    },
    {
     "id": "semPrecoPromocao",
     "label": "Sem preço/promoção",
     "when": "histórico vazio (ativos.isEmpty()) — ProductDetailsActivity.java:173-176",
     "shows": "Card M3NotFoundCard (item_product_details_empty): ícone lupa, \"Preço ou promoção não encontrado\" / \"Este item não possui preço e/ou promoção\"",
     "hides": "Cards de histórico"
    },
    {
     "id": "gtinsAdicionais",
     "label": "GTINs adicionais",
     "when": "gtinsAdicionais preenchido — ProductDetailsActivity.java:186-190",
     "shows": "\"GTINS: principal, adicionais\" (senão só \"GTINS: principal\")",
     "hides": ""
    },
    {
     "id": "erroProduto",
     "label": "Produto sem informações",
     "when": "falha em getHistorico ou getDadosProduto — ProductDetailsActivity.java:194-198, :203-207",
     "shows": "Toast \"Produto sem informações\"; tela fecha",
     "hides": "Tela inteira"
    },
    {
     "id": "semPermissaoLocalizar",
     "label": "Sem permissão Localizar",
     "when": "!haveMnAppNovoAssociaESL() (MN-APP-NOVO-ASSOCIA-ESL) — ProductDetailsActivity.java:212, :260-261",
     "shows": "",
     "hides": "Botão \"Localizar posição\" (locate GONE)"
    },
    {
     "id": "localizando",
     "label": "Localizando etiqueta",
     "when": "clique em Localizar com permissão (pickByLight BLUE 30s) — ProductDetailsActivity.java:213-215",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogLocalizarSucesso",
     "label": "LED piscando",
     "when": "pickByLight sucesso — ProductDetailsActivity.java:223-231",
     "shows": "PopupDialog tema neutro \"Identificação\" / \"o LED da etiqueta associada a este item está piscando neste momento.\" (não fecha ao tocar fora)",
     "hides": ""
    },
    {
     "id": "dialogLocalizarErro",
     "label": "Erro ao localizar",
     "when": "pickByLight onCallbackError — ProductDetailsActivity.java:235-243",
     "shows": "PopupDialog tema erro \"Ops!\" com a mensagem do servidor",
     "hides": ""
    },
    {
     "id": "dialogSemConexao",
     "label": "Sem conexão",
     "when": "pickByLight onNetworkFailure — ProductDetailsActivity.java:247-255",
     "shows": "PopupDialog tema erro \"Ops!\" / \"Sem conexão com a internet\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "comunicadoDetalhe",
   "title": "Detalhe do comunicado",
   "group": "Comunicados",
   "kind": "activity",
   "cls": "view/menus/communication/CommunicationDetailActivity",
   "layout": "activity_communication_detail",
   "from": [
    "comunicados",
    "assistenteComunicados"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — extra \"communicationItem\", singleButtonRequest=0 e há impressoras para o formato — CommunicationDetailActivity.kt:71-108",
     "shows": "Toolbar com nome do lote de comunicados; miniatura (Glide, ícone de alerta se falhar); Formato; Criado por; Criação do comunicado \"dd/MM/yyyy ás HH:mm\"; Vigência \"dd/MM/yyyy - dd/MM/yyyy\"; botões \"Download\" e \"Imprimir\"",
     "hides": ""
    },
    {
     "id": "vigenciaIndeterminada",
     "label": "Vigência indeterminada",
     "when": "vigenciaInicial ou vigenciaFinal vazia — CommunicationDetailActivity.kt:81-85",
     "shows": "Vigência: \"Vigência indeterminada\"",
     "hides": ""
    },
    {
     "id": "somenteDownload",
     "label": "Somente download",
     "when": "singleButtonRequest==1 (extra) ou (0/2 e sem impressoras para o formato em PremiseSingleton) — CommunicationDetailActivity.kt:96-105",
     "shows": "Botão \"Download\"",
     "hides": "Botão \"Imprimir\" (GONE)"
    },
    {
     "id": "somenteImprimir",
     "label": "Somente imprimir",
     "when": "singleButtonRequest==2 (extra) e há impressoras — CommunicationDetailActivity.kt:106-108",
     "shows": "Botão \"Imprimir\"",
     "hides": "Botão \"Download\" (GONE)"
    },
    {
     "id": "baixando",
     "label": "Baixando PDF",
     "when": "clique em Download com urlThumbnail não vazia (senão nada acontece) — CommunicationDetailActivity.kt:136-143, :171-175",
     "shows": "CustomProgressDialog \"Carregando\" e depois \"Realizando download do pdf\"; ao terminar fecha a tela com resultado \"Download realizado com sucesso\"",
     "hides": ""
    },
    {
     "id": "dialogSelecionarImpressora",
     "label": "Selecionar impressora",
     "when": "clique em Imprimir — CommunicationDetailActivity.kt:147-166; PrinterSelectorDialog.java:51-115",
     "shows": "MaterialAlertDialog \"Selecione qual será a impressora de saída.\" com RadioButtons criados em código (um por impressora do formato, primeira marcada) e botões imprimir/cancelar",
     "hides": ""
    },
    {
     "id": "impressoSucesso",
     "label": "Impresso",
     "when": "impressão concluída — CommunicationDetailActivity.kt:153-159",
     "shows": "Progress \"Carregando\"; Toast \"O comunicado <nome> foi impresso com sucesso!\"; tela fecha com RESULT_OK",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationDetailActivity.kt:57-61",
     "shows": "Toast com a mensagem de erro; progress fechado",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoLotes",
   "title": "Histórico · Lotes",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/TabHistoryLotsFragment",
   "layout": "fragment_tab_history (item_historic_print)",
   "from": [
    "historico"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de lotes",
     "when": "padrão — lotes (últimos 3 dias) e/ou comunicados impressos recebidos — TabHistoryLotsFragment.java:85-98, :100-131, :136-140",
     "shows": "RecyclerView (HistoryRecycleAdapter, viewType único): quantidade no plural por tipo (cartazes/etiquetas/comunicados), \"FORMATO | N Páginas\" (comunicado: só FORMATO — HistoryRecycleAdapter.java:124-128), descrição do lote, usuário, data/hora; comunicados vêm depois dos lotes",
     "hides": "Imagem e texto de vazio"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "adapter nulo/sem itens após resposta de comunicados — TabHistoryLotsFragment.java:141-145; também estado inicial do layout ou erro na busca de lotes (erro não observado, comunicados não são buscados) — fragment_tab_history.xml:28-52",
     "shows": "image_print_empty_avulsos + \"Não há impressões\"",
     "hides": "Lista (GONE)"
    },
    {
     "id": "paginacao",
     "label": "Paginação",
     "when": "rolagem para baixo até o fim — TabHistoryLotsFragment.java:159-165",
     "shows": "Próxima página de lotes anexada",
     "hides": ""
    },
    {
     "id": "baixandoComunicado",
     "label": "Baixando comunicado",
     "when": "clique em item tipo COMMUNICATE — TabHistoryLotsFragment.java:194-197, :241-258",
     "shows": "CustomProgressDialog \"Realizando download do pdf\"; ao fechar Toast \"Download realizado com sucesso\"",
     "hides": ""
    },
    {
     "id": "abrirLote",
     "label": "Abrir lote",
     "when": "clique em item cartaz/etiqueta — TabHistoryLotsFragment.java:200-203, :214-238",
     "shows": "Abre PrintTagsLotActivity (feature FEATURE_HISTORY_LOT)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAvulsos",
   "title": "Histórico · Avulsos",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/TabHistorySingleFragment",
   "layout": "fragment_tab_history (item_historic_print_avulsos)",
   "from": [
    "historico"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de avulsos",
     "when": "padrão após carregar — LiveData com itens (últimos 3 dias) — TabHistorySingleFragment.java:84-92, :98-102",
     "shows": "RecyclerView de impressões avulsas (HistoryAvulsosRecycleAdapter, um único viewType): quantidade no plural por tipo (\"N cartazes\"/\"N etiquetas\"/\"N comunicados\" via TipoSinalizacaoUtil), \"FORMATO | N Páginas\", usuário (parte antes do @), data/hora",
     "hides": "Imagem e texto de vazio"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "estado inicial do layout; lista vazia ou erro (observer ignora lista vazia e erros não são observados) — fragment_tab_history.xml:28-52; TabHistorySingleFragment.java:84",
     "shows": "image_print_empty_avulsos + \"Não há impressões\"",
     "hides": "recyle_print_history_avulsos (GONE)"
    },
    {
     "id": "carregamentoAoSelecionarAba",
     "label": "Carrega ao selecionar aba",
     "when": "requisição só dispara quando a aba \"Avulsos\" é selecionada (ConfigureLiveDate) — TabHistorySingleFragment.java:73-77; PrintHistoryMainFragment.java:133-136",
     "shows": "Estado vazio até a resposta chegar (sem progress)",
     "hides": ""
    },
    {
     "id": "paginacao",
     "label": "Paginação",
     "when": "rolagem para baixo até o fim — TabHistorySingleFragment.java:121-127, :85-88",
     "shows": "Próxima página anexada à lista",
     "hides": ""
    },
    {
     "id": "abrirLote",
     "label": "Abrir lote",
     "when": "clique no item — TabHistorySingleFragment.java:149-156, :166-191",
     "shows": "Abre PrintTagsLotActivity (feature FEATURE_HISTORY_SINGLE, sinalização cartaz/etiqueta)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoActivityAntiga",
   "title": "Histórico de impressão (activity antiga)",
   "group": "Histórico",
   "kind": "activity",
   "cls": "view/menus/printHistoric/PrintHistoryActivity",
   "layout": "activity_print_history",
   "from": [],
   "reachable": false,
   "note": "não declarada no Manifest",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PrintHistoryActivity.java:27 (tela morta: não declarada no AndroidManifest, comentário \"acho que podemos apagar depois\" na linha 16)",
     "shows": "Layout estático activity_print_history com rodapé de loja (StoreFooterActivity)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAbaItens",
   "title": "Histórico · aba de itens (antiga)",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/PrintHistoryFragmentTabItems",
   "layout": "fragment_print_history_tab_items",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PrintHistoryFragmentTabItems.java:59 (fragment sem uso no código)",
     "shows": "Layout estático fragment_print_history_tab_items",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAvulsosAntigo",
   "title": "Histórico · avulsos (antigo)",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/ItemHistoricPrintAvulsos",
   "layout": "item_historic_print_avulsos",
   "from": [],
   "reachable": false,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ItemHistoricPrintAvulsos.java:63 (fragment sem uso no código)",
     "shows": "Layout estático item_historic_print_avulsos",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaBusca",
   "title": "Solicitação de Rebaixa · buscar produto",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/SearchProductDemoteActivity",
   "layout": "activity_search_product_demote (layout_toolbar_request_demote)",
   "from": [
    "rebaixa"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — SearchProductDemoteActivity.java:49-58",
     "shows": "Toolbar com voltar e ícone de leitura (ibtnToolbarProductScan VISIBLE por código — SearchProductDemoteActivity.java:113-115), campo de busca por código/descrição, botão de busca, área de ajuda (no_results_layout) e botão grande de ler EAN",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "texto não vazio → performSearch (numérico = código, senão descrição) — SearchProductDemoteActivity.java:186-197",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "products.size() > 0 — SearchProductDemoteActivity.java:81-90",
     "shows": "Abre DemoteActivity com o 1º produto e fecha a tela",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "semResultado",
     "label": "Nenhum produto",
     "when": "products.size() == 0 — SearchProductDemoteActivity.java:91-95",
     "shows": "Nada (toast comentado); permanece na tela",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — SearchProductDemoteActivity.java:100-108",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "leitorEan",
     "label": "Leitor de EAN",
     "when": "toque em read_ean_big_btn ou ibtnToolbarProductScan — SearchProductDemoteActivity.java:135-167",
     "shows": "Abre ReadEanProductDemoteMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorRebaixa",
   "title": "Leitor de código (rebaixa)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/ReadEanProductDemoteMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "rebaixaBusca"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código de barras (câmera)",
     "when": "padrão do leitor ML Kit — GenericMLBarcodeReader.java:78-144",
     "shows": "Pré-visualização da câmera; botões superiores voltar, lupa (busca manual), lanterna e trocar câmera; zoom 1x/2/3 (selecionado mostra \"1x\"); texto inferior \"Aponte a câmera para o código de barras\"; botão inferior \"CONCLUIR\" (fecha o leitor)",
     "hides": "Toolbar superior do leitor (GONE em GenericMLBarcodeReader.java:81)"
    },
    {
     "id": "zoomSelecionado",
     "label": "Zoom alterado",
     "when": "toque em 1x/2/3 — GenericMLBarcodeReader.java:153-199",
     "shows": "Botão escolhido com fundo selecionado e sufixo \"x\" (ex.: \"2x\"); demais só o número",
     "hides": ""
    },
    {
     "id": "buscaManual",
     "label": "Busca manual de produto",
     "when": "toque na lupa — GenericMLBarcodeReader.java:113-121",
     "shows": "Abre ProductSearchActivity sobre o leitor",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando produto",
     "when": "código lido (debounce de 3 s) — ReadEanProductDemoteMLKit.java:84-104",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "products.size() > 0 — ReadEanProductDemoteMLKit.java:53-62",
     "shows": "Abre DemoteActivity e fecha o leitor",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "semResultado",
     "label": "Nenhum produto",
     "when": "products.size() == 0 — ReadEanProductDemoteMLKit.java:63-67",
     "shows": "Nada; leitor continua ativo",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — ReadEanProductDemoteMLKit.java:72-79",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "rebaixaProduto",
   "title": "Solicitação de Rebaixa · produto",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteActivity",
   "layout": "activity_demote",
   "from": [
    "rebaixaBusca",
    "leitorRebaixa"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — DemoteActivity.java:37-48",
     "shows": "Código, EAN e descrição do produto (extras codigoProduto, gtin, nomeProduto), botão OK (abre DemoteImagesSelectedActivity) e voltar",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFotos",
   "title": "Solicitação de Rebaixa · fotos",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteImagesSelectedActivity",
   "layout": "activity_demote_images_selected",
   "from": [
    "rebaixaProduto"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Sem fotos",
     "when": "padrão — DemoteImagesSelectedActivity.java:54-63, 154-156",
     "shows": "Título \"Adicionar Fotos do produto\", bloco de instruções (ícone câmera, \"Envie uma foto comprovando a situação do produto\", \"Verifique se a foto do produto está visível.\"), botões \"Tirar Foto\" e \"Confirmar\" desabilitado (layout); pede permissão de câmera ao abrir (linha 58)",
     "hides": ""
    },
    {
     "id": "comFotos",
     "label": "Com fotos",
     "when": "retorno da câmera (requestCode 1011, não cancelado) — DemoteImagesSelectedActivity.java:109-115",
     "shows": "Grade de 2 colunas com as fotos (ImageDemoteAdapter, cada uma com botão remover); \"Confirmar\" habilitado",
     "hides": "Bloco de instruções (layout_descriptions)"
    },
    {
     "id": "limiteFotos",
     "label": "Duas fotos",
     "when": "segunda foto adicionada (ImageViewList.size() == 1 antes de adicionar) — DemoteImagesSelectedActivity.java:110",
     "shows": "Botão \"Tirar Foto\" desabilitado",
     "hides": ""
    },
    {
     "id": "fotoRemovida",
     "label": "Foto removida",
     "when": "Onclick (remover) — DemoteImagesSelectedActivity.java:158-171",
     "shows": "\"Tirar Foto\" reabilitado; se zerar, bloco de instruções volta e \"Confirmar\" é desabilitado",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFormulario",
   "title": "Solicitação de Rebaixa · formulário",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteFormActivity",
   "layout": "activity_demote_form",
   "from": [
    "rebaixaFotos"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — DemoteFormActivity.java:54-68, 231-233",
     "shows": "Título \"Solicitação de Rebaixa\", carrossel horizontal das fotos (HorinzontalBitmapFoto), campos quantidade, data de validade (DatePicker), observação (opcional), botão avançar com fundo cinza",
     "hides": "Rótulo \"PREÇO ATUAL DO PRODUTO\" e campo de preço (GONE no layout)"
    },
    {
     "id": "precoNaoEncontrado",
     "label": "Preço atual indisponível",
     "when": "precoResponse nulo ou responseCode != \"000\" — DemoteFormActivity.java:73-82",
     "shows": "Rótulo \"PREÇO ATUAL DO PRODUTO\" e campo txtInputCurrentPrice com máscara monetária (DemoteFormActivity.java:97-131)",
     "hides": ""
    },
    {
     "id": "precoEncontrado",
     "label": "Preço atual encontrado",
     "when": "responseCode == \"000\" — DemoteFormActivity.java:74-79",
     "shows": "Preço preenchido internamente (campo continua oculto)",
     "hides": ""
    },
    {
     "id": "formularioValido",
     "label": "Formulário válido",
     "when": "quantidade > 0 e data preenchida — DemoteFormActivity.java:138-146, 212-226",
     "shows": "Botão avançar com fundo primário (toggle_button_primary)",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Enviando",
     "when": "toque no botão com formulário válido — DemoteFormActivity.java:156-167",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogErroSolicitacao",
     "label": "Aviso de erro",
     "when": "responseMessage não vazio e content == null — DemoteFormActivity.java:85-90",
     "shows": "AlertDialog \"Aviso\" com a mensagem do servidor e botão OK (não cancelável)",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "dialogSucesso",
     "label": "Solicitação criada",
     "when": "rebaixa criada (id > 0) e fotos enviadas — DemoteFormActivity.java:181-188",
     "shows": "AlertDialog \"Aviso\" — \"Solicitação criada com sucesso\"; OK finaliza o fluxo (FLUXO_FINALIZADO)",
     "hides": ""
    },
    {
     "id": "seletorData",
     "label": "Seletor de data",
     "when": "toque no campo de data — DemoteFormActivity.java:176-178",
     "shows": "DatePickerDialog",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFoto",
   "title": "Foto (tela cheia)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/PreviewImageActivity",
   "layout": "activity_preview_image",
   "from": [
    "rebaixaFormulario",
    "rebaixaDetalhe"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Foto local",
     "when": "extra caminhoFoto != null — PreviewImageActivity.java:32-36",
     "shows": "Foto em tela cheia (fundo preto) e botão fechar",
     "hides": ""
    },
    {
     "id": "fotoRemota",
     "label": "Foto por URL",
     "when": "sem caminhoFoto, usa extra urlImage — PreviewImageActivity.java:38-41",
     "shows": "Foto carregada via Glide; em erro mostra \"no_image\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaDetalhe",
   "title": "Detalhe da solicitação",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DetailDemoteActivity",
   "layout": "activity_detail_demote",
   "from": [
    "rebaixa"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (pendente)",
     "when": "getRebaixa() com status 1 — DetailDemoteActivity.java:51-91",
     "shows": "Código, GTIN, descrição, motivo, validade, quantidade, status \"Pendente\" em azul escuro, fotos em lista horizontal (HorizontalAdapter)",
     "hides": "Preço aprovado, vigência, preço sugerido (GONE no layout)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — DetailDemoteActivity.java:42-46",
     "shows": "Título \"Detalhe da Solicitação\"; diálogo \"Carregando\" (cancelável)",
     "hides": ""
    },
    {
     "id": "aprovado",
     "label": "Aprovada",
     "when": "isStatusAprovado() (status == 2) — DetailDemoteActivity.java:75-78, 94-104",
     "shows": "Status \"Aprovada\" em verde; rótulo/valor de preço aprovado e de vigência",
     "hides": ""
    },
    {
     "id": "aprovadoStatus4",
     "label": "Aprovada (status 4)",
     "when": "status == 4 — DetailDemoteViewModel.java:81-94",
     "shows": "Status \"Aprovada\" em verde",
     "hides": "Preço aprovado e vigência (isStatusAprovado só considera 2)"
    },
    {
     "id": "reprovado",
     "label": "Reprovada",
     "when": "isStatusReprovado() (status == 3) — DetailDemoteActivity.java:84-86, 130-135",
     "shows": "Status \"Reprovada\" em vermelho; bloco Comentário com texto fixo \"Estoque acabará antes do vencimento.\"",
     "hides": ""
    },
    {
     "id": "semComentario",
     "label": "Sem comentário do aprovador",
     "when": "observacaoAprovador nula/vazia — DetailDemoteActivity.java:80-82, 137-143",
     "shows": "Bloco Comentário com \"Nenhum comentário\" em cinza",
     "hides": ""
    },
    {
     "id": "comComentario",
     "label": "Com comentário do aprovador",
     "when": "observacaoAprovador preenchida e status != 3 — DetailDemoteActivity.java:57",
     "shows": "",
     "hides": "Bloco Comentário permanece GONE (texto preenchido mas não exibido)"
    },
    {
     "id": "previewFoto",
     "label": "Abrir foto",
     "when": "toque em uma foto — DetailDemoteActivity.java:145-150",
     "shows": "Abre PreviewImageActivity com urlImage",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaLista",
   "title": "Lista de rebaixas (antiga)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteListActivity",
   "layout": "activity_demote_list",
   "from": [],
   "reachable": false,
   "note": "TODO \"apagar\" no código",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (mock)",
     "when": "padrão — DemoteListActivity.java:52-133",
     "shows": "Título \"Solicitação de Rebaixa\"; ExpandableListView com grupos fixos \"Pendente de Aprovação\", \"Aprovado\", \"Reprovado\" (3 itens de teste cada), todos expandidos",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "errorDash — DemoteListActivity.java:149-164",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociar",
   "title": "Associar Etiqueta Eletrônica (fluxo antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsFragmentParent",
   "layout": "fragment_associate_electronic_parent",
   "from": [
    "menu"
   ],
   "reachable": true,
   "note": "abas Principal/Erros; menu ⋮ Desassociar",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — AssociateElectronicTagsFragmentParent.kt:48-83 (item de menu nav_associate_electronic_tag \"Associar Etiqueta Eletrônica\")",
     "shows": "Toolbar \"Associar Etiqueta Eletrônica\" (:78); TabLayout com abas \"Principal\" (AssociateElectronicTagsFragment) e \"Erros\" (AssociateElectronicTagsErrorsFragment) (:34-40,62-67); botão de menu da toolbar ativado (:81-82)",
     "hides": ""
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu (permissões)",
     "when": "item nav_associate_electronic_tag visível só se MN-APP-ASSOCIA-ESL e **sem** MN-APP-NOVO-ASSOCIA-ESL — DashboardNavController.kt:77-86",
     "shows": "item \"Associar Etiqueta Eletrônica\" no drawer",
     "hides": "item \"Etiquetas Eletrônicas\" (v2 de menu)"
    },
    {
     "id": "popupDesassociar",
     "label": "Popup do botão de menu",
     "when": "toque no botão de menu da toolbar — AssociateElectronicTagsFragmentParent.kt:85-110",
     "shows": "PopupMenu com item \"Desassociar\" (adicionado em código) que abre o leitor DisassociateMLKit",
     "hides": ""
    },
    {
     "id": "snackbarDesassociacao",
     "label": "Snackbar desassociação finalizada",
     "when": "DisassociateMLKit.onFinished — AssociateElectronicTagsFragmentParent.kt:95-101,112-120",
     "shows": "Snackbar \"Desassociação finalizada.\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociarPrincipal",
   "title": "Associar ESL · Principal (antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsFragment",
   "layout": "fragment_associate_electronic (item_esl_search_product, store_footer)",
   "from": [
    "eslAssociar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (nenhum produto)",
     "when": "padrão — AssociateElectronicTagsFragment.kt:98-208",
     "shows": "\"Siga os passos abaixo:\"; passo 1 \"Busque o produto.\" com selectProductLayout (botão \"Produto\" de busca + ícone de câmera); passo 2 (ícone step_2_disable) \"Identifique a etiqueta eletrônica.\" com campo de etiqueta DESABILITADO e câmera cinza-clara não clicável (:199-201); botão \"Associar\" desabilitado (layout enabled=false)",
     "hides": "activeProductLayout (:100); aviso de gateway boxWarningGateway (GONE no layout)"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "getGatewayDetails retorna algum gateway com networkStatus != CONNECTED, ou erro na chamada — AssociateElectronicTagsFragment.kt:212-235",
     "shows": "faixa boxWarningGateway \"Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "produtoSelecionado",
     "label": "Produto selecionado",
     "when": "selectedProduct != null (retorno de ProductSearchActivity) — AssociateElectronicTagsFragment.kt:70-76,237-280",
     "shows": "activeProductLayout com card do produto (título; descrição \"código | EAN\" — EAN lido no QR/hint tem prioridade, \"Sem Gtin\" se vazio, descrição vazia se EAN > 34 caracteres; imagem ou ícone placeholder noIcon) e botão \"Limpar produto\"; passo 2 habilitado (step_2_enable), campo de etiqueta habilitado, câmera da etiqueta cinza-média clicável; \"Associar\" habilitado se o campo já tiver texto",
     "hides": "selectProductLayout"
    },
    {
     "id": "botaoAssociarHabilitado",
     "label": "Botão Associar habilitado",
     "when": "texto digitado no campo da etiqueta não vazio — AssociateElectronicTagsFragment.kt:139-150",
     "shows": "botão \"Associar\" habilitado",
     "hides": ""
    },
    {
     "id": "leitorProduto",
     "label": "Leitor de produto (câmera)",
     "when": "toque no ícone de câmera do passo 1 — AssociateElectronicTagsFragment.kt:107-137",
     "shows": "GenericMLBarcodeReader (botão Finalizar oculto, sinalização TAG); ao ler, extrai código do QR ou EAN e abre ProductSearchActivity com hint + autoSelect",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta (câmera)",
     "when": "toque na câmera do passo 2 (só clicável com produto) — AssociateElectronicTagsFragment.kt:152-178",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39 sem Finalizar; ao ler preenche o campo e já dispara a associação",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags() — AssociateElectronicTagsFragment.kt:95,296-300",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Associação concluída",
     "when": "sendAssociate onCallbackSuccess — AssociateElectronicTagsFragment.kt:324-342,391-409",
     "shows": "Toast longo \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\"; tela volta ao estado inicial (campo limpo, produto removido)",
     "hides": "activeProductLayout"
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Popup produto não encontrado",
     "when": "erro == \"Produto não encontrado\" — AssociateElectronicTagsFragment.kt:348-353,415-420,455-463",
     "shows": "PopupDialog tema de alerta \"Verificar código do produto.\" / \"Não encontramos o produto. Confira se o código buscado está correto.\" botão \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogEtiquetaNaoEncontrada",
     "label": "Popup etiqueta não sincronizada",
     "when": "erro == \"Etiqueta não está sincronizada com a base.\" — AssociateElectronicTagsFragment.kt:355-360,422-427",
     "shows": "PopupDialog de alerta \"Verificar código da etiqueta eletrônica\" / \"Não encontramos a etiqueta eletrônica. Confira se o código identificado está correto.\" botão \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogErroGenerico",
     "label": "Popup erro genérico",
     "when": "outro erro — AssociateElectronicTagsFragment.kt:362-368,429-435",
     "shows": "PopupDialog de alerta \"Desculpe\" / mensagem da API ou \"Algo deu errado, tente novamente em instantes.\"",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro ao criar sessão",
     "when": "createSession onFailure — AssociateElectronicTagsFragment.kt:378-380",
     "shows": "PopupDialog de alerta \"Ops\" com a mensagem (o progress não é fechado)",
     "hides": ""
    },
    {
     "id": "falhaRede",
     "label": "Falha de rede",
     "when": "onNetworkFailure — AssociateElectronicTagsFragment.kt:372-374,439-441",
     "shows": "apenas fecha o progress (sem mensagem)",
     "hides": ""
    },
    {
     "id": "limparProduto",
     "label": "Limpar produto",
     "when": "botão \"Limpar produto\" — AssociateElectronicTagsFragment.kt:203-206,281-293",
     "shows": "volta ao estado padrão: selectProductLayout, passo 2 desabilitado, campo limpo",
     "hides": "activeProductLayout"
    }
   ]
  },
  {
   "id": "eslAssociarErros",
   "title": "Associar ESL · Erros (antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsErrorsFragment",
   "layout": "fragment_associate_electronic_errors (historico_associacao)",
   "from": [
    "eslAssociar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "itemCount > 0 — AssociateElectronicTagsErrorsFragment.kt:175-179",
     "shows": "contador \"[N] erros de associação\"; RecyclerView com itens historico_associacao (título = descrição do produto; detalhe \"código | GTIN\" ou \"código | Sem GTIN\" — :78-85); só entram itens com descrição não vazia (:147); histórico dos últimos 30 dias, paginado por scroll (:109-121,130-143)",
     "hides": "blankSlate"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "ao criar a view — AssociateElectronicTagsErrorsFragment.kt:54-55,124-125",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "RecyclerView e blankSlate"
    },
    {
     "id": "vazio",
     "label": "Vazio / erro",
     "when": "itemCount == 0 após sucesso ou onFailure — AssociateElectronicTagsErrorsFragment.kt:163-170,180-184",
     "shows": "blankSlate \"Nenhum Registro No Histórico\" / \"Não foi encontrado nenhum registro no histórico para os filtros selecionados.\"; contador vazio",
     "hides": "RecyclerView"
    },
    {
     "id": "dialogDetalhes",
     "label": "Popup de detalhes",
     "when": "toque num item — AssociateElectronicTagsErrorsFragment.kt:87-100",
     "shows": "PopupDialog tema detalhes \"Detalhes\" com \"Erro: <mensagemErro>\\nEtiqueta eletrônica: <mac>\" e botão \"Fechar\" alinhado à direita",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaProduto",
   "title": "Pesquisa um produto ou família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "util/mlKit/generic/ProductSearchActivity",
   "layout": "activity_product_search (item_esl_search_product)",
   "from": [
    "eslAssociarPrincipal"
   ],
   "reachable": true,
   "note": "busca genérica; só usada pelo fluxo antigo de ESL",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — ProductSearchActivity.java:68-96,126,351",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\"), contador \"Pesquisa um produto ou familia\", rodapé da loja (StoreFooterActivity)",
     "hides": "progressBar; botão X"
    },
    {
     "id": "semConexaoLeitor",
     "label": "Leitor não encontrado",
     "when": "extra resultCode != 0 e MLController sem conexão — ProductSearchActivity.java:73-79",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "tituloEtiqueta",
     "label": "Títulos de etiqueta",
     "when": "extra originTypeSignaling == TAG — ProductSearchActivity.java:74 e ProductSearchAdapter.java:110-119",
     "shows": "título de cada item = descrição de etiqueta (senão descrição principal de cartaz)",
     "hides": ""
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — ProductSearchActivity.java:318-323",
     "shows": "botão X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce — ProductSearchActivity.java:405-408",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD — ProductSearchActivity.java:381-402",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ProductSearchAdapter (título, \"código | EAN\"/\"Sem Gtin\", \"GTINs: …\", imagem)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — ProductSearchActivity.java:409-412",
     "shows": "lista limpa e contador padrão",
     "hides": ""
    },
    {
     "id": "semLeitor",
     "label": "Seleção sem leitor",
     "when": "aberta sem resultCode (ex. AssociateElectronicTagsFragment) — ProductSearchActivity.java:145-152",
     "shows": "devolve o produto (RESULT_OK) e fecha",
     "hides": ""
    },
    {
     "id": "comLeitor",
     "label": "Seleção com leitor",
     "when": "aberta pelo botão de busca do GenericMLBarcodeReader — ProductSearchActivity.java:154-170",
     "shows": "leitor decide: fechar e devolver, fechar e ignorar ou continuar buscando",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslModo",
   "title": "Associar (câmera ou busca)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseAssociationModeActivity",
   "layout": "activity_associate_home",
   "from": [
    "esl"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ChooseAssociationModeActivity.java:24-74",
     "shows": "Toolbar \"Associar\"; cards \"Câmera — Associe as etiquetas com os produtos desejados utilizando a câmera.\" e \"Busca — Associe as etiquetas com os produtos desejados utilizando o campo de busca.\"",
     "hides": ""
    },
    {
     "id": "comFamilias",
     "label": "Associação de famílias habilitada",
     "when": "parâmetro PERMITEASSOCIARFAMILIASHELF == \"true\" — ChooseAssociationModeActivity.java:46-49,64-67,84-90",
     "shows": "\"Câmera\" e \"Busca\" abrem ChooseProductOrFamilyActivity (scanMode CAMERA/SEARCH) para escolher Produto ou Família",
     "hides": ""
    },
    {
     "id": "semFamilias",
     "label": "Sem associação de famílias",
     "when": "parâmetro ausente ou != \"true\" — ChooseAssociationModeActivity.java:50-57,68-71",
     "shows": "\"Câmera\" abre direto o leitor AssociateMLKit (ao Finalizar fecha a tela); \"Busca\" abre ProductSearchForAssociationActivity",
     "hides": ""
    },
    {
     "id": "fechamentoEmCascata",
     "label": "Fechamento em cascata",
     "when": "onActivityResult com resultCode 50 (Finalizar no leitor aberto pela ChooseProductOrFamilyActivity) — ChooseAssociationModeActivity.java:76-82",
     "shows": "a tela fecha e volta para Etiquetas Eletrônicas",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslProdutoOuFamilia",
   "title": "Associar (produto ou família)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseProductOrFamilyActivity",
   "layout": "activity_choose_product_family",
   "from": [
    "eslModo"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ChooseProductOrFamilyActivity.java:24-73",
     "shows": "Toolbar \"Associar\"; cards \"Produto — Associe produtos às etiquetas.\" e \"Família — Associe famílias às etiquetas..\"",
     "hides": ""
    },
    {
     "id": "semScanMode",
     "label": "Sem modo",
     "when": "extra scanMode ausente (< 0) — ChooseProductOrFamilyActivity.java:27-31",
     "shows": "a tela fecha imediatamente",
     "hides": ""
    },
    {
     "id": "modoCamera",
     "label": "Modo câmera",
     "when": "scanMode == Mode.CAMERA — ChooseProductOrFamilyActivity.java:49-51,63-65,75-96",
     "shows": "Produto → leitor AssociateMLKit; Família → leitor AssociateFamilyMLKit; ao Finalizar devolve resultCode 50 e fecha",
     "hides": ""
    },
    {
     "id": "modoBusca",
     "label": "Modo busca",
     "when": "scanMode == Mode.SEARCH — ChooseProductOrFamilyActivity.java:53-54,67-68,97-110",
     "shows": "Produto → ProductSearchForAssociationActivity; Família → FamilySearchForAssociationActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslProduto",
   "title": "Leitor ESL · produto",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_associate_component",
   "from": [
    "eslModo",
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner aguardando produto",
     "when": "padrão — AssociateMLKit.java:67-102,283-291",
     "shows": "Câmera MLKit (CODE_128/CODE_39/EAN_13) com voltar, flash e zoom 1x/2x/3x; painel inferior mlkit_associate_component: aviso boxMsg \"Associe em massa sem fechar a câmera: repita os passos abaixo.\", card noProductView \"Produto — Escaneie o código de barras\", card eslView \"Etiqueta — Escaneie o código da etiqueta\" (fundo cinza-claro), botão \"Finalizar\"",
     "hides": "botões de busca, troca de câmera e Finalizar padrão do leitor e o texto inferior \"Aponte a câmera…\" (:70-73); selectedProductView; openStackButton"
    },
    {
     "id": "buscandoProduto",
     "label": "Buscando produto",
     "when": "1ª leitura sem produto — AssociateMLKit.java:110-114",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoSelecionado",
     "label": "Produto lido",
     "when": "ProductSearchUtil retornou ao menos 1 produto — AssociateMLKit.java:119-120,285-306",
     "shows": "selectedProductView \"Produto\" com nome (descrição de etiqueta), código EAN e X para limpar; eslView com fundo cinza-médio (pronto para ler a etiqueta)",
     "hides": "noProductView"
    },
    {
     "id": "snackbarProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "lista vazia — AssociateMLKit.java:121-123",
     "shows": "Snackbar \"Nenhum produto encontrado para o codigo:<código>\" (pausa de 2 s nas leituras)",
     "hides": ""
    },
    {
     "id": "snackbarErroBusca",
     "label": "Erro na busca",
     "when": "onFail — AssociateMLKit.java:129-132",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de código que não é GTIN do produto nem já lido como produto — AssociateMLKit.java:135-140,244-257",
     "shows": "Snackbar \"Enviado para fila de processo.\"; volta a aguardar produto; card openStackButton \"Associação — [N] etiquetas\" (abre AssociationExplorerActivity \"Fila de processo\", acao 1, numErrors 0 — :83-93)",
     "hides": "boxMsg (após a 1ª associação, :284)"
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — AssociateMLKit.java:174-176,260-279",
     "shows": "PopupDialog de alerta \"Ops\" com a mensagem, botão \"Verificar\" (ao fechar, pausa de 2 s)",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — AssociateMLKit.java:95-101",
     "shows": "fecha o scanner e chama onFinished (quem abriu fecha a tela)",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslFamilia",
   "title": "Leitor ESL · família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociateFamilyMLKit",
   "layout": "activity_mlkit_scanner + mlkit_associate_family_component",
   "from": [
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner aguardando família",
     "when": "padrão — AssociateFamilyMLKit.java:66-101,298-305",
     "shows": "Igual ao AssociateMLKit, mas com o painel mlkit_associate_family_component: card \"Família — Escaneie o código de barras\", card \"Etiqueta — Escaneie o código da etiqueta\", aviso \"Associe em massa sem fechar a câmera…\", botão \"Finalizar\"",
     "hides": "botões de busca/troca de câmera/Finalizar padrão e texto inferior do leitor (:69-72); selectedProductView; openStackButton"
    },
    {
     "id": "buscandoFamilias",
     "label": "Buscando famílias",
     "when": "1ª leitura sem família — AssociateFamilyMLKit.java:109-127",
     "shows": "CustomProgressDialog \"Carregando\"; em seguida abre ChooseFamilyActivity com as famílias do produto lido",
     "hides": ""
    },
    {
     "id": "familiaSelecionada",
     "label": "Família escolhida",
     "when": "retorno da ChooseFamilyActivity com selectedOption — AssociateFamilyMLKit.java:143-157,300-321",
     "shows": "selectedProductView \"Família\" com descrição e código da família e X para limpar; eslView cinza-médio",
     "hides": "noProductView"
    },
    {
     "id": "familiaCancelada",
     "label": "Escolha cancelada",
     "when": "retorno sem selectedOption — AssociateFamilyMLKit.java:147-156",
     "shows": "continua aguardando leitura de produto/família",
     "hides": ""
    },
    {
     "id": "snackbarErroBusca",
     "label": "Erro ao buscar famílias",
     "when": "onFail — AssociateFamilyMLKit.java:128-133",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura diferente do GTIN lido — AssociateFamilyMLKit.java:136-140,258-271",
     "shows": "Snackbar \"Enviado para fila de processo.\"; volta a aguardar família; card openStackButton \"Associação — [N] etiquetas\" (→ AssociationExplorerActivity \"Fila de processo\")",
     "hides": "boxMsg"
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — AssociateFamilyMLKit.java:187-190,274-293",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — AssociateFamilyMLKit.java:94-100",
     "shows": "fecha o scanner e chama onFinished",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslBuscaProduto",
   "title": "Busca de produto (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ProductSearchForAssociationActivity",
   "layout": "activity_product_search",
   "from": [
    "eslModo",
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — ProductSearchForAssociationActivity.java:77-99,147-149,361",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\" com teclado aberto), contador \"Pesquisa um produto ou familia\"",
     "hides": "progressBar; botão X; layout_sarch_product/percentual (código comentado, nunca exibidos)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — ProductSearchForAssociationActivity.java:331-335",
     "shows": "botão X para limpar",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce 400 ms — ProductSearchForAssociationActivity.java:398-401",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD — ProductSearchForAssociationActivity.java:384-390",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ordenada (código/EAN exato primeiro) com título = descrição principal de cartaz, \"código | EAN\" (ou \"Sem Gtin\"; vazio se EAN > 35), linha \"GTINs: …\" se houver e imagem/ícone (ProductSearchAdapter.java:60-119)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — ProductSearchForAssociationActivity.java:402-405",
     "shows": "lista limpa, contador \"Pesquisa um produto ou familia\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou extra autoSelect e 1 resultado — ProductSearchForAssociationActivity.java:391-395",
     "shows": "abre direto a TypedAssociationActivity",
     "hides": ""
    },
    {
     "id": "produtoEscolhido",
     "label": "Produto tocado",
     "when": "onProductSelected — ProductSearchForAssociationActivity.java:167-183",
     "shows": "abre TypedAssociationActivity (com GTIN exato digitado, se bater com um sub-GTIN)",
     "hides": ""
    },
    {
     "id": "snackbarSucesso",
     "label": "Associação concluída",
     "when": "retorno com showSnack=true — ProductSearchForAssociationActivity.java:63-75,141-145",
     "shows": "Snackbar \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\" e campo limpo",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslBuscaFamilia",
   "title": "Busca de família (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/FamilySearchForAssociationActivity",
   "layout": "activity_product_search",
   "from": [
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — FamilySearchForAssociationActivity.java:102-127,155-157,403",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\" com foco e teclado), contador \"Pesquisa um produto ou familia\"",
     "hides": "progressBar; botão X (cancel); layout_sarch_product (nunca exibido)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — FamilySearchForAssociationActivity.java:371-377",
     "shows": "botão X para limpar",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "busca com debounce 400 ms — FamilySearchForAssociationActivity.java:434-437",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "FamillySearchViewModel.getProductsLD — FamilySearchForAssociationActivity.java:420-431",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ProductSearchAdapter (produtos e famílias; famílias têm código \"F-…\")",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — FamilySearchForAssociationActivity.java:438-441",
     "shows": "lista limpa e contador \"Pesquisa um produto ou familia\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou extra autoSelect e exatamente 1 resultado — FamilySearchForAssociationActivity.java:426-430",
     "shows": "seleciona sozinho o único item",
     "hides": ""
    },
    {
     "id": "familiaEscolhida",
     "label": "Família tocada",
     "when": "código contém \"F-\" — FamilySearchForAssociationActivity.java:175-197",
     "shows": "abre FamilyProductsActivity; ao confirmar abre TypedFamilyAssociationActivity",
     "hides": ""
    },
    {
     "id": "produtoEscolhido",
     "label": "Produto tocado",
     "when": "código sem \"F-\" — FamilySearchForAssociationActivity.java:181,199-221",
     "shows": "progress \"Carregando\" e abre ChooseFamilyActivity com as famílias do produto; família escolhida → TypedFamilyAssociationActivity",
     "hides": ""
    },
    {
     "id": "snackbarErroFamilias",
     "label": "Erro ao buscar famílias",
     "when": "onFail — FamilySearchForAssociationActivity.java:215-219",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "snackbarSucesso",
     "label": "Associação concluída",
     "when": "retorno da TypedFamilyAssociationActivity com showSnack=true — FamilySearchForAssociationActivity.java:60-72",
     "shows": "Snackbar \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\" e campo de busca limpo",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslEscolherFamilia",
   "title": "Escolher família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseFamilyActivity",
   "layout": "activity_choose_family (item_choose_family)",
   "from": [
    "eslBuscaFamilia",
    "leitorEslFamilia",
    "leitorEslReassociarFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de famílias",
     "when": "productFamilyList não vazia — ChooseFamilyActivity.java:73-105",
     "shows": "Toolbar \"Escolher família\"; lista item_choose_family (descrição da família, \"[N] itens\"); toque abre FamilyProductsActivity e, se confirmada, devolve a família (:32-46)",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Produto sem família",
     "when": "productFamilyList vazia — ChooseFamilyActivity.java:70-72",
     "shows": "blank_slate \"Produto sem família — Não há famílias associadas a este produto.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — ChooseFamilyActivity.java:55-62",
     "shows": "fecha devolvendo selectedOption = null",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslProdutosFamilia",
   "title": "Selecionar família (produtos)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/FamilyProductsActivity",
   "layout": "activity_family_products (item_family_product)",
   "from": [
    "eslEscolherFamilia",
    "eslBuscaFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Produtos da família",
     "when": "sucesso — FamilyProductsActivity.java:51-67,104-109",
     "shows": "Toolbar com o nome da família (:52); lista item_family_product (descrição principal ou de etiqueta; linha \"código | GTIN\", oculta se ambos vazios — :94); botão \"Selecionar família\" (devolve a família)",
     "hides": ""
    },
    {
     "id": "semFamilia",
     "label": "Sem família",
     "when": "extra family nulo — FamilyProductsActivity.java:45-49",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "loadFamilyProducts — FamilyProductsActivity.java:101,105,113",
     "shows": "progressBar central visível",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro ao carregar",
     "when": "onFailure — FamilyProductsActivity.java:112-117",
     "shows": "Toast longo com a mensagem ou \"Não foi possível carregar os produtos da família.\"; lista vazia",
     "hides": "progressBar"
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "produtos nulos/vazios — FamilyProductsActivity.java:106-108",
     "shows": "lista vazia (sem blank slate), botão \"Selecionar família\" continua",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociacaoDigitada",
   "title": "Associar (produto digitado)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/TypedAssociationActivity",
   "layout": "activity_typed_association",
   "from": [
    "eslBuscaProduto"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Produto escolhido",
     "when": "padrão (produto vem no extra) — TypedAssociationActivity.kt:67-195,240-283",
     "shows": "Toolbar \"Associar\"; \"Siga os passos abaixo:\"; passo 1 com card do produto (título, \"código | EAN\" ou \"Sem Gtin\", vazio se EAN > 34; imagem ou noIcon) e \"Limpar produto\"; passo 2 habilitado com campo da etiqueta focado/teclado e câmera; botão \"Associar\" (habilitado só com texto — :109,282)",
     "hides": "selectProductLayout; boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "algum gateway != CONNECTED ou erro — TypedAssociationActivity.kt:215-238",
     "shows": "faixa \"Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera — TypedAssociationActivity.kt:118-145",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39 sem Finalizar; leitura preenche o campo e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — TypedAssociationActivity.kt:94-98,299-306",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "enviado",
     "label": "Enviado",
     "when": "logo após chamar sendAssociate (resposta da API ignorada) — TypedAssociationActivity.kt:392-398",
     "shows": "tela fecha com showSnack=true (a busca mostra o snackbar de sucesso)",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — TypedAssociationActivity.kt:325-327,410-418",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\" (progress continua aberto)",
     "hides": ""
    },
    {
     "id": "limparOuVoltar",
     "label": "Limpar produto / voltar",
     "when": "\"Limpar produto\" ou navegação da toolbar — TypedAssociationActivity.kt:83-89,178-184",
     "shows": "fecha sem snackbar (showSnack=false)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociacaoFamiliaDigitada",
   "title": "Associar (família digitada)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/TypedFamilyAssociationActivity",
   "layout": "activity_typed_family_association",
   "from": [
    "eslBuscaFamilia"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Família escolhida",
     "when": "padrão (família no extra product) — TypedFamilyAssociationActivity.kt:67-195,241-279",
     "shows": "Toolbar \"Associar\"; passo 1 \"Busque a família.\" / \"Bipe ou digite a família que deve estar na etiqueta.\" com card da família (descrição, código, imagem ou noIcon) e \"Limpar produto\"; passo 2 habilitado; botão \"Associar\" habilitado só com texto",
     "hides": "selectProductLayout; boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "algum gateway != CONNECTED ou erro — TypedFamilyAssociationActivity.kt:216-239",
     "shows": "faixa \"Gateway offline. A associação será realizada…\"",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera — TypedFamilyAssociationActivity.kt:118-145",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39; leitura preenche e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — TypedFamilyAssociationActivity.kt:282-292",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "enviado",
     "label": "Enviado",
     "when": "após sendAssociateProductFamily (resposta ignorada) — TypedFamilyAssociationActivity.kt:378-385",
     "shows": "fecha com showSnack=true",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — TypedFamilyAssociationActivity.kt:310-312,397-405",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "limparOuVoltar",
     "label": "Limpar / voltar",
     "when": "\"Limpar produto\" ou navegação — TypedFamilyAssociationActivity.kt:83-89,178-184",
     "shows": "fecha sem snackbar",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslMulti",
   "title": "Leitor ESL · multiassociação",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/MultiAssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_multi_associate_component",
   "from": [
    "esl"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Aguardando etiqueta",
     "when": "esl nula — MultiAssociateMLKit.java:63-97,301-332",
     "shows": "Painel mlkit_multi_associate_component: bloco info1 \"Escolha a etiqueta — Comece escaneando o código da etiqueta e, depois, escolha o template.\", título \"Associação\" e card \"Etiqueta — Escaneie o código da etiqueta\"",
     "hides": "info2; card openStackButton; noProductView; botão \"Finalizar\" (sem produtos, :309); bloco limits; botões de busca/troca de câmera/Finalizar padrão e texto inferior (:66-69)"
    },
    {
     "id": "buscandoTemplate",
     "label": "Buscando template",
     "when": "1ª leitura (etiqueta) — MultiAssociateMLKit.java:106-110",
     "shows": "CustomProgressDialog \"Carregando\" enquanto busca o template da etiqueta",
     "hides": ""
    },
    {
     "id": "snackbarTemplateFalhou",
     "label": "Falha no template",
     "when": "getEslTemplate onFailure — MultiAssociateMLKit.java:124-131",
     "shows": "Snackbar com a mensagem; volta a aguardar etiqueta",
     "hides": ""
    },
    {
     "id": "etiquetaLida",
     "label": "Etiqueta lida, sem produtos",
     "when": "esl preenchida e products vazia — MultiAssociateMLKit.java:313-320",
     "shows": "card noProductView \"Produto — Escaneie o código de barras\" e aviso info2 \"Atente-se a quantidade de itens que o template suporta.\"",
     "hides": "info1; eslView; openStackButton"
    },
    {
     "id": "comProdutos",
     "label": "Com produtos",
     "when": "products não vazia — MultiAssociateMLKit.java:307-309,321-324",
     "shows": "card openStackButton \"[n]/[max] itens\" (max = quantidade do template, 9999 sem template) que abre MultiAssociateRevisionActivity; botão \"Finalizar\"",
     "hides": "info2"
    },
    {
     "id": "limiteAtingido",
     "label": "Limite do template",
     "when": "products.size >= max — MultiAssociateMLKit.java:310-311",
     "shows": "bloco limits \"Limite atingido — O template já pode ser usado. Pressione o botão abaixo para finalizar.\"",
     "hides": "productAndEslViews (cards de leitura)"
    },
    {
     "id": "snackbarProdutoNaoEncontrado",
     "label": "Produto não encontrado / erro",
     "when": "busca vazia ou onFail — MultiAssociateMLKit.java:151-153,158-161",
     "shows": "Snackbar \"Nenhum produto encontrado para o codigo:<código>\" ou \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Multiassociação enviada",
     "when": "botão \"Finalizar\" — MultiAssociateMLKit.java:91-96,196-276",
     "shows": "progress e depois Snackbar \"Enviado para fila de processo.\"; tudo é limpo e volta ao estado padrão (o scanner continua aberto)",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — MultiAssociateMLKit.java:214-217,278-297",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslMultiRevisao",
   "title": "Multiassociação · revisão (título \"Template\")",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/MultiAssociateRevisionActivity",
   "layout": "activity_multiassociate_revision (item_multiassociate_product)",
   "from": [
    "leitorEslMulti"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de produtos",
     "when": "payload.products não vazia — MultiAssociateRevisionActivity.java:57,62-85",
     "shows": "Toolbar \"Template\"; contador \"[n]/[max] Itens\" (max = 0 quando não há template); lista item_multiassociate_product com a descrição de etiqueta de cada produto",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Sem produtos",
     "when": "payload.products vazia — MultiAssociateRevisionActivity.java:59-61",
     "shows": "blank_slate \"Sem produtos — Não há produtos ainda.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — MultiAssociateRevisionActivity.java:42-48",
     "shows": "fecha devolvendo o payload (o MultiAssociateMLKit ignora o retorno)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslTemplate",
   "title": "Template da ESL",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseESLTemplateActivity",
   "layout": "activity_choose_esl_template",
   "from": [],
   "reachable": false,
   "note": "@Deprecated; chamada comentada em MultiAssociateMLKit.java:117-121",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de templates",
     "when": "eslTemplateList não vazia — ChooseESLTemplateActivity.java:57-89",
     "shows": "Toolbar \"Template\"; lista item_choose_family com nome amigável do template e \"[N] itens\"; toque devolve o template escolhido",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Sem template",
     "when": "eslTemplateList vazia — ChooseESLTemplateActivity.java:54-56",
     "shows": "blank_slate \"Etiqueta não possui template. — Não há templates associados a esta etiqueta.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — ChooseESLTemplateActivity.java:39-46",
     "shows": "fecha devolvendo selectedOption = null",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslDesassociar",
   "title": "Leitor ESL · desassociar",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/DisassociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_disassociate_component",
   "from": [
    "esl",
    "eslAssociar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner sem etiquetas",
     "when": "tagList vazia — DisassociateMLKit.java:31-51,80-85",
     "shows": "Câmera MLKit (CODE_128/CODE_39/EAN_13) com painel mlkit_disassociate_component: aviso \"Desassocie em massa sem fechar a câmera: repita o passo abaixo.\", título \"Desassociar\", card \"Etiqueta — Escaneie o código da etiqueta\"",
     "hides": "card openRevision; botões de busca/troca de câmera/Finalizar e texto inferior do leitor (:34-37)"
    },
    {
     "id": "comEtiquetas",
     "label": "Com etiquetas lidas",
     "when": "tagList não vazia — DisassociateMLKit.java:81-84",
     "shows": "card openRevision \"Revisão — [N] etiquetas\" (abre RevisionActivity)",
     "hides": "aviso boxMsg"
    },
    {
     "id": "snackbarNovaEtiqueta",
     "label": "Etiqueta adicionada",
     "when": "código ainda não lido — DisassociateMLKit.java:73-76,87-91",
     "shows": "Snackbar \"Enviado para fila de conferência.\"",
     "hides": ""
    },
    {
     "id": "desassociacaoConcluida",
     "label": "Desassociação concluída",
     "when": "RevisionActivity devolve RESULT_OK — DisassociateMLKit.java:53-64",
     "shows": "scanner fecha e chama onFinished (tela de origem mostra \"Desassociação finalizada.\")",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslRevisao",
   "title": "Revisão (desassociação)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/RevisionActivity",
   "layout": "activity_revision (revision_item_tag)",
   "from": [
    "leitorEslDesassociar"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Revisão de desassociação",
     "when": "padrão — RevisionActivity.java:46-58,114-148",
     "shows": "Toolbar \"Revisão\"; contador \"[N] etiquetas\" (:61-62); lista de MACs com checkbox marcado por padrão (toque na linha alterna); botão \"Finalizar\"",
     "hides": ""
    },
    {
     "id": "dialogConfirmar",
     "label": "Popup confirmar desassociação",
     "when": "toque em \"Finalizar\" — RevisionActivity.java:64-88",
     "shows": "PopupDialog de alerta \"Desassociação\" / \"Tem certeza que deseja desassociar as etiquetas eletrônicas?\" com \"Cancelar\" e \"Confirmar\" (não fecha ao tocar fora)",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Desassociando",
     "when": "Confirmar — RevisionActivity.java:171-192",
     "shows": "CustomProgressDialog \"Carregando\"; envia só as etiquetas marcadas",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Desassociado",
     "when": "desassociarLD — RevisionActivity.java:104-111",
     "shows": "fecha com RESULT_OK (o leitor fecha e a origem mostra \"Desassociação finalizada.\")",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — RevisionActivity.java:90-102",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslExplorador",
   "title": "Revisão · fila de processo",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociationExplorerActivity",
   "layout": "activity_association_explorer (item_association_explorer, association_explorer_tab_item)",
   "from": [
    "leitorEslProduto",
    "leitorEslFamilia",
    "leitorEslReassociarFamilia",
    "eslHistorico"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da sessão",
     "when": "padrão — AssociationExplorerActivity.java:66-84,144-196",
     "shows": "Toolbar com título = extra \"descricao\" (:259; ex. \"Fila de processo\" vindo dos leitores); abas customizadas \"Todos\" / \"Sucesso\" / \"Erro\" (:287-335, aba selecionada com fundo preenchido #cce8e3, demais contornadas); contador labelCount; lista de taggedCard (texto = descrição da etiqueta, subtexto \"código - GTIN\" ou só código, tag inferior = MAC)",
     "hides": ""
    },
    {
     "id": "contadorAssociacao",
     "label": "Contador associação",
     "when": "acao == 1 (ou outro valor) — AssociationExplorerActivity.java:121-127",
     "shows": "\"[N] etiquetas\"",
     "hides": ""
    },
    {
     "id": "contadorDesassociacao",
     "label": "Contador desassociação",
     "when": "acao == 2 — AssociationExplorerActivity.java:123-124",
     "shows": "\"[N] etiquetas desassociadas\"",
     "hides": ""
    },
    {
     "id": "itemErro",
     "label": "Item com erro",
     "when": "status == 0 — AssociationExplorerActivity.java:163-168",
     "shows": "tag superior \"Erro\" vermelha (warningRed) e texto da mensagem de erro",
     "hides": "botão de reenviar (setSendBackVisible(false))"
    },
    {
     "id": "itemSucesso",
     "label": "Item com sucesso",
     "when": "status == 1 — AssociationExplorerActivity.java:182-187",
     "shows": "tag superior \"Sucesso\" verde (popup_green)",
     "hides": "texto de erro; botão reenviar"
    },
    {
     "id": "itemProcessando",
     "label": "Item processando",
     "when": "status == 2 — AssociationExplorerActivity.java:188-193",
     "shows": "tag superior \"Processando\" (textColor)",
     "hides": "texto de erro; botão reenviar"
    },
    {
     "id": "comErros",
     "label": "Sessão com erros",
     "when": "extra numErrors > 0 — AssociationExplorerActivity.java:220-235",
     "shows": "bloco errorsView (molecule_association_error_status) com \"Houve 1 erro\" ou \"Houveram [N] erros\" e botão \"Reassociar\" (btnAssociarTodos → progress + retryLinkDeviceErrors; ao concluir fecha com retry-link — :133-141)",
     "hides": ""
    },
    {
     "id": "semErros",
     "label": "Sessão sem erros",
     "when": "numErrors == 0 (ex. aberto pelos leitores MLKit) — AssociationExplorerActivity.java:236-238",
     "shows": "",
     "hides": "bloco errorsView"
    },
    {
     "id": "carregando",
     "label": "Carregando / troca de aba",
     "when": "onCreate, refresh por troca de aba — AssociationExplorerActivity.java:71,82-83,275-285,296-307,337-349",
     "shows": "CustomProgressDialog \"Carregando\"; lista recarregada com filtro (Todos=null, Sucesso=1, Erro=0)",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — AssociationExplorerActivity.java:97-111",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem; paginação interrompida",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslHistorico",
   "title": "Histórico (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ErrorsActivity",
   "layout": "activity_errors (item_error_card)",
   "from": [
    "esl"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Histórico de sessões",
     "when": "sessoesFluxoLD — ErrorsActivity.kt:114-125,141-180",
     "shows": "Toolbar \"Histórico\"; contador \"[totalRecords] ações\" (:120); cards M3SimpleCardWithStatus por sessão: título = descrição, subtítulo \"<totalEtiquetas> <prefixo da descrição antes do '-' em minúsculas>\", usuário e data/hora; paginação por scroll (:188-201). Toque abre AssociationExplorerActivity (sessaoID, acao, numErrors, descricao) (:172-179)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate e downloadMore — ErrorsActivity.kt:63-67,74-75,209-213",
     "shows": "CustomProgressDialog \"Carregando\"; contador vazio",
     "hides": ""
    },
    {
     "id": "itemComErros",
     "label": "Item com erros",
     "when": "totalEtiquetasErro > 0 — ErrorsActivity.kt:165-169",
     "shows": "selo de erro \"1 erro\" ou \"[N] erros\" no card",
     "hides": ""
    },
    {
     "id": "itemSemErros",
     "label": "Item sem erros",
     "when": "totalEtiquetasErro == 0 — ErrorsActivity.kt:162-163 (M3SimpleCardWithStatus.setError(null) oculta errorTextView)",
     "shows": "",
     "hides": "selo de erro do card"
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — ErrorsActivity.kt:98-111",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": ""
    },
    {
     "id": "snackbarReassociar",
     "label": "Snackbar reassociação",
     "when": "retorno da AssociationExplorerActivity com retry-link=true — ErrorsActivity.kt:80-95,215-223",
     "shows": "Snackbar \"Associando novamente, ao terminar, verifique o histórico.\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "nenhuma sessão retornada — sem tratamento em código (ErrorsActivity.kt:120-121)",
     "shows": "contador \"0 ações\" e lista vazia; o blankSlate \"Nenhum Registro No Histórico\" do layout activity_errors nunca é exibido por código",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslPendencias",
   "title": "Pendências",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/PendingAssociationActivity",
   "layout": "activity_pending_associations",
   "from": [
    "esl"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Pendências",
     "when": "padrão — PendingAssociationActivity.kt:16-45",
     "shows": "Toolbar \"Pendências\"; abas \"Associar\" e \"Desassociar\" (ViewPager com PendingAssociationFragment false/true)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslPendenciasPagina",
   "title": "Pendências · aba (Associar/Desassociar)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/PendingAssociationFragment",
   "layout": "fragment_pending_association_page (item_pending_association_product)",
   "from": [
    "eslPendencias"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de pendências",
     "when": "getPendingAssociationsLD com itens — PendingAssociationFragment.kt:84-109,119-148",
     "shows": "contador \"[N] produtos aguardando associação\" (aba Associar) ou \"[N] produtos aguardando desassociação\" (aba Desassociar) (:188-195); cards com tipo da pendência (tipoPendenciaMensagem ou \"Família do produto associado\"), título (descrição ou \"PRODUTO\"), \"código | GTIN\"/\"Sem GTIN\", ação \"Associar\"/\"Desassociar\" conforme a aba; paginação por scroll",
     "hides": "blankSlate"
    },
    {
     "id": "tagEtiqueta",
     "label": "Item com etiqueta",
     "when": "mac não vazio — PendingAssociationFragment.kt:128-132",
     "shows": "linha \"Etiqueta: <mac>\"",
     "hides": ""
    },
    {
     "id": "tagSemEtiqueta",
     "label": "Item sem etiqueta",
     "when": "mac vazio — PendingAssociationFragment.kt:129",
     "shows": "",
     "hides": "linha da etiqueta"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "1º onResume e cada página — PendingAssociationFragment.kt:60-66,168-181",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Nenhuma pendência",
     "when": "1ª página vazia — PendingAssociationFragment.kt:91-95,183-186",
     "shows": "blankSlate \"Nenhum produto pendente — Não há produtos pendentes para exibir.\"; contador \"Nenhum produto pendente\"",
     "hides": "RecyclerView"
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — PendingAssociationFragment.kt:74-82,197-200",
     "shows": "Snackbar com a mensagem ou \"Ocorreu um erro inesperado.\"; se a lista estiver vazia mostra o blankSlate",
     "hides": ""
    },
    {
     "id": "acaoFamilia",
     "label": "Ação em pendência de família",
     "when": "pendenciaFamilia == true — PendingAssociationFragment.kt:137-141",
     "shows": "abre leitor ReAssociateFamilyMLKit",
     "hides": ""
    },
    {
     "id": "acaoProduto",
     "label": "Ação em pendência de produto",
     "when": "pendenciaFamilia == false — PendingAssociationFragment.kt:142-146 (mesmo na aba Desassociar abre o leitor de associação)",
     "shows": "abre leitor ReAssociateMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslReassociar",
   "title": "Leitor ESL · reassociar produto",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ReAssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_reassociate_component",
   "from": [
    "eslPendenciasPagina"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner de pendência (produto)",
     "when": "padrão — ReAssociateMLKit.java:68-91,251-262",
     "shows": "Câmera MLKit com painel mlkit_reassociate_component: título \"Associação\", card \"Produto\" já preenchido com a descrição e o GTIN da pendência (sem X), card \"Etiqueta — Escaneie o código da etiqueta\" (cinza-médio), botão \"Finalizar\"",
     "hides": "aviso boxMsg \"Associe uma etiqueta ao item\" (sempre GONE, :252); X de limpar produto (:261); botões de busca/troca de câmera/texto inferior do leitor (:71-74)"
    },
    {
     "id": "ignoraGtin",
     "label": "Leitura do próprio GTIN",
     "when": "código lido == GTIN da pendência — ReAssociateMLKit.java:100",
     "shows": "leitura ignorada",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de outro código — ReAssociateMLKit.java:101-102,206-225",
     "shows": "Snackbar \"Enviado para fila de processo.\"; novas leituras bloqueadas e o scanner fecha sozinho após 1 s",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — ReAssociateMLKit.java:136-138,228-247",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — ReAssociateMLKit.java:84-90",
     "shows": "fecha o scanner",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslReassociarFamilia",
   "title": "Leitor ESL · reassociar família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ReAssociateFamilyMLKit",
   "layout": "activity_mlkit_scanner + mlkit_reassociate_family_component",
   "from": [
    "eslPendenciasPagina"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner de pendência (família)",
     "when": "padrão — família pré-preenchida no construtor (ReAssociateFamilyMLKit.java:66-74) e updateViews (:316-334)",
     "shows": "Painel mlkit_reassociate_family_component: card \"Família\" preenchido com a descrição da pendência e o código da família (sem X), card \"Etiqueta — Escaneie o código da etiqueta\" cinza-médio, botão \"Finalizar\"",
     "hides": "boxMsg (:317); noProductView (:318); openStackButton (sempre GONE, :322); X de limpar (:332)"
    },
    {
     "id": "ignoraGtin",
     "label": "Leitura do GTIN original",
     "when": "código lido == GTIN da pendência (readedGtin) — ReAssociateFamilyMLKit.java:149",
     "shows": "leitura ignorada",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de outro código — ReAssociateFamilyMLKit.java:150-151,270-289",
     "shows": "Snackbar \"Enviado para fila de processo.\"; scanner fecha após 1 s",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — ReAssociateFamilyMLKit.java:199-202,292-311",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — ReAssociateFamilyMLKit.java:105-111",
     "shows": "fecha o scanner",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslDashboard",
   "title": "Dashboard (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/statistic/DashboardStatisticActivity",
   "layout": "activity_dashboard_statistic",
   "from": [
    "esl"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Dashboard",
     "when": "getDataLD — DashboardStatisticActivity.java:78-156",
     "shows": "Toolbar \"Dashboard\"; cards de rosca: \"Etiquetas\" (total no centro; \"N Associadas\"/\"N Não associadas\"), \"Status\" (\"X% atualizada\"/\"X% processando\"/\"X% erro\"), \"Produtos\" (\"N Cadastrados\"/\"N Associados\") e card \"gateway\" (total, online, offline)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — DashboardStatisticActivity.java:39-48,158-161",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "os 4 cards (etiquetas, status, produtos, gateway)"
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — DashboardStatisticActivity.java:64-76",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": "os 4 cards continuam ocultos"
    },
    {
     "id": "semEtiquetas",
     "label": "Loja sem etiquetas",
     "when": "totalLabelCount == 0 — DashboardStatisticActivity.java:124-126 (divisão por zero)",
     "shows": "percentuais do card Status ficam \"0%\" (NaN convertido) e rosca sem dados válidos",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratosPrincipal",
   "title": "Associar Pratos · Principal",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "view/menus/associatePlates/AssociatePlatesFragment",
   "layout": "fragment_associate_plates (item_esl_search_plate)",
   "from": [
    "pratos"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (nenhum prato)",
     "when": "padrão — AssociatePlatesFragment.kt:86-188",
     "shows": "Toolbar \"Associar Pratos\" (só se a Activity implementa ToolbarTitleIntf — :95-98); \"Siga os passos abaixo:\"; passo 1 \"Busque o prato.\" / \"Bipe ou digite o prato que estará na etiqueta.\" com botão \"Prato\" (→ PlateSearchActivity); passo 2 desabilitado (campo da etiqueta desabilitado, câmera cinza-clara não clicável — :174-181); botão \"Associar\" desabilitado",
     "hides": "activeProductLayout (:103-104); boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "onResume: algum gateway != CONNECTED ou erro — AssociatePlatesFragment.kt:190-218",
     "shows": "faixa \"Gateway offline. A associação será realizada e alteração na ESL refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "pratoSelecionado",
     "label": "Prato selecionado",
     "when": "retorno da PlateSearchActivity — AssociatePlatesFragment.kt:63-69,219-253",
     "shows": "card do prato (descrição; \"código | id\") sem ícone placeholder (:239) e \"Limpar prato\"; passo 2 habilitado (step_2_enable, campo e câmera); \"Associar\" habilitado se houver texto",
     "hides": "selectProductLayout"
    },
    {
     "id": "botaoAssociarHabilitado",
     "label": "Botão Associar habilitado",
     "when": "texto no campo da etiqueta — AssociatePlatesFragment.kt:111-122",
     "shows": "botão \"Associar\" habilitado",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera do passo 2 — AssociatePlatesFragment.kt:124-149",
     "shows": "GenericMLBarcodeReader (todos os formatos) sem Finalizar e sem busca; leitura preenche o campo e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — AssociatePlatesFragment.kt:89-93,274-277",
     "shows": "CustomProgressDialog \"Associando prato a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Prato associado",
     "when": "onSuccess — AssociatePlatesFragment.kt:290-306",
     "shows": "Toast longo \"Prato associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\"; volta ao estado padrão",
     "hides": ""
    },
    {
     "id": "dialogPratoNaoEncontrado",
     "label": "Popup prato não encontrado",
     "when": "erro \"Produto não encontrado\" — AssociatePlatesFragment.kt:313-318",
     "shows": "PopupDialog de alerta \"Verificar código do prato.\" / \"Não encontramos o prato. Confira se o código buscado está correto.\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogEtiquetaNaoEncontrada",
     "label": "Popup etiqueta não sincronizada",
     "when": "erro \"Etiqueta não está sincronizada com a base.\" — AssociatePlatesFragment.kt:319-324",
     "shows": "PopupDialog \"Verificar código da etiqueta eletrônica\" / \"Não encontramos a etiqueta eletrônica…\"",
     "hides": ""
    },
    {
     "id": "dialogErroGenerico",
     "label": "Popup erro genérico",
     "when": "outro erro — AssociatePlatesFragment.kt:325-330",
     "shows": "PopupDialog \"Desculpe\" / mensagem ou \"Algo deu errado, tente novamente em instantes.\"",
     "hides": ""
    },
    {
     "id": "enterSemEtiqueta",
     "label": "Enter com campo vazio",
     "when": "tecla Enter no campo da etiqueta — AssociatePlatesFragment.kt:161-168 (chama associateTags sem validar; sendPost lança NullPointerException com eslMac vazio — :285)",
     "shows": "progress e crash do app",
     "hides": ""
    },
    {
     "id": "limparPrato",
     "label": "Limpar prato",
     "when": "\"Limpar prato\" — AssociatePlatesFragment.kt:183-186,254-270",
     "shows": "volta ao estado padrão",
     "hides": "activeProductLayout"
    }
   ]
  },
  {
   "id": "pratosErros",
   "title": "Associar Pratos · Erros",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "view/menus/associatePlates/AssociatePlatesErrorsFragment",
   "layout": "fragment_associate_electronic_errors",
   "from": [
    "pratos"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "itemCount > 0 — AssociatePlatesErrorsFragment.kt:171-176",
     "shows": "contador \"[N] erros de associação\"; lista com descrição do prato e código do prato (:78-80); últimos 30 dias, paginado",
     "hides": "blankSlate"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreateView — AssociatePlatesErrorsFragment.kt:54-55,119-121",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "RecyclerView e blankSlate"
    },
    {
     "id": "vazio",
     "label": "Vazio / erro",
     "when": "itemCount == 0 após sucesso ou onFailure — AssociatePlatesErrorsFragment.kt:159-166,176-180",
     "shows": "blankSlate \"Nenhum Registro No Histórico\" / \"Não foi encontrado nenhum registro no histórico para os filtros selecionados.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "dialogDetalhes",
     "label": "Popup de detalhes",
     "when": "toque num item — AssociatePlatesErrorsFragment.kt:82-95",
     "shows": "PopupDialog \"Detalhes\" com \"Erro: …\\nEtiqueta eletrônica: <mac>\" e \"Fechar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratoBusca",
   "title": "Pesquisa um prato",
   "group": "Pratos",
   "kind": "activity",
   "cls": "view/menus/associatePlates/PlateSearchActivity",
   "layout": "activity_plate_search",
   "from": [
    "pratosPrincipal"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — PlateSearchActivity.java:49-68,169",
     "shows": "barra de busca (voltar, campo \"Descrição ou código do prato\"), contador \"Pesquisa um prato\"",
     "hides": "progressBar; botão X"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — PlateSearchActivity.java:139-143",
     "shows": "botão X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce 750 ms — PlateSearchActivity.java:200-203",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getPlatesLD — PlateSearchActivity.java:187-198",
     "shows": "contador \"[N] Resultados para <texto>\"; lista com descrição do prato, \"código | id\" e ícone placeholder (PlateSearchAdapter.java:58-99)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — PlateSearchActivity.java:204-207",
     "shows": "lista limpa e contador \"Pesquisa um prato\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou autoSelect e 1 resultado — PlateSearchActivity.java:193-197",
     "shows": "devolve o prato e fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "scanner",
   "title": "Scanner (câmera ML Kit)",
   "group": "Outros",
   "kind": "activity",
   "cls": "util/mlKit/MLKitScannerActivity",
   "layout": "activity_mlkit_scanner",
   "from": [],
   "reachable": true,
   "note": "host de todos os leitores *MLKit (GenericMLBarcodeReader/PrinterGenericMLBarcodeReader), aberto via MLController",
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera ML Kit",
     "when": "padrão: permissão de câmera concedida — MLKitScannerActivity.java:512-514",
     "shows": "Preview da câmera com overlay; áreas top/bottom/left/right/toolbar ficam ocultas até um leitor inflar conteúdo nelas",
     "hides": ""
    },
    {
     "id": "areaInflada",
     "label": "Área inflada pelo leitor",
     "when": "leitor chama inflate(layout, Location) — MLKitScannerActivity.java:1059-1090",
     "shows": "A área correspondente (TOP/BOTTOM/LEFT/RIGHT/TOOLBAR/CENTER) fica visível com o layout do leitor",
     "hides": ""
    },
    {
     "id": "semPermissaoCamera",
     "label": "Sem permissão de câmera",
     "when": "permissão negada — MLKitScannerActivity.java:481-509",
     "shows": "AlertDialog \"POC RA\" / \"Se você negar essa permissão, os recursos básicos do seu dispositivo podem não funcionar conforme o esperado\" com \"Fechar\" e \"Ir para configurações\"",
     "hides": ""
    },
    {
     "id": "erroProcessador",
     "label": "Erro de inicialização",
     "when": "falha ao criar o image processor — MLKitScannerActivity.java:709-716",
     "shows": "Toast \"Can not create image processor: ...\"",
     "hides": ""
    },
    {
     "id": "botoesOcultos",
     "label": "Botões ocultados pelo leitor",
     "when": "set{Back,Search,Flash,Flip}ButtonVisible(false) — GenericMLBarcodeReader.java:305-331 / :437-444",
     "shows": "",
     "hides": "botão e o separador adjacente"
    },
    {
     "id": "textoInferior",
     "label": "Texto/visibilidade inferior",
     "when": "setBottomText / setBottomTextVisible / setFinishButtonText / setFinishButtonVisible — GenericMLBarcodeReader.java:334-383",
     "shows": "Texto e botão inferiores trocados pelo leitor (ex.: \"Aponte a câmera para o QR Code\", \"VER RELATÓRIO\")",
     "hides": ""
    },
    {
     "id": "toolbarVisivel",
     "label": "Toolbar visível",
     "when": "setToolbarVisible(true) — GenericMLBarcodeReader.java:268-274",
     "shows": "Toolbar superior com título (setToolbarText) e ícone colorido",
     "hides": ""
    },
    {
     "id": "snackbar",
     "label": "Mensagens",
     "when": "showSnackBar — GenericMLBarcodeReader.java:447-455",
     "shows": "Snackbar curta ancorada em positionSnackBar (ou na tela de busca, se aberta)",
     "hides": ""
    },
    {
     "id": "impressoraConectada",
     "label": "Impressora conectada",
     "when": "onPrinterConnected — PrinterGenericMLBarcodeReader.java:61-73",
     "shows": "\"Impressora conectada\" com ícone verde (#1AAA42); scanner habilitado",
     "hides": ""
    },
    {
     "id": "impressoraDesconectada",
     "label": "Impressora desconectada",
     "when": "onPrinterDisconnected — PrinterGenericMLBarcodeReader.java:76-104",
     "shows": "\"Impressora desconectada\" com ícone vermelho (#F04D51); se requestActiveConnectionToProceed: PopupDialog de alerta \"Impressora desconectada\" / \"A conexão bluetooth com a impressora térmica foi perdida!\" com botão \"Conectar\" (fecha a câmera); senão segue lendo",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogEscolha",
   "title": "Diálogo de escolha",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/ChoiceDialog",
   "layout": "choice_dialog",
   "from": [
    "etiqueta",
    "etiquetaTermica",
    "etiquetaDinamica",
    "leitorAuditoria",
    "leitorAuditoriaTermica",
    "leitorAuditoriaCartaz",
    "auditoriaResumo",
    "auditoriaCartazResumo"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo de escolha",
     "when": "padrão — ChoiceDialog.java:42-51",
     "shows": "Ícone opcional no topo, título 1, título 2, botão esquerdo e botão direito (fundo configurável: verde/vermelho)",
     "hides": ""
    },
    {
     "id": "semIcone",
     "label": "Sem ícone",
     "when": "resourceIconCode == 0 — ChoiceDialog.java:95-100",
     "shows": "",
     "hides": "ícone do topo"
    },
    {
     "id": "semTitulo1",
     "label": "Sem título principal",
     "when": "title1Txt == null — ChoiceDialog.java:83-87",
     "shows": "",
     "hides": "dialog_title_1"
    },
    {
     "id": "semTitulo2",
     "label": "Sem subtítulo",
     "when": "title2Txt == null — ChoiceDialog.java:89-93",
     "shows": "",
     "hides": "dialog_title_2"
    },
    {
     "id": "botaoUnico",
     "label": "Um botão",
     "when": "leftBtnTxt ou rightBtnTxt == null — ChoiceDialog.java:71-81",
     "shows": "",
     "hides": "botão correspondente"
    }
   ]
  },
  {
   "id": "dialogLista",
   "title": "Diálogo de lista",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/CustomDialog",
   "layout": "item_list_dialog",
   "from": [
    "auditoria",
    "auditoriaTermica",
    "leitorAuditoriaTermica"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo customizado",
     "when": "padrão — CustomDialog.kt:37-58",
     "shows": "AlertDialog não cancelável, largura total, título (ou título customizado centralizado com tamanho/cor — :155-162), mensagem, botão positivo amarelo (popup_yellow, texto branco) e negativo com texto amarelo, botões 153×60 dp",
     "hides": ""
    },
    {
     "id": "escolhaUnica",
     "label": "Lista de escolha única",
     "when": "withSingleChoice — CustomDialog.kt:43-45",
     "shows": "Lista de RadioButtons no lugar da mensagem",
     "hides": "mensagem"
    },
    {
     "id": "escolhaMultipla",
     "label": "Lista de múltipla escolha",
     "when": "withMultipleChoice — CustomDialog.kt:46-48",
     "shows": "Lista de checkboxes (1º marcado)",
     "hides": "mensagem"
    },
    {
     "id": "infoProduto",
     "label": "Bloco de informações",
     "when": "withInfoView(primary, secondary, third) — CustomDialog.kt:59-76",
     "shows": "item_list_dialog com até 3 linhas (descrição do produto, preços); 2ª/3ª linha só se não vazias",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogListaUtil",
   "title": "Diálogo de lista (util)",
   "group": "Outros",
   "kind": "dialog",
   "cls": "util/CustomDialog",
   "layout": "item_list_dialog",
   "from": [],
   "reachable": false,
   "note": "duplicata de view/CustomDialog; os imports usam a de view/",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo customizado",
     "when": "padrão — CustomDialog.kt:37-58",
     "shows": "AlertDialog não cancelável, largura total, título (ou título customizado centralizado com tamanho/cor — :155-162), mensagem, botão positivo amarelo (popup_yellow, texto branco) e negativo com texto amarelo, botões 153×60 dp",
     "hides": ""
    },
    {
     "id": "escolhaUnica",
     "label": "Lista de escolha única",
     "when": "withSingleChoice — CustomDialog.kt:43-45",
     "shows": "Lista de RadioButtons no lugar da mensagem",
     "hides": "mensagem"
    },
    {
     "id": "escolhaMultipla",
     "label": "Lista de múltipla escolha",
     "when": "withMultipleChoice — CustomDialog.kt:46-48",
     "shows": "Lista de checkboxes (1º marcado)",
     "hides": "mensagem"
    },
    {
     "id": "infoProduto",
     "label": "Bloco de informações",
     "when": "withInfoView(primary, secondary, third) — CustomDialog.kt:59-76",
     "shows": "item_list_dialog com até 3 linhas (descrição do produto, preços); 2ª/3ª linha só se não vazias",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogSimples",
   "title": "Diálogo simples",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/SimpleDialogComp",
   "layout": "(AlertDialog sem layout próprio)",
   "from": [
    "buscaCartaz",
    "leitorCartaz",
    "leitorEtiqueta",
    "leitorTermico",
    "auditoriaResumo",
    "auditoriaCartazResumo",
    "buscarImpressoras"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Alerta simples",
     "when": "padrão — SimpleDialogComp.java:34-43",
     "shows": "AlertDialog com título, mensagem e botão \"Ok\"",
     "hides": ""
    },
    {
     "id": "comCancelar",
     "label": "Com cancelar",
     "when": "negativeClickListener != null — SimpleDialogComp.java:44-51",
     "shows": "Botão \"Cancelar\" adicional",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogCriarEtiqueta",
   "title": "Deseja criar a etiqueta?",
   "group": "Etiquetas",
   "kind": "dialog",
   "cls": "util/BigTextDialog",
   "layout": "big_text_dialog_layout",
   "from": [
    "leitorEtiqueta"
   ],
   "reachable": true,
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo de texto longo",
     "when": "padrão — BigTextDialog.kt:47-104",
     "shows": "AlertDialog não cancelável de largura total, título (ou título customizado), botão positivo verde (popup_green) e negativo com texto verde",
     "hides": ""
    },
    {
     "id": "comMensagem",
     "label": "Com mensagem",
     "when": "message != null — BigTextDialog.kt:66-75",
     "shows": "big_text_dialog_layout com TextView adicionado em código (rolável) contendo o texto",
     "hides": ""
    }
   ]
  },
  {
   "id": "carregando",
   "title": "Carregando",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/CustomProgressDialog",
   "layout": "(ProgressDialog)",
   "from": [],
   "reachable": true,
   "note": "loading modal usado em quase todas as telas",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "popup",
   "title": "Pop-up (Oops!/Aviso/Confirmação/Detalhes)",
   "group": "Outros",
   "kind": "dialog",
   "cls": "priceComponents: br/com/pricefy/com/components/dialogs/PopupDialog",
   "layout": "(módulo priceComponents)",
   "from": [],
   "reachable": true,
   "note": "pop-up padrão de erro/aviso/confirmação usado por quase todas as telas",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  }
 ],
 "v2a": [
  {
   "id": "splash",
   "title": "Abertura",
   "group": "Acesso",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/splash/SplashActivity",
   "layout": "activity_splash",
   "from": [],
   "reachable": true,
   "origin": "novo",
   "note": "launcher",
   "states": [
    {
     "id": "conteudo",
     "label": "Splash",
     "when": "padrão, por 2 s — v2/pricefy/ui/activities/splash/SplashActivity.java:56,64,104",
     "shows": "Fundo branco com logo do flavor (shelf: splashscreen_icon; pricefy: ic_pricefylogo)",
     "hides": ""
    },
    {
     "id": "sessaoAtiva",
     "label": "Sessão ativa",
     "when": "SessionManager.isActive() e getUserContent com sucesso — SplashActivity.java:66-93",
     "shows": "Abre MenuActivity (via launchAfterTerms)",
     "hides": "Splash"
    },
    {
     "id": "termosPendentes",
     "label": "Termos de uso pendentes",
     "when": "TelemetryConsent.isAccepted == false antes de qualquer destino — SplashActivity.java:141-150",
     "shows": "Abre OnboardingActivity só com a página de termos (EXTRA_TERMS_ONLY) e depois segue para o destino",
     "hides": "Splash"
    },
    {
     "id": "onboarding",
     "label": "Onboarding não concluído",
     "when": "sem sessão/falha e onboarding não concluído — SplashActivity.java:98,102,115-119,152-156; SplashActivityViewModel.kt:32-42",
     "shows": "Abre OnboardingActivity (fluxo completo)",
     "hides": "Splash"
    },
    {
     "id": "semSessao",
     "label": "Sem sessão / falha",
     "when": "sem sessão/falha e onboarding concluído — SplashActivity.java:115-116,131-135; SplashActivityViewModel.kt:38-39",
     "shows": "Abre LoginActivity (passando antes pelos termos se não aceitos)",
     "hides": "Splash"
    }
   ]
  },
  {
   "id": "onboarding",
   "title": "Onboarding",
   "group": "Acesso",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/splash/OnboardingActivity",
   "layout": "activity_onboarding (ViewPager)",
   "from": [
    "splash"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (onboarding completo)",
     "when": "sem extra onboarding_terms_only — OnboardingActivity.kt:24-25; OnboardingPagerAdapter.kt:16-28",
     "shows": "ViewPager com 4 páginas (Passo 1, 2, 3 e Termos), indicador de páginas e botão redondo de avançar (ícone seta, contentDescription 'Avançar' — activity_onboarding.xml:32-45); swipe liberado",
     "hides": ""
    },
    {
     "id": "somenteTermos",
     "label": "Só termos",
     "when": "extra onboarding_terms_only=true (vindo do Splash quando TelemetryConsent não aceito) — OnboardingActivity.kt:24,44-45; OnboardingPagerAdapter.kt:16,19-21",
     "shows": "Apenas a página de Termos",
     "hides": "onboardingIndicator (GONE) e as páginas 1-3"
    },
    {
     "id": "termosNaoAceitos",
     "label": "Termos não aceitos",
     "when": "página atual = termos e checkbox desmarcada — OnboardingActivity.kt:60-67",
     "shows": "Botão avançar desabilitado com alpha 0.4",
     "hides": ""
    },
    {
     "id": "termosAceitos",
     "label": "Termos aceitos",
     "when": "checkbox marcada — OnboardingActivity.kt:55-58,63-67",
     "shows": "Botão habilitado (alpha 1); clique aceita telemetria e vai para LoginActivity (completo) ou para o Intent onboarding_next (modo só termos) — OnboardingActivity.kt:81-103",
     "hides": ""
    },
    {
     "id": "jaConcluido",
     "label": "Onboarding já concluído",
     "when": "OnboardingStateRepository.isCompleted == true (fora do modo só termos) — OnboardingActivity.kt:33-35,106-116",
     "shows": "Abre LoginActivity imediatamente (CLEAR_TOP) e fecha",
     "hides": "Tela de onboarding"
    }
   ]
  },
  {
   "id": "onboardingPasso1",
   "title": "Tire uma foto e atualize preços",
   "group": "Acesso",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/activities/splash/OnboardingStep1Fragment",
   "layout": "activity_onboarding_step1",
   "from": [
    "onboarding"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão, sem lógica — OnboardingStep1Fragment.kt:6",
     "shows": "Imagem + título 'Tire uma foto e atualize preços' + 'Fotografe a gôndola e identifique rapidamente o que precisa ser ajustado.' (activity_onboarding_step1.xml:42,57)",
     "hides": ""
    }
   ]
  },
  {
   "id": "onboardingPasso2",
   "title": "Imprima cartazes em segundos",
   "group": "Acesso",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/activities/splash/OnboardingStep2Fragment",
   "layout": "activity_onboarding_step2",
   "from": [
    "onboarding"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão, sem lógica — OnboardingStep2Fragment.kt:6",
     "shows": "Imagem + título 'Imprima cartazes em segundos' + 'Gere e imprima etiquetas e ofertas direto do celular.' (activity_onboarding_step2.xml:42,57)",
     "hides": ""
    }
   ]
  },
  {
   "id": "onboardingPasso3",
   "title": "Garanta preços corretos no PDV",
   "group": "Acesso",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/activities/splash/OnboardingStep3Fragment",
   "layout": "activity_onboarding_step3",
   "from": [
    "onboarding"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão, sem lógica — OnboardingStep3Fragment.kt:6",
     "shows": "Imagem + título 'Garanta preços corretos no PDV' + 'Confira divergências e mantenha sua loja sempre alinhada.' (activity_onboarding_step3.xml:42,57)",
     "hides": ""
    }
   ]
  },
  {
   "id": "onboardingTermos",
   "title": "Termos e condições de uso",
   "group": "Acesso",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/activities/splash/OnboardingTermsFragment",
   "layout": "fragment_onboarding_terms",
   "from": [
    "onboarding",
    "splash"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — OnboardingTermsFragment.kt:15-22",
     "shows": "Título 'Termos e condições de uso', subtítulo 'Leia e aceite para continuar usando o aplicativo.', card rolável com o texto dos termos (onboarding_terms_text) e checkbox 'Li e concordo com os termos e condições de uso, incluindo a coleta de dados de uso descrita acima.'",
     "hides": ""
    },
    {
     "id": "checkboxMarcada",
     "label": "Aceite marcado/desmarcado",
     "when": "setOnCheckedChangeListener → OnboardingActivity.onTermsCheckedChanged — OnboardingTermsFragment.kt:18-21",
     "shows": "Habilita/desabilita o botão avançar da Activity",
     "hides": ""
    }
   ]
  },
  {
   "id": "login",
   "title": "Login (\"Vamos começar?\")",
   "group": "Acesso",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/login/LoginActivity",
   "layout": "activity_login",
   "from": [
    "splash",
    "onboarding",
    "perfil",
    "erroRede"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Login usuário/senha",
     "when": "padrão, getLoginIsAdfs() == false — v2/pricefy/ui/activities/login/LoginActivity.java:214-218",
     "shows": "Botão \"Ambiente\" (btnServer), logo, título \"Vamos começar?\", subtítulo \"Informe seu e-mail e senha para entrar. Se não conseguir acessar, verifique o ambiente.\", campo \"E-mail\" (último login salvo, 401-402), campo senha, botão \"Entrar\", versão \"v<versão>\" (135)",
     "hides": "WebView ADFS e progress bar"
    },
    {
     "id": "modoAdfs",
     "label": "Login ADFS (WebView)",
     "when": "getLoginIsAdfs() == true — LoginActivity.java:205-210",
     "shows": "WebView do SAML (título/subtítulo continuam no layout)",
     "hides": "Campos e botão \"Entrar\""
    },
    {
     "id": "adfsCarregando",
     "label": "ADFS carregando",
     "when": "progresso da WebView < 100 — LoginActivity.java:368-376",
     "shows": "ProgressBar progressBarLogin",
     "hides": ""
    },
    {
     "id": "dialogTokenAdfsInvalido",
     "label": "Token ADFS inválido",
     "when": "getUserContent falhou — LoginActivity.java:333-349",
     "shows": "PopupDialog de erro \"Oops!\" / \"Token de autenticação inválido, tente novamente por favor.\" com OK",
     "hides": "WebView"
    },
    {
     "id": "carregando",
     "label": "Autenticando",
     "when": "login() — LoginActivity.java:702 (fechado em 448/463 e onResume 408-409)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "erroSenha",
     "label": "Senha inválida",
     "when": "errorType 0 — LoginActivity.java:473-476",
     "shows": "Erro \"Senha inválida\" no campo senha",
     "hides": ""
    },
    {
     "id": "erroUsuario",
     "label": "Usuário incorreto",
     "when": "errorType 1 — LoginActivity.java:468-471",
     "shows": "Erro \"Usuário incorreto\" no campo e-mail",
     "hides": ""
    },
    {
     "id": "erroUsuarioSenha",
     "label": "Credenciais inválidas",
     "when": "errorType 2 — LoginActivity.java:466-476",
     "shows": "Erros nos dois campos",
     "hides": ""
    },
    {
     "id": "semPermissaoApp",
     "label": "Sem permissão MN-APP-ATIVIDADES",
     "when": "errorType -1 — LoginActivity.java:466",
     "shows": "Nenhuma mensagem (só conta tentativa falha)",
     "hides": "Diálogo de progresso"
    },
    {
     "id": "dialogSugerirTrocaAmbiente",
     "label": "Problemas ao acessar?",
     "when": "5ª falha de login consecutiva (FAILED_LOGIN_ATTEMPTS_TO_SUGGEST_ENVIRONMENT) — LoginActivity.java:95,464,480,611-626",
     "shows": "MaterialAlertDialog \"Problemas ao acessar?\" / \"Se não conseguir entrar, confirme se o ambiente está correto. Você pode alterar agora ou continuar.\" com \"Trocar ambiente\" (abre diálogo de ambiente) e \"Continuar\"; não fecha ao tocar fora",
     "hides": ""
    },
    {
     "id": "dialogAmbiente",
     "label": "Diálogo de ambiente",
     "when": "toque em \"Ambiente\" — LoginActivity.java:596-597; resultado 600-607",
     "shows": "SelectServerDialogFragment (ver chave própria)",
     "hides": ""
    },
    {
     "id": "toastTokenExpirado",
     "label": "Token expirado",
     "when": "extra tokenExpired == true — LoginActivity.java:199-201",
     "shows": "Toast \"Token de autenticação expirada\"",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado > 15% da tela — LoginActivity.java:568-573",
     "shows": "",
     "hides": "Logo"
    },
    {
     "id": "snackbarAtualizacao",
     "label": "Atualização baixada",
     "when": "InstallStatus.DOWNLOADED — LoginActivity.java:418-419,189-195",
     "shows": "Snackbar \"Uma atualização acabou de ser baixada.\" com RESTART",
     "hides": ""
    },
    {
     "id": "saasRedirecionaAdfs",
     "label": "Whitelist SaaS → ADFS",
     "when": "LoginActivity.java:683-691",
     "shows": "Modo ADFS",
     "hides": "Campos de login"
    },
    {
     "id": "escolherBandeira",
     "label": "Escolher bandeira",
     "when": "chooseFlagLD — LoginActivity.java:430-443",
     "shows": "Abre ChangeFlagActivity (transição ancorada no botão Entrar)",
     "hides": ""
    }
   ]
  },
  {
   "id": "ambiente",
   "title": "Ambiente de acesso",
   "group": "Acesso",
   "kind": "dialog",
   "cls": "v2/pricefy/ui/activities/login/SelectServerDialogFragment",
   "layout": "dialog_select_server",
   "from": [
    "login",
    "problemasAcesso"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "DialogFragment com aparência de bottom sheet",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo Ambiente de acesso",
     "when": "aberto por LoginActivity.openServerSelectScreen — LoginActivity.java:596-597 (e pelo diálogo de sugestão, LoginActivity.java:620-621); layout montado em SelectServerDialogFragment.java:56-66",
     "shows": "Diálogo com título \"Ambiente de acesso\", botão fechar (X), textos \"O que é ambiente de acesso?\" e \"Como obter essa informação?\" com descrições, campo do ambiente preenchido com o host atual e botão \"Confirmar\"; teclado aberto e foco no campo",
     "hides": ""
    },
    {
     "id": "botaoDesabilitado",
     "label": "Confirmar desabilitado",
     "when": "campo vazio (inicial ou ao digitar) — SelectServerDialogFragment.java:67 e :77-79",
     "shows": "Botão \"Confirmar\" desabilitado; erro do campo limpo",
     "hides": ""
    },
    {
     "id": "erroAmbienteInvalido",
     "label": "Ambiente inválido",
     "when": "SelectServerProvider.isValidServer == false — SelectServerDialogFragment.java:95-106",
     "shows": "Erro vermelho \"Ambiente inválido\" sob o campo",
     "hides": ""
    },
    {
     "id": "ambienteValido",
     "label": "Ambiente válido",
     "when": "isValidServer == true — SelectServerDialogFragment.java:97-102",
     "shows": "Diálogo fecha; Login zera tentativas e reavalia ADFS (LoginActivity.java:600-607)",
     "hides": "Diálogo"
    }
   ]
  },
  {
   "id": "problemasAcesso",
   "title": "Problemas ao acessar?",
   "group": "Acesso",
   "kind": "dialog",
   "cls": "v2/pricefy/ui/activities/login/LoginActivity",
   "layout": "(PopupDialog dentro da LoginActivity)",
   "from": [
    "login"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "aparece após 5 falhas de login; opção \"Trocar ambiente\"",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "ambienteAntigo",
   "title": "Escolha de ambiente (activity)",
   "group": "Acesso",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/login/SelectServerActivity",
   "layout": "activity_server",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "note": "@Deprecated; declarada no Manifest; substituída pelo diálogo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — SelectServerActivity.java:27-30 (classe @Deprecated, não é aberta por nenhuma tela; o Login do v2 usa SelectServerDialogFragment)",
     "shows": "Logo, campo de código do ambiente preenchido com o host atual, botão \"Confirmar\" (sem toolbar)",
     "hides": "Toolbar/seta voltar do v1"
    },
    {
     "id": "botaoDesabilitado",
     "label": "Confirmar desabilitado",
     "when": "campo vazio — SelectServerActivity.java:47-52",
     "shows": "Botão \"Confirmar\" desabilitado",
     "hides": ""
    },
    {
     "id": "erroCodigoInvalido",
     "label": "Código inválido",
     "when": "isValidServer == false — SelectServerActivity.java:60-66",
     "shows": "Erro vermelho \"Código inválido\" no campo",
     "hides": ""
    }
   ]
  },
  {
   "id": "bandeira",
   "title": "Selecione a bandeira",
   "group": "Acesso",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/login/ChangeFlagActivity",
   "layout": "change_flag_activity",
   "from": [
    "login",
    "perfil"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar bandeira",
     "when": "padrão — v2/pricefy/ui/activities/login/ChangeFlagActivity.java:206-236",
     "shows": "Título \"Selecione a bandeira\", RadioButtons inflados por bandeira (primeiro marcado), botão \"Entrar\" (sem toolbar)",
     "hides": "Toolbar do v1"
    },
    {
     "id": "toastErroLogin",
     "label": "Erro ao continuar login",
     "when": "errorType != -1 — ChangeFlagActivity.java:117-123",
     "shows": "Toast \"Ops:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "semPermissaoApp",
     "label": "Sem permissão",
     "when": "errorType -1 — ChangeFlagActivity.java:121",
     "shows": "Nenhuma mensagem",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Erro do ViewModel",
     "when": "singleErrorLD — ChangeFlagActivity.java:94-105",
     "shows": "PopupDialog \"Oops!\" com a mensagem",
     "hides": ""
    },
    {
     "id": "logado",
     "label": "Login concluído",
     "when": "isLogged == true — ChangeFlagActivity.java:127-139",
     "shows": "Abre MenuActivity a partir do botão Entrar",
     "hides": ""
    }
   ]
  },
  {
   "id": "menu",
   "title": "Início (barra inferior)",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/MenuActivity",
   "layout": "activity_menu",
   "from": [
    "splash",
    "login",
    "bandeira"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "toolbar \"Pricefy\"; Atividades + 3 primeiras opções permitidas + Mais",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão, após MenuFragmentsRepository.loadUserFeatures() — MenuActivityViewModel.kt:28-32, MenuActivity.kt:62-68",
     "shows": "Toolbar com título 'Pricefy' (activity_menu.xml:22), botão de perfil (profile_button), container de fragmento e bottom bar (nav_view) montada em código: 'Atividades' (sempre a 1ª, abre UserActivities) + as 3 primeiras abas liberadas (MAX_VISIBLE_ITEMS_ON_NAV_BAR=3, MenuFragmentsRepository.kt:54,64-67) + 'Mais' (MenuActivityViewModel.kt:44-61). Aba inicial selecionada: índice 0 = Atividades (NavBarManager.kt:52-53)",
     "hides": ""
    },
    {
     "id": "semAbas",
     "label": "Antes de carregar as features",
     "when": "lista de features vazia → navigationItems = emptyList() — MenuActivityViewModel.kt:63; estado inicial do stateIn — MenuActivityViewModel.kt:66",
     "shows": "Toolbar e área de conteúdo vazias",
     "hides": "Toda a bottom bar (menu limpo) — na prática dura pouco, pois 'Ajuda' é sempre adicionada (MenuFragmentsRepository.kt:195-202)"
    },
    {
     "id": "abaCartazes",
     "label": "Aba Cartazes",
     "when": "feature MN-APP-CARTAZ_AVULSO — MenuFragmentsRepository.kt:42,92-99",
     "shows": "Item 'Cartazes' (ic_poster_separate) → PosterHomeFragment",
     "hides": ""
    },
    {
     "id": "abaFitas",
     "label": "Aba Fitas",
     "when": "feature MN-APP-FITAS — MenuFragmentsRepository.kt:43,100-107",
     "shows": "Item 'Fitas' (ribbon) → FitasHomeFragment",
     "hides": ""
    },
    {
     "id": "abaEtiquetas",
     "label": "Aba Etiquetas",
     "when": "qualquer uma: MN-APP-ETQ-AVULSA, AC-APP-PERMITE-CONFERENCIA-ETIQUETA, AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE, MN-APP-AUDITORIA, MN-APP-AUDITORIA-BLUETOOTH, MN-APP-ETIQUETA-AVULSA-BLUETOOTH — MenuFragmentsRepository.kt:108-120",
     "shows": "Item 'Etiquetas' (ic_local_offer) → TagsHomeFragment",
     "hides": ""
    },
    {
     "id": "abaEtiquetasEletronicas",
     "label": "Aba Etiq. Eletrônicas",
     "when": "MN-APP-ASSOCIA-ESL ou MN-APP-NOVO-ASSOCIA-ESL — MenuFragmentsRepository.kt:121-128",
     "shows": "Item 'Etiq. Eletrônicas' (ic_phone) → ElectronicTagsFragment",
     "hides": ""
    },
    {
     "id": "abaHistorico",
     "label": "Aba Histórico",
     "when": "AC-APP-PERMITE-HISTORICO — MenuFragmentsRepository.kt:129-136",
     "shows": "Item 'Histórico' (clock_rotate_left_regular) → PrintHistoryMainFragment",
     "hides": ""
    },
    {
     "id": "abaPratos",
     "label": "Aba Pratos",
     "when": "MN-APP-ASSOCIA-PRATO — MenuFragmentsRepository.kt:137-144",
     "shows": "Item 'Pratos' (pot_food_regular) → AssociatePlatesFragment",
     "hides": ""
    },
    {
     "id": "abaRebaixas",
     "label": "Aba Rebaixas",
     "when": "MN-APP-SOLICITACAO-REBAIXA — MenuFragmentsRepository.kt:145-152",
     "shows": "Item 'Rebaixas' (arrow_down_from_arc_regular) → RequestDemoteFragment",
     "hides": ""
    },
    {
     "id": "abaComunicados",
     "label": "Aba Comunicados",
     "when": "MN-SINALIZACAO-COMUNICADOS-ANGULAR E AC-APP-PERMITE-DOWNLOAD — MenuFragmentsRepository.kt:153-160",
     "shows": "Item 'Comunicados' (ic_communication) → CommunicationFragment",
     "hides": ""
    },
    {
     "id": "abaFacing",
     "label": "Aba Facing",
     "when": "MN-APP-FACING — MenuFragmentsRepository.kt:161-168",
     "shows": "Item 'Facing' (bars_staggered_duotone_regular) → FacingFragment",
     "hides": ""
    },
    {
     "id": "abaProdutos",
     "label": "Aba Produtos",
     "when": "MN-APP-CONSULTA-PRECO-PROMOCAO — MenuFragmentsRepository.kt:169-176",
     "shows": "Item 'Produtos' (bottle_water_regular) → ProductConsultationListFragment",
     "hides": ""
    },
    {
     "id": "abaAjuda",
     "label": "Aba Ajuda",
     "when": "sempre (addIf(true)) — MenuFragmentsRepository.kt:195-202",
     "shows": "Item 'Ajuda' (circle_question) → FAQHomeFragment",
     "hides": ""
    },
    {
     "id": "abasComentadas",
     "label": "Abas desativadas no código",
     "when": "blocos comentados — MenuFragmentsRepository.kt:177-184 (Auditoria/MN-APP-AUDITORIA → ChooseAuditTypeFragment), 185-194 (Conectividade/MN-APP-AUDITORIA-BLUETOOTH|MN-APP-ETIQUETA-AVULSA-BLUETOOTH → MobilePrintersConnectActivity), 204-212 (Test1..11 → TestActivity)",
     "shows": "Nada (não aparecem)",
     "hides": "Auditoria, Conectividade, itens de teste"
    },
    {
     "id": "ordemEOverflow",
     "label": "Ordem e transbordo para o Mais",
     "when": "ordem fixa de inserção Cartazes→Fitas→Etiquetas→Etiq. Eletrônicas→Histórico→Pratos→Rebaixas→Comunicados→Facing→Produtos→Ajuda — MenuFragmentsRepository.kt:92-202; take(3) — MenuFragmentsRepository.kt:66",
     "shows": "Só as 3 primeiras liberadas ficam na barra; TODAS (inclusive as 3 da barra, sem 'Atividades') aparecem no sheet 'Mais' (MoreOptionsViewModel.kt:26-29). Escolher no 'Mais' um item fora da barra abre o fragmento sem selecionar nenhum item da barra (NavbarAndFragmentManager.kt:56-62)",
     "hides": "Abas da 4ª em diante na bottom bar"
    },
    {
     "id": "sheetMais",
     "label": "Bottom sheet Mais",
     "when": "clique no item 'Mais' (onClick) → openMoreOptions — MenuActivityViewModel.kt:38-40,55-61; MenuActivity.kt:78-80; a seleção volta para a aba anterior (NavbarAndFragmentManager.kt:25-30)",
     "shows": "MoreOptionsBottomSheetV2",
     "hides": ""
    },
    {
     "id": "subtituloLoja",
     "label": "Subtítulo da loja",
     "when": "nome persistido em SharedPreferences (selected_store_name_<userId>) ou ObserverStore.currentStore.nome — MenuActivity.kt:144-168; atualiza em notifyStoreChanged — MenuActivity.kt:92-94",
     "shows": "Subtítulo 'Acesso: <loja>' (menu_store_access_prefix)",
     "hides": "Subtítulo some (null) se não há usuário ou nome de loja vazio — MenuActivity.kt:145-148,161-164"
    },
    {
     "id": "lojaUnica",
     "label": "Loja única",
     "when": "DashboardStoresSingleton.content.size == 1 — MenuActivity.kt:49-51",
     "shows": "Loja definida automaticamente",
     "hides": ""
    },
    {
     "id": "dialogSelecionarLoja",
     "label": "Diálogo de lojas após login",
     "when": "extra 'afterLogin'=true, sem savedInstanceState e mais de 1 loja — MenuActivity.kt:170-181",
     "shows": "StoresDialog (lista de lojas com filtro)",
     "hides": ""
    },
    {
     "id": "acoesTopbar",
     "label": "Ações da toolbar por fragmento",
     "when": "fragmento ativo expõe TopbarAction (collectVisibleTopbarActions) — MenuActivity.kt:100-138; FragmentManager.kt:122-124",
     "shows": "ImageButtons 48dp inseridos na toolbar após o botão de perfil, com ícone/contentDescription de cada ação",
     "hides": "Ações do fragmento anterior são removidas (tag fragment_topbar_action)"
    }
   ]
  },
  {
   "id": "mais",
   "title": "Mais (outras opções)",
   "group": "Início",
   "kind": "sheet",
   "cls": "v2/pricefy/ui/components/moreOptions/MoreOptionsBottomSheetV2",
   "layout": "more_options_bottomsheet_v2 (item_more_options_v2)",
   "from": [
    "menu"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — MoreOptionsBottomSheetV2.kt:41-86",
     "shows": "Lista vertical montada por addView (optionsContainer): um card por aba liberada (MenuFragmentsRepository.getItems(), ordem de inserção, inclui as que já estão na bottom bar e 'Ajuda'; não inclui 'Atividades' nem 'Mais'), com título e ícone, sem descrição; divisórias neutral_200 com recuo entre itens; cantos arredondados só no primeiro (topo) e no último (base); fundo neutral_100",
     "hides": "Botão de ação do BaseModalBottomSheet (setActionButtonVisible(false) — linha 42)"
    },
    {
     "id": "umItem",
     "label": "Apenas um item",
     "when": "items.size == 1 (só 'Ajuda') — MoreOptionsBottomSheetV2.kt:74-79",
     "shows": "Um card com os 4 cantos arredondados, sem divisórias",
     "hides": ""
    },
    {
     "id": "cliqueItem",
     "label": "Clique em item",
     "when": "MoreOptionsViewModel.userWantsToOpen — MoreOptionsViewModel.kt:32-44",
     "shows": "Fecha o sheet e abre o fragmento da aba no MenuActivity (requestOpen) ou executa onClick",
     "hides": ""
    }
   ]
  },
  {
   "id": "maisGrade",
   "title": "Mais (grade paginada, antigo)",
   "group": "Início",
   "kind": "sheet",
   "cls": "v2/pricefy/ui/components/moreOptions/MoreOptionsBottomSheet",
   "layout": "more_options_bottomsheet + fragment_grid_page",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (código morto)",
     "when": "padrão — MoreOptionsBottomSheet.kt:22-70; nenhuma referência instancia a classe",
     "shows": "ViewPager2 com páginas em grade (GridPageFragment), colunas calculadas pela largura (máx. 4, mín. 70dp por item — linhas 41-46,77-95), spans² itens por página, indicador de pontos (dotsIndicator)",
     "hides": "Botão de ação do sheet (linha 23)"
    }
   ]
  },
  {
   "id": "perfil",
   "title": "Perfil",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/ProfileActivity",
   "layout": "activity_profile",
   "from": [
    "menu"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ProfileActivity.kt:39-64",
     "shows": "Topbar 'Perfil' (profile_title); nome e e-mail do usuário (UserSingleton) — ProfileActivity.kt:77-78; card Loja com valor e botão 'Trocar'; card Bandeira com nome do cliente (cliente.nome, ProfileActivity.kt:120-123); botão 'Sair da conta'",
     "hides": "Botão 'Trocar' da bandeira (GONE por padrão — ProfileActivity.kt:158)"
    },
    {
     "id": "semUsuario",
     "label": "Sem usuário em memória",
     "when": "UserSingleton.content == null — ProfileActivity.kt:51-57",
     "shows": "Redireciona para SplashActivity (NEW_TASK|CLEAR_TASK) e fecha",
     "hides": "Tela inteira"
    },
    {
     "id": "logoCliente",
     "label": "Logo do cliente",
     "when": "cliente.logo não vazio — ProfileActivity.kt:79-119",
     "shows": "Avatar carregado via Glide com placeholder circular girando; em erro mostra no_image; ao carregar remove o tint",
     "hides": "Ícone padrão tingido (se não houver logo permanece o do layout)"
    },
    {
     "id": "lojaUnica",
     "label": "Loja única",
     "when": "DashboardStoresSingleton.content.size == 1 — ProfileActivity.kt:131-135",
     "shows": "Nome da loja",
     "hides": "Botão 'Trocar' da loja (profile_store_change GONE)"
    },
    {
     "id": "nomeLoja",
     "label": "Nome da loja",
     "when": "nome persistido/ObserverStore não vazio — ProfileActivity.kt:140-155",
     "shows": "profile_store_value com o nome real",
     "hides": "Se vazio, fica o texto de layout 'Nome da loja 01'"
    },
    {
     "id": "variasBandeiras",
     "label": "Usuário com várias bandeiras",
     "when": "checkFlagsExistence → userNeedsToChooseBetweenFlags — ProfileActivity.kt:163-168",
     "shows": "Botão 'Trocar' da bandeira (VISIBLE); clique abre ChangeFlagActivity com extra chooseFlagsIntent — ProfileActivity.kt:177-191",
     "hides": ""
    },
    {
     "id": "dialogTrocarLoja",
     "label": "Diálogo trocar loja",
     "when": "clique em profile_store_change — ProfileActivity.kt:127-129",
     "shows": "StoresDialog",
     "hides": ""
    },
    {
     "id": "logout",
     "label": "Sair",
     "when": "clique em profile_logout_button — ProfileActivity.kt:202-206",
     "shows": "Limpa sessão e vai para LoginActivity (SessionManager.java:163-169)",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividades",
   "title": "Atividades",
   "group": "Início",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/userActivities/UserActivities",
   "layout": "fragment_user_activities",
   "from": [
    "menu"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "abas Pendentes/Concluídas",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — UserActivities.kt:27-41",
     "shows": "TabLayout com 'Pendentes' e 'Concluídas' + ViewPager2 (swipe desabilitado, troca só pelas abas — linha 32) com um UserActivitiesListFragment por aba",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadesLista",
   "title": "Atividades · lista (Pendentes/Concluídas)",
   "group": "Início",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/userActivities/UserActivitiesListFragment",
   "layout": "fragment_user_activities_list",
   "from": [
    "atividades"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista",
     "when": "isLoading=false e rows não vazia — UserActivitiesListFragment.kt:76,93-98",
     "shows": "RecyclerView com 2 viewTypes (UserActivitiesSectionAdapter.kt:20-37,111-112): 1=cabeçalho de dia 'dd/MM' (item_user_activity_day_header); 2=card de atividade com ícone por tipo (comunicado=ic_communication, remoção=trash_bin, lote=ic_print — UserActivitiesViewModel.kt:205-213), título ('Comunicado - <nome>', 'Remover - HH:mm', 'Etiquetas - HH:mm', 'Cartazes - HH:mm' — UserActivitiesViewModel.kt:156-167), data dd/MM com ícone de relógio, status, rótulo 'Progresso' e barra progresso valor/total. Dados reais da API (ActivitiesRepository, últimos 5 dias, loja atual), dias e itens em ordem decrescente",
     "hides": "loadingContainer, blankSlateContainer"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "uiState.isLoading — UserActivitiesListFragment.kt:73-74,87-91; UserActivitiesViewModel.kt:43-47",
     "shows": "loadingContainer",
     "hides": "recyclerView, blankSlateContainer"
    },
    {
     "id": "vazioPendentes",
     "label": "Sem pendentes",
     "when": "aba PENDING e rows vazia — UserActivitiesListFragment.kt:93-103",
     "shows": "blankSlateContainer com '!' + 'Nenhuma atividade' + 'Você não possui atividades pendentes'",
     "hides": "recyclerView, loadingContainer"
    },
    {
     "id": "vazioConcluidas",
     "label": "Sem concluídas",
     "when": "aba COMPLETED e rows vazia — UserActivitiesListFragment.kt:93-103",
     "shows": "blankSlateContainer com 'Nenhuma atividade' + 'Você não possui atividades concluídas'",
     "hides": "recyclerView, loadingContainer"
    },
    {
     "id": "erro",
     "label": "Erro de carga",
     "when": "exceção (ex. 'Loja atual indisponivel' sem loja — UserActivitiesViewModel.kt:70-71; erro de rede) → errorMessage e rows vazia — UserActivitiesViewModel.kt:59-64; showError é no-op (Toast comentado) — UserActivitiesListFragment.kt:107-110",
     "shows": "Mesmo estado vazio ('Nenhuma atividade'); nenhuma mensagem de erro",
     "hides": "recyclerView"
    },
    {
     "id": "statusCard",
     "label": "Status do card",
     "when": "VM gera 'iniciada' (0<progresso<1) / 'concluída' (>=1) / null (0) em minúsculas — UserActivitiesViewModel.kt:186-192; adapter só reconhece 'Finalizada'/'Concluída' com maiúscula — UserActivitiesSectionAdapter.kt:76-85,95-107",
     "shows": "Texto de status 'iniciada'/'concluída' (minúsculo) ou vazio; cor sempre neutral_700 (o verde backgroundGreen nunca é aplicado com dados reais — divergência)",
     "hides": ""
    },
    {
     "id": "cliqueCard",
     "label": "Clique no card",
     "when": "tipo da atividade — UserActivitiesListFragment.kt:122-141",
     "shows": "COMUNICADO→CommunicationDetailsActivity; LOTE_CARTAZ/LOTE_ETIQUETA→PrintLotDetailsActivity; REMOCAO_CARTAZ/REMOCAO_ETIQUETA→RemovalDetailsActivity; ao voltar com extra_activity_changed=true recarrega a lista",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadeLote",
   "title": "Detalhes (lote de cartaz/etiqueta)",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/userActivities/PrintLotDetailsActivity",
   "layout": "activity_print_lot_details",
   "from": [
    "atividadesLista"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (lote de cartaz pendente)",
     "when": "tipo LOTE_CARTAZ, progresso 0 — PrintLotDetailsActivity.kt:63,90-118,128-150",
     "shows": "Topbar 'Detalhes'; card de progresso (título, data, status 'Pendente', 'Progresso' valor/total, ícone, descrição 'Esta atividade consiste em imprimir as sinalizacoes listadas...'); seção 'Lote(s)' com RecyclerView de 2 viewTypes (PrintLotDetailsAdapters.kt:30-46): 1=lote (título, data, quantidade, 'Baixado <data>'), 2=linha de total '<N> cartazes'; seção 'Passo a passo' com 4 passos fixos (linhas 46-51); botão 'Iniciar'",
     "hides": "infoSection (Informações)"
    },
    {
     "id": "emAndamento",
     "label": "Iniciada",
     "when": "0 < progresso < 1 — PrintLotDetailsActivity.kt:98-104,137",
     "shows": "Status 'Iniciada'; botão 'Continuar'",
     "hides": ""
    },
    {
     "id": "concluida",
     "label": "Concluída",
     "when": "progresso >= 1 — PrintLotDetailsActivity.kt:98-108,138-139,149-150",
     "shows": "Status 'Concluída' em verde; seção 'Informações' (textos fixos do layout 'Concluída' / '05/02/26 - 9:30' — activity_print_lot_details.xml:144,153, não preenchidos por código); botão (cartaz) desabilitado alpha 0.5",
     "hides": "Seção 'Passo a passo'"
    },
    {
     "id": "loteEtiqueta",
     "label": "Lote de etiqueta",
     "when": "type == LOTE_ETIQUETA — PrintLotDetailsActivity.kt:132-134,251-252,266-275",
     "shows": "Em cada lote, botão próprio: 'Download' se jaFoiImpresso ou sem formato de impressora na premissa da loja, senão 'ENVIAR PARA IMPRESSÃO'; clique abre PrintTagsLotActivity (linhas 297-318)",
     "hides": "Botão principal Iniciar/Continuar (GONE)"
    },
    {
     "id": "semLotes",
     "label": "Sem lotes",
     "when": "activityItem.lotesCartazEtiqueta vazio — PrintLotDetailsActivity.kt:238-243; PrintLotDetailsAdapters.kt:34",
     "shows": "Só a linha de total '0 cartazes'",
     "hides": "Linhas de lote"
    },
    {
     "id": "toastSemLoja",
     "label": "Toast sem loja",
     "when": "getCurrentStoreId == null ao Iniciar — PrintLotDetailsActivity.kt:166-170",
     "shows": "Toast 'Loja atual indisponivel'",
     "hides": ""
    },
    {
     "id": "toastSemLote",
     "label": "Toast sem lote",
     "when": "lista de ids de lote vazia ao Iniciar — PrintLotDetailsActivity.kt:178-181",
     "shows": "Toast 'Nenhum lote disponivel'",
     "hides": ""
    },
    {
     "id": "progressoAtualizado",
     "label": "Progresso atualizado",
     "when": "onResume → getActivityByTag com quantidades diferentes — PrintLotDetailsActivity.kt:75-78,153-163; PrintLotDetailsViewModel.kt:15-38",
     "shows": "Re-renderiza cabeçalho, lotes e ações; marca resultado extra_activity_changed",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Fluxo finalizado",
     "when": "retorno RESULT_OK com extra_flow_status='FLUXO_FINALIZADO' de ListPostersLotActivity/PrintTagsLotActivity — PrintLotDetailsActivity.kt:193-198,311-316,320-322",
     "shows": "Abre UserActivityCompletedActivity com lembrete e fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadeComunicado",
   "title": "Detalhes (comunicado)",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/userActivities/CommunicationDetailsActivity",
   "layout": "activity_print_lot_details",
   "from": [
    "atividadesLista"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão (reusa activity_print_lot_details) — CommunicationDetailsActivity.kt:48-72,85-88",
     "shows": "Topbar 'Detalhes'; card de progresso com status Pendente/Iniciada/Concluída e descrição 'Esta atividade consiste em imprimir os comunicados listados...'; 'Passo a passo' com 4 passos de comunicados; botão 'Iniciar' (ou 'Continuar' se progresso>0 — linhas 124-128)",
     "hides": "Seção 'Lote(s)' (lotsSectionLabel/lotsSectionCard GONE — linhas 85-88); infoSection"
    },
    {
     "id": "carregandoComunicados",
     "label": "Comunicados carregando/não encontrado",
     "when": "!communicationsLoaded ou comunicado da atividade não achado na lista — CommunicationDetailsActivity.kt:135-142",
     "shows": "Botão desabilitado com alpha 0.5",
     "hides": ""
    },
    {
     "id": "concluida",
     "label": "Concluída",
     "when": "progresso >= 1 — CommunicationDetailsActivity.kt:98-109,137-146",
     "shows": "Status 'Concluída' verde; seção 'Informações'; botão desabilitado",
     "hides": "'Passo a passo'"
    },
    {
     "id": "toasts",
     "label": "Toasts",
     "when": "clique sem comunicado — CommunicationDetailsActivity.kt:162-173; sem loja atual — :188-193; erro da API (singleErrorLD) — :183-185",
     "shows": "'Carregando comunicados' / 'Comunicado não encontrado' / 'Loja atual indisponivel' / mensagem de erro",
     "hides": ""
    },
    {
     "id": "abrirComunicado",
     "label": "Abrir comunicado",
     "when": "clique com comunicado encontrado — CommunicationDetailsActivity.kt:229-244",
     "shows": "CommunicationDetailActivity (legado) com singleButtonRequest=0; se voltar com onDownloadedOrPrinted=1 abre UserActivityCompletedActivity e fecha (linhas 239-255)",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadeRemocao",
   "title": "Remover sinalizações",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/userActivities/RemovalDetailsActivity",
   "layout": "activity_removal_details",
   "from": [
    "atividadesLista"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão, após carga — RemovalDetailsActivity.kt:44-58,120-157",
     "shows": "Topbar 'Remover'; reminderCard 'Instrucoes' / 'Retire todas as sinalizacoes que trocarao de precos...' (linhas 113-118); resumo 'Total' N, 'Faltam N cartazes|etiquetas' e barra de progresso; lista montada por addView: cabeçalho por departamento (negrito, recuo 12dp por nível de subdepartamento) + SelectableProductCard por produto (título, código, EAN, checkbox) — linhas 128-196; botão 'Salvar progresso'",
     "hides": "departmentsLoadingProgressBar"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "uiState.isLoading (load ou finalizar) — RemovalDetailsActivity.kt:66-69; RemovalDetailsViewModel.kt:51-56,126-133",
     "shows": "departmentsLoadingProgressBar",
     "hides": "departmentsContainer; botão finalizar desabilitado"
    },
    {
     "id": "etiqueta",
     "label": "Remoção de etiqueta",
     "when": "type == REMOCAO_ETIQUETA — RemovalDetailsActivity.kt:256-260",
     "shows": "Textos 'Falta 1 etiqueta' / 'Faltam N etiquetas'",
     "hides": ""
    },
    {
     "id": "itemMarcado",
     "label": "Item marcado",
     "when": "checkbox do card — RemovalDetailsActivity.kt:189-194",
     "shows": "Card inativo (setActive(false)), contadores atualizados",
     "hides": ""
    },
    {
     "id": "todosMarcados",
     "label": "Todos marcados",
     "when": "total>0 e removidos==total — RemovalDetailsActivity.kt:203,208,222-224",
     "shows": "'Todas as sinalizacoes foram marcadas.'; botão 'Finalizar'",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Sem itens",
     "when": "sem lotes, API sem itens ou premissa sem departamentos/sem correspondência → departmentGroups vazio — RemovalDetailsViewModel.kt:69-71,170-174,199-201",
     "shows": "Total 0, 'Nenhum item restante', barra 0, botão 'Salvar progresso'",
     "hides": "Nenhum departamento/produto (container vazio)"
    },
    {
     "id": "erroToast",
     "label": "Erro",
     "when": "errorMessage (ex. 'Loja atual indisponivel', 'Nao foi possivel carregar os lotes', 'Nao foi possivel concluir a remocao') — RemovalDetailsActivity.kt:74-77; RemovalDetailsViewModel.kt:60,90,156",
     "shows": "Toast com a mensagem",
     "hides": ""
    },
    {
     "id": "finalizadoCompleto",
     "label": "Finalizado com tudo marcado",
     "when": "informarCartazesRemovidos OK e todos true — RemovalDetailsViewModel.kt:143-151; RemovalDetailsActivity.kt:79-81,100-111",
     "shows": "Abre UserActivityCompletedActivity (sem lembrete) e fecha",
     "hides": ""
    },
    {
     "id": "progressoSalvo",
     "label": "Progresso salvo (parcial)",
     "when": "sucesso com algum item desmarcado ou mapa vazio — RemovalDetailsActivity.kt:82-85",
     "shows": "Fecha a tela e volta à lista",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadeConcluida",
   "title": "Atividade concluída!",
   "group": "Início",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/userActivities/UserActivityCompletedActivity",
   "layout": "activity_user_activity_completed",
   "from": [
    "atividadeLote",
    "atividadeComunicado",
    "atividadeRemocao"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — UserActivityCompletedActivity.kt:22-44",
     "shows": "Ícone e 'Atividade concluída!', card de detalhes: Tipo ('Impressão' p/ lotes, 'Comunicado', 'Remover'), Sinalização ('Cartaz', 'Etiqueta', 'Comunicado') e Horário (schedule ou '-') — linhas 35-37,57-79; botão 'Ir para atividades' (finishOk)",
     "hides": "reminderCard (GONE no layout)"
    },
    {
     "id": "comLembrete",
     "label": "Com lembrete",
     "when": "extra extra_reminder_text não vazio (só enviado por PrintLotDetailsActivity.kt:206-211) — UserActivityCompletedActivity.kt:46-55",
     "shows": "reminderCard 'Lembrete' / 'Não esqueça de retirar os cartazes da impressora'",
     "hides": ""
    },
    {
     "id": "semModelo",
     "label": "Sem extra do modelo",
     "when": "extra_activity_model ausente → defaultActivityModel (LOTE_CARTAZ) — UserActivityCompletedActivity.kt:28,94-107",
     "shows": "Tipo 'Impressão', Sinalização 'Cartaz', Horário '-'",
     "hides": ""
    }
   ]
  },
  {
   "id": "menuLegado",
   "title": "Menu lateral (DashboardActivity legada)",
   "group": "Início",
   "kind": "activity",
   "cls": "view/menus/dashboard/DashboardActivity",
   "layout": "activity_dashboard",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "declarada no Manifest; nenhum código do v2 abre",
   "states": [
    {
     "id": "conteudo",
     "label": "Dashboard com drawer (legado)",
     "when": "lógica da Activity idêntica ao v1 (linhas +1 a partir da 78); a tela não é aberta por nenhum código do v2 (só declarada no AndroidManifest.xml:291) — DashboardActivity.java:126-148",
     "shows": "Mesmos toolbar, cabeçalho, rodapé, \"Trocar loja\"/\"Trocar bandeira\", modos de toolbar e snackbar do v1",
     "hides": ""
    },
    {
     "id": "itensMenuPorPermissao",
     "label": "Itens de menu por permissão",
     "when": "mesmas regras do v1 — app/src/pricefy/java/br/com/overridables/DashboardNavController.kt:31-97 (e src/shelf idêntico ao v1)",
     "shows": "Mesmos 19 itens e mesmas permissões do v1",
     "hides": ""
    },
    {
     "id": "conteudoVazio",
     "label": "Sem fragmento inicial (flavor pricefy)",
     "when": "checkFragment com intent nulo/fragType não tratado tem openNewFragment comentado — DashboardNavController.kt (pricefy):196-203,279-285",
     "shows": "Área de conteúdo vazia",
     "hides": "DashboardListFragment"
    },
    {
     "id": "itensSemAcao",
     "label": "Itens que não fazem nada (flavor pricefy)",
     "when": "cliques comentados — DashboardNavController.kt (pricefy):108-122,135-182,186-189",
     "shows": "Atividades, Etiquetas, Etiquetas térmicas, Facing, Cartazes avulsos, Fitas, Central de ajuda, Consulta, Histórico, Rebaixa, ESL, Pratos e Comunicados só marcam o item",
     "hides": ""
    },
    {
     "id": "auditoriasActivity",
     "label": "Auditorias como Activity",
     "when": "price_audit/price_audit_termic/poster_audit e fragType 3 — DashboardNavController.kt (pricefy):123-134,217-219",
     "shows": "Abre CommonAuditActivity / TermicAuditActivity / PosterAuditActivity",
     "hides": ""
    },
    {
     "id": "lojaSelecionadaReinicia",
     "label": "Troca de loja reinicia",
     "when": "StoresDialog.java (v2):111-121",
     "shows": "Após escolher loja abre MenuActivity limpando a pilha",
     "hides": "Dashboard"
    }
   ]
  },
  {
   "id": "etiquetas",
   "title": "Etiquetas",
   "group": "Etiquetas",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/tags/TagsHomeFragment",
   "layout": "fragment_tags_home_host + fragment_tags_home",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Etiquetas — home",
     "when": "padrão: TagsCapabilities.hasAdditionalHomeContent (auditoria, impressora portátil, etiqueta térmica ou auditoria térmica) — TagsHomeFragment.kt:32-40",
     "shows": "Hospeda TagsHomeComponentFragment no tagsHomeHost (item de menu \"Etiquetas\" do MenuActivity, visível com MN-loose-tag, AC-APP-PERMITE-CONFERENCIA-ETIQUETA, lotes, auditoria ou bluetooth — MenuFragmentsRepository.kt:108-120)",
     "hides": ""
    },
    {
     "id": "abrirDiretoImpressas",
     "label": "Abre direto nas etiquetas impressas",
     "when": "shouldOpenPrintedTagsDirectly = (pode ver avulsas OU lotes) E sem nenhum conteúdo adicional — TagsHomeFragment.kt:33-37 / TagsCapabilities.kt:20-21",
     "shows": "Hospeda PrintedTagsTabsComponentFragment com embeddedChrome=true e aba inicial = primeira disponível (Avulsas se houver, senão Lotes)",
     "hides": "home com cards"
    },
    {
     "id": "semAvulsas",
     "label": "Sem avulsas",
     "when": "!canViewLooseTags (nem haveMnLooseTagPermission nem haveAcAppPermiteConferenciaEtiqueta — TagsCapabilities.kt:39-40) — TagsHomeComponentFragment.kt:125 / :128",
     "shows": "",
     "hides": "card \"Avulsas\" e botão \"Nova etiqueta\""
    },
    {
     "id": "semLotes",
     "label": "Sem lotes",
     "when": "!haveLotLabelPermission() — TagsHomeComponentFragment.kt:126",
     "shows": "",
     "hides": "card \"Lotes\""
    },
    {
     "id": "semAuditoria",
     "label": "Sem auditoria",
     "when": "!haveMnAuditPermission() — TagsHomeComponentFragment.kt:127",
     "shows": "",
     "hides": "card \"Auditoria de etiquetas\""
    },
    {
     "id": "semImpressoraPortatil",
     "label": "Sem bluetooth",
     "when": "!(haveMnAppAuditoriaBlueetooth || haveMnAppEtiquetaAvulsaBluetooth) — TagsHomeComponentFragment.kt:130 / :134",
     "shows": "",
     "hides": "card \"Impressora portátil\" e título \"Térmica\""
    },
    {
     "id": "semEtiquetaTermica",
     "label": "Sem etiqueta térmica",
     "when": "!haveMnAppEtiquetaAvulsaBluetooth — TagsHomeComponentFragment.kt:131",
     "shows": "",
     "hides": "card \"Criar etiqueta térmica\""
    },
    {
     "id": "semAuditoriaTermica",
     "label": "Sem auditoria térmica",
     "when": "!haveMnAppAuditoriaBlueetooth — TagsHomeComponentFragment.kt:132",
     "shows": "",
     "hides": "card \"Auditoria de etiquetas térmica\""
    },
    {
     "id": "semCardsTermicos",
     "label": "Sem nenhum card térmico",
     "when": "!canCreateThermalTag && !canAuditThermalTags — TagsHomeComponentFragment.kt:135-137",
     "shows": "",
     "hides": "grupo thermalCardsGroup"
    },
    {
     "id": "contadores",
     "label": "Contadores carregados",
     "when": "canViewLooseTags / canViewLots — TagsHomeComponentFragment.kt:90-114 / :116-122",
     "shows": "Valor do card \"Avulsas\" = nº de etiquetas locais (após apagar antigas); valor de \"Lotes\" = lotes da loja que não estão em impressão (0 sem loja)",
     "hides": ""
    },
    {
     "id": "navegacao",
     "label": "Destinos",
     "when": "TagsHomeComponentFragment.kt:55-88",
     "shows": "\"Nova etiqueta\" → NewTagActivity; \"Avulsas\" → PrintedTagsTabsActivity (aba Avulsas); \"Lotes\" → PrintedTagsTabsActivity (aba Lotes); \"Auditoria de etiquetas\" → CommonAuditActivity; \"Impressora portátil\" → MobilePrintersConnectActivity; \"Criar etiqueta térmica\" → TermicTagTypeActivity; \"Auditoria de etiquetas térmica\" → TermicAuditActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasAbas",
   "title": "Etiquetas (abas Avulsas/Lotes)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/tags/PrintedTagsTabsActivity",
   "layout": "activity_printed_tags_tabs_host + fragment_printed_tags_tabs_component",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "o componente de abas pode vir embutido direto na aba Etiquetas (TagsCapabilities)",
   "states": [
    {
     "id": "conteudo",
     "label": "Etiquetas (abas)",
     "when": "padrão — PrintedTagsTabsActivity.kt:15-51",
     "shows": "Top bar branca com título \"Etiquetas\" (:24) e ação ícone de impressora (contentDescription \"IMPRIMIR\") inicialmente oculta (:25-28); FAB \"Nova etiqueta\" inicialmente oculto (:29-32); hospeda PrintedTagsTabsComponentFragment com embeddedChrome=false e aba do extra extra_initial_tab",
     "hides": ""
    },
    {
     "id": "chromeAvulsas",
     "label": "Aba Avulsas",
     "when": "onPrintedTagsChromeChanged(showNewTag, showPrint) — PrintedTagsTabsActivity.kt:53-56",
     "shows": "FAB \"Nova etiqueta\" visível na aba Avulsas (com permissão); ação Imprimir visível só na aba Avulsas com etiquetas",
     "hides": "FAB e Imprimir na aba Lotes"
    },
    {
     "id": "abaUnica",
     "label": "Só uma aba",
     "when": "só canViewLooseTags ou só canViewLots — TagsCapabilities.kt:23-27",
     "shows": "TabLayout com uma única aba",
     "hides": ""
    },
    {
     "id": "semAbas",
     "label": "Sem abas",
     "when": "availablePrintedTabs vazio — PrintedTagsTabsComponentFragment.kt:72-77",
     "shows": "",
     "hides": "tabLayout e viewPager"
    },
    {
     "id": "chromeEmbutido",
     "label": "Botões embutidos",
     "when": "embeddedChrome=true (aberto direto pelo TagsHomeFragment) — PrintedTagsTabsComponentFragment.kt:60-62 / :109-112",
     "shows": "FAB \"Nova etiqueta\" (componentNewTagFab) e botão imprimir (componentPrintButton) do próprio fragmento, conforme a aba",
     "hides": ""
    },
    {
     "id": "chromeDoHost",
     "label": "Botões no host",
     "when": "embeddedChrome=false (PrintedTagsTabsActivity) — PrintedTagsTabsComponentFragment.kt:63-66",
     "shows": "Botões delegados à Activity",
     "hides": "componentNewTagFab e componentPrintButton"
    },
    {
     "id": "imprimirVisivel",
     "label": "Imprimir",
     "when": "aba Avulsas e LooseTagsListFragment com itens — PrintedTagsTabsComponentFragment.kt:104-114 / :149-152",
     "shows": "Botão imprimir visível; \"Nova etiqueta\" visível na aba Avulsas com canViewLooseTags",
     "hides": "ambos na aba Lotes"
    },
    {
     "id": "acaoImprimir",
     "label": "Ação imprimir",
     "when": "toque em imprimir (pede WRITE_EXTERNAL_STORAGE) — PrintedTagsTabsComponentFragment.kt:128-147",
     "shows": "Com haveAcPermiteAssistentImpressao → TagPrintAssist.downloadPremiseAndOpen; senão PrintTagsActivity (1 formato) ou FormatTagsGroupActivity (vários)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasAvulsas",
   "title": "Etiquetas · Avulsas",
   "group": "Etiquetas",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/tags/LooseTagsListFragment",
   "layout": "fragment_loose_tags_list",
   "from": [
    "etiquetasAbas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba \"Avulsas\" — lista de etiquetas",
     "when": "padrão: GenericDAO.etiquetas com itens — LooseTagsListFragment.kt:110-119",
     "shows": "layoutList com lstLooseTags (LooseTagsAdapter v2: card por etiqueta com botão de excluir visível em cada item — LooseTagsAdapter.java:80 — e divisória entre itens quando showItemSeparator=true e há próximo item, :93); callbacks.onLooseTagsAvailabilityChanged(true) faz o host exibir o botão Imprimir (LooseTagsListFragment.kt:119)",
     "hides": "layoutEmptyList; loadingContainer"
    },
    {
     "id": "carregando",
     "label": "Carregando premissa",
     "when": "onViewCreated: setLoadingVisible(true) — LooseTagsListFragment.kt:72 / :159-165; some ao receber a premissa (:79) ou erro (:92)",
     "shows": "loadingContainer (fundo neutral_100 com CircularProgressIndicator) cobrindo a aba — é o estado inicial do layout (visibility=\"visible\")",
     "hides": "layoutList; layoutEmptyList"
    },
    {
     "id": "vazio",
     "label": "Sem etiquetas avulsas",
     "when": "GenericDAO.etiquetas vazio — LooseTagsListFragment.kt:106-109",
     "shows": "layoutEmptyList centralizado com título e subtítulo — ATENÇÃO: o layout reaproveita as strings de lotes: \"Nenhum lote de etiquetas\" / \"Quando houver lotes pendentes, eles aparecerão aqui.\" (fragment_loose_tags_list.xml:58/69); ícone ic_print_empty existe mas está sempre GONE (xml:41)",
     "hides": "layoutList; botão Imprimir do host (onLooseTagsAvailabilityChanged(false), :109)"
    },
    {
     "id": "erroPremissa",
     "label": "Erro ao carregar premissa",
     "when": "SingleError — LooseTagsListFragment.kt:84-95; se errorType==0 (:85)",
     "shows": "Toast longo com a mensagem de erro (:93); se errorType==0 layoutEmptyList é substituído por fragment_empty_dashboard (\"Nenhuma atividade pendente\") (:86-90)",
     "hides": "loadingContainer; layoutList (errorType==0)"
    },
    {
     "id": "excluirItem",
     "label": "Excluir etiqueta",
     "when": "toque no botão excluir do card (callback do LooseTagsAdapter) — LooseTagsListFragment.kt:113-117",
     "shows": "Exclui imediatamente (sem diálogo de confirmação) e recarrega a lista; pode cair no estado vazio",
     "hides": ""
    },
    {
     "id": "abrirEtiqueta",
     "label": "Abrir etiqueta",
     "when": "toque no item — LooseTagsListFragment.kt:132-140",
     "shows": "Abre LooseTagActivity com extra tagID (transição compartilhada a partir do card)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasLotes",
   "title": "Etiquetas · Lotes",
   "group": "Etiquetas",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/tags/lots/PrintedTagsLotsFragment",
   "layout": "activity_printed_tags_lots",
   "from": [
    "etiquetasAbas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba Lotes — lista",
     "when": "padrão: lotes da loja não em impressão — PrintedTagsLotsFragment.kt:78-86",
     "shows": "lotsRecyclerView com cards PriceChangeHistoryCard: status \"Hoje\" (destaque secondary), \"Ontem\" ou data curta; período \"dd/MM a dd/MM\" ou \"Sem validade\"; título; \"<n> etiquetas\" (PrintedTagsLotsAdapter.kt:70-130); toque abre PrintTagsLotActivity (:99-117)",
     "hides": "blankSlateContainer; loadingContainer"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "estado inicial e isLoading sem lotes — PrintedTagsLotsFragment.kt:42-44 / :82-83",
     "shows": "loadingContainer com CircularProgressIndicator",
     "hides": "lista; vazio"
    },
    {
     "id": "vazio",
     "label": "Nenhum lote",
     "when": "sem lotes e não carregando (inclui sem permissão FEATURE_LOT_LABEL — PrintedTagsLotsViewModel.kt:42-48) — PrintedTagsLotsFragment.kt:85-86",
     "shows": "blankSlateContainer: \"Nenhum lote de etiquetas\" / \"Quando houver lotes pendentes, eles aparecerão aqui.\"",
     "hides": "lista"
    },
    {
     "id": "semLoja",
     "label": "Sem loja selecionada",
     "when": "getCurrentStoreId()==null — PrintedTagsLotsViewModel.kt:51-59",
     "shows": "Estado vazio + Toast \" Nenhuma loja selecionada.\"",
     "hides": ""
    },
    {
     "id": "erroRede",
     "label": "Erro ao carregar",
     "when": "exceção no repositório — PrintedTagsLotsViewModel.kt:71-79 / PrintedTagsLotsFragment.kt:88-91",
     "shows": "Toast longo com a mensagem ou \" Erro ao carregar os dados.\"; mantém lotes anteriores",
     "hides": ""
    }
   ]
  },
  {
   "id": "termicas",
   "title": "Etiqueta térmica (tipo)",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/tags/TermicTagTypeActivity",
   "layout": "TermicTagTypeContentView (activity_new_tag)",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Nova Etiqueta (térmica)",
     "when": "padrão — TermicTagTypeActivity.kt:16-24",
     "shows": "Top bar do BaseActivity com título \"Nova Etiqueta\" (:24) hospedando TermicTagTypeContentView (lista de tipos térmicos / vazio / tipo único — ver view/menus/termicTags/TermicTagTypeContentView)",
     "hides": ""
    },
    {
     "id": "fechar",
     "label": "Fechamento automático",
     "when": "onHostResume/onHostActivityResult da view chamam onRequestFinishOk — TermicTagTypeActivity.kt:17-21 / :28-36",
     "shows": "finishOk() ao voltar do leitor quando havia tipo único ou após concluir",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "card \"Criar etiqueta térmica\" de TagsHomeComponentFragment — TagsHomeComponentFragment.kt:75-78",
     "shows": "",
     "hides": ""
    },
    {
     "id": "filtroTermica",
     "label": "Somente tipos térmicos",
     "when": "impressoraTermica == false removidos — TermicTagTypeContentView.java:111-126 / :144-147",
     "shows": "",
     "hides": "tipos não térmicos"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia — TermicTagTypeContentView.java:128-130",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\" e \"Verifique com a administração do setor\" (sem botão \"IR PARA ATIVIDADES\")",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "size()==1 e callbacks != null — TermicTagTypeContentView.java:131-135",
     "shows": "Abre direto o leitor; a própria view fica vazia (lista e vazio ocultos) e o host fecha ao retornar (:66-70)",
     "hides": "lista e estado vazio"
    }
   ]
  },
  {
   "id": "auditoria",
   "title": "Auditoria de preços",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/audit/CommonAuditActivity",
   "layout": "fragment_price_audit",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: TAG, ou POSTER sem auditoria em andamento — BaseAuditActivity.java:88-111",
     "shows": "Activity própria (layout fragment_price_audit) com top bar do BaseActivity e título = getTopbarTitle() (:71); \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, \"Realizando carga de preços\" → \"Realizando carga de ofertas\" (:149), percentual; botão \"INICIAR AUDITORIA\" desabilitado/cinza (:78-79)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "itens > 0 — BaseAuditActivity.java:173-177 / :208-214",
     "shows": "Ícone de sucesso, \"Auditoria pronta para começar\", botão habilitado",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "itens == 0 — BaseAuditActivity.java:179-181 / :216-222",
     "shows": "\"Não há auditorias no momento\"",
     "hides": "progresso, \"Aguarde...\", percentual, mensagem"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (cartazes)",
     "when": "POSTER e checkAuditInProgress() — BaseAuditActivity.java:91-96",
     "shows": "\"Auditoria em andamento\" com \"Continuar auditoria\" e \"Iniciar nova auditoria\" (:256-265)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditActivity.java:187-193",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "obsSemRetorno",
     "label": "Sem tratamento de retorno",
     "when": "não há onActivityResult (o v1 tinha REQUEST_CODE_FINISH em BaseAuditFragment)",
     "shows": "Ao finalizar a auditoria, quem volta ao início são as telas seguintes (MenuActivity com fragType=1)",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "card \"Auditoria de etiquetas\" de TagsHomeComponentFragment (TagsHomeComponentFragment.kt:67-70, visível com haveMnAuditPermission); também DashboardNavController do flavor pricefy (inalcançável) e ChooseAuditTypeFragment (inalcançável)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTermica",
   "title": "Auditoria de preços térmica",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/audit/TermicAuditActivity",
   "layout": "fragment_price_audit",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: TAG, ou POSTER sem auditoria em andamento — BaseAuditActivity.java:88-111",
     "shows": "Activity própria (layout fragment_price_audit) com top bar do BaseActivity e título = getTopbarTitle() (:71); \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, \"Realizando carga de preços\" → \"Realizando carga de ofertas\" (:149), percentual; botão \"INICIAR AUDITORIA\" desabilitado/cinza (:78-79)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "itens > 0 — BaseAuditActivity.java:173-177 / :208-214",
     "shows": "Ícone de sucesso, \"Auditoria pronta para começar\", botão habilitado",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "itens == 0 — BaseAuditActivity.java:179-181 / :216-222",
     "shows": "\"Não há auditorias no momento\"",
     "hides": "progresso, \"Aguarde...\", percentual, mensagem"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (cartazes)",
     "when": "POSTER e checkAuditInProgress() — BaseAuditActivity.java:91-96",
     "shows": "\"Auditoria em andamento\" com \"Continuar auditoria\" e \"Iniciar nova auditoria\" (:256-265)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditActivity.java:187-193",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "obsSemRetorno",
     "label": "Sem tratamento de retorno",
     "when": "não há onActivityResult (o v1 tinha REQUEST_CODE_FINISH em BaseAuditFragment)",
     "shows": "Ao finalizar a auditoria, quem volta ao início são as telas seguintes (MenuActivity com fragType=1)",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "card \"Auditoria de etiquetas térmica\" de TagsHomeComponentFragment (TagsHomeComponentFragment.kt:79-82, visível com haveMnAppAuditoriaBlueetooth)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaCartazes",
   "title": "Auditoria de cartazes",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/audit/PosterAuditActivity",
   "layout": "fragment_price_audit",
   "from": [
    "cartazes"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: TAG, ou POSTER sem auditoria em andamento — BaseAuditActivity.java:88-111",
     "shows": "Activity própria (layout fragment_price_audit) com top bar do BaseActivity e título = getTopbarTitle() (:71); \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, \"Realizando carga de preços\" → \"Realizando carga de ofertas\" (:149), percentual; botão \"INICIAR AUDITORIA\" desabilitado/cinza (:78-79)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "itens > 0 — BaseAuditActivity.java:173-177 / :208-214",
     "shows": "Ícone de sucesso, \"Auditoria pronta para começar\", botão habilitado",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "itens == 0 — BaseAuditActivity.java:179-181 / :216-222",
     "shows": "\"Não há auditorias no momento\"",
     "hides": "progresso, \"Aguarde...\", percentual, mensagem"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (cartazes)",
     "when": "POSTER e checkAuditInProgress() — BaseAuditActivity.java:91-96",
     "shows": "\"Auditoria em andamento\" com \"Continuar auditoria\" e \"Iniciar nova auditoria\" (:256-265)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditActivity.java:187-193",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "obsSemRetorno",
     "label": "Sem tratamento de retorno",
     "when": "não há onActivityResult (o v1 tinha REQUEST_CODE_FINISH em BaseAuditFragment)",
     "shows": "Ao finalizar a auditoria, quem volta ao início são as telas seguintes (MenuActivity com fragType=1)",
     "hides": ""
    },
    {
     "id": "carregandoDinamicas",
     "label": "Baixando dinâmicas",
     "when": "premissa de cartazes/Dynamic ausente — PosterAuditActivity.java:34-55",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha nas dinâmicas",
     "when": "premiseFounded null/false — PosterAuditActivity.java:43-44",
     "shows": "Toast \"Nao foi possivel baixar as dinamicas\" (sem acentos no v2)",
     "hides": ""
    },
    {
     "id": "iniciar",
     "label": "Iniciar",
     "when": "PosterAuditActivity.java:61-72",
     "shows": "Abre PosterAuditMLKit; ao terminar abre MenuActivity (fragType=1) e fecha",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "PosterHomeComponentFragment.kt:78 (módulo Cartazes)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaEscolha",
   "title": "Escolha o tipo de auditoria",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/audit/ChooseAuditTypeFragment",
   "layout": "fragment_choose_audit_type",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "note": "item \"Auditoria\" comentado em MenuFragmentsRepository",
   "states": [
    {
     "id": "conteudo",
     "label": "Escolha do tipo de auditoria (obsoleto, inalcançável)",
     "when": "@Deprecated(\"Old\"); única instância em MenuFragmentsRepository.kt:177-184 está comentada",
     "shows": "Título via ToolbarTitleIntf = R.string.audit_common (:39); 3 opções: preço → CommonAuditActivity, preço térmica → TermicAuditActivity, cartaz → PosterAuditActivity (:44-52)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaLegado",
   "title": "Fragment legado CommonAuditFragment",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/CommonAuditFragment",
   "layout": "fragment_price_audit",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "substituído pelos wrappers features/audit/*Activity",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:103-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:193-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:199-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:106-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:210-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:94-99",
     "shows": "Relança MenuActivity com fragType=1 limpando a pilha",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTermicaLegado",
   "title": "Fragment legado TermicAuditFragment",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/TermicAuditFragment",
   "layout": "fragment_price_audit",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "substituído pelos wrappers features/audit/*Activity",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:103-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:193-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:199-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:106-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:210-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:94-99",
     "shows": "Relança MenuActivity com fragType=1 limpando a pilha",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaCartazesLegado",
   "title": "Fragment legado PosterAuditFragment",
   "group": "Auditoria",
   "kind": "fragment",
   "cls": "view/menus/priceAudit/fragments/PosterAuditFragment",
   "layout": "fragment_price_audit",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "substituído pelos wrappers features/audit/*Activity",
   "states": [
    {
     "id": "conteudo",
     "label": "Carga da auditoria (carregando)",
     "when": "padrão: tipoSinalizacao TAG, ou POSTER sem auditoria em andamento — BaseAuditFragment.java:103-128",
     "shows": "Título da toolbar do Dashboard = getTopbarTitle() da subclasse (:281-285); loadPremiseAuditContent: \"Iniciar auditoria\", \"Aguarde enquanto carregamos os produtos no seu dispositivo\", barra de progresso, mensagem \"Realizando carga de preços\" e depois \"Realizando carga de ofertas\" (:166), percentual \"0%..100%\"; botão \"INICIAR AUDITORIA\" desabilitado (fundo cinza — :81-82)",
     "hides": "continueAuditContent; ícone de sucesso"
    },
    {
     "id": "prontoParaAuditar",
     "label": "Auditoria pronta",
     "when": "total de itens (preços+ofertas) > 0 — BaseAuditFragment.java:193-196 / :260-269",
     "shows": "Ícone de sucesso (price_audit_success), texto \"Auditoria pronta para começar\", botão \"INICIAR AUDITORIA\" habilitado (toggle_button_primary)",
     "hides": "barra de progresso; mensagem de carga"
    },
    {
     "id": "semAuditoria",
     "label": "Não há auditorias",
     "when": "total de itens == 0 — BaseAuditFragment.java:199-201 / :271-279",
     "shows": "Título \"Não há auditorias no momento\"; botão continua desabilitado",
     "hides": "barra de progresso, \"Aguarde...\", percentual e mensagem de carga"
    },
    {
     "id": "auditoriaEmAndamento",
     "label": "Auditoria em andamento (somente cartazes)",
     "when": "tipoSinalizacao == POSTER e viewModel.checkAuditInProgress() — BaseAuditFragment.java:106-110",
     "shows": "continueAuditContent: ícone de alerta, \"Auditoria em andamento\", texto explicativo, botão \"Continuar auditoria\" e link \"Iniciar nova auditoria\" (este volta ao estado de carga — :321-330)",
     "hides": "loadPremiseAuditContent"
    },
    {
     "id": "erroRede",
     "label": "Erro de carga",
     "when": "SingleError — BaseAuditFragment.java:210-215",
     "shows": "Toast longo com a mensagem (ou \"Ocorreu um erro inesperado.\")",
     "hides": ""
    },
    {
     "id": "auditoriaFinalizada",
     "label": "Retorno da auditoria",
     "when": "onActivityResult REQUEST_CODE_FINISH + RESULT_OK — BaseAuditFragment.java:94-99",
     "shows": "Relança MenuActivity com fragType=1 limpando a pilha",
     "hides": ""
    },
    {
     "id": "carregandoDinamicas",
     "label": "Baixando dinâmicas de cartaz",
     "when": "premissa de cartazes ou Dynamic ausente ao iniciar — PosterAuditFragment.java:42-63",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha nas dinâmicas",
     "when": "premiseFounded == false — PosterAuditFragment.java:52-52",
     "shows": "Toast curto \"Não foi possível baixar as dinamicas\"",
     "hides": ""
    },
    {
     "id": "iniciar",
     "label": "Iniciar",
     "when": "premissa disponível — PosterAuditFragment.java:70-79",
     "shows": "Abre a câmera PosterAuditMLKit; ao terminar relança MenuActivity (fragType=1)",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazes",
   "title": "Cartazes",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/poster/PosterHomeFragment",
   "layout": "fragment_poster_home_host + fragment_poster_home",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Host da home de Cartazes",
     "when": "padrão (item de menu 'Cartazes' do MenuFragmentsRepository / DashboardActivity) — PosterHomeFragment.kt:29-45",
     "shows": "container posterHomeHost com um único componente escolhido por permissão",
     "hides": ""
    },
    {
     "id": "abasDiretas",
     "label": "Abre direto nas abas",
     "when": "(MN-APP-CARTAZ_AVULSO ou AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE) e sem MN-APP-AUDITORIA-CARTAZ (PosterCapabilities.shouldOpenPosterTabsDirectly) — PosterHomeFragment.kt:33-37",
     "shows": "PosterTabsComponentFragment embutido (embeddedChrome=true) na primeira aba disponível (Avulsos, senão Lotes)",
     "hides": "home com cards"
    },
    {
     "id": "homeComAuditoria",
     "label": "Home com cards",
     "when": "tem MN-APP-AUDITORIA-CARTAZ, ou não tem nenhuma permissão de cartaz — PosterHomeFragment.kt:38-39",
     "shows": "PosterHomeComponentFragment",
     "hides": ""
    },
    {
     "id": "semPermissaoAvulsos",
     "label": "Sem MN-APP-CARTAZ_AVULSO",
     "when": "canViewPosters false — PosterHomeComponentFragment.kt:83 e 86",
     "shows": "",
     "hides": "card 'Avulsos' e botão 'Novo cartaz'"
    },
    {
     "id": "semPermissaoLotes",
     "label": "Sem AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE",
     "when": "canViewLots false — PosterHomeComponentFragment.kt:84 e 89-90",
     "shows": "",
     "hides": "card 'Lotes' (dashboard não é consultado)"
    },
    {
     "id": "semPermissaoAuditoria",
     "label": "Sem MN-APP-AUDITORIA-CARTAZ",
     "when": "canAuditPosters false — PosterHomeComponentFragment.kt:85",
     "shows": "",
     "hides": "card 'Auditoria de Cartazes'"
    },
    {
     "id": "contadores",
     "label": "Contadores atualizados",
     "when": "onResume / troca de loja — PosterHomeComponentFragment.kt:58-61, 101-127 e 158-160",
     "shows": "valor dos cards Avulsos/Lotes",
     "hides": ""
    },
    {
     "id": "buscaManualPriorizada",
     "label": "Novo cartaz por busca manual",
     "when": "'Novo cartaz' e PRIORIZA_BUSCA_MANUAL_SHELF == true — PosterHomeComponentFragment.kt:133-147",
     "shows": "abre ProductPosterSearchActivity; retorno com SHOW_SNACK_BAR mostra snackbar 'Cartaz salvo com sucesso.'",
     "hides": ""
    },
    {
     "id": "leituraCodigoBarras",
     "label": "Novo cartaz por câmera",
     "when": "'Novo cartaz' sem o parâmetro — PosterHomeComponentFragment.kt:149-155",
     "shows": "ReadEanPosterActivityMLKit; snackbar 'Cartaz salvo com sucesso.' ao finalizar",
     "hides": ""
    },
    {
     "id": "navegacao",
     "label": "Destinos",
     "when": "cliques — PosterHomeComponentFragment.kt:63-80",
     "shows": "Avulsos → PosterTabsActivity (aba Avulsos); Lotes → PosterTabsActivity (aba Lotes); Auditoria → PosterAuditActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazesAbas",
   "title": "Cartazes (abas Avulsos/Lotes)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "v2/pricefy/ui/features/poster/PosterTabsActivity",
   "layout": "activity_poster_tabs_host + fragment_poster_tabs_component",
   "from": [
    "cartazes"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "o componente de abas pode vir embutido direto na aba Cartazes (PosterCapabilities.shouldOpenPosterTabsDirectly)",
   "states": [
    {
     "id": "conteudo",
     "label": "Cartazes (abas)",
     "when": "padrão — PosterTabsActivity.kt:15-45",
     "shows": "topbar branca com título 'Cartazes'; PosterTabsComponentFragment (embeddedChrome=false) na aba pedida (extra_initial_tab)",
     "hides": "FAB; botão de impressão da topbar"
    },
    {
     "id": "botaoImprimir",
     "label": "Ícone imprimir na topbar",
     "when": "aba Avulsos selecionada e há cartazes (onPosterTabsChromeChanged(true)) — PosterTabsActivity.kt:26-29 e 47-49",
     "shows": "ação ic_print ('IMPRIMIR') na topbar",
     "hides": ""
    },
    {
     "id": "semAbas",
     "label": "Sem permissão de cartaz",
     "when": "availableTabs vazio — PosterTabsComponentFragment.kt:124-129",
     "shows": "",
     "hides": "tabsHeader e viewPager (tela em branco)"
    },
    {
     "id": "acaoImprimir",
     "label": "Ação imprimir",
     "when": "aba Avulsos com itens; embutido (embeddedChrome) via getTopbarActions — PosterTabsComponentFragment.kt:156-172",
     "shows": "ícone ic_print na topbar do dashboard",
     "hides": "ícone em Lotes ou sem cartazes"
    },
    {
     "id": "imprimirComAssistente",
     "label": "Imprimir com assistente",
     "when": "AC-APP-PERMITE-ASSISTENTE-IMPRESSAO — PosterTabsComponentFragment.kt:179-185",
     "shows": "LocalRepositoryPosterPrintAssist (StartupScreen 'Assistente de impressão'); ao fechar atualiza a lista",
     "hides": ""
    },
    {
     "id": "imprimirSemAssistente",
     "label": "Imprimir por formato",
     "when": "sem AC-APP-PERMITE-ASSISTENTE-IMPRESSAO — PosterTabsComponentFragment.kt:186-188",
     "shows": "FormatScreenActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazesAvulsos",
   "title": "Cartazes · Avulsos",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/poster/avulsos/PosterAvulsosListFragment",
   "layout": "fragment_poster_avulsos_list",
   "from": [
    "cartazesAbas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de avulsos",
     "when": "viewModel.showPoster() true — PosterAvulsosListFragment.kt:170-181",
     "shows": "RecyclerView (PosterAvulsosAdapter, item_loose_tags/ListProductCard): título = descrição principal, código = EAN ou código, 'qtd. N • <formato ou dinâmica>', data relativa de criação, botão lixeira vermelho, divisores entre itens; FAB 'Novo cartaz'",
     "hides": "layoutEmptyList"
    },
    {
     "id": "vazio",
     "label": "Nenhum cartaz criado",
     "when": "showPoster() false — PosterAvulsosListFragment.kt:179-180",
     "shows": "layoutEmptyList: 'Nenhum cartaz criado' / 'Crie novos cartazes e divulgue melhor os seus produtos.'; FAB",
     "hides": "layoutDataList (corrige o bug do v1)"
    },
    {
     "id": "carregandoDinamicas",
     "label": "Carregando dinâmicas",
     "when": "premissa/Dynamic nulos — PosterAvulsosListFragment.kt:107-131",
     "shows": "CustomProgressDialog 'Carregando' (cancelável, mostrado uma vez)",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha nas dinâmicas",
     "when": "premiseFounded null/false — PosterAvulsosListFragment.kt:115-121",
     "shows": "Toast 'Não foi possível baixar as dinâmicas'",
     "hides": ""
    },
    {
     "id": "buscaManualPriorizada",
     "label": "Novo cartaz por busca manual",
     "when": "FAB e PRIORIZA_BUSCA_MANUAL_SHELF == true — PosterAvulsosListFragment.kt:134-148",
     "shows": "ProductPosterSearchActivity; snackbar 'Cartaz salvo com sucesso.'",
     "hides": ""
    },
    {
     "id": "leituraCodigoBarras",
     "label": "Novo cartaz por câmera",
     "when": "FAB sem o parâmetro — PosterAvulsosListFragment.kt:150-156",
     "shows": "ReadEanPosterActivityMLKit; snackbar ao salvar",
     "hides": ""
    },
    {
     "id": "excluirCartaz",
     "label": "Excluir",
     "when": "toque na lixeira — PosterAvulsosListFragment.kt:63-67",
     "shows": "remove do DAO sem confirmação e recarrega",
     "hides": "item"
    },
    {
     "id": "abrirCartaz",
     "label": "Abrir cartaz",
     "when": "toque no item — PosterAvulsosListFragment.kt:160-168",
     "shows": "PosterMainActivity com dinâmicas e idCartaz",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazesLotes",
   "title": "Cartazes · Lotes",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/poster/lots/PosterLotsFragment",
   "layout": "fragment_poster_lots",
   "from": [
    "cartazesAbas"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de lotes",
     "when": "dashboard retorna loteCartazes não vazio — PosterLotsFragment.kt:86-94",
     "shows": "RecyclerView (PosterLotsAdapter, PriceChangeHistoryCard): status 'Hoje' (cores primárias) / 'Ontem' / data curta (cores secundárias), período, título = descrição do lote (ou 'Cartazes'), quantidade 'N cartaz(es)'",
     "hides": "loadingContainer, blankSlateContainer"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "primeira carga — PosterLotsFragment.kt:102-108",
     "shows": "loadingContainer",
     "hides": "recyclerView, blankSlateContainer"
    },
    {
     "id": "vazio",
     "label": "Sem lotes",
     "when": "lista vazia — PosterLotsFragment.kt:92-98",
     "shows": "blankSlateContainer com '!' , 'Nenhum lote de cartaz pendente' / 'Você não possui lotes de cartazes pendentes.'",
     "hides": "recyclerView"
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "getErrorDash não nulo — PosterLotsFragment.kt:73-84",
     "shows": "blankSlateContainer (textos padrão) + Toast com a mensagem",
     "hides": "loading e lista"
    },
    {
     "id": "abrirLote",
     "label": "Abrir lote",
     "when": "toque no card — PosterLotsFragment.kt:115-123",
     "shows": "ListPostersLotActivity (lotId, storeId, lotName até 30 chars, lotTime)",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitas",
   "title": "Fitas",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/fitas/FitasHomeFragment",
   "layout": "fragment_fitas",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Fitas",
     "when": "padrão (item de menu 'Fitas' do MenuFragmentsRepository) — FitasHomeFragment.kt:35-53",
     "shows": "toolbar 'Fitas' (se a activity implementa ToolbarTitleIntf); 'Fitas personalizadas' / 'Crie novas fitas e personalize seus produtos'; FAB fbAdd",
     "hides": ""
    },
    {
     "id": "carregandoDinamicas",
     "label": "Carregando dinâmicas",
     "when": "premissa/Dynamic nulos — FitasHomeFragment.kt:62-85",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "erroDinamicas",
     "label": "Falha ao baixar",
     "when": "premiseFound != true — FitasHomeFragment.kt:73-79",
     "shows": "Toast 'Não foi possível baixar as dinamicas'",
     "hides": ""
    },
    {
     "id": "semDinamicaFita",
     "label": "Sem dinâmica FITA",
     "when": "lista nula/vazia — FitasHomeFragment.kt:89-96",
     "shows": "Toast 'Nenhuma dinâmica tipo fita encontrada.'",
     "hides": ""
    },
    {
     "id": "novaFita",
     "label": "Nova fita",
     "when": "FAB com dinâmica — FitasHomeFragment.kt:98-101",
     "shows": "FitasMainActivity (com animação a partir do FAB)",
     "hides": ""
    }
   ]
  },
  {
   "id": "esl",
   "title": "Etiq. Eletrônicas",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/eletronicTags/ElectronicTagsFragment",
   "layout": "fragment_electronic_tags (redesenhado)",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ElectronicTagsFragment.kt:45-60 (item \"Etiq. Eletrônicas\" do menu v2)",
     "shows": "Layout fragment_electronic_tags (fundo neutral_100, rolagem com padding inferior): seção \"Ações\" com \"Associar\" (→ ChooseAssociationModeActivity via launch com transição), \"Desassociar\" (→ DisassociateMLKit); seção \"Análise\" com \"Dashboard\" (→ DashboardStatisticActivity) e \"Histórico\" (→ ErrorsActivity). O fragment não define título de toolbar (diferente do v1)",
     "hides": "cardDePendencias (android:visibility=\"gone\" no XML)"
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu (permissões)",
     "when": "item \"Etiq. Eletrônicas\" adicionado se MN-APP-ASSOCIA-ESL **ou** MN-APP-NOVO-ASSOCIA-ESL — MenuFragmentsRepository.kt:122-128",
     "shows": "entrada \"Etiq. Eletrônicas\" no menu v2 (sempre esta tela nova; o fluxo antigo não é mais oferecido)",
     "hides": ""
    },
    {
     "id": "comPendencias",
     "label": "Com pendências",
     "when": "polling a cada 1 s e totalRecords > 0 — ElectronicTagsFragment.kt:29-34,52-59",
     "shows": "cardDePendencias com \"[N] pendências\", \"Associar/Desassociar\" e botão \"Ver\" (→ PendingAssociationActivity)",
     "hides": ""
    },
    {
     "id": "semPendencias",
     "label": "Sem pendências",
     "when": "totalRecords == 0 — ElectronicTagsFragment.kt:53-56",
     "shows": "",
     "hides": "cardDePendencias"
    },
    {
     "id": "multiAssociacao",
     "label": "Multiassociação habilitada",
     "when": "parâmetro PERMITEMULTIASSOCICAOSHELF == \"true\" — ElectronicTagsFragment.kt:49,107-114",
     "shows": "card btnMultiAssociar \"Multiassociação\" (abre MultiAssociateMLKit)",
     "hides": ""
    },
    {
     "id": "semMultiAssociacao",
     "label": "Multiassociação desabilitada",
     "when": "parâmetro ausente ou != \"true\" — ElectronicTagsFragment.kt:108",
     "shows": "",
     "hides": "card btnMultiAssociar"
    },
    {
     "id": "snackbarDesassociacao",
     "label": "Snackbar desassociação finalizada",
     "when": "DisassociateMLKit.onFinished — ElectronicTagsFragment.kt:81-88",
     "shows": "Snackbar \"Desassociação finalizada.\" (string disassociation_finished) exibido pela CoreActivity (CoreFragment.showSnackbar)",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratos",
   "title": "Pratos",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/AssociatePlatesFragment",
   "layout": "fragment_associate_electronic_parent",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — AssociatePlatesFragment.kt:71-98",
     "shows": "TabLayout com abas \"Principal\" (legado AssociatePlatesFragment) e \"Erros\" (AssociatePlatesErrorsFragment); swipe entre abas desabilitado (:88); CustomProgressDialog criado mas nunca exibido (:81)",
     "hides": ""
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu",
     "when": "item \"Pratos\" com MN-APP-ASSOCIA-PRATO — MenuFragmentsRepository.kt:137-143",
     "shows": "entrada \"Pratos\" no menu v2",
     "hides": ""
    }
   ]
  },
  {
   "id": "historico",
   "title": "Histórico",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/PrintHistoryMainFragment",
   "layout": "fragment_print_history",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Abas do histórico",
     "when": "padrão — PrintHistoryMainFragment.kt:117-127, :145-148",
     "shows": "Toolbar \"Histórico de Impressão\"; IndicatorTabLayout com abas \"Lotes\" e \"Avulsos\" em SwipeControlViewPager",
     "hides": ""
    },
    {
     "id": "semSwipe",
     "label": "Sem swipe entre abas",
     "when": "swipeEnabled=false — PrintHistoryMainFragment.kt:119",
     "shows": "Troca de aba só por toque na aba",
     "hides": ""
    },
    {
     "id": "abaAvulsos",
     "label": "Aba Avulsos",
     "when": "aba posição 1 selecionada — PrintHistoryMainFragment.kt:129-134",
     "shows": "Dispara o carregamento dos avulsos (ConfigureLiveDate)",
     "hides": "Conteúdo da aba Lotes"
    }
   ]
  },
  {
   "id": "rebaixas",
   "title": "Rebaixas",
   "group": "Rebaixa",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/RequestDemoteFragment",
   "layout": "fragment_request_demote",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "v1id": "rebaixa",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "pendentes → aprovadas → reprovadas carregadas e existAnyDemoteRequest — RequestDemoteFragment.kt:144-188",
     "shows": "ExpandableListView (divisor branco) com grupos montados em código só para status com itens: \"Pendentes de Aprovação\", \"Aprovadas\", \"Reprovadas\"; item com descrição, GTIN e data (DemoteAdapter.java:144-150); FAB \"+\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "getListItems() — RequestDemoteFragment.kt:70-77",
     "shows": "Diálogo \"Carregando\" (cancelável); não define título na toolbar (sem setlabels)",
     "hides": "layoutEmptyListDemote; botão de impressão (ObserverPrintBtn, linhas 81, 169-173)"
    },
    {
     "id": "vazio",
     "label": "Nenhuma solicitação",
     "when": "todas as 3 respostas vazias — RequestDemoteFragment.kt:185-186",
     "shows": "layoutEmptyListDemote com \"Nenhuma Solicitação\"",
     "hides": "ExpandableListView"
    },
    {
     "id": "erroRede",
     "label": "Erro de rede",
     "when": "errorDash com errorType == 1 — RequestDemoteFragment.kt:95-111",
     "shows": "fragment_empty_dashboard (\"Nenhuma atividade pendente\") inflado no lugar do vazio; Toast com a mensagem de erro (linha 100); diálogo pode ficar aberto",
     "hides": ""
    },
    {
     "id": "detalhe",
     "label": "Abrir detalhe",
     "when": "toque em item — RequestDemoteFragment.kt:179-198",
     "shows": "Abre DetailDemoteActivity (extra id) com transição a partir do item (anchor)",
     "hides": ""
    },
    {
     "id": "novaSolicitacao",
     "label": "Nova solicitação",
     "when": "toque no FAB — RequestDemoteFragment.kt:221-232; recarrega só se o resultado trouxer Intent com _internal-id (CoreFragment.kt:26-37)",
     "shows": "Abre SearchProductDemoteActivity com transição; snackbar se o resultado trouxer _internal-drawSnackBar (CoreFragment.kt:33-36)",
     "hides": ""
    }
   ]
  },
  {
   "id": "comunicados",
   "title": "Comunicados",
   "group": "Comunicados",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/CommunicationFragment",
   "layout": "fragment_communication",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de comunicados",
     "when": "padrão — comunicados vigentes não impressos (>0) — CommunicationFragment.kt:86-90, :103-106",
     "shows": "listViewContent: PrintButton \"Imprimir\" no topo + RecyclerView com nome do lote + formato e divisor (exceto último, :156-160)",
     "hides": "emptyListCommunication"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "lista vazia — CommunicationFragment.kt:91-92, :108-111",
     "shows": "Ícone + \"Nenhum comunicado disponível\" / \"A loja não recebeu nenhum comunicado para imprimir até o momento.\"",
     "hides": "listViewContent (inclui o botão Imprimir)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "getValidCommunicates em onCreateView, onBindView, onResume e troca de loja — CommunicationFragment.kt:62, :69-77, :113-114, :212-214",
     "shows": "CustomProgressDialog \"Carregando\" (cancelável, linha 55); antes da 1ª resposta vazio e lista aparecem juntos (sem visibility no XML)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationFragment.kt:96-100",
     "shows": "Apenas fecha o progress (Toast sem .show())",
     "hides": ""
    },
    {
     "id": "retornoDetalhe",
     "label": "Retorno do detalhe",
     "when": "launchForResult RESULT_OK — CommunicationFragment.kt:165-173",
     "shows": "Toast com \"resultado\" e lista recarregada",
     "hides": ""
    },
    {
     "id": "assistenteImpressao",
     "label": "Assistente de impressão",
     "when": "clique no PrintButton local — CommunicationFragment.kt:79-83, :190-205",
     "shows": "CommunicationPrintAssist (CommunicationPrintScreen); recarrega ao fechar se algo foi removido",
     "hides": ""
    }
   ]
  },
  {
   "id": "facing",
   "title": "Facing",
   "group": "Facing",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/FacingFragment",
   "layout": "fragment_facing",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingFragment.kt:48-65, 142-146",
     "shows": "Título \"Facing\" (se a activity for ToolbarTitleIntf); campo de busca (limpo em onResume, linha 69), ícone de busca e botão de ler código de barras; cores primary_800",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "performSearch — FacingFragment.kt:100-105",
     "shows": "Diálogo \"Carregando\" (cancelável; show seguido de hide imediato)",
     "hides": ""
    },
    {
     "id": "toastCampoVazio",
     "label": "Campo de busca vazio",
     "when": "toque na lupa com texto vazio — FacingFragment.kt:134-137",
     "shows": "Toast \"Preencha o campo de busca antes!\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "facingLD — FacingFragment.kt:76-86",
     "shows": "Abre FacingConfigActivity (extra Id) via launch()",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — FacingFragment.kt:88-96",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "leitorCodigo",
     "label": "Leitor de código",
     "when": "toque em facing_readBarCodeBtn — FacingFragment.kt:108-114",
     "shows": "Abre ReadEanFacingMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "consulta",
   "title": "Produtos",
   "group": "Consulta de produto",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/ProductConsultationListFragment",
   "layout": "fragment_product_consultation",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Últimas buscas",
     "when": "padrão — histórico local com itens — ProductConsultationListFragment.kt:130-142",
     "shows": "Título \"Ultimas buscas\" + lista (mais recentes primeiro) com GTIN e X para remover; FAB \"Buscar\"",
     "hides": "layoutEmptyList"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "histórico vazio — ProductConsultationListFragment.kt:104-106, :134-137",
     "shows": "Ícone + \"Consulta de Produtos\" + \"Pressione o botão abaixo e busque produtos utilizando a câmera ou campo de busca\"; FAB \"Buscar\"",
     "hides": "layoutList"
    },
    {
     "id": "leitorCodigo",
     "label": "Leitor de código",
     "when": "clique no FAB — ProductConsultationListFragment.kt:160-186",
     "shows": "GenericMLBarcodeReader; ao fechar a lista é recarregada",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Consultando produto",
     "when": "código lido — ProductConsultationListFragment.kt:189-192",
     "shows": "CustomProgressDialog \"Carregando\" (cancelável na instância inicial, linha 76)",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "getDadosProduto sucesso — ProductConsultationListFragment.kt:203-208",
     "shows": "Abre ProductDetailsActivity com extra barcode",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "falha na consulta — ProductConsultationListFragment.kt:217-228, :233-252",
     "shows": "PopupDialog tema aviso \"Aviso\" / \"Produto não encontrado\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "ajuda",
   "title": "Ajuda",
   "group": "Ajuda",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/features/faq/FAQHomeFragment",
   "layout": "fragment_faq",
   "from": [
    "menu",
    "mais"
   ],
   "reachable": true,
   "origin": "novo",
   "v1id": "faq",
   "states": [
    {
     "id": "conteudo",
     "label": "Central de ajuda",
     "when": "padrão — parâmetro HTMLMODALAJUDA preenchido — FAQHomeFragment.kt:87-92",
     "shows": "Toolbar \"Central de ajuda\"; WebView com o HTML do parâmetro (zoom, escala 200%); links abrem externamente",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "parâmetro vazio → getHtmlAjuda — FAQHomeFragment.kt:94-95",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "htmlApi",
     "label": "HTML da API",
     "when": "getHtmlAjuda sucesso — FAQHomeFragment.kt:96-100",
     "shows": "WebView com htmlModalAjuda",
     "hides": ""
    },
    {
     "id": "fallbackDebug",
     "label": "Página de debug",
     "when": "HTML vazio/erro/sem rede e BuildConfig.DEBUG — FAQHomeFragment.kt:102-110, :114-118, :130-159",
     "shows": "Faixa vermelha \"ATENÇÃO: Esta página é de testes de debug…\" + conteúdo Portal do Cliente Selbetti",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Em branco",
     "when": "HTML vazio/erro e build não-debug — FAQHomeFragment.kt:118",
     "shows": "WebView em branco",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteImpressao",
   "title": "Assistente de impressão (host)",
   "group": "Impressão",
   "kind": "activity",
   "cls": "v2/pricefy/ui/common/printAssist/PrintAssistActivity",
   "layout": "activity_print_assist",
   "from": [
    "cartazes",
    "fitas",
    "auditoriaCartazResumo",
    "comunicados"
   ],
   "reachable": true,
   "origin": "novo",
   "note": "código movido de util/printAssist sem mudança de UI",
   "states": [
    {
     "id": "conteudo",
     "label": "Host do assistente de impressão",
     "when": "padrão — PrintAssistActivity.java:120-150 (BaseActivity, setContentView com topbar primary_container_light)",
     "shows": "container onde o assistente abre StartupScreen",
     "hides": ""
    },
    {
     "id": "semConexao",
     "label": "Sem conexão",
     "when": "connection == null — PrintAssistActivity.java:128-131",
     "shows": "fecha (finishOk)",
     "hides": ""
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "onBackPressed — PrintAssistActivity.java:185-188",
     "shows": "notifica o assistente e fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteTela",
   "title": "Assistente · tela",
   "group": "Impressão",
   "kind": "activity",
   "cls": "v2/pricefy/ui/common/printAssist/screen/ScreenActivity",
   "layout": "activity_screen",
   "from": [
    "assistenteImpressao"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Tela genérica do assistente",
     "when": "padrão — ScreenActivity.java:68-106",
     "shows": "topbar da BaseActivity com título da Screen (setTopbarTitle(screen.getTitle()), ex. 'Assistente de impressão'); conteúdo da Screen em contentLayout",
     "hides": ""
    },
    {
     "id": "semScreen",
     "label": "Sem conexão/tela",
     "when": "ScreenActivity.java:78-88",
     "shows": "fecha (finishOk)",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteInicio",
   "title": "Qual caminho você quer seguir?",
   "group": "Impressão",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/common/printAssist/features/posterAndTags/screens/StartupScreen",
   "layout": "screen_start_poster",
   "from": [
    "assistenteTela"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Qual caminho você quer seguir?",
     "when": "padrão — StartupScreen.java:43-86",
     "shows": "título 'Assistente de impressão'; dois ThermalTagCard: 'Imprimir com Shelf' / 'Abra o assistente para imprimir cartazes ou etiquetas agora.' e 'Salvar no Pricefy Store' / 'Salve os cartazes no Store para imprimir mais tarde' (sem ícones FontAwesome do v1)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando no Store",
     "when": "StartupScreen.java:70-83",
     "shows": "progress 'Salvando cartazes'",
     "hides": ""
    },
    {
     "id": "sucessoSalvar",
     "label": "Salvo",
     "when": "StartupScreen.java:115-123",
     "shows": "Toast 'Cartazes salvos com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "dialogErrosParciais",
     "label": "Alguns com inconsistência",
     "when": "StartupScreen.java:94-103",
     "shows": "savetag_modal com NÃO/SIM e 'Ver detalhes de erros'",
     "hides": ""
    },
    {
     "id": "dialogErrosTotais",
     "label": "Todos com inconsistência",
     "when": "StartupScreen.java:104-110",
     "shows": "tags_error_modal + OK",
     "hides": ""
    },
    {
     "id": "imprimirComShelf",
     "label": "Imprimir com Shelf",
     "when": "StartupScreen.java:57-68",
     "shows": "abre PrintOnShelfScreen (com animação a partir do card)",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteImprimirGondola",
   "title": "Imprimir na gôndola",
   "group": "Impressão",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/common/printAssist/features/posterAndTags/screens/PrintOnShelfScreen",
   "layout": "screen_print_on_shelf",
   "from": [
    "assistenteInicio"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo da impressão",
     "when": "padrão — PrintOnShelfScreen.java:78-105 e 134-305",
     "shows": "'Resumo da impressão'; 'Organizamos os cartazes para te ajudar na impressão'; MaterialSwitch 'Imprimir com fundo' (inicial = IMPTEMA); por grupo, título 'Saida de impressão <formato>' (+ micro serrilhado); por lote, card M3MediumCardV2 com formato, info 'N cartaz(es) | N página(s)' (ícone de cartaz), 'Papel:' + nome da cor do papel ou '-' (ícone de paleta) e cor",
     "hides": ""
    },
    {
     "id": "semOpcaoFundo",
     "label": "Sem opção de fundo",
     "when": "sem AC-CTZ-OPCAO-IMPRIMIR-TEMA — PrintOnShelfScreen.java:129-131",
     "shows": "",
     "hides": "linha 'Imprimir com fundo'"
    },
    {
     "id": "semFundo",
     "label": "Imprimir sem fundo",
     "when": "isPrintWithBackground false — PrintOnShelfScreen.java:199-201 e 247-295",
     "shows": "ações download e imprimir visíveis nos cards de lote",
     "hides": "botões do título do grupo; ação imprimir do card some (setRightActionVisible(false)) quando não há impressora — no v1 ficava apenas desabilitada"
    },
    {
     "id": "comFundo",
     "label": "Imprimir com fundo",
     "when": "isPrintWithBackground true — PrintOnShelfScreen.java:202-206 e 296-301",
     "shows": "download/imprimir no título do grupo (imprimir oculto sem impressora)",
     "hides": "ações dos cards (ocultas, no v1 eram desabilitadas)"
    },
    {
     "id": "dialogSelecaoImpressora",
     "label": "Escolher impressora",
     "when": "clique em imprimir",
     "shows": "PrinterSelectorDialog",
     "hides": ""
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF / download",
     "when": "download",
     "shows": "progresso 'Gerando PDF: página(s) X de Y' / 'Realizando download do pdf'",
     "hides": ""
    },
    {
     "id": "erroPdf",
     "label": "Erro no PDF",
     "when": "URL vazia — PrintOnShelfScreen.java:366-368",
     "shows": "Toast 'Ocorreu erro na geracao do pdf, tente novamente'",
     "hides": ""
    },
    {
     "id": "impresso",
     "label": "Enviado",
     "when": "getPrintLD — PrintOnShelfScreen.java:381-390",
     "shows": "Toast 'Cartazes enviados para impressão com sucesso'; fecha quando acabar",
     "hides": ""
    },
    {
     "id": "dialogInconsistencias",
     "label": "Inconsistências",
     "when": "PrintOnShelfScreen.java:328-345",
     "shows": "savetag_modal ou tags_error_modal",
     "hides": ""
    },
    {
     "id": "semPremissa",
     "label": "Sem premissa",
     "when": "PrintOnShelfScreen.java:82-85",
     "shows": "fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "assistenteComunicados",
   "title": "Assistente · comunicados",
   "group": "Comunicados",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/common/printAssist/features/communication/CommunicationPrintScreen",
   "layout": "screen_communication_list",
   "from": [
    "assistenteTela"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista do assistente",
     "when": "padrão — CommunicationPrintScreen.java:53-58, :142-150",
     "shows": "Título \"Assistente de impressão\"; texto \"Organizamos os comunicados para te ajudar no download\"; cards (nome, formato) com botão download e botão impressora",
     "hides": ""
    },
    {
     "id": "semImpressoraFormato",
     "label": "Sem impressora para o formato",
     "when": "sem impressoras para o formato — CommunicationPrintScreen.java:117-120",
     "shows": "Botão de impressão acinzentado e sem ação",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Com impressora",
     "when": "há impressoras — CommunicationPrintScreen.java:121-128",
     "shows": "Botão de impressão ativo (singleButtonRequest=2)",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "nenhum comunicado (sem layout de vazio) — CommunicationPrintScreen.java:145-150",
     "shows": "Apenas título e texto",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationPrintScreen.java:158-165",
     "shows": "Toast com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "abrirDetalhe",
     "label": "Abrir detalhe",
     "when": "clique no card/download/impressão — CommunicationPrintScreen.java:103-128, :169-173 (launchForResult)",
     "shows": "CommunicationDetailActivity com singleButtonRequest 0/1/2",
     "hides": ""
    },
    {
     "id": "removidoAposAcao",
     "label": "Removido após baixar/imprimir",
     "when": "onDownloadedOrPrinted==1 — CommunicationPrintScreen.java:176-180",
     "shows": "Toast \"Download realizado com sucesso\"; card removido",
     "hides": "Card do comunicado"
    }
   ]
  },
  {
   "id": "seletorImpressora",
   "title": "Impressora (seletor)",
   "group": "Impressão",
   "kind": "dialog",
   "cls": "v2/pricefy/ui/common/printAssist/utils/PrinterSelectorDialog",
   "layout": "dialog_printer_selector",
   "from": [
    "fitaVisualizar",
    "comunicadoDetalhe",
    "assistenteImprimirGondola"
   ],
   "reachable": true,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar impressora",
     "when": "padrão — PrinterSelectorDialog.java:51-116 (código igual ao v1, só muda o pacote)",
     "shows": "título 'Impressora', subtítulo 'Selecione qual será a impressora de saída.', rádios por impressora do formato, Cancelar/Imprimir",
     "hides": ""
    },
    {
     "id": "semImpressoras",
     "label": "Sem impressoras",
     "when": "PrinterSelectorDialog.java:94-110",
     "shows": "diálogo sem opções",
     "hides": "rádios"
    }
   ]
  },
  {
   "id": "testeActivity",
   "title": "TestActivity",
   "group": "Outros",
   "kind": "activity",
   "cls": "v2/pricefy/ui/activities/TestActivity",
   "layout": "activity_test",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "note": "só referenciada em bloco comentado de MenuFragmentsRepository",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — TestActivity.kt:12-20 (código morto: só referenciada em bloco comentado de MenuFragmentsRepository.kt:204-212)",
     "shows": "Layout activity_test com um botão 'Button' (activity_test.xml:11-14) e snackbar 'test' ao abrir (TestActivity.kt:19)",
     "hides": ""
    }
   ]
  },
  {
   "id": "testeFragment",
   "title": "TestFragment",
   "group": "Outros",
   "kind": "fragment",
   "cls": "v2/pricefy/ui/fragments/TestFragment",
   "layout": "test_fragment",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — TestFragment.kt:21-33 (código morto: não referenciado)",
     "shows": "TextView com um UUID aleatório a cada criação (linha 31)",
     "hides": ""
    }
   ]
  },
  {
   "id": "exemploSheet",
   "title": "ExampleBottomSheet",
   "group": "Outros",
   "kind": "sheet",
   "cls": "v2/pricefy/ui/components/ExampleBottomSheet",
   "layout": "example_bottom_sheet_content",
   "from": [],
   "reachable": false,
   "origin": "novo",
   "note": "nunca instanciada; o layout é reaproveitado pelo FastBottomSheet",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (exemplo, não instanciado)",
     "when": "padrão — ExampleBottomSheet.kt:8-10",
     "shows": "'Ações rápidas', 'Escolha uma das opções abaixo para continuar.', switch 'Ativar notificações', checkbox 'Lembrar minha escolha', campo 'Observações (opcional)' (example_bottom_sheet_content.xml:15-62)",
     "hides": ""
    }
   ]
  },
  {
   "id": "loja",
   "title": "Selecione a loja",
   "group": "Acesso",
   "kind": "dialog",
   "cls": "view/menus/selectStore/StoresDialog",
   "layout": "dialog_store (item_stores_list)",
   "from": [
    "menu",
    "perfil"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de lojas",
     "when": "padrão — StoresDialog.java (v2):50-60,135-141",
     "shows": "Igual ao v1: \"Loja\", \"Selecione a loja que deseja entrar\", busca e lista com rádio da loja salva",
     "hides": ""
    },
    {
     "id": "filtrado",
     "label": "Filtro por nome",
     "when": "StoresDialog.java (v2):88-95; StoresAdapter.java:113-133",
     "shows": "Lojas filtradas com destaque amarelo",
     "hides": ""
    },
    {
     "id": "filtroSemResultado",
     "label": "Filtro sem resultado",
     "when": "StoresAdapter.java:126-133",
     "shows": "Lista vazia sem mensagem",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "StoresDialog.java (v2):136-140",
     "shows": "CustomProgressDialog \"Carregando\" instantâneo",
     "hides": ""
    },
    {
     "id": "lojaSelecionada",
     "label": "Loja escolhida",
     "when": "toque num item — StoresDialog.java (v2):98-121",
     "shows": "Salva loja, notifica ObserverStore, fecha o diálogo e recarrega tudo abrindo MenuActivity com a pilha limpa (diferença do v1)",
     "hides": "Diálogo e telas abertas"
    }
   ]
  },
  {
   "id": "erroRede",
   "title": "Sem conexão com a internet",
   "group": "Outros",
   "kind": "activity",
   "cls": "view/networkError/NetworkErrorScreen",
   "layout": "activity_network_error_screen",
   "from": [],
   "reachable": true,
   "origin": "herdado",
   "note": "aberta por serviços de rede (NetworkHandlerCallback, PosterService, TagService, AnalyticsApi, CommunicateService) a partir de qualquer tela",
   "states": [
    {
     "id": "conteudo",
     "label": "Sem conexão",
     "when": "mesmo gatilho — NetworkHandlerCallback.java (v2):26-43; NetworkErrorScreen.java (v2):31-49",
     "shows": "Igual ao v1",
     "hides": ""
    },
    {
     "id": "nomeExcecao",
     "label": "Nome da exceção",
     "when": "extra exceptionName — NetworkErrorScreen.java (v2):38-42",
     "shows": "Nome da exceção",
     "hides": ""
    },
    {
     "id": "tentarNovamenteLogado",
     "label": "Tentar novamente (sessão ok)",
     "when": "NetworkErrorScreen.java (v2):71-75",
     "shows": "Abre MenuActivity (v1 abria DashboardActivity)",
     "hides": ""
    },
    {
     "id": "tentarNovamenteSemSessao",
     "label": "Tentar novamente (sem sessão)",
     "when": "NetworkErrorScreen.java (v2):76-81",
     "shows": "Abre v2 LoginActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "vencimentos",
   "title": "Vencimentos",
   "group": "Início",
   "kind": "activity",
   "cls": "view/menus/signs/SignsActivity",
   "layout": "activity_signs (tab_item, item_signs_card)",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (aba Ontem)",
     "when": "onDataLoaded() após cartazes → etiquetas → comunicados (erros também seguem a cadeia) — SignsActivity.java:302-310",
     "shows": "TabLayout com abas montadas em código \"Ontem\", \"Hoje\", \"Amanhã\", cada uma com contador (soma dos 3 tipos) — SignsActivity.java:312-320, 351-359; cards \"N cartazes\", \"N comunicados\", \"N etiquetas\" da aba Ontem",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate → getData(): progressDialog.show() e cards GONE até as 3 chamadas terminarem — SignsActivity.java:137-139, 219-221",
     "shows": "Diálogo \"Carregando\"",
     "hides": "Cards Cartazes, Etiquetas e Comunicados; abas ainda não criadas"
    },
    {
     "id": "abaHoje",
     "label": "Aba Hoje",
     "when": "tab == 1 — SignsActivity.java:172-182",
     "shows": "Cards com as quantidades de hoje; download usa VALIDADE_HOJE",
     "hides": ""
    },
    {
     "id": "abaAmanha",
     "label": "Aba Amanhã",
     "when": "tab == 2 — SignsActivity.java:183-193",
     "shows": "Cards com as quantidades de amanhã; download usa VALIDADE_AMANHA",
     "hides": ""
    },
    {
     "id": "cardDesabilitado",
     "label": "Card com zero itens",
     "when": "quantidade do tipo na aba == 0 → enableDisable(false) — SignsActivity.java:195-207",
     "shows": "Título e \"Ver\" do card em cinza claro; card não clicável",
     "hides": ""
    },
    {
     "id": "semPermissaoEtiqueta",
     "label": "Sem permissão de etiqueta avulsa",
     "when": "!haveMnLooseTagPermission() — SignsActivity.java:143-147",
     "shows": "",
     "hides": "Card Etiquetas"
    },
    {
     "id": "semPermissaoCartaz",
     "label": "Sem permissão de cartaz",
     "when": "!haveMnPosterPermission() — SignsActivity.java:149-153",
     "shows": "",
     "hides": "Card Cartazes"
    },
    {
     "id": "semPermissaoComunicado",
     "label": "Sem permissão de comunicados",
     "when": "!haveMnCommunicationPermission() — SignsActivity.java:155-159",
     "shows": "",
     "hides": "Card Comunicados"
    },
    {
     "id": "erroCarregamento",
     "label": "Erro ao buscar quantidades",
     "when": "onCallbackError de qualquer chamada apenas avança a cadeia — SignsActivity.java:244-246, 270-272, 296-298",
     "shows": "Quantidade 0 para o tipo que falhou (card desabilitado); nenhuma mensagem",
     "hides": ""
    },
    {
     "id": "baixandoRelatorio",
     "label": "Baixando PDF",
     "when": "toque em card habilitado → downloadRelatorio — SignsActivity.java:104-110",
     "shows": "Diálogo \"Carregando\"; em sucesso abre o PDF em visualizador externo (ACTION_VIEW) — SignsActivity.java:121-130",
     "hides": ""
    },
    {
     "id": "toastErroPdf",
     "label": "Erro ao salvar PDF",
     "when": "onFailed do download — SignsActivity.java:114-116",
     "shows": "Toast \"Erro ao salvar o PDF\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "positivacao",
   "title": "Positivação",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/menus/positivation/PositivationActivity",
   "layout": "activity_positivation",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "positivationLD — PositivationActivity.java:84-98",
     "shows": "IndicatorTabLayout (v2.pricefy.ui.components, fundo neutral_0, texto selecionado primary_500) + ViewPager com 2 abas: \"PENDENTES (n)\" e \"POSITIVADOS (n)\" (PositivationSectionsAdapter.java:63-64)",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate → getPositivation() — PositivationActivity.java:55-57",
     "shows": "Diálogo \"Carregando\"; título e data do lote (extras positivationName/positivationTime) — PositivationActivity.java:46-47",
     "hides": ""
    },
    {
     "id": "recarregandoAposPositivar",
     "label": "Recarregando após positivar",
     "when": "requestPositivationLD → getPositivation() — PositivationActivity.java:102-107",
     "shows": "Diálogo \"Carregando\" e contadores das abas atualizados",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — PositivationActivity.java:111-117",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "positivacaoGrade",
   "title": "Positivação · grade de fotos",
   "group": "Positivação",
   "kind": "fragment",
   "cls": "view/menus/positivation/PositivationMasonryFragment",
   "layout": "fragment_positivation_masonry (positivation_masonry_view)",
   "from": [
    "positivacao"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (grade masonry)",
     "when": "padrão — PositivationMasonryFragment.java:63-69",
     "shows": "RecyclerView em StaggeredGrid de 2 colunas; cada card: imagem, descrição principal, descrição secundária, etiquetas de departamento, dinâmica e formato — PositivationMasonryFragment.java:118-138",
     "hides": ""
    },
    {
     "id": "abaPendentes",
     "label": "Aba Pendentes (isTab0)",
     "when": "isTab0 == true (posição 0 do PositivationSectionsAdapter.java:70-71) — PositivationMasonryFragment.java:120-121",
     "shows": "Imagem inicial GIF de carregamento e depois a miniatura do cartaz (thumbnail) — PositivationMasonryFragment.java:154-167",
     "hides": ""
    },
    {
     "id": "abaPositivados",
     "label": "Aba Positivados",
     "when": "isTab0 == false — PositivationMasonryFragment.java:122-123",
     "shows": "Foto da positivação (urlFotoPositivacao)",
     "hides": ""
    },
    {
     "id": "carregandoMiniaturas",
     "label": "Carregando miniaturas",
     "when": "onCreateViewHolder chama progressDialog.show(); fecha ao receber thumbnail — PositivationMasonryFragment.java:113, 163",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "semMiniatura",
     "label": "Miniatura indisponível",
     "when": "thumbnail == null — PositivationMasonryFragment.java:161-162",
     "shows": "Imagem padrão \"no_image\" no card",
     "hides": ""
    },
    {
     "id": "semDescricaoSecundaria",
     "label": "Sem descrição secundária",
     "when": "getDescricaoSecundaria() == null — PositivationMasonryFragment.java:127-131",
     "shows": "",
     "hides": "masory_secondary_description"
    },
    {
     "id": "semDepartamento",
     "label": "Sem departamento",
     "when": "nomeDepartamento vazio — PositivationMasonryFragment.java:140-152",
     "shows": "Etiqueta de dinâmica com fundo laranja e de formato com fundo verde escuro (cores reorganizadas)",
     "hides": "text_department"
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "positivations.getContent().size() == 0 — PositivationMasonryFragment.java:171-173",
     "shows": "Grade vazia (não há layout de vazio)",
     "hides": ""
    },
    {
     "id": "cliquePendenteSemPermissao",
     "label": "Pendente sem permissão de positivar",
     "when": "isTab0 && !haveAcPositivatePermission() — PositivationMasonryFragment.java:199-201",
     "shows": "Nada acontece ao tocar no card",
     "hides": ""
    },
    {
     "id": "cliquePendenteComPermissao",
     "label": "Positivar (câmera)",
     "when": "isTab0 && haveAcPositivatePermission() e câmera concedida — PositivationMasonryFragment.java:201-218",
     "shows": "Abre CameraActivity com miniatura/formato/orientação do cartaz",
     "hides": ""
    },
    {
     "id": "toastSemPermissaoCamera",
     "label": "Câmera negada",
     "when": "permissão de câmera negada — PositivationMasonryFragment.java:220-223",
     "shows": "Toast \"Você deve autorizar o uso da câmera para fazer positivações\"",
     "hides": ""
    },
    {
     "id": "cliquePositivado",
     "label": "Abrir positivação",
     "when": "!isTab0 — PositivationMasonryFragment.java:226-236",
     "shows": "Abre PositivationImageActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "positivacaoImagem",
   "title": "Positivação · foto",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/menus/positivation/PositivationImageActivity",
   "layout": "activity_positivation_image",
   "from": [
    "positivacaoGrade"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PositivationImageActivity.java:71-73",
     "shows": "Foto da positivação, descrição principal e secundária (extras de intent), botões \"Trocar foto\" (positivation_image_changebutton) e voltar",
     "hides": ""
    },
    {
     "id": "semPermissaoPositivarNovamente",
     "label": "Sem permissão de positivar novamente",
     "when": "!haveAcPositivateAgainPermission() — PositivationImageActivity.java:85-88",
     "shows": "",
     "hides": "Botão de trocar foto (positivation_image_changebutton)"
    },
    {
     "id": "toastSemPermissaoCamera",
     "label": "Câmera negada",
     "when": "permissão de câmera negada — PositivationImageActivity.java:139-142",
     "shows": "Toast \"Você deve autorizar o uso da câmera para fazer positivações\"",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Enviando nova foto",
     "when": "retorno da câmera → requestPositivation — PositivationImageActivity.java:121-126",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "fotoAtualizada",
     "label": "Foto atualizada",
     "when": "requestPositivationLD — PositivationImageActivity.java:151-157",
     "shows": "Nova foto da positivação na imagem",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — PositivationImageActivity.java:162-167",
     "shows": "Toast longo com a mensagem de erro do servidor",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "camera",
   "title": "Câmera",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/camera/CameraActivity",
   "layout": "activity_camera (+ layout-land)",
   "from": [
    "positivacaoGrade",
    "positivacaoImagem"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (retrato)",
     "when": "padrão — CameraActivity.java:97-110",
     "shows": "Preview da câmera ocupando a tela, linhas-guia em retrato, nome do formato (extra nomeFormato), botão tirar foto e voltar",
     "hides": ""
    },
    {
     "id": "carregandoMiniatura",
     "label": "Carregando miniatura",
     "when": "loadThumbnail() — CameraActivity.java:112-115",
     "shows": "",
     "hides": "Miniatura do cartaz (INVISIBLE)"
    },
    {
     "id": "miniaturaCarregada",
     "label": "Miniatura carregada",
     "when": "thumbnailLD — CameraActivity.java:134-139",
     "shows": "Miniatura do cartaz (VISIBLE)",
     "hides": ""
    },
    {
     "id": "semMiniatura",
     "label": "Miniatura nula",
     "when": "thumbnailImage == null — CameraActivity.java:135-137",
     "shows": "Imagem \"no_image\" (mas a linha 137 é executada em seguida e acessa thumbnailImage nulo — possível crash)",
     "hides": ""
    },
    {
     "id": "modeloPaisagem",
     "label": "Modelo em paisagem",
     "when": "extra orientacaoModelo == \"P\" — CameraActivity.java:107-109",
     "shows": "Linhas-guia de paisagem (camera_lines_landscape)",
     "hides": ""
    },
    {
     "id": "orientacaoPaisagemDispositivo",
     "label": "Dispositivo em paisagem",
     "when": "layout-land/activity_camera.xml (recurso alternativo)",
     "shows": "Layout de câmera em paisagem",
     "hides": ""
    },
    {
     "id": "semPermissaoCamera",
     "label": "Sem permissão de câmera",
     "when": "checkSelfPermission(CAMERA) != GRANTED → openCamera retorna — CameraActivity.java:358-360",
     "shows": "Preview vazio (câmera não abre)",
     "hides": ""
    },
    {
     "id": "toastFalhaConfiguracao",
     "label": "Falha ao configurar câmera",
     "when": "onConfigureFailed — CameraActivity.java:315-317",
     "shows": "Toast \"Configuration change\"",
     "hides": ""
    },
    {
     "id": "fotoCapturada",
     "label": "Foto capturada",
     "when": "onCaptureCompleted — CameraActivity.java:268-276",
     "shows": "Abre ConfirmationActivity com a foto e a miniatura",
     "hides": ""
    }
   ]
  },
  {
   "id": "cameraConfirmacao",
   "title": "Confirmar foto",
   "group": "Positivação",
   "kind": "activity",
   "cls": "view/camera/ConfirmationActivity",
   "layout": "activity_confirmation",
   "from": [
    "camera"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ConfirmationActivity.java:23-36",
     "shows": "Foto capturada (extra urlFotoAtual), miniatura do cartaz (urlFotoThumb), nome do formato, botões voltar e confirmar",
     "hides": ""
    }
   ]
  },
  {
   "id": "atividadesVazioFrag",
   "title": "Nenhuma atividade pendente (fragment avulso)",
   "group": "Início",
   "kind": "fragment",
   "cls": "view/menus/dashboard/EmptyDashboardFragment",
   "layout": "fragment_empty_dashboard",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "classe sem referência; o layout de vazio é inflado direto pelas listas",
   "states": [
    {
     "id": "conteudo",
     "label": "Sem atividades",
     "when": "padrão — EmptyDashboardFragment.java:62-66 (classe não referenciada; o layout é inflado direto pelo DashboardListFragment)",
     "shows": "\"Nenhuma atividade pendente\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "novaEtiqueta",
   "title": "Nova etiqueta (selecione o tipo)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/NewTagActivity",
   "layout": "activity_new_tag (new_tag_item)",
   "from": [
    "etiquetas",
    "etiquetasAbas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção do tipo de etiqueta",
     "when": "padrão: ≥2 tipos — NewTagActivity.java:80-85",
     "shows": "Top bar do BaseActivity com título \"Nova Etiqueta\" (setTopbarTitle, :44); \"SELECIONE O TIPO\" + lista new_tag_type_lst (NewTagAdapter); toque abre ReadEanActivityMLKit (:88-91)",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "tagTypeLst vazio — NewTagActivity.java:73-75",
     "shows": "\"SELECIONE O TIPO\", \"Não há nenhum TIPO cadastrado no sistema.\" e \"Verifique com a administração do setor\" — no v2 NÃO existe mais o botão \"IR PARA ATIVIDADES\" (removido do layout e do código)",
     "hides": "new_tag_linear_lst"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "tagTypeLst.size()==1 — NewTagActivity.java:77-79",
     "shows": "Abre direto o leitor de EAN; ao retornar, finishOk() fecha a Activity (:51-56)",
     "hides": "lista de tipos"
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "TagsHomeComponentFragment (botão \"Nova etiqueta\", TagsHomeComponentFragment.kt:55-58) e PrintedTagsTabsComponentFragment (FAB / ação \"Nova etiqueta\", PrintedTagsTabsComponentFragment.kt:124-126)",
     "shows": "Sem extra \"params\": no v2 o modo conferência é decidido pela permissão dentro do ReadEanActivityMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEtiqueta",
   "title": "Leitor de código (etiqueta)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/eanReader/ReadEanActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "novaEtiqueta"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "painel sobre MLKitScannerActivity",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de EAN — criar etiqueta",
     "when": "padrão (instanciado por NewTagActivity/SearchTagActivity com o tipo de etiqueta) — ReadEanActivityMLKit.java:56-68",
     "shows": "Tela de câmera do GenericMLBarcodeReader: botões voltar/buscar/lanterna/trocar câmera, zoom 1x/2/3, texto \"Aponte a câmera para o código de barras\", botão \"CONCLUIR\"; bip ao ler",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando produto",
     "when": "leitura ou busca manual — ReadEanActivityMLKit.java:268 / :290",
     "shows": "CustomProgressDialog \"Carregando\" e scanner pausado",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Etiqueta criada",
     "when": "produto ativo e fora do modo conferência — ReadEanActivityMLKit.java:97-101 / :254-263",
     "shows": "Snackbar \"Etiqueta criada com sucesso\" (soma +1 se já houver etiqueta igual); scanner reativado após 2 s",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "conteúdo nulo ou SingleError — ReadEanActivityMLKit.java:79-84 / :104-106 / :298-301",
     "shows": "Snackbar \"O produto (<EAN>) não foi encontrado\"",
     "hides": ""
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "produto.getAtivo()==false — ReadEanActivityMLKit.java:84-94",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\" (Ok)",
     "hides": ""
    },
    {
     "id": "modoConferencia",
     "label": "Conferência de etiqueta",
     "when": "FeaturePermissionsSingleton.haveAcAppPermiteConferenciaEtiqueta() (AC-APP-PERMITE-CONFERENCIA-ETIQUETA) — ReadEanActivityMLKit.java:95-96 (no v2 não existe mais Params; a decisão é direta pela permissão)",
     "shows": "BigTextDialog \"Deseja criar a etiqueta?\" com descrição + valores monetários exibíveis; botões \"Fechar\" e \"Criar etiqueta\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaEtiqueta",
   "title": "Pesquisar etiqueta",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/SearchTagActivity",
   "layout": "activity_search_tag",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "declarada no Manifest; nenhum código abre",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca de produto para etiqueta",
     "when": "padrão (tela sem chamador no código — ver observação) — SearchTagActivity.java:104-127",
     "shows": "Toolbar layout_toolbar_tag com botão de scan (ibtnToolbarPrint usado como scan, visível via setToolbarIcon — :404); campo search_tag_text (hint \"Pesquise por código ou ean\"), botão buscar, lista new_tag_lst e botão grande \"LER CÓDIGO DE BARRAS\" (abre ReadEanActivityMLKit)",
     "hides": ""
    },
    {
     "id": "somenteNumeros",
     "label": "Busca numérica",
     "when": "parâmetro de sistema CONSULTAPRODUTOCODIGONUMERICO=true (SystemParam via loginVM) — SearchTagActivity.java:350 / :378-385",
     "shows": "Teclado numérico no campo de busca (InputType.TYPE_CLASS_NUMBER)",
     "hides": ""
    },
    {
     "id": "campoVazio",
     "label": "Busca sem texto",
     "when": "campo vazio ao buscar — SearchTagActivity.java:115-133",
     "shows": "Toast curto \"Campo é obrigatório.\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando",
     "when": "performSearch — SearchTagActivity.java:119",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "resultado",
     "label": "Produto encontrado",
     "when": "SearchTag com produto ativo — SearchTagActivity.java:318-339",
     "shows": "new_tag_lst visível com 1 item (SearchTagAdapter); toque cria/agrupa a etiqueta e abre LooseTagActivity (createdNow/addTag)",
     "hides": "no_results_layout"
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "produto.getAtivo()==false — SearchTagActivity.java:312-331",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\" com botão Ok",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "SingleError — SearchTagActivity.java:329-350",
     "shows": "no_results_layout visível + Toast longo \"O produto (<texto>) não foi encontrado\"",
     "hides": "new_tag_lst"
    }
   ]
  },
  {
   "id": "etiqueta",
   "title": "Detalhe da etiqueta",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/LooseTagActivity",
   "layout": "activity_loose_tag (loose_tag_information_item, layout_item_type)",
   "from": [
    "etiquetasAvulsas"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da etiqueta avulsa",
     "when": "padrão: extra tagID ≠ -1 — LooseTagActivity.java:80-85",
     "shows": "Código, EAN e descrição do produto (txtCode/txtEan/txtProduct; descrição usa produtoDescricaoEtiqueta ou, se nula, descricaoPrincipalCartaz — :378); lista tag_information_list com os dados dinâmicos exibidos no relatório (dadosDinamica com exibirRelatorio=0 removidos — :380; TagInformationAdapter formata tipo \"Monetario\" como moeda); 2 chips inflados em layoutTypes (layout_item_type): 1º com o rótulo da dinâmica comercial (tint colorPrimaryDark) e 2º com o rótulo do formato (tint laranja) — :396-410; quantidade com botões −/+ (1..99) e botão OK; link sublinhado \"alterar formato\" (:393); menu overflow com \"Alterar Dinâmica\" e \"Alterar Preço\"",
     "hides": ""
    },
    {
     "id": "semPermissaoAlterarPreco",
     "label": "Sem permissão para alterar preço",
     "when": "!FeaturePermissionsSingleton.haveAcChangePrice() — LooseTagActivity.java:169-174",
     "shows": "",
     "hides": "item de menu \"Alterar Preço\""
    },
    {
     "id": "semPermissaoAlterarDinamica",
     "label": "Sem permissão para alterar dinâmica",
     "when": "!FeaturePermissionsSingleton.haveAcChangeDynamic() — LooseTagActivity.java:178-183",
     "shows": "",
     "hides": "item de menu \"Alterar Dinâmica\""
    },
    {
     "id": "semPermissaoAlterarFormato",
     "label": "Sem permissão para alterar formato",
     "when": "!FeaturePermissionsSingleton.haveAcChangeFormat() — LooseTagActivity.java:186-191",
     "shows": "",
     "hides": "link \"alterar formato\" (updateFormatButton)"
    },
    {
     "id": "quantidadeIncrementada",
     "label": "Quantidade +1 ao abrir",
     "when": "extra addTag=true — LooseTagActivity.java:90-94",
     "shows": "txtQty inicia com quantidadeImpressao+1",
     "hides": ""
    },
    {
     "id": "quantidadeLimite",
     "label": "Limite de quantidade",
     "when": "digitar 3+ dígitos ou tocar + em 99 — LooseTagActivity.java:282 / :316-318",
     "shows": "txtQty travado em \"99\" (mínimo 1 no botão −)",
     "hides": ""
    },
    {
     "id": "descartarNova",
     "label": "Voltar descarta etiqueta recém-criada",
     "when": "extra createdNow=true e voltar — LooseTagActivity.java:227-230",
     "shows": "Etiqueta é apagada do banco ao sair (sem diálogo)",
     "hides": ""
    },
    {
     "id": "retornoAlteracao",
     "label": "Recarregar após alteração",
     "when": "onActivityResult RESULT_OK com extras (de UpdateTagSelectDynamic/UpdateTagFields/UpdateTagSelectFormat) — LooseTagActivity.java:99-112",
     "shows": "layoutTypes é esvaziado e os chips de dinâmica/formato e a lista de dados são reconstruídos com os novos valores",
     "hides": ""
    },
    {
     "id": "confirmar",
     "label": "Confirmar quantidade",
     "when": "toque em OK — LooseTagActivity.java:292-298",
     "shows": "Salva a quantidade, setResult(RESULT_OK) e apenas fecha a tela (não relança mais o Dashboard como no v1)",
     "hides": ""
    }
   ],
   "note": "inalcançável por bug: o botão de excluir do ListProductCard (ListProductCard.kt:40) segura o toque e o setOnItemClickListener de LooseTagsListFragment.kt:132 nunca dispara"
  },
  {
   "id": "etiquetaDinamica",
   "title": "Escolha a dinâmica",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagSelectDynamicActivity",
   "layout": "activity_update_tag_select_dynamic",
   "from": [
    "etiqueta",
    "etiquetaTermica"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção da dinâmica comercial",
     "when": "padrão — UpdateTagSelectDynamicActivity.java:172-201",
     "shows": "Toolbar \"Seleção Dinâmica\" (:290); texto \"Escolha a dinâmica\"; RadioGroup listRadios com um RadioButton criado em código por dinâmica comercial (rótulo da dinâmica), já marcando a dinâmica atual da etiqueta (:196-198); botão \"Avançar\"",
     "hides": ""
    },
    {
     "id": "filtroGrupoModelo",
     "label": "Dinâmicas filtradas pelo grupo de modelos da loja",
     "when": "loja atual possui GrupoModelos e há templates vinculados (dynamicsAllowed não vazio) — UpdateTagSelectDynamicActivity.java:108-123 / :175-179",
     "shows": "Somente as dinâmicas permitidas pelos templates do grupo de modelos aparecem como RadioButtons",
     "hides": "dinâmicas fora do grupo"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — UpdateTagSelectDynamicActivity.java:88-89 (some em :203)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogConfirmarDinamica",
     "label": "Confirmar troca de dinâmica",
     "when": "toque em \"Avançar\" — UpdateTagSelectDynamicActivity.java:253-263",
     "shows": "ChoiceDialog: título \"Deseja alterar a dinâmica?\", texto \"Para essa operação é necessário o preenchimento de todos os campos obrigatórios\", botões \"CANCELAR\" e \"SIM\" (verde); SIM abre UpdateTagSelectFormatActivity (:276-283)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaFormato",
   "title": "Escolha o formato",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagSelectFormatActivity",
   "layout": "activity_update_tag_select_format",
   "from": [
    "etiqueta",
    "etiquetaDinamica",
    "etiquetaTermica"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção do formato",
     "when": "padrão (changeType ≠ CHANGE_FORMAT, fluxo de troca de dinâmica) — UpdateTagSelectFormatActivity.java:131-175",
     "shows": "Toolbar \"Seleção do Formato\" (:371); \"Escolha o Formato\"; RadioButtons criados em código, um por formato (rótulo), com o formato atual pré-marcado (:165-169); botão \"Avançar\" (@string/next)",
     "hides": "txt_validacao (oculto ao haver seleção)"
    },
    {
     "id": "nenhumSelecionado",
     "label": "Nenhum formato selecionado",
     "when": "nenhum RadioButton corresponde ao formato atual (estado inicial do layout) — activity_update_tag_select_format.xml:53/68",
     "shows": "Texto de validação \"Escolha um formato\" e botão \"Avançar\" desabilitado (enabled=false no XML) até tocar num formato (UpdateTagSelectFormatActivity.java:154-158)",
     "hides": ""
    },
    {
     "id": "filtroGrupoModelo",
     "label": "Formatos filtrados por template",
     "when": "há templates da dinâmica escolhida (sem grupo de modelos ou com o grupo da loja) — UpdateTagSelectFormatActivity.java:227-245 / :139-142",
     "shows": "Apenas formatos compatíveis com a dinâmica escolhida aparecem",
     "hides": "formatos não vinculados"
    },
    {
     "id": "modoSoFormato",
     "label": "Alterar apenas o formato",
     "when": "extra changeType == ChangeTagTypeConstant.CHANGE_FORMAT (link \"alterar formato\" da LooseTagActivity) — UpdateTagSelectFormatActivity.java:100-105",
     "shows": "Botão passa a \"Concluir\"; ao tocar grava o novo formato e volta com CHANGE_FORMAT (:331-332 / :340-349)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "UpdateTagSelectFormatActivity.java:95-99 (some em :177)",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaCampos",
   "title": "Alterar campos",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/UpdateTagFieldsActivity",
   "layout": "activity_update_tag_fields",
   "from": [
    "etiqueta",
    "etiquetaFormato",
    "etiquetaTermica"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Assistente de campos da dinâmica (passo a passo)",
     "when": "padrão: DinamicaComercial carregada com campos exibirRelatorio=true — UpdateTagFieldsActivity.java:194-212",
     "shows": "Toolbar \"Alterar Campos\" (:365); barra de progresso (step/total); fieldTitle com o rótulo do campo atual; um único EditText fieldValue reconfigurado por passo; botão \"Avançar\" (no penúltimo passo vira \"SALVAR\" — :389-393); um passo por campo da dinâmica, pré-preenchido com o valor antigo da etiqueta (monetário convertido — :200-205)",
     "hides": "txt_validacao (até haver erro)"
    },
    {
     "id": "campoData",
     "label": "Campo tipo DATA",
     "when": "typeField contém \"DATA\" — UpdateTagFieldsActivity.java:532-533 / :565-595",
     "shows": "fieldValue não editável; toque abre DatePickerDialog e grava dd/MM/yyyy; DataMask mostra \"Data inválida\" ou \"Campo é obrigatório.\" em txt_validacao e desabilita o botão",
     "hides": ""
    },
    {
     "id": "campoNumerico",
     "label": "Campo NUMERICO/PERCENTUAL",
     "when": "typeField contém \"NUMERICO\" ou \"PERCENTUAL\" — UpdateTagFieldsActivity.java:534-535 / :557-563 / :597-603",
     "shows": "Teclado numérico (só dígitos), valor inicial \"0\" se vazio; NumericMask: \"O valor deve ser entre X e Y\" ou \"Valor inválido\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "campoMonetario",
     "label": "Campo MONETARIO/DECIMAL",
     "when": "typeField contém \"MONETARIO\" ou \"DECIMAL\" — UpdateTagFieldsActivity.java:536-537 / :549-555",
     "shows": "Teclado decimal com sinal, máscara monetária; MonetaryMask: \"O valor deve ser entre X e Y\" ou \"valor invalido\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "campoTexto",
     "label": "Campo TEXTO/TEXTAREA/BUSCAPRODUTO",
     "when": "typeField contém \"BUSCAPRODUTO\", \"TEXTO\" ou \"TEXTAREA\" — UpdateTagFieldsActivity.java:538-539 / :543-547",
     "shows": "Teclado de texto; TextMask: \"O tamanho deve ser entre X e Y\" + botão desabilitado",
     "hides": ""
    },
    {
     "id": "semCampos",
     "label": "Dinâmica sem campos exibíveis",
     "when": "fieldsApi vazio — UpdateTagFieldsActivity.java:211",
     "shows": "Wizard não é montado: tela fica com título/campo vazios",
     "hides": ""
    },
    {
     "id": "dadosNaoEncontrados",
     "label": "Dinâmica não encontrada",
     "when": "dc.getContent()==null — UpdateTagFieldsActivity.java:181-182",
     "shows": "Toast longo \"Dados não encontrados\"",
     "hides": ""
    },
    {
     "id": "erroRede",
     "label": "Erro de API",
     "when": "SingleError — UpdateTagFieldsActivity.java:155-162",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando / salvando",
     "when": "UpdateTagFieldsActivity.java:261 e :401",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "voltarPasso",
     "label": "Voltar",
     "when": "ibtnBack — UpdateTagFieldsActivity.java:286-290",
     "shows": "No 1º passo fecha a tela; nos demais volta ao campo anterior",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasImprimirFormato",
   "title": "Imprimir (formatos de etiqueta)",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/FormatTagsGroupActivity",
   "layout": "activity_format_tags_group (format_tag_group_masonry_view)",
   "from": [
    "etiquetasAbas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — escolha do formato",
     "when": "padrão: etiquetas locais agrupadas por formato — FormatTagsGroupActivity.java:163-215",
     "shows": "Toolbar \"Imprimir\" (:161); grade (RecyclerView) com um card por formato: nome (truncado em 29 caracteres se >30 — :183-187), \"<n> Etiqueta (s)\" e \"<altura> X <largura>\"; toque abre PrintTagsActivity do grupo (:244-259)",
     "hides": ""
    },
    {
     "id": "cardHorizontal",
     "label": "Card de formato horizontal",
     "when": "formato com altura < largura — FormatTagsGroupActivity.java:188-194 / :199-211",
     "shows": "Variante horizontal do card (formatNameH/pageNumberH/formatSizeH/formatImageH visíveis)",
     "hides": "versão vertical do nome, quantidade, tamanho e imagem"
    },
    {
     "id": "todosImpressos",
     "label": "Todos os formatos impressos",
     "when": "retorno RESULT_OK de PrintTagsActivity e lista recarregada vazia — FormatTagsGroupActivity.java:134-141",
     "shows": "Tela fecha sozinha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetasImprimir",
   "title": "Imprimir etiquetas",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/tags/PrintTagsActivity",
   "layout": "activity_print (savetag_modal, tags_error_modal)",
   "from": [
    "etiquetasImprimirFormato",
    "etiquetasAbas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir Etiquetas — com impressora",
     "when": "padrão: loja com impressoras compatíveis com o formato (getStoreContent) — PrintTagsActivity.java:352-356 / :463-483",
     "shows": "Toolbar \"Imprimir Etiquetas\" (:768); \"Número de Páginas\" (txtQtyPages, atualizado pela API — :382) e \"Quantidade de Produtos\"; \"CONFIGURAÇÃO DA PÁGINA\" com spinner de formatos de impressão; \"IMPRESSORAS DISPONÍVEIS\" com spinner; botão \"IMPRIMIR\" (configurePrintButton, :193-199)",
     "hides": "botões Download e SALVAR"
    },
    {
     "id": "semImpressoraDownload",
     "label": "Sem impressora — com permissão de download",
     "when": "lista de impressoras vazia e FeaturePermissionsSingleton.haveDownloadPermission() — PrintTagsActivity.java:156-158 / :166-167 / :200-206",
     "shows": "Botão \"Download\" (gera PDF e baixa)",
     "hides": "botão IMPRIMIR, spinner e rótulo de impressoras, SALVAR"
    },
    {
     "id": "semImpressoraSalvar",
     "label": "Sem impressora e sem permissão de download",
     "when": "lista de impressoras vazia e !haveDownloadPermission() — PrintTagsActivity.java:168-169 / :208-214",
     "shows": "Botão \"SALVAR\" (apenas registra; Toast \"Etiquetas salvas com sucesso\")",
     "hides": "IMPRIMIR, spinner/rótulo de impressoras, Download"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Formato sem configuração de página",
     "when": "nenhum mosaico/formato de impressão para as etiquetas (formatLstName vazio) — PrintTagsActivity.java:221-224 / :229-233",
     "shows": "layout_page_error \"Configuração de página não cadastrada\", texto \"Contate o administrador do setor\"; botão IMPRIMIR vira \"Voltar para Etiquetas Avulsas\" e só fecha a tela",
     "hides": "layout_page_configuration"
    },
    {
     "id": "carregando",
     "label": "Carregando / salvando etiquetas",
     "when": "saveTag/getStoreContent/print — PrintTagsActivity.java:241, :668, :748, :870-871",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF",
     "when": "status do PDF com páginas — PrintTagsActivity.java:531-540 / :603-616",
     "shows": "CustomProgressDialog determinado (0–100) com mensagem \"Gerando PDF: página(s) X de Y\"; depois \"Realizando download do pdf\" (:782)",
     "hides": ""
    },
    {
     "id": "dialogInconsistencias",
     "label": "Etiquetas com inconsistência",
     "when": "saveTag retornou null e há getTagsErrorResponse() — PrintTagsActivity.java:342-343 / :266-299",
     "shows": "AlertDialog (savetag_modal, não cancelável): ícone de alerta, \"Encontramos N etiqueta(s) com inconsistência(s).\", \"Deseja continuar?\", link sublinhado \"Ver detalhes de erros\" (abre ShowPosterErrors \"Etiquetas com problemas\"), botões \"NÃO\" (fecha a tela) e \"SIM\" (reenvia)",
     "hides": ""
    },
    {
     "id": "dialogErroImpressao",
     "label": "Erro ao salvar etiquetas",
     "when": "saveTag null sem detalhes — PrintTagsActivity.java:344-345 / :309-323",
     "shows": "AlertDialog tags_error_modal: \"Foram encontradas inconsistências nas etiquetas selecionadas.\", \"Entre em contato com o seu administrador.\", botão \"OK\" (fecha a tela)",
     "hides": "link \"Ver detalhes de erros\" (showDetails2 GONE)"
    },
    {
     "id": "erroRede",
     "label": "Erro de API",
     "when": "SingleError (exceto tipo 29) — PrintTagsActivity.java:443-457 / :585-591",
     "shows": "Toast longo com a mensagem; esconde \"CONFIGURAÇÃO DA PÁGINA\", spinner de formatos e todos os botões (hiddenSaveButtons)",
     "hides": "configuração de página e botões"
    },
    {
     "id": "erroLimitePdf",
     "label": "Limite de tentativas do PDF",
     "when": "erro tipo 29 repetido ≥ maxTryGeneratePdf — PrintTagsActivity.java:491-497",
     "shows": "Toast \"Erro na geração do pdf, limite de tentativas excedida\"",
     "hides": ""
    },
    {
     "id": "sucessoImpressao",
     "label": "Impressão enviada",
     "when": "printLD — PrintTagsActivity.java:363-372",
     "shows": "Toast \"Etiquetas enviadas para impressão com sucesso\"; apaga as etiquetas impressas e fecha (com o grupo de formato, se houver)",
     "hides": ""
    },
    {
     "id": "grupoFormato",
     "label": "Impressão de um grupo de formato",
     "when": "extra \"tagGroupsByFormat\" (vindo de FormatTagsGroupActivity) — PrintTagsActivity.java:178-185",
     "shows": "\"Quantidade de Produtos\" = quantidade do grupo; somente as etiquetas daquele formato são salvas/impressas",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorTermico",
   "title": "Leitor de código (etiqueta térmica)",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "view/menus/termicTags/TermicReadEanActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_printer_toolbar",
   "from": [
    "termicas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de EAN — etiqueta térmica",
     "when": "padrão — TermicReadEanActivityMLKit.java:43-53",
     "shows": "Câmera do GenericMLBarcodeReader (sem toolbar de impressora): voltar/buscar/lanterna/trocar câmera, zoom, \"Aponte a câmera para o código de barras\", botão \"CONCLUIR\"",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Buscando produto",
     "when": "leitura/busca — TermicReadEanActivityMLKit.java:167 / :181",
     "shows": "CustomProgressDialog \"Carregando\"; bip e scanner desligados até 2 s após a resposta",
     "hides": ""
    },
    {
     "id": "naoEncontrado",
     "label": "Produto não encontrado",
     "when": "conteúdo nulo ou SingleError — TermicReadEanActivityMLKit.java:66-68 / :142-152 / :191-194",
     "shows": "Snackbar \"O produto (<EAN>) não foi encontrado\"",
     "hides": ""
    },
    {
     "id": "produtoInativo",
     "label": "Produto inativo",
     "when": "getAtivo()==false — TermicReadEanActivityMLKit.java:71-74",
     "shows": "SimpleDialogComp \"Aviso\" / \"Produto selecionado encontra-se inativo.\"",
     "hides": ""
    },
    {
     "id": "encontrado",
     "label": "Produto encontrado",
     "when": "produto ativo — TermicReadEanActivityMLKit.java:77-139",
     "shows": "Apaga todas as etiquetas locais, grava a nova e abre TermicLooseTagActivity (tagID + EtiquetaImpressaoPojo)",
     "hides": ""
    }
   ]
  },
  {
   "id": "etiquetaTermica",
   "title": "Etiqueta térmica",
   "group": "Etiquetas térmicas",
   "kind": "activity",
   "cls": "view/menus/termicTags/TermicLooseTagActivity",
   "layout": "activity_loose_tag",
   "from": [
    "leitorTermico"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da etiqueta térmica",
     "when": "padrão — TermicLooseTagActivity.java:112-128",
     "shows": "Mesmo layout de LooseTagActivity (activity_loose_tag): código, EAN, descrição, lista de dados dinâmicos exibíveis, chips inflados de dinâmica e formato (:694-707), quantidade −/+ (1..99); botão principal com texto trocado para \"Imprimir\" (:272); menu overflow \"Alterar Dinâmica\"/\"Alterar Preço\"",
     "hides": "link \"alterar formato\" — sempre GONE (:247)"
    },
    {
     "id": "semPermissaoAlterarPreco",
     "label": "Sem permissão para alterar preço",
     "when": "!haveAcChangePrice() — TermicLooseTagActivity.java:225-229",
     "shows": "",
     "hides": "item \"Alterar Preço\""
    },
    {
     "id": "semPermissaoAlterarDinamica",
     "label": "Sem permissão para alterar dinâmica",
     "when": "!haveAcChangeDynamic() — TermicLooseTagActivity.java:234-238",
     "shows": "",
     "hides": "item \"Alterar Dinâmica\""
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora conectada",
     "when": "ZebraPrinter.getActiveService()==null — TermicLooseTagActivity.java:140-141",
     "shows": "Tela fecha imediatamente",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Salvando / imprimindo",
     "when": "saveTag no onCreate e printTag — TermicLooseTagActivity.java:405 / :536",
     "shows": "CustomProgressDialog com mensagem dinâmica do progresso da impressão (msg do ZebraPrinter ou vazio — :576-581)",
     "hides": ""
    },
    {
     "id": "erroSalvar",
     "label": "Erro ao salvar etiqueta",
     "when": "resposta de erro/exceção/falha do saveTag — TermicLooseTagActivity.java:439-446 / :449-455 / :471-477 / :493-499",
     "shows": "PopupDialog tema de erro \"Oops!\" com: a descrição do erro da etiqueta, a exceção, \"Ocorreu um erro inesperado.\" ou \"Null save tag list\"",
     "hides": ""
    },
    {
     "id": "erroImpressao",
     "label": "Erro ao imprimir",
     "when": "falha no download/impressão do PDF térmico — TermicLooseTagActivity.java:565-571 / :588-594 / :623-629 / :637-643",
     "shows": "PopupDialog \"Oops!\" com \"Houve um erro ao imprimir a tag, entre em contato com o administrador.\", \"Download canceled\", \"Nenhuma impressora conectada foi encontrada\" ou \"Error: <exceção>\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Etiqueta impressa",
     "when": "PDF convertido em ZPL e enviado — TermicLooseTagActivity.java:603-612",
     "shows": "Toast curto \"Etiqueta impressa com sucesso\" e a tela fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTipoEtiqueta",
   "title": "Auditoria · tipo de etiqueta",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/tagReader/SelectTagTypeActivity",
   "layout": "activity_new_tag",
   "from": [
    "auditoria"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Auditoria — seleção do tipo de etiqueta",
     "when": "padrão: ≥2 tipos — SelectTagTypeActivity.java:91-96",
     "shows": "Top bar do BaseActivity com título \"SELECIONE O TIPO\" (setTopbarTitle(select_type), :45); lista NewTagAdapter; toque abre CameraAuditPortableActivityMLKit (:99-101 / :104-113)",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia — SelectTagTypeActivity.java:83-85",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\" e \"Verifique com a administração do setor\" (sem botão \"IR PARA ATIVIDADES\" no v2)",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "size()==1 — SelectTagTypeActivity.java:87-89",
     "shows": "Abre direto a câmera; finishOk() ao retornar (:61-66)",
     "hides": "lista"
    },
    {
     "id": "fimAuditoria",
     "label": "Auditoria encerrada",
     "when": "onFinishAudit — SelectTagTypeActivity.java:106-111",
     "shows": "Relança MenuActivity com fragType=1 (limpa a pilha)",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "CommonAuditActivity.onStartAuditPressed (CommonAuditActivity.java:12-15)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaTermicaTipoEtiqueta",
   "title": "Auditoria térmica · tipo de etiqueta",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/SelectTagTypeActivity",
   "layout": "activity_new_tag",
   "from": [
    "auditoriaTermica"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Auditoria térmica — seleção do tipo",
     "when": "padrão: ≥2 tipos — SelectTagTypeActivity.java:90-95",
     "shows": "Top bar com título \"SELECIONE O TIPO\" (:44); lista NewTagAdapter (sem filtro de impressora térmica); toque abre TermicCameraAuditPortableActivityMLKit (:98-100 / :103-112)",
     "hides": "new_tag_linear_empty"
    },
    {
     "id": "vazio",
     "label": "Nenhum tipo cadastrado",
     "when": "lista vazia — SelectTagTypeActivity.java:82-84",
     "shows": "\"Não há nenhum TIPO cadastrado no sistema.\" e \"Verifique com a administração do setor\" (sem botão \"IR PARA ATIVIDADES\")",
     "hides": "lista"
    },
    {
     "id": "tipoUnico",
     "label": "Tipo único — pula para a câmera",
     "when": "size()==1 — SelectTagTypeActivity.java:86-88",
     "shows": "Abre direto a câmera térmica; finishOk() ao retornar",
     "hides": "lista"
    },
    {
     "id": "fimAuditoria",
     "label": "Auditoria encerrada",
     "when": "onFinishAudit — SelectTagTypeActivity.java:105-110",
     "shows": "Relança MenuActivity com fragType=1",
     "hides": ""
    },
    {
     "id": "origem",
     "label": "Quem abre",
     "when": "TermicAuditActivity.onStartAuditPressed (TermicAuditActivity.java:12-15)",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoria",
   "title": "Leitor da auditoria de preços",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/tagReader/CameraAuditPortableActivityMLKit",
   "layout": "activity_mlkit_scanner (painel de auditoria)",
   "from": [
    "auditoriaTipoEtiqueta"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria (QR Code)",
     "when": "padrão — CameraAuditPortableActivityMLKit.kt:32-49",
     "shows": "Câmera GenericMLBarcodeReader lendo só QR Code; botão de busca manual oculto (:34); texto inferior \"Aponte a câmera para o QR Code\" (:37); botão inferior \"VER RELATÓRIO\" (:41); sobreposição AuditCanvasDrawer desenhada sobre cada QR lido",
     "hides": "botão buscar"
    },
    {
     "id": "cardPrecoOk",
     "label": "Card verde \"Preço OK\"",
     "when": "preço da etiqueta confere com preço/oferta da carga — AuditCanvasDrawer.java:385-399",
     "shows": "Card verde sobre o QR com ícone ✓, \"Preço OK\" e \"R$ <preço>\"; bip ok",
     "hides": ""
    },
    {
     "id": "cardDivergente",
     "label": "Card amarelo \"Enviado para impressão\"",
     "when": "preço divergente — AuditCanvasDrawer.java:365-383",
     "shows": "Card amarelo com ícone de impressora, \"Enviado para impressão\", \"Preço correto: R$ x\" e \"Preço atual: R$ y\"; bip de impressão",
     "hides": ""
    },
    {
     "id": "cardNaoEncontrado",
     "label": "Card vermelho \"Produto não encontrado\"",
     "when": "produto do QR não está na carga — AuditCanvasDrawer.java:402-416",
     "shows": "Card vermelho com ícone, \"Produto não encontrado\" e \"Código: <código>\"; bip de erro",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR Code inválido",
     "when": "executeBeep(3) — CameraAuditPortableActivityMLKit.kt:78-94",
     "shows": "Bip de erro + Toast longo \"QRcode com dados inválidos\" (debounce de 5 s)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar / botão voltar — CameraAuditPortableActivityMLKit.kt:98-125",
     "shows": "ChoiceDialog com ícone de alerta: \"Sair da auditoria\", \"As leituras realizadas até o momento serão perdidas\", botões \"NÃO\" e \"SIM\" (vermelho); SIM apaga leituras e encerra",
     "hides": ""
    },
    {
     "id": "verRelatorio",
     "label": "Ver relatório",
     "when": "botão \"VER RELATÓRIO\" — CameraAuditPortableActivityMLKit.kt:127-134",
     "shows": "Abre PriceAuditReportActivity com tagType",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoriaTermica",
   "title": "Leitor da auditoria térmica",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/TermicCameraAuditPortableActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_printer_toolbar",
   "from": [
    "auditoriaTermicaTipoEtiqueta"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria térmica",
     "when": "padrão — TermicCameraAuditPortableActivityMLKit.kt:56-86",
     "shows": "PrinterGenericMLBarcodeReader: toolbar superior com ícone e status da impressora (\"Verificando impressora\" laranja → \"Impressora conectada\" verde / \"Impressora desconectada\" vermelho); câmera de QR; busca oculta (:58); \"Aponte a câmera para o QR Code\" (:61); botão inferior \"CONCLUIR\" (texto padrão) que apaga as leituras e encerra (:65-70); cards do TermicAuditCanvasDrawer (verde \"Preço OK\", amarelo \"Enviado para impressão\", vermelho \"Produto não encontrado\")",
     "hides": "botão buscar"
    },
    {
     "id": "dialogImprimirDePor",
     "label": "Imprimir etiqueta — dinâmica DE-POR",
     "when": "divergência e codeDynamic == \"DE-POR\" — TermicCameraAuditPortableActivityMLKit.kt:191-215",
     "shows": "CustomDialog não cancelável com título amarelo \"Imprimir etiqueta\", \"Deseja gerar uma etiqueta com o preço correto?\", bloco info: descrição, \"Preco De: R$ x\", \"Preco Por: R$ y\"; botões \"Cancelar\" e \"Imprimir\"",
     "hides": ""
    },
    {
     "id": "dialogImprimirFidelidade",
     "label": "Imprimir etiqueta — FIDELIDADE",
     "when": "codeDynamic == \"FIDELIDADE\" — TermicCameraAuditPortableActivityMLKit.kt:217-242",
     "shows": "Mesmo diálogo com \"Preco Regular: R$ x\" e \"Preco Fidelidade: R$ y\"",
     "hides": ""
    },
    {
     "id": "dialogImprimirRegular",
     "label": "Imprimir etiqueta — REGULAR",
     "when": "codeDynamic == \"REGULAR\" — TermicCameraAuditPortableActivityMLKit.kt:243-266",
     "shows": "Mesmo diálogo só com \"Preco Regular: R$ x\"",
     "hides": ""
    },
    {
     "id": "buscandoDescricao",
     "label": "Buscando descrição do produto",
     "when": "produto sem descrição — TermicCameraAuditPortableActivityMLKit.kt:174-179 / :88-104",
     "shows": "CustomProgressDialog \"Carregando\" até obter o produto; depois abre o diálogo de impressão",
     "hides": ""
    },
    {
     "id": "imprimindo",
     "label": "Gerando/enviando etiqueta",
     "when": "\"Imprimir\" — TermicCameraAuditPortableActivityMLKit.kt:275-283 / :296-321",
     "shows": "Toasts \"Etiqueta sendo gerada\" e \"Pdf pronto e sendo enviado para impressão\"; progress dialog durante o download/impressão",
     "hides": ""
    },
    {
     "id": "erroPdf",
     "label": "Erros de impressão",
     "when": "PDF sem URL / falhas após 3 tentativas / SingleError — TermicCameraAuditPortableActivityMLKit.kt:115 / :144-160 / :72-77",
     "shows": "Toasts \"Ocorreu erro na geracao do pdf, tente novamente\", \"Não foi possível imprimir a etiqueta térmica mesmo após 3 tentativas.\" ou a mensagem de erro",
     "hides": ""
    },
    {
     "id": "impressoraDesconectada",
     "label": "Impressora desconectada",
     "when": "ZebraPrinter onPrinterDisconnected com requestActiveConnectionToProceed — PrinterGenericMLBarcodeReader.java:76-100",
     "shows": "PopupDialog de alerta \"Impressora desconectada\" / \"A conexão bluetooth com a impressora térmica foi perdida!\" com botão \"Conectar\" (fecha a câmera)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar — TermicCameraAuditPortableActivityMLKit.kt:326-352",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR inválido",
     "when": "executeBeep(3) — TermicCameraAuditPortableActivityMLKit.kt:384-398",
     "shows": "Toast \"QRcode com dados inválidos\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorAuditoriaCartaz",
   "title": "Leitor da auditoria de cartazes",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/poster/PosterAuditMLKit",
   "layout": "activity_mlkit_scanner",
   "from": [
    "auditoriaCartazes"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera de auditoria de cartazes",
     "when": "padrão — PosterAuditMLKit.java:65-107",
     "shows": "Câmera de QR; busca oculta (:68); botão inferior \"VER RELATÓRIO\" (:69) → PosterAuditReportActivity (:174-177); \"Aponte a câmera para o QR Code\" (:77); cards do PosterAuditCanvasDrawer",
     "hides": "botão buscar"
    },
    {
     "id": "dialogDivergencia",
     "label": "Divergência no cartaz",
     "when": "PosterAuditCanvasDrawer.onChangesDetected — PosterAuditMLKit.java:217-251",
     "shows": "MaterialAlertDialog não cancelável \"Divergência\" / \"Produto deste cartaz possui divergência, será necessário criar um novo.\" + código; botões \"Cancelar\" e \"Criar cartaz\" (busca dados e abre PosterMainActivity com isAudit=true — :139-144)",
     "hides": ""
    },
    {
     "id": "erroProduto",
     "label": "Erro ao buscar produto",
     "when": "SingleError do ProductViewModel — PosterAuditMLKit.java:115-122",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair da auditoria",
     "when": "voltar — PosterAuditMLKit.java:157-160 / :188-214",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    },
    {
     "id": "qrInvalido",
     "label": "QR inválido",
     "when": "executeBeep(3) — PosterAuditMLKit.java:287-305",
     "shows": "Toast \"QRcode com dados inválidos\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaResumo",
   "title": "Auditoria de Preços (resumo)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditReportActivity",
   "layout": "activity_price_audit_report",
   "from": [
    "leitorAuditoria"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo da auditoria (preços)",
     "when": "padrão — PriceAuditReportActivity.java:191-200",
     "shows": "Toolbar \"Auditoria de Preços\"; blocos com contadores formatados em código: \"<n> auditados\", \"<n> corretos\", \"<n> divergentes\", \"<n> não encontrados\"; botão \"Concluir auditoria\" (finish_audit_btn)",
     "hides": ""
    },
    {
     "id": "semLeituras",
     "label": "Nada auditado",
     "when": "totalQty < 1 — PriceAuditReportActivity.java:197-199",
     "shows": "",
     "hides": "botão de concluir auditoria"
    },
    {
     "id": "dialogConcluir",
     "label": "Confirmar conclusão",
     "when": "toque em concluir — PriceAuditReportActivity.java:87-100",
     "shows": "ChoiceDialog \"Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?\" com \"CANCELAR\" e \"CONCLUIR\" (verde)",
     "hides": ""
    },
    {
     "id": "nadaParaImprimir",
     "label": "Nada para imprimir",
     "when": "confirmar com 0 divergentes — PriceAuditReportActivity.java:211-222",
     "shows": "Toast \"Não há nada gerado para impressão nesta auditoria\" e volta ao MenuActivity (fragType=1)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Gerando lote",
     "when": "confirmar com divergentes — PriceAuditReportActivity.java:210-212",
     "shows": "CustomProgressDialog; depois abre PriceAuditPrintListActivity (:176-183)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Falha ao enviar relatório",
     "when": "SingleError — PriceAuditReportActivity.java:169-172 / :185-188",
     "shows": "SimpleDialogComp \"Aviso\" / \"Não foi possível completar o processo de auditoria, entre em contato com o administrador.\" (Ok)",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair após envio",
     "when": "voltar com auditFinishId ≠ 0 — PriceAuditReportActivity.java:114-118 / :124-154",
     "shows": "ChoiceDialog \"Sair da auditoria\" / \"As leituras realizadas até o momento serão perdidas\" (NÃO/SIM)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaCartazResumo",
   "title": "Resumo da auditoria (cartazes)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/poster/PosterAuditReportActivity",
   "layout": "activity_poster_audit_report",
   "from": [
    "leitorAuditoriaCartaz"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Resumo da auditoria (cartazes)",
     "when": "padrão — PosterAuditReportActivity.java:296-305",
     "shows": "Toolbar \"Resumo da auditoria\"; contadores \"<n> auditados\", \"<n> corretos\", \"<n> divergentes\", \"<n> não encontrados\"; botão concluir",
     "hides": ""
    },
    {
     "id": "semLeituras",
     "label": "Nada auditado",
     "when": "totalQty < 1 — PosterAuditReportActivity.java:302-305",
     "shows": "",
     "hides": "botão concluir"
    },
    {
     "id": "dialogConcluir",
     "label": "Confirmar conclusão",
     "when": "toque em concluir — PosterAuditReportActivity.java:97-131",
     "shows": "ChoiceDialog \"Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?\" (CANCELAR/CONCLUIR)",
     "hides": ""
    },
    {
     "id": "nadaParaImprimir",
     "label": "Nada para imprimir",
     "when": "0 divergentes — PosterAuditReportActivity.java:112-120",
     "shows": "Toast \"Não há nada gerado para impressão nesta auditoria\" e volta ao MenuActivity",
     "hides": ""
    },
    {
     "id": "assistenteImpressao",
     "label": "Assistente de impressão de cartazes",
     "when": "há divergentes — PosterAuditReportActivity.java:156-210",
     "shows": "Abre GenericPosterPrintAssist com os cartazes candidatos; ao voltar com tudo impresso (onResume printedAll — :215-228) envia relatório e volta ao MenuActivity",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Falha",
     "when": "SingleError — PosterAuditReportActivity.java:274-278 / :291-294",
     "shows": "SimpleDialogComp \"Aviso\" / \"Não foi possível completar o processo de auditoria, entre em contato com o administrador.\"",
     "hides": ""
    },
    {
     "id": "dialogSairAuditoria",
     "label": "Sair após envio",
     "when": "voltar com auditFinishId ≠ 0 — PosterAuditReportActivity.java:144-152 / :231-259",
     "shows": "ChoiceDialog \"Sair da auditoria\" (NÃO/SIM)",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaListaImpressao",
   "title": "Lista de impressão da auditoria",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditPrintListActivity",
   "layout": "activity_price_audit_print_list (layout_toolbar_audit_list, item_price_audit)",
   "from": [
    "auditoriaResumo",
    "auditoriaCartazResumo"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de etiquetas a imprimir",
     "when": "padrão — PriceAuditPrintListActivity.java:85-89",
     "shows": "Toolbar com \"<n> etiquetas\" (:98-101); lista AuditListAdapter (descrição, GTIN, dinâmica, quantidade editável); botão imprimir → PriceAuditFormatTagsGroupActivity",
     "hides": ""
    },
    {
     "id": "comData",
     "label": "Data na toolbar",
     "when": "há itens preparados para impressão — PriceAuditPrintListActivity.java:91-96 / :108-111",
     "shows": "Subtítulo com a data/descrição da auditoria (audit_list_date)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PriceAuditPrintListActivity.java:77-81",
     "shows": "Toast longo com a mensagem ou \"Ocorreu um erro inesperado.\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaFormato",
   "title": "Imprimir (formato da auditoria)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PriceAuditFormatTagsGroupActivity",
   "layout": "activity_price_audit_format_tags_group",
   "from": [
    "auditoriaListaImpressao"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — formatos da auditoria",
     "when": "padrão — PriceAuditFormatTagsGroupActivity.java:68-82",
     "shows": "Toolbar \"Imprimir\"; \"Selecione o formato que deseja enviar para impressão:\"; RecyclerView com um card por formato (SignalingFormatGroupAdapter) → PrintAuditActivity",
     "hides": ""
    },
    {
     "id": "todosImpressos",
     "label": "Tudo impresso",
     "when": "grupos vazios ao (re)carregar — PriceAuditFormatTagsGroupActivity.java:58-59",
     "shows": "Apaga o conteúdo da auditoria e fecha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "auditoriaImprimir",
   "title": "Configuração de impressão (auditoria)",
   "group": "Auditoria",
   "kind": "activity",
   "cls": "view/menus/priceAudit/PrintAuditActivity",
   "layout": "activity_print_settings",
   "from": [
    "auditoriaFormato"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir (auditoria)",
     "when": "padrão — PrintAuditActivity.java:106-123",
     "shows": "Toolbar com título \"Imprimir Etiquetas\" ou \"Imprimir Cartazes\" conforme a sinalização (getToolBarTitle — :84); \"TIPO DE PAPEL\" com spinner de formatos",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Com impressora do formato",
     "when": "showPrinter (impressoras da loja compatíveis — :331-337) — PrintAuditActivity.java:107-112",
     "shows": "\"IMPRESSORAS DISPONÍVEIS\" + spinner + botão \"IMPRIMIR\"",
     "hides": "Download"
    },
    {
     "id": "soDownload",
     "label": "Download",
     "when": "sem impressora e haveDownloadPermission() — PrintAuditActivity.java:113-118",
     "shows": "Botão \"DOWNLOAD\"",
     "hides": "IMPRIMIR, spinner e rótulo de impressoras"
    },
    {
     "id": "soSalvar",
     "label": "Somente salvar",
     "when": "sem impressora e sem permissão de download — PrintAuditActivity.java:119-122",
     "shows": "Botão \"SALVAR\"",
     "hides": "switch \"Imprimir Fundo?\""
    },
    {
     "id": "switchFundo",
     "label": "Imprimir fundo",
     "when": "canSelectedTheme(): há etiquetas e sinalização é cartaz — PrintAuditActivity.java:125-130",
     "shows": "Switch \"Imprimir Fundo?\"",
     "hides": ""
    },
    {
     "id": "resultado",
     "label": "Retornos",
     "when": "saveTag/print — PrintAuditActivity.java:258-275",
     "shows": "Toasts \"Serviço indisponível, tente novamente mais tarde.\", \"Etiquetas salvas com sucesso\" ou \"Etiquetas enviadas para impressão com sucesso\"",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PrintAuditActivity.java:151-162",
     "shows": "Toast com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "opcoesImpressora",
   "title": "Você irá utilizar qual impressora?",
   "group": "Auditoria",
   "kind": "sheet",
   "cls": "view/menus/priceAudit/OptionsPrinterBottomSheet",
   "layout": "options_printer_bottom_sheet",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "showOptionsPrinter() está comentado em BaseAuditFragment",
   "states": [
    {
     "id": "conteudo",
     "label": "Opções de impressora (bottom sheet)",
     "when": "padrão — OptionsPrinterBottomSheet.kt:14-18 — ATENÇÃO: só é instanciado em código comentado (BaseAuditFragment.java:230-257); tela morta",
     "shows": "Bottom sheet com opções \"impressora portátil\", \"impressora comum\" e \"cancelar\"; cada toque é repassado ao listener",
     "hides": ""
    }
   ]
  },
  {
   "id": "impressoras",
   "title": "Impressora Portátil",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/MobilePrintersConnectActivity",
   "layout": "activity_mobile_printers_connect (item_mobile_printer, menu_add_printer)",
   "from": [
    "etiquetas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Impressora Portátil",
     "when": "padrão: permissão bluetooth concedida e há impressoras salvas — MobilePrintersConnectActivity.kt:138-149 / :192-238",
     "shows": "Toolbar \"Impressora Portátil\" com ação de menu (ícone) \"adicionar impressora\" → ManualPrinterConnectActivity (:151-162); seção \"Dispositivos Pareados anteriormente\" com lista recycle_mobilePrinters (item_mobile_printer: nome, endereço MAC, ação \"Conectar\"); botão \"Buscar nova impressora\" (SearchPrintersActivity)",
     "hides": "\"Impressoras pareadas\" e sua lista (até haver impressora conectada)"
    },
    {
     "id": "impressoraConectada",
     "label": "Com impressora conectada",
     "when": "viewModel.getAllConnectPrinters() não vazio — MobilePrintersConnectActivity.kt:195-216",
     "shows": "\"Impressoras pareadas\" + recycle_mobilePrintersConnect visíveis; o item conectado mostra ícone de impressora ativo e ação \"Desconectar\" (MobilePrintersConnectAdapter.kt:47-54); toque desconecta",
     "hides": ""
    },
    {
     "id": "semImpressoraSalva",
     "label": "Nenhuma impressora salva",
     "when": "hasPrinterDatabase == false na 1ª vez — MobilePrintersConnectActivity.kt:143-146",
     "shows": "Abre automaticamente SearchPrintersActivity",
     "hides": ""
    },
    {
     "id": "desconectada",
     "label": "Desconectada",
     "when": "STATE_DISCONNECTED/STATE_ERROR_CONNECT ou removePairedDevice — MobilePrintersConnectActivity.kt:84-92 / :287-292",
     "shows": "",
     "hides": "\"Impressoras pareadas\" e sua lista"
    },
    {
     "id": "carregando",
     "label": "Carregando / conectando",
     "when": "loadItems, connectPrint, reconnectPrint — MobilePrintersConnectActivity.kt:193-194 / :314 / :359",
     "shows": "CustomProgressDialog \"Carregando\" (cancelável)",
     "hides": ""
    },
    {
     "id": "semPermissaoBluetooth",
     "label": "Permissão bluetooth negada",
     "when": "BluetoothPermission.PERMISSION_DENIED — MobilePrintersConnectActivity.kt:107-112",
     "shows": "PopupDialog \"Ops!\" / \"Não é possível conectar impressoras sem a permissão bluetooth!\" (OK)",
     "hides": ""
    },
    {
     "id": "bluetoothDesligado",
     "label": "Bluetooth desligado",
     "when": "REQUEST_ENABLE — MobilePrintersConnectActivity.kt:113-116 / :166-173",
     "shows": "Diálogo do sistema para ligar o bluetooth; se recusado: PopupDialog \"Tente outra conexão\" / \"Não foi possível conectar nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    },
    {
     "id": "erroConexao",
     "label": "Falha ao conectar",
     "when": "connectPrint (flavor sem ALLOW_NON_ZEBRA_BLUETOOTH_CONNECTIONS) ou reconnectPrint após 3 tentativas — MobilePrintersConnectActivity.kt:317 / :344-352 / :376-385",
     "shows": "PopupDialog \"Tente outra conexão\" com \"Não foi possível conectar na impressora previamente conectada\" ou \"...nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscarImpressoras",
   "title": "Buscar nova impressora",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/SearchPrintersActivity",
   "layout": "activity_search_printers",
   "from": [
    "impressoras"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Buscar nova impressora",
     "when": "padrão: descoberta bluetooth encontrou dispositivos — SearchPrintersActivity.kt:120-129 / :205-221",
     "shows": "Toolbar \"Buscar nova impressora\"; lista recycle_printers com os dispositivos encontrados (nome/MAC, \"Conectar\")",
     "hides": "printer_not_fount_container"
    },
    {
     "id": "verificandoBluetooth",
     "label": "Verificando bluetooth",
     "when": "hasPrinter == false — SearchPrintersActivity.kt:53 / :56-61",
     "shows": "CustomProgressDialog \"Verificando se o seu bluetooth está ligado\"",
     "hides": ""
    },
    {
     "id": "procurando",
     "label": "Procurando impressoras",
     "when": "DISCOVERY_STARTED — SearchPrintersActivity.kt:116-119 / :184-187",
     "shows": "CustomProgressDialog \"Procurando impressoras ao redor\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Nenhuma impressora encontrada",
     "when": "DISCOVERY_FINISH sem dispositivos — SearchPrintersActivity.kt:125-126 / :189-203",
     "shows": "printer_not_fount_container: \"Nenhuma impressora encontrada\" + texto (reaproveitado) \"Você não criou nenhuma etiqueta até o momento...\"; também PopupDialog \"Nenhuma impressora encontrada\" / \"Verifique se o bluetooth da impressora portátil está ligada e tente novamente\" (:64-67)",
     "hides": "lista"
    },
    {
     "id": "naoEhImpressora",
     "label": "Dispositivo não é impressora",
     "when": "getPrinterZebra()==null — SearchPrintersActivity.kt:223-243",
     "shows": "PopupDialog \"Tente outra conexão\" / \"O dispositivo que você tentou se conectar não é uma impressora portátil.\" (Ok)",
     "hides": ""
    },
    {
     "id": "bluetoothRecusado",
     "label": "Bluetooth não ligado",
     "when": "usuário recusa ligar o bluetooth — SearchPrintersActivity.kt:168-175",
     "shows": "PopupDialog \"Tente outra conexão\" / \"Não foi possível conectar nessa impressora selecicionada, verifique se ela está ligada\"",
     "hides": ""
    },
    {
     "id": "conectado",
     "label": "Conectado",
     "when": "STATE_CONNECTED — SearchPrintersActivity.kt:132-139",
     "shows": "Fecha com RESULT_OK",
     "hides": ""
    }
   ]
  },
  {
   "id": "impressoraManual",
   "title": "Adicionar impressora",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/priceAudit/termic/ManualPrinterConnectActivity",
   "layout": "activity_manual_printer_connect",
   "from": [
    "impressoras"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Adicionar impressora (manual)",
     "when": "padrão — ManualPrinterConnectActivity.kt:31-65",
     "shows": "Toolbar \"Adicionar impressora\"; \"Preencha os campos\"; campos \"Apelido\" e \"Mac address\"; botão \"Adicionar\"",
     "hides": ""
    },
    {
     "id": "erroApelido",
     "label": "Apelido vazio",
     "when": "apelido vazio (digitação ou ao adicionar) — ManualPrinterConnectActivity.kt:36-41 / :69-71",
     "shows": "Erro vermelho no campo: \"Insira um apelido\"",
     "hides": ""
    },
    {
     "id": "erroMac",
     "label": "MAC inválido",
     "when": "!ZebraPrinterService.isMac — ManualPrinterConnectActivity.kt:54-59 / :73-77",
     "shows": "Erro vermelho: \"Insira um mac address válido\"",
     "hides": ""
    },
    {
     "id": "conectando",
     "label": "Conectando",
     "when": "addPrinter válido — ManualPrinterConnectActivity.kt:95-104",
     "shows": "CustomProgressDialog; sucesso fecha a tela",
     "hides": ""
    },
    {
     "id": "erroConexao",
     "label": "Falha ao conectar",
     "when": "connectPrint falhou — ManualPrinterConnectActivity.kt:105-111 / :119-130",
     "shows": "PopupDialog de alerta \"Tente outra conexão\" / \"O dispositivo que você tentou se conectar não é uma impressora portátil.\" (OK) — o texto passado como parâmetro é ignorado",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaCartaz",
   "title": "Busca de produto (cartaz)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/ProductPosterSearchActivity",
   "layout": "activity_product_search_poster (item_esl_search_product)",
   "from": [
    "cartazes",
    "cartazesAvulsos"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca manual de produto",
     "when": "padrão (aberta quando PRIORIZA_BUSCA_MANUAL_SHELF=true na lista/home de cartazes) — ProductPosterSearchActivity.java:125-148",
     "shows": "barra com voltar, campo editText (hint 'Descrição, código do produto ou GTIN') com foco e teclado aberto, botão câmera; contador 'Pesquisa um produto ou familia'; RecyclerView de resultados (ProductSearchAdapter)",
     "hides": "progressBar, botão limpar (cancel), layout_sarch_product ('Buscando produtos…', nunca exibido por esta tela)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "editText não vazio — ProductPosterSearchActivity.java:449-453",
     "shows": "botão limpar (cancel) — X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "appendSearch com texto não vazio (debounce 400 ms) — ProductPosterSearchActivity.java:536-539",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD retorna — ProductPosterSearchActivity.java:523-534",
     "shows": "contador 'N Resultados para <texto>'; lista ordenada (exato > parcial por código, EAN, sub-GTIN, descrição); item com imagem do produto ou ícone padrão, título, 'código | EAN' (ou 'Sem Gtin'), linha 'GTINs: …' só se houver GTINs adicionais (ProductSearchAdapter.java:88-93)",
     "hides": "progressBar"
    },
    {
     "id": "campoVazio",
     "label": "Busca vazia",
     "when": "texto em branco — ProductPosterSearchActivity.java:540-543",
     "shows": "contador 'Pesquisa um produto ou familia'",
     "hides": "itens da lista"
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "ENTER/IME_DONE ou leitor (autoSelect/fromBip) e exatamente 1 resultado — ProductPosterSearchActivity.java:529-533",
     "shows": "seleciona o produto automaticamente",
     "hides": ""
    },
    {
     "id": "carregandoProduto",
     "label": "Carregando dados do cartaz",
     "when": "produto selecionado — ProductPosterSearchActivity.java:201-209",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "getPosterResponseMutableLiveData nulo/vazio — ProductPosterSearchActivity.java:255-258 e 302-307",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto não encontrado'",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "produto.ativo == false — ProductPosterSearchActivity.java:261-263 e 285-292",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    },
    {
     "id": "dialogProdutoBloqueado",
     "label": "Produto bloqueado p/ cartaz",
     "when": "bloqueioSinalizacaoJson.bloqueiaCartaz — ProductPosterSearchActivity.java:265-268 e 293-300",
     "shows": "SimpleDialogComp 'Aviso' / 'Este produto está bloqueado para criação de cartaz.'",
     "hides": ""
    },
    {
     "id": "erroBusca",
     "label": "Erro do ProductViewModel",
     "when": "getSingleErrorLD — ProductPosterSearchActivity.java:242-249 (ex.: parâmetro SOMENTEDINAMICASCOMDADOSDEINTEGRACAO=true e produto sem dinâmicas integradas, ProductViewModel.java:353-359)",
     "shows": "Toast longo com a mensagem (ex. 'Não há preço ou promoção para o produto', 'Produto não encontrado', 'Registro não encontrado.', 'Ocorreu um erro inesperado.')",
     "hides": "progress"
    },
    {
     "id": "cartazSalvoContinuar",
     "label": "Voltou do cartaz (continuar)",
     "when": "PosterMainActivity devolve CONTINUE_READING com SHOW_SNACK_BAR — ProductPosterSearchActivity.java:110-117",
     "shows": "Snackbar 'Cartaz salvo com sucesso.'; campo de busca limpo",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Voltou do cartaz (finalizar)",
     "when": "FLUXO_FINALIZADO — ProductPosterSearchActivity.java:104-109",
     "shows": "fecha a busca devolvendo SHOW_SNACK_BAR à lista",
     "hides": ""
    },
    {
     "id": "leitorCamera",
     "label": "Leitor pela câmera",
     "when": "botão camera — ProductPosterSearchActivity.java:484-499",
     "shows": "ReadEanPosterActivityMLKit",
     "hides": "botão de busca manual do leitor (setSearchButtonVisible(false))"
    }
   ]
  },
  {
   "id": "leitorCartaz",
   "title": "Leitor de código (cartaz)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/eanReader/ReadEanPosterActivityMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "buscaCartaz"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "painel sobre MLKitScannerActivity",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código (cartaz)",
     "when": "padrão — ReadEanPosterActivityMLKit.java:57-64",
     "shows": "câmera ML Kit com bip habilitado; botão de busca manual do topo (da base GenericMLBarcodeReader)",
     "hides": "botão Finalizar (setFinishButtonVisible(false))"
    },
    {
     "id": "semBuscaManual",
     "label": "Sem botão de busca",
     "when": "aberto a partir de ProductPosterSearchActivity — ProductPosterSearchActivity.java:493-496",
     "shows": "",
     "hides": "botão de busca do topo"
    },
    {
     "id": "carregando",
     "label": "Lendo/buscando",
     "when": "código lido (onUpdate) ou produto escolhido na busca (onSearchProduct) — ReadEanPosterActivityMLKit.java:157-194",
     "shows": "CustomProgressDialog 'Carregando'; leitura pausada",
     "hides": ""
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "resposta vazia — ReadEanPosterActivityMLKit.java:87-90 e 119-124",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto não encontrado' (OK reabilita leitura)",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "ativo == false — ReadEanPosterActivityMLKit.java:93-96 e 207-224",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    },
    {
     "id": "dialogProdutoBloqueado",
     "label": "Produto bloqueado",
     "when": "bloqueiaCartaz — ReadEanPosterActivityMLKit.java:97-100 e 225-241",
     "shows": "SimpleDialogComp 'Aviso' / 'Este produto está bloqueado para criação de cartaz.'",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "getSingleErrorLD — ReadEanPosterActivityMLKit.java:75-83",
     "shows": "Toast longo com a mensagem; leitura reabilitada",
     "hides": ""
    },
    {
     "id": "snackCartazSalvo",
     "label": "Cartaz salvo (continuar lendo)",
     "when": "retorno CONTINUE_READING com SHOW_SNACK_BAR — ReadEanPosterActivityMLKit.java:144-150",
     "shows": "Snackbar 'Cartaz salvo com sucesso.' sobre a câmera",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Fluxo finalizado",
     "when": "retorno FLUXO_FINALIZADO — ReadEanPosterActivityMLKit.java:140-143",
     "shows": "leitor fecha e chama onFinishScanning",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazEditor",
   "title": "Novo cartaz (editor)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterMainActivity",
   "layout": "activity_poster_main",
   "from": [
    "buscaCartaz",
    "leitorCartaz",
    "leitorAuditoriaCartaz",
    "cartazesAvulsos"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "hospeda as abas Dinâmica, Campos, Formato, Fundo e Visualizar",
   "states": [
    {
     "id": "conteudo",
     "label": "Edição de cartaz (abas)",
     "when": "padrão — PosterMainActivity.java:220-244",
     "shows": "Toolbar com título = descrição do produto (getDescricao) e seta voltar (PosterMainActivity.java:206-217); TabLayout com 5 abas fixas em ViewPager: DINÂMICA (ProductDescriptionFragment), CAMPOS (PosterFieldsFragment), FORMATO (CartazSelectFragment(true)), FUNDO (CartazSelectFragment()), VISUALIZAR (PosterPreviewFragment(isAudit))",
     "hides": "container_info (CÓDIGO/GTIN) começa GONE no XML (activity_poster_main.xml:47)"
    },
    {
     "id": "semGtin",
     "label": "Produto sem GTIN",
     "when": "TextUtils.isEmpty(viewModelPoster.getEanDisplay()) — PosterMainActivity.java:208-212",
     "shows": "txtGtin = 'Sem código' (senão mostra o EAN); txtCode = código do produto",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado ocupa >15% da tela (OnGlobalLayoutListener) — PosterMainActivity.java:134-142",
     "shows": "apenas o conteúdo da aba atual",
     "hides": "abas print_tabs_poster, container_info e toolbar"
    },
    {
     "id": "tecladoFechado",
     "label": "Teclado fechado (após ter aberto)",
     "when": "teclado fecha depois de ter aberto — PosterMainActivity.java:143-147",
     "shows": "abas, toolbar e também container_info (CÓDIGO/GTIN), que fica visível a partir daí",
     "hides": ""
    },
    {
     "id": "carregandoCampos",
     "label": "Carregando campos",
     "when": "timer a cada 500 ms: algum BaseFieldElement com isLoaded()==false, ou mudança de dinâmica (getOnDynamicChangedLD) — PosterMainActivity.java:61-102 e 181-189",
     "shows": "CustomProgressDialog 'Carregando' (fecha após >4 ciclos com tudo carregado)",
     "hides": ""
    },
    {
     "id": "dialogErroModelo",
     "label": "Erro na geração do cartaz",
     "when": "getDialogErrorContent()==true (ex.: FORMATOPADRAOPARADINAMICA configurado mas formato não resolvido / erro de template) — PosterMainActivity.java:166-178",
     "shows": "PopupDialog tema de erro: título 'Oops!', mensagem 'Erro no geração de cartaz avulso'",
     "hides": ""
    },
    {
     "id": "modoAuditoria",
     "label": "Aberta pela auditoria",
     "when": "extra isAudit=true (enviado por PosterAuditMLKit) — PosterMainActivity.java:154 e 233-235",
     "shows": "aba VISUALIZAR em modo auditoria (botão único 'Salvar e continuar')",
     "hides": "botões 'Salvar cartaz'/'Salvar e Finalizar'"
    },
    {
     "id": "edicaoCartazExistente",
     "label": "Editando cartaz salvo",
     "when": "extra idCartaz não vazio (vindo da lista de avulsos) — PosterMainActivity.java:190-193",
     "shows": "mesmas abas; salvar atualiza o cartaz local existente",
     "hides": ""
    },
    {
     "id": "memoriaPerdida",
     "label": "Singletons perdidos",
     "when": "SingletonFailChecker (premissa/loja/usuário nulos) — PosterMainActivity.java:157 e 321-327",
     "shows": "redireciona para SplashActivity (limpa a pilha)",
     "hides": "a tela inteira"
    }
   ]
  },
  {
   "id": "cartazDinamica",
   "title": "Cartaz · Dinâmica",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/ProductDescriptionFragment",
   "layout": "activity_product_description (item_poster_dinamica*)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba DINÂMICA",
     "when": "padrão — ProductDescriptionFragment.java:61-170",
     "shows": "lista (SimpleRecyclerAdapter, item_poster_dinamica) com um card por dinâmica comercial do produto: rádio, título (rótulo da dinâmica), seta e, dentro de contentLayout, linhas 'rótulo: valor' adicionadas por código (addView) para cada dado da dinâmica com exibirRelatorio=true e valor não vazio, exceto tipo json; valores monetários formatados em moeda do locale; rótulo vazio vira 'Parcelas' (quantidadeDeParcelas) ou 'Valor à Vista' (valorOferta)",
     "hides": ""
    },
    {
     "id": "dinamicaSelecionada",
     "label": "Card da dinâmica selecionada",
     "when": "getOldDynamicSelected() == dinâmica do card — ProductDescriptionFragment.java:77, 89-90, 141-149",
     "shows": "rádio marcado, título/stroke/seta em verde #075952, fundo poster_card_selected; linhas com layout item_poster_selected_dinamica_content",
     "hides": ""
    },
    {
     "id": "dinamicaNaoSelecionada",
     "label": "Card não selecionado",
     "when": "demais dinâmicas — ProductDescriptionFragment.java:150-159",
     "shows": "rádio desmarcado, cinza #494949, fundo branco; linhas com item_poster_dinamica_content",
     "hides": ""
    },
    {
     "id": "dinamicaSemDadosIntegrados",
     "label": "Dinâmica sem dados (só rótulo)",
     "when": "posterSeparate.ocultarCamposNaLista == true (dinâmicas da loja acrescentadas sem dados integrados do produto, ProductViewModel.java:373) — ProductDescriptionFragment.java:84",
     "shows": "card apenas com rádio e título",
     "hides": "linhas de valores (contentLayout vazio)"
    },
    {
     "id": "semDinamicasTelefonia",
     "label": "Dinâmicas de telefonia filtradas",
     "when": "a dinâmica possui algum campo tipo 'telefonia' — ProductDescriptionFragment.java:187-213",
     "shows": "",
     "hides": "o card dessa dinâmica"
    },
    {
     "id": "snackSemDadosIntegrados",
     "label": "Dinâmica exige dado integrado",
     "when": "setDynamicPoster(posterSeparate, true) retorna false (FORMATOPADRAOPARADINAMICA configurado para a dinâmica mas sem valor no campo de origem ou formato inexistente) — ProductDescriptionFragment.java:128-134",
     "shows": "Snackbar 'Dinâmica sem informações integradas'; rádio volta ao estado anterior",
     "hides": ""
    },
    {
     "id": "selecionarAvanca",
     "label": "Seleção avança",
     "when": "clique no card/rádio com sucesso — ProductDescriptionFragment.java:135",
     "shows": "vai para a aba CAMPOS",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazCampos",
   "title": "Cartaz · Campos",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/posterFields/PosterFieldsFragment",
   "layout": "tab_poster_fields (campos inflados por tipo)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Campos da dinâmica",
     "when": "padrão — PosterFieldsFragment.java:303-338 e 340-385",
     "shows": "texto dynamicNameText = 'Dinâmica <rótulo da dinâmica>' (PosterFieldsFragment.java:378); RecyclerView (PosterFieldsAdapter/MultiViewRecyclerAdapter) com um item inflado por campo da dinâmica (FieldBuilder.getFieldsForDynamic); botão 'PRÓXIMO' (btn_select) que vai para a aba FORMATO",
     "hides": ""
    },
    {
     "id": "campoTexto",
     "label": "Campo tipo Texto",
     "when": "Campo.tipo == 'Texto' — FieldBuilder.java:261-262",
     "shows": "TextFieldElement → item_poster_text_field (TextFieldView, linha única, hint = rótulo do campo); erro interno 'Campo não pode ser menor que N'/'maior que N' por tamanho mínimo/máximo (TextFieldElement.java:102-118)",
     "hides": ""
    },
    {
     "id": "campoTextArea",
     "label": "Campo tipo TextArea",
     "when": "Campo.tipo == 'TextArea' — FieldBuilder.java:263-264",
     "shows": "TextAreaFieldElement → item_poster_text_area_field (multilinha, TextAreaFieldView setSingleLine(false)); mesmos erros de tamanho",
     "hides": ""
    },
    {
     "id": "campoNumerico",
     "label": "Campo tipo Numerico",
     "when": "Campo.tipo == 'Numerico' — FieldBuilder.java:265-266",
     "shows": "NumericFieldElement → item_poster_numeric_field (teclado numérico); erros 'Campo não pode ser maior que X'/'menor que X' por valor mín./máx.",
     "hides": ""
    },
    {
     "id": "campoMonetario",
     "label": "Campo tipo Monetario",
     "when": "Campo.tipo == 'Monetario' — FieldBuilder.java:267-268",
     "shows": "MonetaryFieldElement → item_poster_monetary_field (MonetaryFieldView com máscara de moeda do locale, ex. 'R$ 0,00', 2 casas); erros de faixa de valor",
     "hides": "helper text quando sem erro e não obrigatório (setHelperTextEnabled(false))"
    },
    {
     "id": "campoData",
     "label": "Campo tipo Data",
     "when": "Campo.tipo == 'Data' — FieldBuilder.java:269-270",
     "shows": "DateFieldElement → item_poster_date_field (máscara dd/MM/yyyy + ícone openDate que abre DatePickerDialog, DateFieldView.java:53-66)",
     "hides": ""
    },
    {
     "id": "campoLista",
     "label": "Campo tipo Lista",
     "when": "Campo.tipo == 'Lista' — FieldBuilder.java:271-272",
     "shows": "ListFieldElement → item_poster_list_field (campo não editável com seta; toque abre PopupMenu com os itens de Campo.lista, ListFieldView.java:41-71)",
     "hides": ""
    },
    {
     "id": "campoDecimal",
     "label": "Campo tipo Decimal",
     "when": "Campo.tipo == 'Decimal' — FieldBuilder.java:273-274",
     "shows": "DecimalFieldElement → item_poster_decimal_field (número com casas decimais, sem símbolo de moeda)",
     "hides": ""
    },
    {
     "id": "campoPercentual",
     "label": "Campo tipo Percentual",
     "when": "Campo.tipo == 'Percentual' — FieldBuilder.java:275-276",
     "shows": "PercentualFieldElement → item_poster_percentual_field (número decimal percentual)",
     "hides": ""
    },
    {
     "id": "campoCondicaoPagamento",
     "label": "Campo tipo CondicaoPagamento (inflação dinâmica)",
     "when": "Campo.tipo == 'CondicaoPagamento' — FieldBuilder.java:277-278; CondicaoPagamentoFieldElement.java",
     "shows": "lista (layout item_poster_list_field) com condições vindas da API PosterService.getCondicaoPagamento; ao carregar insere campo monetário 'Valor à Vista' (inflateValorAvista, CondicaoPagamentoFieldElement.java:204-237); ao escolher condição insere logo abaixo 'Parcelas' como Lista (se a condição tem parcelas) ou Numérico com valor 12 (CondicaoPagamentoFieldElement.java:530-620); após calcular juros (getFees, com CustomProgressDialog 'Carregando') insere/atualiza campos simulados de Valor total, CET a.a., CET, Taxa a.m. e Valor da parcela (FieldBuilder.simulateField, CondicaoPagamentoFieldElement.java:332-455)",
     "hides": "campo de parcelas anterior é removido ao trocar a condição (CondicaoPagamentoFieldElement.java:531-534)"
    },
    {
     "id": "erroCondicaoPagamento",
     "label": "Falha na condição de pagamento",
     "when": "getCondicaoPagamento onFailure/onProductFailure — CondicaoPagamentoFieldElement.java:115-125; getFees falha — :308-321",
     "shows": "Toast com a mensagem da API ou 'failure'; erro no campo 'Não foram encontrados dados com a parcela informada' (feesfailed) e '-' nos campos dependentes",
     "hides": ""
    },
    {
     "id": "camposIgnorados",
     "label": "Campos não exibidos",
     "when": "nome produtoDepartamento/produtoDepartamentoCodigo/codigoBarras, tipo BuscaProduto ou tipo desconhecido — FieldBuilder.java:252-287; campo.visible==false ou subTipo 'produto' sem AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO — FieldBuilder.java:113-116",
     "shows": "",
     "hides": "o campo não é inflado"
    },
    {
     "id": "campoSomenteLeitura",
     "label": "Campo desabilitado",
     "when": "sem AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA; ou com AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS e valor já preenchido (≠ vazio/0/0,00); ou campo.readOnly — FieldBuilder.java:170-189",
     "shows": "campo cinza não editável (setEnabled(false) no ViewHolder)",
     "hides": ""
    },
    {
     "id": "desbloqueioPorGrupo",
     "label": "Campo liberado por grupo de acesso",
     "when": "usuário pertence a um grupo listado em campo.desbloqueioPorGrupoAcesso — FieldBuilder.java:191-209",
     "shows": "campo editável mesmo sem as permissões acima",
     "hides": ""
    },
    {
     "id": "campoObrigatorio",
     "label": "Campo obrigatório sem erro",
     "when": "e.isMandatory() e sem erro — TextFieldViewHolder.java:62-66 (idem demais ViewHolders)",
     "shows": "helper text 'Campo obrigatório' sob o campo",
     "hides": ""
    },
    {
     "id": "erroValidacao",
     "label": "Campo inválido",
     "when": "validação Lua (campo.validacao) falha ou isValid() falso — FieldValidatorEngine.java:117-143",
     "shows": "erro no TextInputLayout 'Campo inválido!' (ou erro interno de tamanho/faixa)",
     "hides": "helper 'Campo obrigatório'"
    },
    {
     "id": "proximoDesabilitado",
     "label": "PRÓXIMO desabilitado",
     "when": "campo obrigatório vazio, erro de validação ou elemento bloqueando (isShouldBlockSaveButton, ex. cálculo de juros) — PosterFieldsFragment.java:146-162, 394, 419, 472",
     "shows": "botão 'PRÓXIMO' desabilitado",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado >15% da tela — PosterFieldsFragment.java:288-297",
     "shows": "",
     "hides": "botão 'PRÓXIMO'"
    }
   ]
  },
  {
   "id": "cartazFormato",
   "title": "Cartaz · Formato",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "mesma classe de cartazFundo, modo formato",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO",
     "when": "isFormat == true (new CartazSelectFragment(true)) — CartazSelectFragment.java:45-52 e 63-106",
     "shows": "título 'Escolha o formato:'; RadioGroup rdSelectFormt montado em código com um RadioButton por formato (rótulo do formato); marca o formato atual ou, se nenhum, o último da lista; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "fundo",
     "label": "Aba FUNDO (tema)",
     "when": "isFormat == false (construtor vazio) — CartazSelectFragment.java:54-59 e 108-147",
     "shows": "título trocado por código para 'Escolha um tema:' (CartazSelectFragment.java:112); um RadioButton por tema (rótulo); marca o tema atual ou o último; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoTravado",
     "label": "Formato travado por parâmetro",
     "when": "viewModel.isFormatLocked() — parâmetro FORMATOPADRAOPARADINAMICA aplica-se à dinâmica (PosterPreviewViewModel) — CartazSelectFragment.java:69, 79, 81, 89-91, 99",
     "shows": "RadioButtons de formato desabilitados, com o formato travado marcado; 'PRÓXIMO' só avança",
     "hides": ""
    },
    {
     "id": "listaVazia",
     "label": "Sem formatos/temas",
     "when": "lista recebida vazia — CartazSelectFragment.java:70/114",
     "shows": "apenas o título e o botão 'PRÓXIMO' (sem opções)",
     "hides": "opções de rádio"
    }
   ]
  },
  {
   "id": "cartazFundo",
   "title": "Cartaz · Fundo",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "mesma classe de cartazFormato, modo tema/fundo",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO",
     "when": "isFormat == true (new CartazSelectFragment(true)) — CartazSelectFragment.java:45-52 e 63-106",
     "shows": "título 'Escolha o formato:'; RadioGroup rdSelectFormt montado em código com um RadioButton por formato (rótulo do formato); marca o formato atual ou, se nenhum, o último da lista; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "fundo",
     "label": "Aba FUNDO (tema)",
     "when": "isFormat == false (construtor vazio) — CartazSelectFragment.java:54-59 e 108-147",
     "shows": "título trocado por código para 'Escolha um tema:' (CartazSelectFragment.java:112); um RadioButton por tema (rótulo); marca o tema atual ou o último; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoTravado",
     "label": "Formato travado por parâmetro",
     "when": "viewModel.isFormatLocked() — parâmetro FORMATOPADRAOPARADINAMICA aplica-se à dinâmica (PosterPreviewViewModel) — CartazSelectFragment.java:69, 79, 81, 89-91, 99",
     "shows": "RadioButtons de formato desabilitados, com o formato travado marcado; 'PRÓXIMO' só avança",
     "hides": ""
    },
    {
     "id": "listaVazia",
     "label": "Sem formatos/temas",
     "when": "lista recebida vazia — CartazSelectFragment.java:70/114",
     "shows": "apenas o título e o botão 'PRÓXIMO' (sem opções)",
     "hides": "opções de rádio"
    }
   ]
  },
  {
   "id": "cartazVisualizar",
   "title": "Cartaz · Visualizar",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterPreviewFragment",
   "layout": "activity_poster_preview (WebView)",
   "from": [
    "cartazEditor"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Visualizar (modo normal)",
     "when": "isAudit == false — PosterPreviewFragment.java:70-73",
     "shows": "WebView de pré-visualização do cartaz (WebViewSingleton inserido em containerWebView); bloco 'QUANTIDADE' com botões −/+ e campo edtQuantity; posterSeparateButtons: 'Salvar cartaz' (btnSavePoster) e 'Salvar e Finalizar' (btnFinish)",
     "hides": "auditButtons ('Salvar e continuar')"
    },
    {
     "id": "modoAuditoria",
     "label": "Visualizar (auditoria)",
     "when": "isAudit == true — PosterPreviewFragment.java:67-69",
     "shows": "WebView, QUANTIDADE e botão único 'Salvar e continuar' (btnSaveAudit) que salva e devolve o corpo do cartaz para a auditoria (SAVE_AND_RETURN_DATA)",
     "hides": "posterSeparateButtons ('Salvar cartaz', 'Salvar e Finalizar')"
    },
    {
     "id": "carregandoPreview",
     "label": "Carregando pré-visualização",
     "when": "página do WebView ainda não carregada — PosterPreviewFragment.java:81-90",
     "shows": "ProgressBar central; botões − e + desabilitados (XML enabled=false)",
     "hides": ""
    },
    {
     "id": "previewCarregado",
     "label": "Pré-visualização pronta",
     "when": "webViewSingleton.isPageLoaded() / OnPageLoadedCallback — PosterPreviewFragment.java:216-222",
     "shows": "edtQuantity com a quantidade do cartaz; − e + habilitados",
     "hides": "ProgressBar"
    },
    {
     "id": "salvarDesabilitado",
     "label": "'Salvar cartaz' desabilitado",
     "when": "campos inválidos (getIsFieldsValidLD false), quantidade vazia ou bloqueio de salvar (getSaveBlockLD) — PosterPreviewFragment.java:245-252",
     "shows": "btnSavePoster desabilitado (só ele; 'Salvar e Finalizar' e 'Salvar e continuar' não são controlados)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em qualquer botão de salvar — PosterPreviewFragment.java:167-188",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErroSalvarDetalhado",
     "label": "Erro ao salvar (lista)",
     "when": "getSaveTagFailedLD com array de erros — PosterPreviewFragment.java:100-101 e 191-208",
     "shows": "PopupDialog neutro 'Erro' com as mensagens traduzidas (ErrorTranslate.translateCompact), não cancelável por toque fora",
     "hides": ""
    },
    {
     "id": "dialogErroSalvar",
     "label": "Erro ao salvar (genérico)",
     "when": "getSaveTagFailedLD com null — PosterPreviewFragment.java:102-110",
     "shows": "PopupDialog 'Erro' / 'Erro ao salvar o cartaz'",
     "hides": ""
    },
    {
     "id": "salvoContinuar",
     "label": "Salvo e continuar lendo",
     "when": "SAVE_AND_STAY (Salvar cartaz) — PosterPreviewFragment.java:117-118",
     "shows": "fecha a tela devolvendo CONTINUE_READING + SHOW_SNACK_BAR (tela anterior mostra 'Cartaz salvo com sucesso.')",
     "hides": ""
    },
    {
     "id": "salvoFinalizar",
     "label": "Salvo e finalizar",
     "when": "SAVE_AND_FINISH (Salvar e Finalizar) — PosterPreviewFragment.java:119-120",
     "shows": "fecha devolvendo FLUXO_FINALIZADO + SHOW_SNACK_BAR",
     "hides": ""
    }
   ]
  },
  {
   "id": "imprimirFormato",
   "title": "Imprimir (escolher formato)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/FormatScreenActivity",
   "layout": "activity_format_screen (item_format_screen)",
   "from": [
    "cartazesAbas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir — escolha de formato",
     "when": "padrão (aberta por PosterSeparateFragment sem AC-APP-PERMITE-ASSISTENTE-IMPRESSAO) — FormatScreenActivity.java:49-76",
     "shows": "título 'Imprimir' / 'Escolha o formato que deseja imprimir:'; RecyclerView (FormatScreenAdpter) com um card por formato distinto dos cartazes salvos: rótulo do formato e 'N Cartaz' (≤1) ou 'N Cartazes' (FormatScreenAdpter.java:46-53); botão voltar",
     "hides": ""
    },
    {
     "id": "semCartazes",
     "label": "Sem formatos",
     "when": "repositorio.getFormatsDistinct() vazio — FormatScreenActivity.java:62-64",
     "shows": "tela fecha imediatamente",
     "hides": "tudo"
    },
    {
     "id": "retornoImpressao",
     "label": "Volta da impressão",
     "when": "PrintSettingsActivity retorna RESULT_OK — FormatScreenActivity.java:136-139",
     "shows": "fecha; caso contrário recarrega a lista de formatos",
     "hides": ""
    },
    {
     "id": "memoriaPerdida",
     "label": "Singletons perdidos",
     "when": "SingletonFailChecker — FormatScreenActivity.java:142-144",
     "shows": "redireciona para Splash",
     "hides": ""
    }
   ]
  },
  {
   "id": "configImpressao",
   "title": "Configurações de impressão",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PrintSettingsActivity",
   "layout": "activity_print_settings",
   "from": [
    "imprimirFormato"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir Cartazes",
     "when": "padrão — PrintSettingsActivity.java:136-150",
     "shows": "toolbar 'Imprimir Cartazes' com subtítulo 'N Cartaz' ou 'N Cartazes' (>1); 'TIPO DE PAPEL' + spinner (mosaicos/ladrilhos do formato ou o próprio formato, PrintSettingsActivity.java:569-606); switch 'Imprimir Fundo?' (marcado conforme parâmetro IMPTEMA, :512-516)",
     "hides": "'IMPRESSORAS DISPONÍVEIS', spinner de impressoras e botões IMPRIMIR/DOWNLOAD/SALVAR até a loja responder (XML gone)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "busca de parâmetros e impressoras — PrintSettingsActivity.java:131-134 e 553-563",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "comImpressora",
     "label": "Há impressora para o formato",
     "when": "loja retorna impressora com o formato selecionado (setShowPrinter(true)) — PrintSettingsActivity.java:153-156 e 317-331",
     "shows": "'IMPRESSORAS DISPONÍVEIS', spinner de impressoras e botão 'IMPRIMIR'",
     "hides": ""
    },
    {
     "id": "semImpressoraComDownload",
     "label": "Sem impressora, com download",
     "when": "sem impressora e permissão AC-APP-PERMITE-DOWNLOAD — PrintSettingsActivity.java:157-158",
     "shows": "botão 'DOWNLOAD'",
     "hides": "seção de impressoras"
    },
    {
     "id": "semImpressoraSemDownload",
     "label": "Somente salvar",
     "when": "sem impressora e sem AC-APP-PERMITE-DOWNLOAD — PrintSettingsActivity.java:159-162",
     "shows": "botão 'SALVAR'",
     "hides": "switch 'Imprimir Fundo?'"
    },
    {
     "id": "enviando",
     "label": "Processando ação",
     "when": "clique IMPRIMIR / DOWNLOAD / SALVAR — PrintSettingsActivity.java:174-188",
     "shows": "progress com 'Enviando cartaz para impressão...', 'Realizando download do pdf' ou 'Salvando cartazes'; download mostra progresso de geração do PDF",
     "hides": ""
    },
    {
     "id": "sucessoImpressao",
     "label": "Enviado para impressão",
     "when": "getPrintLD — PrintSettingsActivity.java:233-238",
     "shows": "Toast 'Cartazes enviados para impressão com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "sucessoSalvar",
     "label": "Salvo",
     "when": "getSaveTagLD sem erros — PrintSettingsActivity.java:227-231",
     "shows": "Toast 'Cartazes salvos com sucesso' e fecha",
     "hides": ""
    },
    {
     "id": "erroServico",
     "label": "Serviço indisponível",
     "when": "saveTags == null — PrintSettingsActivity.java:223-226",
     "shows": "Toast '“Serviço indisponível, tente novamente mais tarde.”'",
     "hides": ""
    },
    {
     "id": "dialogInconsistenciasVarias",
     "label": "Vários cartazes com erro",
     "when": "getTagsErrorResponse().size() > 1 — PrintSettingsActivity.java:216-218 e 398-433",
     "shows": "AlertDialog (savetag_modal) 'Encontramos N cartazes com inconsistências.' / 'Deseja continuar?', link sublinhado 'Ver detalhes de erros' (abre ShowPosterErrors 'Cartazes com problemas'), botões NÃO (fecha a tela) e SIM (salva novamente)",
     "hides": ""
    },
    {
     "id": "dialogInconsistenciaUnica",
     "label": "Um cartaz com erro",
     "when": "getTagsErrorResponse() com 1 item — PrintSettingsActivity.java:219-221 e 435-464",
     "shows": "AlertDialog (tags_error_modal) 'Foram encontradas inconsistências', 'Entre em contato com o seu administrador.', link 'Ver detalhes de erros', botão OK (fecha a tela)",
     "hides": ""
    },
    {
     "id": "erroPdfLimite",
     "label": "Limite de geração de PDF",
     "when": "currentTry >= maxTryGeneratePdf — PrintSettingsActivity.java:242-245 e 347-350",
     "shows": "Toast 'Erro na geração do pdf, limite de tentativas excedida'",
     "hides": ""
    },
    {
     "id": "erroGenerico",
     "label": "Erro",
     "when": "getSingleErrorLD (tipo ≠ 29) — PrintSettingsActivity.java:190-203",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "errosCartaz",
   "title": "Cartazes/Etiquetas com problemas",
   "group": "Impressão",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/utils/ShowPosterErrors",
   "layout": "activity_show_poster_errors (format_poster_lot_error_view)",
   "from": [
    "configImpressao",
    "etiquetasImprimir",
    "assistenteInicio"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "padrão (aberta por 'Ver detalhes de erros') — ShowPosterErrors.java:63-90 e 108-112",
     "shows": "toolbar com o título recebido (ex. 'Cartazes com problemas'); lista com uma linha por erro (ErrorTranslate.translate ou dump bruto se falhar); botão 'Copiar detalhes dos erros'",
     "hides": ""
    },
    {
     "id": "semArgs",
     "label": "Sem argumentos",
     "when": "falha ao ler extra / args null — ShowPosterErrors.java:54-61",
     "shows": "fecha (exceção) ou tela vazia (args null)",
     "hides": "lista"
    },
    {
     "id": "toastCopiado",
     "label": "Copiado",
     "when": "clique em btnCopy — ShowPosterErrors.java:93-101",
     "shows": "Toast 'Conteudo copiado com sucesso' (JSON na área de transferência)",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaCartazAntiga",
   "title": "Novo Cartaz (busca antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/SearchPosterSeparateActivity",
   "layout": "activity_search_poster_separate",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Novo Cartaz (busca antiga) — sem chamador no código",
     "when": "padrão — SearchPosterSeparateActivity.java:125-129 (registrada no manifest, mas nenhuma classe a abre: tela morta)",
     "shows": "toolbar 'Novo Cartaz' com ícone de código de barras no menu; campo 'Pesquise por código, ean ou nome'; lista de produtos",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Com resultados",
     "when": "productContent.getProducts().size() > 0 — SearchPosterSeparateActivity.java:180-183",
     "shows": "recyclerView",
     "hides": "noResultsLayout"
    },
    {
     "id": "semResultados",
     "label": "Sem resultados",
     "when": "lista vazia, erro ou texto vazio — SearchPosterSeparateActivity.java:184-200 e 377-381",
     "shows": "noResultsLayout; em erro Toast com a mensagem; texto vazio Toast 'Registro não encontrado.'",
     "hides": "recyclerView"
    },
    {
     "id": "dialogSemDinamicas",
     "label": "Produto sem dinâmicas",
     "when": "resposta vazia/nula ou sem dinâmica — SearchPosterSeparateActivity.java:218-233",
     "shows": "SimpleDialogComp 'Aviso' / 'Não há preço ou promoção para o produto'",
     "hides": ""
    },
    {
     "id": "dialogProdutoInativo",
     "label": "Produto inativo",
     "when": "produto.ativo == false — SearchPosterSeparateActivity.java:346-350",
     "shows": "SimpleDialogComp 'Aviso' / 'Produto selecionado encontra-se inativo.'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAbasAntigo",
   "title": "Descrição do Produto (abas antigas)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterSeparateTabsActivity",
   "layout": "activity_product_description",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "usa PosterSeparateAdapter com as 4 abas abaixo",
   "states": [
    {
     "id": "conteudo",
     "label": "Cartaz avulso em abas (antiga) — sem chamador",
     "when": "padrão (registrada no manifest, nenhuma classe abre: tela morta) — PosterSeparateTabsActivity.java:75-80",
     "shows": "abas fixas PROMOÇÃO, FORMATO, TEMA, SALVAR (PosterSeparateAdapter) para o extra codigoProduto",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoFormato",
   "title": "Cartaz antigo · formato",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateFormatFragment",
   "layout": "fragment_poster_separate_format",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba FORMATO (antiga)",
     "when": "padrão — PosterSeparateFormatFragment.java:90-112",
     "shows": "um botão por formato (rótulo) adicionado por código",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica escolhida",
     "when": "aba visível sem dinâmica — PosterSeparateFormatFragment.java:62-66",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoTema",
   "title": "Cartaz antigo · tema",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateThemeFragment",
   "layout": "fragment_poster_separate_theme",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba TEMA (antiga)",
     "when": "padrão — PosterSeparateThemeFragment.java:106-123",
     "shows": "um botão por tema (rótulo) adicionado por código",
     "hides": ""
    },
    {
     "id": "semFormato",
     "label": "Sem formato",
     "when": "dinâmica ok e formato vazio — PosterSeparateThemeFragment.java:68-73",
     "shows": "Toast 'É necessário selecionar um formato!'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "dinâmica vazia — PosterSeparateThemeFragment.java:82",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoPromocao",
   "title": "Cartaz antigo · promoção",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparatePromotionFragment",
   "layout": "fragment_poster_separate_promotion",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba PROMOÇÃO (antiga, só via PosterSeparateTabsActivity)",
     "when": "padrão — PosterSeparatePromotionFragment.java:200-232",
     "shows": "lista expansível de grupos de dinâmicas com atributos rótulo/valor adicionados por código (addView)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreateView — PosterSeparatePromotionFragment.java:69-70",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "resposta vazia — PosterSeparatePromotionFragment.java:102-105",
     "shows": "Toast 'Não há nenhuma Dinâmica cadastrada para este produto!' e fecha a activity",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazAntigoSalvar",
   "title": "Cartaz antigo · salvar",
   "group": "Cartazes",
   "kind": "fragment",
   "cls": "view/menus/posterSeparate/PosterSeparateSaveFragment",
   "layout": "fragment_poster_separate_save",
   "from": [
    "cartazAbasAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba SALVAR (antiga)",
     "when": "dinâmica, formato e tema escolhidos — PosterSeparateSaveFragment.java:123-148",
     "shows": "WebView de pré-visualização (progress 'Carregando' até 100%) e botão salvar",
     "hides": ""
    },
    {
     "id": "semTema",
     "label": "Sem tema",
     "when": "PosterSeparateSaveFragment.java:187",
     "shows": "Toast 'É necessário selecionar um tema!'",
     "hides": ""
    },
    {
     "id": "semFormato",
     "label": "Sem formato",
     "when": "PosterSeparateSaveFragment.java:197",
     "shows": "Toast 'É necessário selecionar um formato!'",
     "hides": ""
    },
    {
     "id": "semDinamica",
     "label": "Sem dinâmica",
     "when": "PosterSeparateSaveFragment.java:207",
     "shows": "Toast 'É necessário selecionar uma dinâmica!'",
     "hides": ""
    }
   ]
  },
  {
   "id": "imprimirCartazAntigo",
   "title": "Imprimir cartaz avulso (antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PrintPosterSeparateActivity",
   "layout": "activity_separate_posters_print",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir cartaz avulso (antiga) — sem chamador",
     "when": "padrão (registrada no manifest, nenhuma classe abre: tela morta) — PrintPosterSeparateActivity.java:73-108",
     "shows": "cabeçalho do formato (nome e 'N página(s)'), 'CONFIGURAÇÃO DA PÁGINA' + spinner, 'IMPRESSORAS DISPONÍVEIS' + spinner, botão imprimir",
     "hides": "layouts de erro"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Sem configuração de página",
     "when": "formatLstName.size()==0 — PrintPosterSeparateActivity.java:87-90",
     "shows": "'Configuração de página não cadastrada'",
     "hides": "pageLayout"
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora",
     "when": "lstPrinters.size()==0 — PrintPosterSeparateActivity.java:95-98",
     "shows": "'Nenhuma impressora cadastrada'",
     "hides": "printerLayout"
    },
    {
     "id": "erroConfiguracao",
     "label": "Erro de configuração",
     "when": "flagError — PrintPosterSeparateActivity.java:104-106",
     "shows": "'Contate o administrador do setor'; botão passa a 'Voltar para Cartazes Avulsos'",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "sem impressoras ao imprimir / getSingleErrorLD — PrintPosterSeparateActivity.java:166-167 e 200-202",
     "shows": "Toast 'Ocorreu um erro inesperado.' ou mensagem da API",
     "hides": ""
    }
   ]
  },
  {
   "id": "dinamicaLista",
   "title": "Detalhes da Dinâmica",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/DynamicListActivity",
   "layout": "activity_dynamic_list2",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhes da Dinâmica — sem chamador",
     "when": "padrão (manifest, nenhuma classe abre) — DynamicListActivity.java:28-46",
     "shows": "toolbar 'Detalhes da Dinâmica' com voltar; lista (DynamicAdapter) dos DadosDinamica do extra 'dynamic', removendo os de tipo json",
     "hides": ""
    }
   ]
  },
  {
   "id": "dinamicaInfoLista",
   "title": "Lista de dinâmicas (info)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/DynamicInfoListActivity",
   "layout": "activity_dynamic_list",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Layout estático — sem chamador",
     "when": "padrão — DynamicInfoListActivity.java:13-16",
     "shows": "layout activity_dynamic_list sem nenhuma lógica",
     "hides": ""
    }
   ]
  },
  {
   "id": "produtoDescricaoLista",
   "title": "Detalhes do Produto",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/ProductDescriptionListActivity",
   "layout": "activity_product_description_list",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhes do Produto — sem chamador",
     "when": "padrão — ProductDescriptionListActivity.java:20-51",
     "shows": "'Detalhes do Produto' com CÓDIGO, EAN e DESCRIÇÃO preenchidos do extra product",
     "hides": ""
    }
   ]
  },
  {
   "id": "cartazPreviewAntigo",
   "title": "Pré-visualização de cartaz (antiga)",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/PosterPreviewActivity",
   "layout": "activity_poster_preview",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "não declarada no Manifest",
   "states": [
    {
     "id": "conteudo",
     "label": "Classe inteiramente comentada",
     "when": "todo o corpo está comentado — PosterPreviewActivity.java:31-256",
     "shows": "nada (não há Activity compilada; usaria PosterFormatSelectDialog/PosterThemeSelectDialog)",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogFormatoCartaz",
   "title": "Escolha o formato (diálogo)",
   "group": "Cartazes",
   "kind": "dialog",
   "cls": "view/dialog/PosterFormatSelectDialog",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazPreviewAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar formato (diálogo) — só usado pela PosterPreviewActivity comentada",
     "when": "PosterFormatSelectDialog.java:40-60 (tela morta)",
     "shows": "AlertDialog com título recebido (ex. 'Selecione um formato:'), rádios de formatos criados em código, botões Cancelar/Ok",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogTemaCartaz",
   "title": "Escolha o tema (diálogo)",
   "group": "Cartazes",
   "kind": "dialog",
   "cls": "view/dialog/PosterThemeSelectDialog",
   "layout": "activity_cartaz_select",
   "from": [
    "cartazPreviewAntigo"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Selecionar tema (diálogo) — só usado pela PosterPreviewActivity comentada",
     "when": "PosterThemeSelectDialog.java:38-58 (tela morta)",
     "shows": "AlertDialog com título recebido (ex. 'Selecione um tema:'), rádios de temas, Cancelar/Ok",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteCartazes",
   "title": "Lote de cartazes",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/ListPostersLotActivity",
   "layout": "activity_list_posters_lot (poster_lot_masonry_view)",
   "from": [
    "cartazesLotes",
    "atividadeLote"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Cartazes do(s) lote(s)",
     "when": "API retorna totalRecords > 0 — ListPostersLotActivity.java:414-421",
     "shows": "toolbar com lotName/lotTime; botão 'Filtros'; grade de cards (igual ao v1); menu overflow 'Selecionar todos', 'Imprimir todos'",
     "hides": "loading_container, blank_slate; itens de menu de seleção"
    },
    {
     "id": "carregando",
     "label": "Carregando (novo)",
     "when": "onCreate e após voltar da impressão (renderLoadingState) — ListPostersLotActivity.java:118, 176 e 511-524",
     "shows": "loading_container",
     "hides": "blank_slate, recycler e btn_filters"
    },
    {
     "id": "multiplosLotes",
     "label": "Vários lotes (novo)",
     "when": "extra lotIds com mais de 1 id — ListPostersLotActivity.java:486-490 e 495-509",
     "shows": "título 'Lotes selecionados', subtítulo 'N lotes'",
     "hides": ""
    },
    {
     "id": "loteVazio",
     "label": "Lote sem cartazes",
     "when": "resposta nula ou vazia — ListPostersLotActivity.java:422-425",
     "shows": "fecha com RESULT_OK",
     "hides": ""
    },
    {
     "id": "selecionados",
     "label": "Com cartazes selecionados",
     "when": "listaCartazes não vazia — ListPostersLotActivity.java:307-329",
     "shows": "título 'N Selecionado(s)'; menu 'Imprimir selecionados', 'Cancelar seleção', 'Editar'/'Editar lote'",
     "hides": ""
    },
    {
     "id": "semSelecao",
     "label": "Nenhum selecionado",
     "when": "ListPostersLotActivity.java:330-336",
     "shows": "título lotName/lotTime (ou 'Lotes selecionados' via setLabels)",
     "hides": "itens de menu de seleção"
    },
    {
     "id": "cartazEmImpressao",
     "label": "Cartaz em impressão",
     "when": "getEmImpressao() == true — ListPostersLotActivity.java:595-600",
     "shows": "etiquetas esmaecidas",
     "hides": "ícone de seleção"
    },
    {
     "id": "filtroSemResultado",
     "label": "Filtro sem cartazes",
     "when": "lista filtrada vazia — ListPostersLotActivity.java:441-445",
     "shows": "blank_slate 'Não existem cartazes para o filtro aplicado'",
     "hides": ""
    },
    {
     "id": "fluxoFinalizado",
     "label": "Impressão concluída (novo)",
     "when": "retorno com extra_flow_status == FLUXO_FINALIZADO — ListPostersLotActivity.java:168-172",
     "shows": "fecha a tela repassando o resultado",
     "hides": ""
    },
    {
     "id": "snackEdicaoLote",
     "label": "Edição em lote salva",
     "when": "ListPostersLotActivity.java:89-101",
     "shows": "Snackbar 'Edição em lote salva com sucesso'",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "getSingleErrorLD — ListPostersLotActivity.java:405-409",
     "shows": "Toast com a mensagem; conteúdo visível (renderContentState)",
     "hides": "loading_container"
    }
   ]
  },
  {
   "id": "loteFormato",
   "title": "Lote · escolher formato",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/FormatPostersLotActivity",
   "layout": "activity_format_posters_lot (format_poster_lot_masonry_view)",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Formatos do lote",
     "when": "padrão — FormatPostersLotActivity.java:36-44 e 101-103",
     "shows": "igual ao v1",
     "hides": ""
    },
    {
     "id": "formatoHorizontal",
     "label": "Card de formato horizontal",
     "when": "altura <= largura — FormatPostersLotActivity.java:134-138",
     "shows": "ícone ic_format_h e views _h",
     "hides": "views verticais"
    },
    {
     "id": "formatoImpresso",
     "label": "Formato impresso",
     "when": "PrintPostersLotActivity retorna OK — FormatPostersLotActivity.java:67-84",
     "shows": "card removido; lista vazia fecha com RESULT_OK + extra_flow_status FLUXO_FINALIZADO (novo no v2, faz a lista de cartazes do lote fechar também)",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteImprimir",
   "title": "Lote · imprimir",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintPostersLotActivity",
   "layout": "activity_lot_posters_print",
   "from": [
    "loteCartazes",
    "loteFormato"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir formato do lote",
     "when": "padrão — PrintPostersLotActivity.java:582-593",
     "shows": "cabeçalho com lotName e data; card do formato (nome, 'altura X largura', ícone vertical ou horizontal conforme proporção, 'N página(s)' após cálculo); 'CONFIGURAÇÃO DA PÁGINA' + spinner",
     "hides": "layout_printers, botões Download/IMPRIMIR (XML gone)"
    },
    {
     "id": "comImpressora",
     "label": "Com impressora",
     "when": "loja tem impressora para o formato (lstPrinters.size()>0) — PrintPostersLotActivity.java:700-701 e 146-155",
     "shows": "'IMPRESSORAS DISPONÍVEIS' + spinner e botão 'IMPRIMIR'",
     "hides": "botão Download, aviso de administrador, erro de impressora"
    },
    {
     "id": "downloadSemImpressora",
     "label": "Download (sem impressora)",
     "when": "sem impressoras e AC-APP-PERMITE-DOWNLOAD — PrintPostersLotActivity.java:135-141 e 157-163",
     "shows": "botão 'Download'",
     "hides": "IMPRIMIR e seção de impressoras"
    },
    {
     "id": "semAcao",
     "label": "Sem impressora e sem download",
     "when": "sem impressoras e sem permissão de download — PrintPostersLotActivity.java:143 e 165-171",
     "shows": "",
     "hides": "todos os botões e seção de impressoras"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Configuração de página não cadastrada",
     "when": "formatLstName vazio — PrintPostersLotActivity.java:183-186",
     "shows": "'Configuração de página não cadastrada' + 'Contate o administrador do setor'",
     "hides": "layout_page_configuration"
    },
    {
     "id": "semImpressoraCadastrada",
     "label": "Nenhuma impressora cadastrada",
     "when": "lstPrinters vazio e não está em modo download — PrintPostersLotActivity.java:190-193 e 200-203",
     "shows": "'Nenhuma impressora cadastrada' + 'Contate o administrador do setor'",
     "hides": "layout_printers"
    },
    {
     "id": "gerandoPdf",
     "label": "Gerando PDF",
     "when": "download com status ainda não finalizado — PrintPostersLotActivity.java:519-553",
     "shows": "diálogo de progresso determinado 'Gerando PDF: página(s) X de Y'; depois 'Realizando download do pdf'",
     "hides": ""
    },
    {
     "id": "impresso",
     "label": "Enviado",
     "when": "printLotResponse — PrintPostersLotActivity.java:420-430",
     "shows": "fecha devolvendo o formato impresso",
     "hides": ""
    },
    {
     "id": "erros",
     "label": "Erros",
     "when": "PrintPostersLotActivity.java:304, 383, 462, 475",
     "shows": "Toast 'Ocorreu um erro inesperado.', mensagem da API ou 'Erro na geração do pdf, limite de tentativas excedida'",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditar",
   "title": "Editar em lote",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/whatyouwant/EditPosterBatchChooseActivity",
   "layout": "activity_edit_poster_batch_choose",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote (Etapa 1 de 2)",
     "when": "padrão — EditPosterBatchChooseActivity.kt:26-61",
     "shows": "'Editar em lote' / '(Etapa 1 de 2)' / 'Selecione o que você deseja editar em lote' e opções 'Editar formato em lote' e 'Editar fundo em lote'",
     "hides": ""
    },
    {
     "id": "retornoSucesso",
     "label": "Edição concluída",
     "when": "etapa 2 retorna RESULT_OK — EditPosterBatchChooseActivity.kt:18-24",
     "shows": "fecha repassando RESULT_OK (lista mostra Snackbar 'Edição em lote salva com sucesso')",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditarFormato",
   "title": "Editar em lote · formato",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/format/EditPosterBatchFormatActivity",
   "layout": "activity_edit_poster_batch_format",
   "from": [
    "loteEditar"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote — formato (Etapa 2 de 2)",
     "when": "padrão — EditPosterBatchFormatActivity.kt:30-58",
     "shows": "'Selecione o formato'; lista de todos os formatos da premissa; botão 'Salvar' (desabilitado no XML)",
     "hides": ""
    },
    {
     "id": "itemSelecionado",
     "label": "Formato selecionado",
     "when": "selectedFormat == item — EditPosterBatchFormatAdapter.kt:34-42",
     "shows": "borda verde clara no item escolhido; demais com borda cinza",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Salvar habilitado",
     "when": "todosFormato.id != null — EditPosterBatchFormatActivity.kt:61-69",
     "shows": "botão 'Salvar' habilitado com estilo Obsolete_AppTheme_Button (difere do v1, que usa AppTheme_Button)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em Salvar — EditPosterBatchFormatActivity.kt:103-106",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Formato inexistente",
     "when": "changeFormatSuccess == false — EditPosterBatchFormatActivity.kt:94-100",
     "shows": "PopupDialog 'Desculpe' / 'Esse formato não existe para alguns modelos selecionados'",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEditarFundo",
   "title": "Editar em lote · fundo",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "view/menus/posterSeparate/editbatch/background/EditPosterBatchBackgroundActivity",
   "layout": "activity_edit_poster_batch_background",
   "from": [
    "loteEditar"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Editar em lote — fundo (Etapa 2 de 2)",
     "when": "padrão — EditPosterBatchBackgroundActivity.kt:50-58",
     "shows": "'Selecione o fundo'; lista de todos os temas da premissa; botão 'Salvar' (desabilitado no XML)",
     "hides": ""
    },
    {
     "id": "itemSelecionado",
     "label": "Fundo selecionado",
     "when": "item == selecionado — EditPosterBatchBackgroundAdapter.kt",
     "shows": "borda verde clara no item escolhido",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Salvar habilitado",
     "when": "tema.id != null — EditPosterBatchBackgroundActivity.kt:65-73",
     "shows": "botão 'Salvar' habilitado com estilo Obsolete_AppTheme_Button (v1 usa AppTheme_Button)",
     "hides": ""
    },
    {
     "id": "salvando",
     "label": "Salvando",
     "when": "clique em Salvar — EditPosterBatchBackgroundActivity.kt:112-115",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Fundo inexistente",
     "when": "changeFormatSuccess == false — EditPosterBatchBackgroundActivity.kt:100-109",
     "shows": "PopupDialog 'Desculpe' / 'Esse fundo não existe para alguns modelos selecionados'",
     "hides": ""
    }
   ]
  },
  {
   "id": "filtros",
   "title": "Filtros",
   "group": "Cartazes",
   "kind": "activity",
   "cls": "util/filter/FilterActivity",
   "layout": "activity_filter (tree_list_item_element)",
   "from": [
    "loteCartazes"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Filtros",
     "when": "padrão — FilterActivity.java:74-122,153",
     "shows": "Toolbar \"Filtros\"; campo \"Buscar\"; árvore de elementos (título com 1ª letra maiúscula, checkbox tri-estado, seta se houver filhos, ícone se houver — ItemViewHolder.java:82-121); botão \"Aplicar\"",
     "hides": ""
    },
    {
     "id": "semConexao",
     "label": "Sem conexão",
     "when": "FilterController sem conexão para resultCode — FilterActivity.java:80-85",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "nenhumFiltro",
     "label": "Nenhum filtro",
     "when": "checkedElementsCount == 0 — FilterActivity.java:262-268",
     "shows": "\"Nenhum filtro selecionado\"; botão Limpar desabilitado (borda cinza)",
     "hides": ""
    },
    {
     "id": "filtrosSelecionados",
     "label": "Filtros selecionados",
     "when": "checkedElementsCount >= 1 — FilterActivity.java:251-261",
     "shows": "\"[N] filtro(s) selecionado(s)\"; botão Limpar habilitado",
     "hides": ""
    },
    {
     "id": "buscaFiltro",
     "label": "Busca na árvore",
     "when": "texto de busca — FilterActivity.java:175-238",
     "shows": "árvore filtrada por título com nós correspondentes expandidos",
     "hides": ""
    },
    {
     "id": "itemSemCheckbox",
     "label": "Elemento sem checkbox",
     "when": "!element.isAllowCheckbox() — ItemViewHolder.java:105-107",
     "shows": "",
     "hides": "checkbox do item"
    }
   ]
  },
  {
   "id": "loteEtiquetas",
   "title": "Lote de etiquetas · imprimir",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintTagsLotActivity",
   "layout": "activity_lot_tags_print",
   "from": [
    "etiquetasLotes",
    "atividadeLote",
    "historicoLotes",
    "historicoAvulsos"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Imprimir lote",
     "when": "padrão: lote com formato configurado e impressoras da loja compatíveis — PrintTagsLotActivity.java:168-166",
     "shows": "Toolbar com nome do lote (truncado em 30) e data (:410-411); \"Número de Páginas\", \"Quantidade de Etiquetas\", \"Quantidade de Produtos\" (extras — :412-414); \"CONFIGURAÇÃO DA PÁGINA\" + spinner; \"IMPRESSORAS DISPONÍVEIS\" + spinner; botão \"ENVIAR PARA IMPRESSÃO\"",
     "hides": "Download"
    },
    {
     "id": "semImpressora",
     "label": "Sem impressora",
     "when": "lstPrinters vazio — PrintTagsLotActivity.java:173-171",
     "shows": "Botão \"Download\"",
     "hides": "bloco de impressoras e botão de imprimir"
    },
    {
     "id": "semConfiguracaoPagina",
     "label": "Sem configuração de página",
     "when": "formatLstName vazio — PrintTagsLotActivity.java:160-158 / :177-180",
     "shows": "\"Configuração de página não cadastrada\" (e, se também sem impressora, \"Contate o administrador do setor\" + botão \"Voltar para Etiquetas Avulsas\")",
     "hides": "layout_page_configuration"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate / imprimir / download — PrintTagsLotActivity.java:116-123 / :223 / :253",
     "shows": "CustomProgressDialog \"Carregando\"; no download, ProgressDialog horizontal \"Realizando download do pdf\" (:284)",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "SingleError — PrintTagsLotActivity.java:314-316",
     "shows": "Toast longo com a mensagem",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Impresso",
     "when": "printLotResponse — PrintTagsLotActivity.java:338-346",
     "shows": "Abre PrintTagsLotConfirmationActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "loteEtiquetasConfirmacao",
   "title": "Lote de etiquetas · enviado",
   "group": "Etiquetas",
   "kind": "activity",
   "cls": "view/menus/printLot/PrintTagsLotConfirmationActivity",
   "layout": "activity_print_tags_lot_confirmation",
   "from": [
    "loteEtiquetas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Confirmação de impressão do lote",
     "when": "padrão — PrintTagsLotConfirmationActivity.java:49-54",
     "shows": "Toolbar com nome e data do lote; texto plural \"N etiqueta(s) impressa(s) com sucesso!\" (\"Nenhuma etiqueta impressa!\" para 0); botão \"Voltar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaNova",
   "title": "Nova fita",
   "group": "Fitas",
   "kind": "activity",
   "cls": "view/menus/fitas/FitasMainActivity",
   "layout": "activity_poster_main",
   "from": [
    "fitas"
   ],
   "reachable": true,
   "origin": "herdado",
   "note": "abas CONFIGURAR/VISUALIZAR",
   "states": [
    {
     "id": "conteudo",
     "label": "Nova fita (abas)",
     "when": "padrão — FitasMainActivity.java:239-280",
     "shows": "toolbar 'Nova fita'; abas CONFIGURAR e VISUALIZAR; no v2 o deslize entre abas está desativado (viewPagerPoster.setSwipeEnabled(false), FitasMainActivity.java:272) — só troca tocando na aba ou no botão PRÓXIMO",
     "hides": "container_info"
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "FitasMainActivity.java:164-176",
     "shows": "",
     "hides": "abas e toolbar"
    },
    {
     "id": "carregandoCampos",
     "label": "Carregando",
     "when": "FitasMainActivity.java:61-104 e 218-226",
     "shows": "CustomProgressDialog 'Carregando'",
     "hides": ""
    },
    {
     "id": "semDinamicaFita",
     "label": "Sem dinâmica FITA",
     "when": "FitasMainActivity.java:209-216",
     "shows": "Toast 'Nenhuma dinâmica tipo fita encontrada.' e fecha",
     "hides": ""
    },
    {
     "id": "dialogErroModelo",
     "label": "Erro de geração",
     "when": "FitasMainActivity.java:196-208",
     "shows": "PopupDialog 'Oops!' / 'Erro na geração de cartaz avulso'",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Sucesso de impressão",
     "when": "FitasMainActivity.java:336-342",
     "shows": "fecha o fluxo",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaDinamica",
   "title": "Fita · Dinâmica",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/ProductDescriptionFragment",
   "layout": "activity_product_description",
   "from": [
    "fitaNova"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Dinâmicas (fitas, @Deprecated) — não instanciado",
     "when": "uso comentado em FitasMainActivity.java:261 (tela morta) — ProductDescriptionFragment.java",
     "shows": "cards de dinâmica com linhas de valores (oculta se ocultarCamposNaLista, :83), selecionado em verde (:136); sem snackbar de dado integrado",
     "hides": "dinâmicas de telefonia (:193)"
    }
   ],
   "note": "aba DINÂMICA comentada em FitasMainActivity.java:261: o fragment não aparece"
  },
  {
   "id": "fitaConfig",
   "title": "Fita · Configurar",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitasConfigFragment",
   "layout": "tab_fitas_config",
   "from": [
    "fitaNova"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba CONFIGURAR",
     "when": "padrão — FitasConfigFragment.java:248-306",
     "shows": "seção 'Campos' com os campos da dinâmica FITA inflados por tipo (mesmo FieldBuilder/PosterFieldsAdapter dos cartazes: Texto, TextArea, Numerico, Monetario, Data, Lista, Decimal, Percentual, CondicaoPagamento); 'Escolha o formato:' e 'Escolha um tema:' com RadioButtons criados em código; botão 'PRÓXIMO'",
     "hides": ""
    },
    {
     "id": "formatoUnico",
     "label": "Só um formato",
     "when": "formatIds.size() <= 1 — FitasConfigFragment.java:456-460",
     "shows": "formato aplicado automaticamente (:352-358)",
     "hides": "título 'Escolha o formato:' e o grupo de rádios"
    },
    {
     "id": "temaUnico",
     "label": "Só um tema",
     "when": "themeIds.size() <= 1 — FitasConfigFragment.java:462-466",
     "shows": "tema aplicado automaticamente (:426-432)",
     "hides": "título 'Escolha um tema:' e o grupo de rádios"
    },
    {
     "id": "proximoDesabilitado",
     "label": "PRÓXIMO desabilitado",
     "when": "campos inválidos, bloqueio, sem formato ou sem tema selecionado — FitasConfigFragment.java:721-724",
     "shows": "botão 'PRÓXIMO' desabilitado",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "FitasConfigFragment.java:705-716",
     "shows": "",
     "hides": "botão 'PRÓXIMO'"
    },
    {
     "id": "estadosDeCampo",
     "label": "Estados de cada campo",
     "when": "mesmas regras de PosterFieldsFragment/FieldBuilder (permissões AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA[-VAZIOS], readOnly, obrigatório, 'Campo inválido!') — FieldBuilder.java:113-209",
     "shows": "campos desabilitados, helper 'Campo obrigatório', erros de validação",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaVisualizar",
   "title": "Fita · Visualizar",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitaPreviewFragment",
   "layout": "activity_fita_preview",
   "from": [
    "fitaNova"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aba VISUALIZAR (fita)",
     "when": "padrão — FitaPreviewFragment.java:96-115",
     "shows": "WebView de pré-visualização; botão 'Imprimir'",
     "hides": "bloco QUANTIDADE (container gone no XML activity_fita_preview.xml:55)"
    },
    {
     "id": "carregandoPreview",
     "label": "Carregando pré-visualização",
     "when": "página não carregada — FitaPreviewFragment.java:122-131",
     "shows": "ProgressBar",
     "hides": ""
    },
    {
     "id": "imprimirDesabilitado",
     "label": "Imprimir desabilitado",
     "when": "campos inválidos, quantidade vazia ou bloqueio — FitaPreviewFragment.java:487-495",
     "shows": "botão 'Imprimir' desabilitado",
     "hides": ""
    },
    {
     "id": "dialogSelecaoImpressora",
     "label": "Selecionar impressora",
     "when": "clique em Imprimir — FitaPreviewFragment.java:208-209",
     "shows": "PrinterSelectorDialog ('Selecione qual será a impressora de saída.', rádios com identificadores das impressoras do formato, Cancelar/Imprimir)",
     "hides": ""
    },
    {
     "id": "imprimindo",
     "label": "Imprimindo",
     "when": "impressora escolhida — FitaPreviewFragment.java:212-313",
     "shows": "CustomProgressDialog 'Carregando' (checa status Honeywell, baixa PDF, converte ZPL e envia)",
     "hides": ""
    },
    {
     "id": "dialogErroImpressora",
     "label": "Erro de impressora",
     "when": "porta inválida, sem porta, sem conexão, status ≠ ready, falha ZPL ou envio — FitaPreviewFragment.java:223-318 e 372-431",
     "shows": "PopupDialog de erro 'Atenção' com a mensagem (ex. 'Não encontramos a impressora na rede da loja. Tente novamente.', 'Impressora sem papel ou etiquetas…', 'Ribbon não encontrado…', 'A impressão está pausada…', 'Cabeçote da impressora levantado…', 'Impressora não está pronta para impressão…')",
     "hides": ""
    },
    {
     "id": "erroPrepararFita",
     "label": "Erro ao preparar fita",
     "when": "downloadPosterPDF onError — FitaPreviewFragment.java:283-295",
     "shows": "Toast 'Erro ao preparar a fita Tente novamente.' ou 'Erro ao preparar a fita Revise os dados e tente novamente.'",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Impresso",
     "when": "envio RAW ok — FitaPreviewFragment.java:255-260",
     "shows": "abre FitasSuccessActivity",
     "hides": ""
    },
    {
     "id": "dialogErroSalvar",
     "label": "Erro ao salvar",
     "when": "getSaveTagFailedLD — FitaPreviewFragment.java:137-153",
     "shows": "PopupDialog 'Erro' com mensagens ou 'Erro ao salvar o cartaz'",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaSucesso",
   "title": "Enviado para impressão (fita)",
   "group": "Fitas",
   "kind": "activity",
   "cls": "view/menus/fitas/FitasSuccessActivity",
   "layout": "activity_fitas_success",
   "from": [
    "fitaVisualizar"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Enviado para impressão",
     "when": "padrão — FitasSuccessActivity.java:15-25",
     "shows": "'Enviado para impressão' e botão 'Finalizar'",
     "hides": ""
    },
    {
     "id": "mensagemCustomizada",
     "label": "Texto do botão via extra",
     "when": "extra extra_success_message != null — FitasSuccessActivity.java:30-35",
     "shows": "texto do botão substituído pela mensagem",
     "hides": ""
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "back físico — FitasSuccessActivity.java:46-53",
     "shows": "mesmo efeito de Finalizar (RESULT_OK)",
     "hides": ""
    }
   ]
  },
  {
   "id": "fitaCampos",
   "title": "Fita · Campos (sem uso)",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/FitasFieldsFragment",
   "layout": "tab_fitas_fields",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Campos de fita (cópia antiga) — não instanciado",
     "when": "nenhuma classe cria este fragment (tela morta); lógica idêntica a PosterFieldsFragment — FitasFieldsFragment.java",
     "shows": "lista de campos por tipo + botão PRÓXIMO",
     "hides": "PRÓXIMO com teclado aberto (FitasFieldsFragment.java:292-294)"
    }
   ]
  },
  {
   "id": "fitaFormato",
   "title": "Fita · Formato (sem uso)",
   "group": "Fitas",
   "kind": "fragment",
   "cls": "view/menus/fitas/CartazSelectFragment",
   "layout": "activity_cartaz_select",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Seleção de formato/tema (fitas) — não instanciado",
     "when": "nenhuma classe cria este fragment (tela morta); mesma lógica do CartazSelectFragment de cartazes sem trava de formato — CartazSelectFragment.java",
     "shows": "isFormat: 'Escolha o formato:' + rádios; senão título trocado para 'Escolha um tema:' (CartazSelectFragment.java:104) + rádios; PRÓXIMO",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorFacing",
   "title": "Leitor de código (facing)",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/eanReader/ReadEanFacingMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "facing"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código de barras (câmera)",
     "when": "padrão do leitor ML Kit — GenericMLBarcodeReader.java:78-144",
     "shows": "Pré-visualização da câmera; botões superiores voltar, lupa (busca manual), lanterna e trocar câmera; zoom 1x/2/3 (selecionado mostra \"1x\"); texto inferior \"Aponte a câmera para o código de barras\"; botão inferior \"CONCLUIR\" (fecha o leitor)",
     "hides": "Toolbar superior do leitor (GONE em GenericMLBarcodeReader.java:81)"
    },
    {
     "id": "zoomSelecionado",
     "label": "Zoom alterado",
     "when": "toque em 1x/2/3 — GenericMLBarcodeReader.java:153-199",
     "shows": "Botão escolhido com fundo selecionado e sufixo \"x\" (ex.: \"2x\"); demais só o número",
     "hides": ""
    },
    {
     "id": "buscaManual",
     "label": "Busca manual de produto",
     "when": "toque na lupa — GenericMLBarcodeReader.java:113-121",
     "shows": "Abre ProductSearchActivity sobre o leitor",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando produto",
     "when": "código lido (debounce de 3 s) — ReadEanFacingMLKit.java:79-100",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "facingLD — ReadEanFacingMLKit.java:53-64",
     "shows": "Abre FacingConfigActivity (extra Id) e fecha o leitor",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro/produto não encontrado",
     "when": "singleErrorLD — ReadEanFacingMLKit.java:68-74",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "facingConfig",
   "title": "Configurar Facing",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/FacingConfigActivity",
   "layout": "activity_facing_config (item_facing_cfg)",
   "from": [
    "facing",
    "leitorFacing"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingConfigActivity.java:77-92",
     "shows": "Toolbar, nome da loja (preferência persistida ou loja atual — FacingConfigActivity.java:133-143), nome do produto, lista de formatos com contador +/- (FacingAdapter), botão \"SALVAR\" desabilitado (layout)",
     "hides": ""
    },
    {
     "id": "listaCarregada",
     "label": "Lista de formatos",
     "when": "facingLD + systemParamLD (CONFIGURACAOMOTORINTEGRACAO) — FacingConfigActivity.java:159-198, 305-326",
     "shows": "Um item por formato: rótulo e quantidade; lista montada em código",
     "hides": ""
    },
    {
     "id": "filtradoPorParametroMotor",
     "label": "Formatos filtrados pelo parâmetro do motor",
     "when": "paramMotorConfiguration != null (parâmetro CONFIGURACAOMOTORINTEGRACAO parseável) — FacingConfigActivity.java:186-195, 222-260",
     "shows": "Apenas formatos presentes nos departamentos/grupos/modelos do parâmetro",
     "hides": "Formatos não configurados no motor"
    },
    {
     "id": "semParametroMotor",
     "label": "Sem parâmetro do motor",
     "when": "parâmetro nulo ou JSON inválido — FacingConfigActivity.java:281-303",
     "shows": "Todos os formatos do produto",
     "hides": ""
    },
    {
     "id": "limiteMinimo",
     "label": "Quantidade zero",
     "when": "quantidade <= 0 — FacingAdapter.java:51-53",
     "shows": "Botão \"-\" cinza e desabilitado",
     "hides": ""
    },
    {
     "id": "limiteMaximo",
     "label": "Quantidade 99",
     "when": "quantidade >= 99 — FacingAdapter.java:58-60",
     "shows": "Botão \"+\" cinza e desabilitado",
     "hides": ""
    },
    {
     "id": "salvarHabilitado",
     "label": "Alteração pendente",
     "when": "alguma quantidade != quantidadeAnterior — FacingConfigActivity.java:145-153",
     "shows": "Botão \"SALVAR\" habilitado",
     "hides": ""
    },
    {
     "id": "salvo",
     "label": "Salvo",
     "when": "facingResponseLD — FacingConfigActivity.java:200-207",
     "shows": "Abre FacingConfirmationActivity e fecha a tela",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — FacingConfigActivity.java:211-219",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    },
    {
     "id": "tecladoAberto",
     "label": "Teclado aberto",
     "when": "teclado ocupa >15% da tela — StoreFooterActivity.java:97-106",
     "shows": "",
     "hides": "Rodapé da loja"
    }
   ]
  },
  {
   "id": "facingConfirmacao",
   "title": "Alteração salva (facing)",
   "group": "Facing",
   "kind": "activity",
   "cls": "view/menus/facing/FacingConfirmationActivity",
   "layout": "activity_facing_confirmation",
   "from": [
    "facingConfig"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — FacingConfirmationActivity.java:18-24",
     "shows": "Mensagem \"Dados Atualizados com sucesso\" e botão \"LER OUTRO CÓDIGO\" (fecha a tela)",
     "hides": ""
    }
   ]
  },
  {
   "id": "consultaDetalhe",
   "title": "Detalhes do produto",
   "group": "Consulta de produto",
   "kind": "activity",
   "cls": "view/menus/productConsultation/ProductDetailsActivity",
   "layout": "activity_product_details (item_product_details_element)",
   "from": [
    "consulta"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — extra \"barcode\" presente e histórico/dados carregados (ProductDetailsActivity.java:132-192)",
     "shows": "Toolbar \"Detalhes do produto\"; placeholder de imagem (ícone \"image\" em noIcon); nome do produto; \"código | GTIN principal\"; \"GTINS: …\"; botão \"Localizar posição\" (se permissão); lista montada em código (addView) com um M3DetailsCard por item de histórico: status da vigência, período (dd/MM/yyyy - dd/MM/yyyy ou só início), \"Enviado: dd/MM/yyyy às HH:mm\", \"dinâmica | GTIN\" e uma linha \"Label: valor\" por valor (type money formatado como moeda)",
     "hides": "iconView (invisível)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate até getDadosProduto responder — ProductDetailsActivity.java:60-61, :191",
     "shows": "CustomProgressDialog \"Carregando\" (não cancelável)",
     "hides": ""
    },
    {
     "id": "semBarcode",
     "label": "Sem código de barras",
     "when": "intent sem extra \"barcode\" — ProductDetailsActivity.java:67-70",
     "shows": "Tela fecha imediatamente (finish)",
     "hides": "Tudo"
    },
    {
     "id": "comImagem",
     "label": "Com imagem do produto",
     "when": "getImageURl sucesso e Glide carregou — ProductDetailsActivity.java:112-123",
     "shows": "iconView com a foto do produto",
     "hides": "noIcon (INVISIBLE)"
    },
    {
     "id": "semPrecoPromocao",
     "label": "Sem preço/promoção",
     "when": "histórico vazio (ativos.isEmpty()) — ProductDetailsActivity.java:173-176",
     "shows": "Card M3NotFoundCard (item_product_details_empty): ícone lupa, \"Preço ou promoção não encontrado\" / \"Este item não possui preço e/ou promoção\"",
     "hides": "Cards de histórico"
    },
    {
     "id": "gtinsAdicionais",
     "label": "GTINs adicionais",
     "when": "gtinsAdicionais preenchido — ProductDetailsActivity.java:186-190",
     "shows": "\"GTINS: principal, adicionais\" (senão só \"GTINS: principal\")",
     "hides": ""
    },
    {
     "id": "erroProduto",
     "label": "Produto sem informações",
     "when": "falha em getHistorico ou getDadosProduto — ProductDetailsActivity.java:194-198, :203-207",
     "shows": "Toast \"Produto sem informações\"; tela fecha",
     "hides": "Tela inteira"
    },
    {
     "id": "semPermissaoLocalizar",
     "label": "Sem permissão Localizar",
     "when": "!haveMnAppNovoAssociaESL() (MN-APP-NOVO-ASSOCIA-ESL) — ProductDetailsActivity.java:212, :260-261",
     "shows": "",
     "hides": "Botão \"Localizar posição\" (locate GONE)"
    },
    {
     "id": "localizando",
     "label": "Localizando etiqueta",
     "when": "clique em Localizar com permissão (pickByLight BLUE 30s) — ProductDetailsActivity.java:213-215",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogLocalizarSucesso",
     "label": "LED piscando",
     "when": "pickByLight sucesso — ProductDetailsActivity.java:223-231",
     "shows": "PopupDialog tema neutro \"Identificação\" / \"o LED da etiqueta associada a este item está piscando neste momento.\" (não fecha ao tocar fora)",
     "hides": ""
    },
    {
     "id": "dialogLocalizarErro",
     "label": "Erro ao localizar",
     "when": "pickByLight onCallbackError — ProductDetailsActivity.java:235-243",
     "shows": "PopupDialog tema erro \"Ops!\" com a mensagem do servidor",
     "hides": ""
    },
    {
     "id": "dialogSemConexao",
     "label": "Sem conexão",
     "when": "pickByLight onNetworkFailure — ProductDetailsActivity.java:247-255",
     "shows": "PopupDialog tema erro \"Ops!\" / \"Sem conexão com a internet\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "comunicadoDetalhe",
   "title": "Detalhe do comunicado",
   "group": "Comunicados",
   "kind": "activity",
   "cls": "view/menus/communication/CommunicationDetailActivity",
   "layout": "activity_communication_detail",
   "from": [
    "comunicados",
    "assistenteComunicados",
    "atividadeComunicado"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — extra \"communicationItem\", singleButtonRequest=0 e há impressoras para o formato — CommunicationDetailActivity.kt:71-108",
     "shows": "Toolbar com nome do lote de comunicados; miniatura (Glide, ícone de alerta se falhar); Formato; Criado por; Criação do comunicado \"dd/MM/yyyy ás HH:mm\"; Vigência \"dd/MM/yyyy - dd/MM/yyyy\"; botões \"Download\" e \"Imprimir\"",
     "hides": ""
    },
    {
     "id": "vigenciaIndeterminada",
     "label": "Vigência indeterminada",
     "when": "vigenciaInicial ou vigenciaFinal vazia — CommunicationDetailActivity.kt:81-85",
     "shows": "Vigência: \"Vigência indeterminada\"",
     "hides": ""
    },
    {
     "id": "somenteDownload",
     "label": "Somente download",
     "when": "singleButtonRequest==1 (extra) ou (0/2 e sem impressoras para o formato em PremiseSingleton) — CommunicationDetailActivity.kt:96-105",
     "shows": "Botão \"Download\"",
     "hides": "Botão \"Imprimir\" (GONE)"
    },
    {
     "id": "somenteImprimir",
     "label": "Somente imprimir",
     "when": "singleButtonRequest==2 (extra) e há impressoras — CommunicationDetailActivity.kt:106-108",
     "shows": "Botão \"Imprimir\"",
     "hides": "Botão \"Download\" (GONE)"
    },
    {
     "id": "baixando",
     "label": "Baixando PDF",
     "when": "clique em Download com urlThumbnail não vazia (senão nada acontece) — CommunicationDetailActivity.kt:136-143, :171-175",
     "shows": "CustomProgressDialog \"Carregando\" e depois \"Realizando download do pdf\"; ao terminar fecha a tela com resultado \"Download realizado com sucesso\"",
     "hides": ""
    },
    {
     "id": "dialogSelecionarImpressora",
     "label": "Selecionar impressora",
     "when": "clique em Imprimir — CommunicationDetailActivity.kt:147-166; PrinterSelectorDialog.java:51-115",
     "shows": "MaterialAlertDialog \"Selecione qual será a impressora de saída.\" com RadioButtons criados em código (um por impressora do formato, primeira marcada) e botões imprimir/cancelar",
     "hides": ""
    },
    {
     "id": "impressoSucesso",
     "label": "Impresso",
     "when": "impressão concluída — CommunicationDetailActivity.kt:153-159",
     "shows": "Progress \"Carregando\"; Toast \"O comunicado <nome> foi impresso com sucesso!\"; tela fecha com RESULT_OK",
     "hides": ""
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — CommunicationDetailActivity.kt:57-61",
     "shows": "Toast com a mensagem de erro; progress fechado",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoLotes",
   "title": "Histórico · Lotes",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/TabHistoryLotsFragment",
   "layout": "fragment_tab_history (item_historic_print)",
   "from": [
    "historico"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de lotes",
     "when": "padrão — lotes (últimos 3 dias) e/ou comunicados impressos recebidos — TabHistoryLotsFragment.java:85-98, :100-131, :136-140",
     "shows": "RecyclerView (HistoryRecycleAdapter, viewType único): quantidade no plural por tipo (cartazes/etiquetas/comunicados), \"FORMATO | N Páginas\" (comunicado: só FORMATO — HistoryRecycleAdapter.java:124-128), descrição do lote, usuário, data/hora; comunicados vêm depois dos lotes",
     "hides": "Imagem e texto de vazio"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "adapter nulo/sem itens após resposta de comunicados — TabHistoryLotsFragment.java:141-145; também estado inicial do layout ou erro na busca de lotes (erro não observado, comunicados não são buscados) — fragment_tab_history.xml:28-52",
     "shows": "image_print_empty_avulsos + \"Não há impressões\"",
     "hides": "Lista (GONE)"
    },
    {
     "id": "paginacao",
     "label": "Paginação",
     "when": "rolagem para baixo até o fim — TabHistoryLotsFragment.java:159-165",
     "shows": "Próxima página de lotes anexada",
     "hides": ""
    },
    {
     "id": "baixandoComunicado",
     "label": "Baixando comunicado",
     "when": "clique em item tipo COMMUNICATE — TabHistoryLotsFragment.java:194-197, :241-258",
     "shows": "CustomProgressDialog \"Realizando download do pdf\"; ao fechar Toast \"Download realizado com sucesso\"",
     "hides": ""
    },
    {
     "id": "abrirLote",
     "label": "Abrir lote",
     "when": "clique em item cartaz/etiqueta — TabHistoryLotsFragment.java:200-203, :214-238",
     "shows": "Abre PrintTagsLotActivity (feature FEATURE_HISTORY_LOT)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAvulsos",
   "title": "Histórico · Avulsos",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/TabHistorySingleFragment",
   "layout": "fragment_tab_history (item_historic_print_avulsos)",
   "from": [
    "historico"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de avulsos",
     "when": "padrão após carregar — LiveData com itens (últimos 3 dias) — TabHistorySingleFragment.java:84-92, :98-102",
     "shows": "RecyclerView de impressões avulsas (HistoryAvulsosRecycleAdapter, um único viewType): quantidade no plural por tipo (\"N cartazes\"/\"N etiquetas\"/\"N comunicados\" via TipoSinalizacaoUtil), \"FORMATO | N Páginas\", usuário (parte antes do @), data/hora",
     "hides": "Imagem e texto de vazio"
    },
    {
     "id": "vazio",
     "label": "Vazio",
     "when": "estado inicial do layout; lista vazia ou erro (observer ignora lista vazia e erros não são observados) — fragment_tab_history.xml:28-52; TabHistorySingleFragment.java:84",
     "shows": "image_print_empty_avulsos + \"Não há impressões\"",
     "hides": "recyle_print_history_avulsos (GONE)"
    },
    {
     "id": "carregamentoAoSelecionarAba",
     "label": "Carrega ao selecionar aba",
     "when": "requisição só dispara quando a aba \"Avulsos\" é selecionada (ConfigureLiveDate) — TabHistorySingleFragment.java:73-77; PrintHistoryMainFragment.java:133-136",
     "shows": "Estado vazio até a resposta chegar (sem progress)",
     "hides": ""
    },
    {
     "id": "paginacao",
     "label": "Paginação",
     "when": "rolagem para baixo até o fim — TabHistorySingleFragment.java:121-127, :85-88",
     "shows": "Próxima página anexada à lista",
     "hides": ""
    },
    {
     "id": "abrirLote",
     "label": "Abrir lote",
     "when": "clique no item — TabHistorySingleFragment.java:149-156, :166-191",
     "shows": "Abre PrintTagsLotActivity (feature FEATURE_HISTORY_SINGLE, sinalização cartaz/etiqueta)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoActivityAntiga",
   "title": "Histórico de impressão (activity antiga)",
   "group": "Histórico",
   "kind": "activity",
   "cls": "view/menus/printHistoric/PrintHistoryActivity",
   "layout": "activity_print_history",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "não declarada no Manifest",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PrintHistoryActivity.java:27 (tela morta: não declarada no AndroidManifest, comentário \"acho que podemos apagar depois\" na linha 16)",
     "shows": "Layout estático activity_print_history com rodapé de loja (StoreFooterActivity)",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAbaItens",
   "title": "Histórico · aba de itens (antiga)",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/PrintHistoryFragmentTabItems",
   "layout": "fragment_print_history_tab_items",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — PrintHistoryFragmentTabItems.java:59 (fragment sem uso no código)",
     "shows": "Layout estático fragment_print_history_tab_items",
     "hides": ""
    }
   ]
  },
  {
   "id": "historicoAvulsosAntigo",
   "title": "Histórico · avulsos (antigo)",
   "group": "Histórico",
   "kind": "fragment",
   "cls": "view/menus/printHistoric/ItemHistoricPrintAvulsos",
   "layout": "item_historic_print_avulsos",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ItemHistoricPrintAvulsos.java:63 (fragment sem uso no código)",
     "shows": "Layout estático item_historic_print_avulsos",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaBusca",
   "title": "Solicitação de Rebaixa · buscar produto",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/SearchProductDemoteActivity",
   "layout": "activity_search_product_demote (layout_toolbar_request_demote)",
   "from": [
    "rebaixas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — SearchProductDemoteActivity.java:49-58",
     "shows": "Toolbar com voltar e ícone de leitura (ibtnToolbarProductScan VISIBLE por código — SearchProductDemoteActivity.java:113-115), campo de busca por código/descrição, botão de busca, área de ajuda (no_results_layout) e botão grande de ler EAN",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "texto não vazio → performSearch (numérico = código, senão descrição) — SearchProductDemoteActivity.java:186-197",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "products.size() > 0 — SearchProductDemoteActivity.java:81-90",
     "shows": "Abre DemoteActivity com o 1º produto e fecha a tela",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "semResultado",
     "label": "Nenhum produto",
     "when": "products.size() == 0 — SearchProductDemoteActivity.java:91-95",
     "shows": "Nada (toast comentado); permanece na tela",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — SearchProductDemoteActivity.java:100-108",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "leitorEan",
     "label": "Leitor de EAN",
     "when": "toque em read_ean_big_btn ou ibtnToolbarProductScan — SearchProductDemoteActivity.java:135-167",
     "shows": "Abre ReadEanProductDemoteMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorRebaixa",
   "title": "Leitor de código (rebaixa)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/ReadEanProductDemoteMLKit",
   "layout": "activity_mlkit_scanner + ml_kit_toolbar",
   "from": [
    "rebaixaBusca"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Leitor de código de barras (câmera)",
     "when": "padrão do leitor ML Kit — GenericMLBarcodeReader.java:78-144",
     "shows": "Pré-visualização da câmera; botões superiores voltar, lupa (busca manual), lanterna e trocar câmera; zoom 1x/2/3 (selecionado mostra \"1x\"); texto inferior \"Aponte a câmera para o código de barras\"; botão inferior \"CONCLUIR\" (fecha o leitor)",
     "hides": "Toolbar superior do leitor (GONE em GenericMLBarcodeReader.java:81)"
    },
    {
     "id": "zoomSelecionado",
     "label": "Zoom alterado",
     "when": "toque em 1x/2/3 — GenericMLBarcodeReader.java:153-199",
     "shows": "Botão escolhido com fundo selecionado e sufixo \"x\" (ex.: \"2x\"); demais só o número",
     "hides": ""
    },
    {
     "id": "buscaManual",
     "label": "Busca manual de produto",
     "when": "toque na lupa — GenericMLBarcodeReader.java:113-121",
     "shows": "Abre ProductSearchActivity sobre o leitor",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando produto",
     "when": "código lido (debounce de 3 s) — ReadEanProductDemoteMLKit.java:84-104",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoEncontrado",
     "label": "Produto encontrado",
     "when": "products.size() > 0 — ReadEanProductDemoteMLKit.java:53-62",
     "shows": "Abre DemoteActivity e fecha o leitor",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "semResultado",
     "label": "Nenhum produto",
     "when": "products.size() == 0 — ReadEanProductDemoteMLKit.java:63-67",
     "shows": "Nada; leitor continua ativo",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "singleErrorLD — ReadEanProductDemoteMLKit.java:72-79",
     "shows": "Toast longo com a mensagem de erro",
     "hides": "Diálogo de carregamento"
    }
   ]
  },
  {
   "id": "rebaixaProduto",
   "title": "Solicitação de Rebaixa · produto",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteActivity",
   "layout": "activity_demote",
   "from": [
    "rebaixaBusca",
    "leitorRebaixa"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — DemoteActivity.java:37-48",
     "shows": "Código, EAN e descrição do produto (extras codigoProduto, gtin, nomeProduto), botão OK (abre DemoteImagesSelectedActivity) e voltar",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFotos",
   "title": "Solicitação de Rebaixa · fotos",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteImagesSelectedActivity",
   "layout": "activity_demote_images_selected",
   "from": [
    "rebaixaProduto"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Sem fotos",
     "when": "padrão — DemoteImagesSelectedActivity.java:54-63, 154-156",
     "shows": "Título \"Adicionar Fotos do produto\", bloco de instruções (ícone câmera, \"Envie uma foto comprovando a situação do produto\", \"Verifique se a foto do produto está visível.\"), botões \"Tirar Foto\" e \"Confirmar\" desabilitado (layout); pede permissão de câmera ao abrir (linha 58)",
     "hides": ""
    },
    {
     "id": "comFotos",
     "label": "Com fotos",
     "when": "retorno da câmera (requestCode 1011, não cancelado) — DemoteImagesSelectedActivity.java:109-115",
     "shows": "Grade de 2 colunas com as fotos (ImageDemoteAdapter, cada uma com botão remover); \"Confirmar\" habilitado",
     "hides": "Bloco de instruções (layout_descriptions)"
    },
    {
     "id": "limiteFotos",
     "label": "Duas fotos",
     "when": "segunda foto adicionada (ImageViewList.size() == 1 antes de adicionar) — DemoteImagesSelectedActivity.java:110",
     "shows": "Botão \"Tirar Foto\" desabilitado",
     "hides": ""
    },
    {
     "id": "fotoRemovida",
     "label": "Foto removida",
     "when": "Onclick (remover) — DemoteImagesSelectedActivity.java:158-171",
     "shows": "\"Tirar Foto\" reabilitado; se zerar, bloco de instruções volta e \"Confirmar\" é desabilitado",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFormulario",
   "title": "Solicitação de Rebaixa · formulário",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteFormActivity",
   "layout": "activity_demote_form",
   "from": [
    "rebaixaFotos"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — DemoteFormActivity.java:54-68, 231-233",
     "shows": "Título \"Solicitação de Rebaixa\", carrossel horizontal das fotos (HorinzontalBitmapFoto), campos quantidade, data de validade (DatePicker), observação (opcional), botão avançar com fundo cinza",
     "hides": "Rótulo \"PREÇO ATUAL DO PRODUTO\" e campo de preço (GONE no layout)"
    },
    {
     "id": "precoNaoEncontrado",
     "label": "Preço atual indisponível",
     "when": "precoResponse nulo ou responseCode != \"000\" — DemoteFormActivity.java:73-82",
     "shows": "Rótulo \"PREÇO ATUAL DO PRODUTO\" e campo txtInputCurrentPrice com máscara monetária (DemoteFormActivity.java:97-131)",
     "hides": ""
    },
    {
     "id": "precoEncontrado",
     "label": "Preço atual encontrado",
     "when": "responseCode == \"000\" — DemoteFormActivity.java:74-79",
     "shows": "Preço preenchido internamente (campo continua oculto)",
     "hides": ""
    },
    {
     "id": "formularioValido",
     "label": "Formulário válido",
     "when": "quantidade > 0 e data preenchida — DemoteFormActivity.java:138-146, 212-226",
     "shows": "Botão avançar com fundo primário (toggle_button_primary)",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Enviando",
     "when": "toque no botão com formulário válido — DemoteFormActivity.java:156-167",
     "shows": "Diálogo \"Carregando\"",
     "hides": ""
    },
    {
     "id": "dialogErroSolicitacao",
     "label": "Aviso de erro",
     "when": "responseMessage não vazio e content == null — DemoteFormActivity.java:85-90",
     "shows": "AlertDialog \"Aviso\" com a mensagem do servidor e botão OK (não cancelável)",
     "hides": "Diálogo de carregamento"
    },
    {
     "id": "dialogSucesso",
     "label": "Solicitação criada",
     "when": "rebaixa criada (id > 0) e fotos enviadas — DemoteFormActivity.java:181-188",
     "shows": "AlertDialog \"Aviso\" — \"Solicitação criada com sucesso\"; OK finaliza o fluxo (FLUXO_FINALIZADO)",
     "hides": ""
    },
    {
     "id": "seletorData",
     "label": "Seletor de data",
     "when": "toque no campo de data — DemoteFormActivity.java:176-178",
     "shows": "DatePickerDialog",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaFoto",
   "title": "Foto (tela cheia)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/PreviewImageActivity",
   "layout": "activity_preview_image",
   "from": [
    "rebaixaFormulario",
    "rebaixaDetalhe"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Foto local",
     "when": "extra caminhoFoto != null — PreviewImageActivity.java:32-36",
     "shows": "Foto em tela cheia (fundo preto) e botão fechar",
     "hides": ""
    },
    {
     "id": "fotoRemota",
     "label": "Foto por URL",
     "when": "sem caminhoFoto, usa extra urlImage — PreviewImageActivity.java:38-41",
     "shows": "Foto carregada via Glide; em erro mostra \"no_image\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaDetalhe",
   "title": "Detalhe da solicitação",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DetailDemoteActivity",
   "layout": "activity_detail_demote",
   "from": [
    "rebaixas"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (pendente)",
     "when": "getRebaixa() com status 1 — DetailDemoteActivity.java:51-91",
     "shows": "Código, GTIN, descrição, motivo, validade, quantidade, status \"Pendente\" em azul escuro, fotos em lista horizontal (HorizontalAdapter)",
     "hides": "Preço aprovado, vigência, preço sugerido (GONE no layout)"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — DetailDemoteActivity.java:42-46",
     "shows": "Título \"Detalhe da Solicitação\"; diálogo \"Carregando\" (cancelável)",
     "hides": ""
    },
    {
     "id": "aprovado",
     "label": "Aprovada",
     "when": "isStatusAprovado() (status == 2) — DetailDemoteActivity.java:75-78, 94-104",
     "shows": "Status \"Aprovada\" em verde; rótulo/valor de preço aprovado e de vigência",
     "hides": ""
    },
    {
     "id": "aprovadoStatus4",
     "label": "Aprovada (status 4)",
     "when": "status == 4 — DetailDemoteViewModel.java:81-94",
     "shows": "Status \"Aprovada\" em verde",
     "hides": "Preço aprovado e vigência (isStatusAprovado só considera 2)"
    },
    {
     "id": "reprovado",
     "label": "Reprovada",
     "when": "isStatusReprovado() (status == 3) — DetailDemoteActivity.java:84-86, 130-135",
     "shows": "Status \"Reprovada\" em vermelho; bloco Comentário com texto fixo \"Estoque acabará antes do vencimento.\"",
     "hides": ""
    },
    {
     "id": "semComentario",
     "label": "Sem comentário do aprovador",
     "when": "observacaoAprovador nula/vazia — DetailDemoteActivity.java:80-82, 137-143",
     "shows": "Bloco Comentário com \"Nenhum comentário\" em cinza",
     "hides": ""
    },
    {
     "id": "comComentario",
     "label": "Com comentário do aprovador",
     "when": "observacaoAprovador preenchida e status != 3 — DetailDemoteActivity.java:57",
     "shows": "",
     "hides": "Bloco Comentário permanece GONE (texto preenchido mas não exibido)"
    },
    {
     "id": "previewFoto",
     "label": "Abrir foto",
     "when": "toque em uma foto — DetailDemoteActivity.java:145-150",
     "shows": "Abre PreviewImageActivity com urlImage",
     "hides": ""
    }
   ]
  },
  {
   "id": "rebaixaLista",
   "title": "Lista de rebaixas (antiga)",
   "group": "Rebaixa",
   "kind": "activity",
   "cls": "view/menus/demote/DemoteListActivity",
   "layout": "activity_demote_list",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "TODO \"apagar\" no código",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (mock)",
     "when": "padrão — DemoteListActivity.java:52-133",
     "shows": "Título \"Solicitação de Rebaixa\"; ExpandableListView com grupos fixos \"Pendente de Aprovação\", \"Aprovado\", \"Reprovado\" (3 itens de teste cada), todos expandidos",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro",
     "when": "errorDash — DemoteListActivity.java:149-164",
     "shows": "Toast longo com a mensagem de erro",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociar",
   "title": "Associar Etiqueta Eletrônica (fluxo antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsFragmentParent",
   "layout": "fragment_associate_electronic_parent",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "abas Principal/Erros; menu ⋮ Desassociar",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — AssociateElectronicTagsFragmentParent.kt:48-83 (item de menu nav_associate_electronic_tag \"Associar Etiqueta Eletrônica\")",
     "shows": "Toolbar \"Associar Etiqueta Eletrônica\" (:78); TabLayout com abas \"Principal\" (AssociateElectronicTagsFragment) e \"Erros\" (AssociateElectronicTagsErrorsFragment) (:34-40,62-67); botão de menu da toolbar ativado (:81-82)",
     "hides": ""
    },
    {
     "id": "menuPermissao",
     "label": "Acesso pelo menu (permissões)",
     "when": "item nav_associate_electronic_tag visível só se MN-APP-ASSOCIA-ESL e **sem** MN-APP-NOVO-ASSOCIA-ESL — DashboardNavController.kt:77-86",
     "shows": "item \"Associar Etiqueta Eletrônica\" no drawer",
     "hides": "item \"Etiquetas Eletrônicas\" (v2 de menu)"
    },
    {
     "id": "popupDesassociar",
     "label": "Popup do botão de menu",
     "when": "toque no botão de menu da toolbar — AssociateElectronicTagsFragmentParent.kt:85-110",
     "shows": "PopupMenu com item \"Desassociar\" (adicionado em código) que abre o leitor DisassociateMLKit",
     "hides": ""
    },
    {
     "id": "snackbarDesassociacao",
     "label": "Snackbar desassociação finalizada",
     "when": "DisassociateMLKit.onFinished — AssociateElectronicTagsFragmentParent.kt:95-101,112-120",
     "shows": "Snackbar \"Desassociação finalizada.\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociarPrincipal",
   "title": "Associar ESL · Principal (antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsFragment",
   "layout": "fragment_associate_electronic (item_esl_search_product, store_footer)",
   "from": [
    "eslAssociar"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (nenhum produto)",
     "when": "padrão — AssociateElectronicTagsFragment.kt:98-208",
     "shows": "\"Siga os passos abaixo:\"; passo 1 \"Busque o produto.\" com selectProductLayout (botão \"Produto\" de busca + ícone de câmera); passo 2 (ícone step_2_disable) \"Identifique a etiqueta eletrônica.\" com campo de etiqueta DESABILITADO e câmera cinza-clara não clicável (:199-201); botão \"Associar\" desabilitado (layout enabled=false)",
     "hides": "activeProductLayout (:100); aviso de gateway boxWarningGateway (GONE no layout)"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "getGatewayDetails retorna algum gateway com networkStatus != CONNECTED, ou erro na chamada — AssociateElectronicTagsFragment.kt:212-235",
     "shows": "faixa boxWarningGateway \"Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "produtoSelecionado",
     "label": "Produto selecionado",
     "when": "selectedProduct != null (retorno de ProductSearchActivity) — AssociateElectronicTagsFragment.kt:70-76,237-280",
     "shows": "activeProductLayout com card do produto (título; descrição \"código | EAN\" — EAN lido no QR/hint tem prioridade, \"Sem Gtin\" se vazio, descrição vazia se EAN > 34 caracteres; imagem ou ícone placeholder noIcon) e botão \"Limpar produto\"; passo 2 habilitado (step_2_enable), campo de etiqueta habilitado, câmera da etiqueta cinza-média clicável; \"Associar\" habilitado se o campo já tiver texto",
     "hides": "selectProductLayout"
    },
    {
     "id": "botaoAssociarHabilitado",
     "label": "Botão Associar habilitado",
     "when": "texto digitado no campo da etiqueta não vazio — AssociateElectronicTagsFragment.kt:139-150",
     "shows": "botão \"Associar\" habilitado",
     "hides": ""
    },
    {
     "id": "leitorProduto",
     "label": "Leitor de produto (câmera)",
     "when": "toque no ícone de câmera do passo 1 — AssociateElectronicTagsFragment.kt:107-137",
     "shows": "GenericMLBarcodeReader (botão Finalizar oculto, sinalização TAG); ao ler, extrai código do QR ou EAN e abre ProductSearchActivity com hint + autoSelect",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta (câmera)",
     "when": "toque na câmera do passo 2 (só clicável com produto) — AssociateElectronicTagsFragment.kt:152-178",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39 sem Finalizar; ao ler preenche o campo e já dispara a associação",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags() — AssociateElectronicTagsFragment.kt:95,296-300",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Associação concluída",
     "when": "sendAssociate onCallbackSuccess — AssociateElectronicTagsFragment.kt:324-342,391-409",
     "shows": "Toast longo \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\"; tela volta ao estado inicial (campo limpo, produto removido)",
     "hides": "activeProductLayout"
    },
    {
     "id": "dialogProdutoNaoEncontrado",
     "label": "Popup produto não encontrado",
     "when": "erro == \"Produto não encontrado\" — AssociateElectronicTagsFragment.kt:348-353,415-420,455-463",
     "shows": "PopupDialog tema de alerta \"Verificar código do produto.\" / \"Não encontramos o produto. Confira se o código buscado está correto.\" botão \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogEtiquetaNaoEncontrada",
     "label": "Popup etiqueta não sincronizada",
     "when": "erro == \"Etiqueta não está sincronizada com a base.\" — AssociateElectronicTagsFragment.kt:355-360,422-427",
     "shows": "PopupDialog de alerta \"Verificar código da etiqueta eletrônica\" / \"Não encontramos a etiqueta eletrônica. Confira se o código identificado está correto.\" botão \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogErroGenerico",
     "label": "Popup erro genérico",
     "when": "outro erro — AssociateElectronicTagsFragment.kt:362-368,429-435",
     "shows": "PopupDialog de alerta \"Desculpe\" / mensagem da API ou \"Algo deu errado, tente novamente em instantes.\"",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro ao criar sessão",
     "when": "createSession onFailure — AssociateElectronicTagsFragment.kt:378-380",
     "shows": "PopupDialog de alerta \"Ops\" com a mensagem (o progress não é fechado)",
     "hides": ""
    },
    {
     "id": "falhaRede",
     "label": "Falha de rede",
     "when": "onNetworkFailure — AssociateElectronicTagsFragment.kt:372-374,439-441",
     "shows": "apenas fecha o progress (sem mensagem)",
     "hides": ""
    },
    {
     "id": "limparProduto",
     "label": "Limpar produto",
     "when": "botão \"Limpar produto\" — AssociateElectronicTagsFragment.kt:203-206,281-293",
     "shows": "volta ao estado padrão: selectProductLayout, passo 2 desabilitado, campo limpo",
     "hides": "activeProductLayout"
    }
   ]
  },
  {
   "id": "eslAssociarErros",
   "title": "Associar ESL · Erros (antigo)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/AssociateElectronicTagsErrorsFragment",
   "layout": "fragment_associate_electronic_errors (historico_associacao)",
   "from": [
    "eslAssociar"
   ],
   "reachable": false,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "itemCount > 0 — AssociateElectronicTagsErrorsFragment.kt:175-179",
     "shows": "contador \"[N] erros de associação\"; RecyclerView com itens historico_associacao (título = descrição do produto; detalhe \"código | GTIN\" ou \"código | Sem GTIN\" — :78-85); só entram itens com descrição não vazia (:147); histórico dos últimos 30 dias, paginado por scroll (:109-121,130-143)",
     "hides": "blankSlate"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "ao criar a view — AssociateElectronicTagsErrorsFragment.kt:54-55,124-125",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "RecyclerView e blankSlate"
    },
    {
     "id": "vazio",
     "label": "Vazio / erro",
     "when": "itemCount == 0 após sucesso ou onFailure — AssociateElectronicTagsErrorsFragment.kt:163-170,180-184",
     "shows": "blankSlate \"Nenhum Registro No Histórico\" / \"Não foi encontrado nenhum registro no histórico para os filtros selecionados.\"; contador vazio",
     "hides": "RecyclerView"
    },
    {
     "id": "dialogDetalhes",
     "label": "Popup de detalhes",
     "when": "toque num item — AssociateElectronicTagsErrorsFragment.kt:87-100",
     "shows": "PopupDialog tema detalhes \"Detalhes\" com \"Erro: <mensagemErro>\\nEtiqueta eletrônica: <mac>\" e botão \"Fechar\" alinhado à direita",
     "hides": ""
    }
   ]
  },
  {
   "id": "buscaProduto",
   "title": "Pesquisa um produto ou família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "util/mlKit/generic/ProductSearchActivity",
   "layout": "activity_product_search (item_esl_search_product)",
   "from": [
    "eslAssociarPrincipal"
   ],
   "reachable": false,
   "origin": "herdado",
   "note": "busca genérica; só usada pelo fluxo antigo de ESL",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — ProductSearchActivity.java:68-96,126,351",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\"), contador \"Pesquisa um produto ou familia\", rodapé da loja (StoreFooterActivity)",
     "hides": "progressBar; botão X"
    },
    {
     "id": "semConexaoLeitor",
     "label": "Leitor não encontrado",
     "when": "extra resultCode != 0 e MLController sem conexão — ProductSearchActivity.java:73-79",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "tituloEtiqueta",
     "label": "Títulos de etiqueta",
     "when": "extra originTypeSignaling == TAG — ProductSearchActivity.java:74 e ProductSearchAdapter.java:110-119",
     "shows": "título de cada item = descrição de etiqueta (senão descrição principal de cartaz)",
     "hides": ""
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — ProductSearchActivity.java:318-323",
     "shows": "botão X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce — ProductSearchActivity.java:405-408",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD — ProductSearchActivity.java:381-402",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ProductSearchAdapter (título, \"código | EAN\"/\"Sem Gtin\", \"GTINs: …\", imagem)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — ProductSearchActivity.java:409-412",
     "shows": "lista limpa e contador padrão",
     "hides": ""
    },
    {
     "id": "semLeitor",
     "label": "Seleção sem leitor",
     "when": "aberta sem resultCode (ex. AssociateElectronicTagsFragment) — ProductSearchActivity.java:145-152",
     "shows": "devolve o produto (RESULT_OK) e fecha",
     "hides": ""
    },
    {
     "id": "comLeitor",
     "label": "Seleção com leitor",
     "when": "aberta pelo botão de busca do GenericMLBarcodeReader — ProductSearchActivity.java:154-170",
     "shows": "leitor decide: fechar e devolver, fechar e ignorar ou continuar buscando",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslModo",
   "title": "Associar (câmera ou busca)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseAssociationModeActivity",
   "layout": "activity_associate_home",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ChooseAssociationModeActivity.java:24-74",
     "shows": "Toolbar \"Associar\"; cards \"Câmera — Associe as etiquetas com os produtos desejados utilizando a câmera.\" e \"Busca — Associe as etiquetas com os produtos desejados utilizando o campo de busca.\"",
     "hides": ""
    },
    {
     "id": "comFamilias",
     "label": "Associação de famílias habilitada",
     "when": "parâmetro PERMITEASSOCIARFAMILIASHELF == \"true\" — ChooseAssociationModeActivity.java:46-49,64-67,84-90",
     "shows": "\"Câmera\" e \"Busca\" abrem ChooseProductOrFamilyActivity (scanMode CAMERA/SEARCH) para escolher Produto ou Família",
     "hides": ""
    },
    {
     "id": "semFamilias",
     "label": "Sem associação de famílias",
     "when": "parâmetro ausente ou != \"true\" — ChooseAssociationModeActivity.java:50-57,68-71",
     "shows": "\"Câmera\" abre direto o leitor AssociateMLKit (ao Finalizar fecha a tela); \"Busca\" abre ProductSearchForAssociationActivity",
     "hides": ""
    },
    {
     "id": "fechamentoEmCascata",
     "label": "Fechamento em cascata",
     "when": "onActivityResult com resultCode 50 (Finalizar no leitor aberto pela ChooseProductOrFamilyActivity) — ChooseAssociationModeActivity.java:76-82",
     "shows": "a tela fecha e volta para Etiquetas Eletrônicas",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslProdutoOuFamilia",
   "title": "Associar (produto ou família)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseProductOrFamilyActivity",
   "layout": "activity_choose_product_family",
   "from": [
    "eslModo"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão — ChooseProductOrFamilyActivity.java:24-73",
     "shows": "Toolbar \"Associar\"; cards \"Produto — Associe produtos às etiquetas.\" e \"Família — Associe famílias às etiquetas..\"",
     "hides": ""
    },
    {
     "id": "semScanMode",
     "label": "Sem modo",
     "when": "extra scanMode ausente (< 0) — ChooseProductOrFamilyActivity.java:27-31",
     "shows": "a tela fecha imediatamente",
     "hides": ""
    },
    {
     "id": "modoCamera",
     "label": "Modo câmera",
     "when": "scanMode == Mode.CAMERA — ChooseProductOrFamilyActivity.java:49-51,63-65,75-96",
     "shows": "Produto → leitor AssociateMLKit; Família → leitor AssociateFamilyMLKit; ao Finalizar devolve resultCode 50 e fecha",
     "hides": ""
    },
    {
     "id": "modoBusca",
     "label": "Modo busca",
     "when": "scanMode == Mode.SEARCH — ChooseProductOrFamilyActivity.java:53-54,67-68,97-110",
     "shows": "Produto → ProductSearchForAssociationActivity; Família → FamilySearchForAssociationActivity",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslProduto",
   "title": "Leitor ESL · produto",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_associate_component",
   "from": [
    "eslModo",
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner aguardando produto",
     "when": "padrão — AssociateMLKit.java:67-102,283-291",
     "shows": "Câmera MLKit (CODE_128/CODE_39/EAN_13) com voltar, flash e zoom 1x/2x/3x; painel inferior mlkit_associate_component: aviso boxMsg \"Associe em massa sem fechar a câmera: repita os passos abaixo.\", card noProductView \"Produto — Escaneie o código de barras\", card eslView \"Etiqueta — Escaneie o código da etiqueta\" (fundo cinza-claro), botão \"Finalizar\"",
     "hides": "botões de busca, troca de câmera e Finalizar padrão do leitor e o texto inferior \"Aponte a câmera…\" (:70-73); selectedProductView; openStackButton"
    },
    {
     "id": "buscandoProduto",
     "label": "Buscando produto",
     "when": "1ª leitura sem produto — AssociateMLKit.java:110-114",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "produtoSelecionado",
     "label": "Produto lido",
     "when": "ProductSearchUtil retornou ao menos 1 produto — AssociateMLKit.java:119-120,285-306",
     "shows": "selectedProductView \"Produto\" com nome (descrição de etiqueta), código EAN e X para limpar; eslView com fundo cinza-médio (pronto para ler a etiqueta)",
     "hides": "noProductView"
    },
    {
     "id": "snackbarProdutoNaoEncontrado",
     "label": "Produto não encontrado",
     "when": "lista vazia — AssociateMLKit.java:121-123",
     "shows": "Snackbar \"Nenhum produto encontrado para o codigo:<código>\" (pausa de 2 s nas leituras)",
     "hides": ""
    },
    {
     "id": "snackbarErroBusca",
     "label": "Erro na busca",
     "when": "onFail — AssociateMLKit.java:129-132",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de código que não é GTIN do produto nem já lido como produto — AssociateMLKit.java:135-140,244-257",
     "shows": "Snackbar \"Enviado para fila de processo.\"; volta a aguardar produto; card openStackButton \"Associação — [N] etiquetas\" (abre AssociationExplorerActivity \"Fila de processo\", acao 1, numErrors 0 — :83-93)",
     "hides": "boxMsg (após a 1ª associação, :284)"
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — AssociateMLKit.java:174-176,260-279",
     "shows": "PopupDialog de alerta \"Ops\" com a mensagem, botão \"Verificar\" (ao fechar, pausa de 2 s)",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — AssociateMLKit.java:95-101",
     "shows": "fecha o scanner e chama onFinished (quem abriu fecha a tela)",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslFamilia",
   "title": "Leitor ESL · família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociateFamilyMLKit",
   "layout": "activity_mlkit_scanner + mlkit_associate_family_component",
   "from": [
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner aguardando família",
     "when": "padrão — AssociateFamilyMLKit.java:66-101,298-305",
     "shows": "Igual ao AssociateMLKit, mas com o painel mlkit_associate_family_component: card \"Família — Escaneie o código de barras\", card \"Etiqueta — Escaneie o código da etiqueta\", aviso \"Associe em massa sem fechar a câmera…\", botão \"Finalizar\"",
     "hides": "botões de busca/troca de câmera/Finalizar padrão e texto inferior do leitor (:69-72); selectedProductView; openStackButton"
    },
    {
     "id": "buscandoFamilias",
     "label": "Buscando famílias",
     "when": "1ª leitura sem família — AssociateFamilyMLKit.java:109-127",
     "shows": "CustomProgressDialog \"Carregando\"; em seguida abre ChooseFamilyActivity com as famílias do produto lido",
     "hides": ""
    },
    {
     "id": "familiaSelecionada",
     "label": "Família escolhida",
     "when": "retorno da ChooseFamilyActivity com selectedOption — AssociateFamilyMLKit.java:143-157,300-321",
     "shows": "selectedProductView \"Família\" com descrição e código da família e X para limpar; eslView cinza-médio",
     "hides": "noProductView"
    },
    {
     "id": "familiaCancelada",
     "label": "Escolha cancelada",
     "when": "retorno sem selectedOption — AssociateFamilyMLKit.java:147-156",
     "shows": "continua aguardando leitura de produto/família",
     "hides": ""
    },
    {
     "id": "snackbarErroBusca",
     "label": "Erro ao buscar famílias",
     "when": "onFail — AssociateFamilyMLKit.java:128-133",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura diferente do GTIN lido — AssociateFamilyMLKit.java:136-140,258-271",
     "shows": "Snackbar \"Enviado para fila de processo.\"; volta a aguardar família; card openStackButton \"Associação — [N] etiquetas\" (→ AssociationExplorerActivity \"Fila de processo\")",
     "hides": "boxMsg"
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — AssociateFamilyMLKit.java:187-190,274-293",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — AssociateFamilyMLKit.java:94-100",
     "shows": "fecha o scanner e chama onFinished",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslBuscaProduto",
   "title": "Busca de produto (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ProductSearchForAssociationActivity",
   "layout": "activity_product_search",
   "from": [
    "eslModo",
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — ProductSearchForAssociationActivity.java:77-99,147-149,361",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\" com teclado aberto), contador \"Pesquisa um produto ou familia\"",
     "hides": "progressBar; botão X; layout_sarch_product/percentual (código comentado, nunca exibidos)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — ProductSearchForAssociationActivity.java:331-335",
     "shows": "botão X para limpar",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce 400 ms — ProductSearchForAssociationActivity.java:398-401",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getProductsLD — ProductSearchForAssociationActivity.java:384-390",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ordenada (código/EAN exato primeiro) com título = descrição principal de cartaz, \"código | EAN\" (ou \"Sem Gtin\"; vazio se EAN > 35), linha \"GTINs: …\" se houver e imagem/ícone (ProductSearchAdapter.java:60-119)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — ProductSearchForAssociationActivity.java:402-405",
     "shows": "lista limpa, contador \"Pesquisa um produto ou familia\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou extra autoSelect e 1 resultado — ProductSearchForAssociationActivity.java:391-395",
     "shows": "abre direto a TypedAssociationActivity",
     "hides": ""
    },
    {
     "id": "produtoEscolhido",
     "label": "Produto tocado",
     "when": "onProductSelected — ProductSearchForAssociationActivity.java:167-183",
     "shows": "abre TypedAssociationActivity (com GTIN exato digitado, se bater com um sub-GTIN)",
     "hides": ""
    },
    {
     "id": "snackbarSucesso",
     "label": "Associação concluída",
     "when": "retorno com showSnack=true — ProductSearchForAssociationActivity.java:63-75,141-145",
     "shows": "Snackbar \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\" e campo limpo",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslBuscaFamilia",
   "title": "Busca de família (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/FamilySearchForAssociationActivity",
   "layout": "activity_product_search",
   "from": [
    "eslProdutoOuFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — FamilySearchForAssociationActivity.java:102-127,155-157,403",
     "shows": "barra de busca (voltar, campo \"Descrição, código do produto ou GTIN\" com foco e teclado), contador \"Pesquisa um produto ou familia\"",
     "hides": "progressBar; botão X (cancel); layout_sarch_product (nunca exibido)"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — FamilySearchForAssociationActivity.java:371-377",
     "shows": "botão X para limpar",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "busca com debounce 400 ms — FamilySearchForAssociationActivity.java:434-437",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "FamillySearchViewModel.getProductsLD — FamilySearchForAssociationActivity.java:420-431",
     "shows": "contador \"[N] Resultados para <texto>\"; lista ProductSearchAdapter (produtos e famílias; famílias têm código \"F-…\")",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — FamilySearchForAssociationActivity.java:438-441",
     "shows": "lista limpa e contador \"Pesquisa um produto ou familia\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou extra autoSelect e exatamente 1 resultado — FamilySearchForAssociationActivity.java:426-430",
     "shows": "seleciona sozinho o único item",
     "hides": ""
    },
    {
     "id": "familiaEscolhida",
     "label": "Família tocada",
     "when": "código contém \"F-\" — FamilySearchForAssociationActivity.java:175-197",
     "shows": "abre FamilyProductsActivity; ao confirmar abre TypedFamilyAssociationActivity",
     "hides": ""
    },
    {
     "id": "produtoEscolhido",
     "label": "Produto tocado",
     "when": "código sem \"F-\" — FamilySearchForAssociationActivity.java:181,199-221",
     "shows": "progress \"Carregando\" e abre ChooseFamilyActivity com as famílias do produto; família escolhida → TypedFamilyAssociationActivity",
     "hides": ""
    },
    {
     "id": "snackbarErroFamilias",
     "label": "Erro ao buscar famílias",
     "when": "onFail — FamilySearchForAssociationActivity.java:215-219",
     "shows": "Snackbar \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "snackbarSucesso",
     "label": "Associação concluída",
     "when": "retorno da TypedFamilyAssociationActivity com showSnack=true — FamilySearchForAssociationActivity.java:60-72",
     "shows": "Snackbar \"Produto associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\" e campo de busca limpo",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslEscolherFamilia",
   "title": "Escolher família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseFamilyActivity",
   "layout": "activity_choose_family (item_choose_family)",
   "from": [
    "eslBuscaFamilia",
    "leitorEslFamilia",
    "leitorEslReassociarFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de famílias",
     "when": "productFamilyList não vazia — ChooseFamilyActivity.java:73-105",
     "shows": "Toolbar \"Escolher família\"; lista item_choose_family (descrição da família, \"[N] itens\"); toque abre FamilyProductsActivity e, se confirmada, devolve a família (:32-46)",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Produto sem família",
     "when": "productFamilyList vazia — ChooseFamilyActivity.java:70-72",
     "shows": "blank_slate \"Produto sem família — Não há famílias associadas a este produto.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — ChooseFamilyActivity.java:55-62",
     "shows": "fecha devolvendo selectedOption = null",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslProdutosFamilia",
   "title": "Selecionar família (produtos)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/FamilyProductsActivity",
   "layout": "activity_family_products (item_family_product)",
   "from": [
    "eslEscolherFamilia",
    "eslBuscaFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Produtos da família",
     "when": "sucesso — FamilyProductsActivity.java:51-67,104-109",
     "shows": "Toolbar com o nome da família (:52); lista item_family_product (descrição principal ou de etiqueta; linha \"código | GTIN\", oculta se ambos vazios — :94); botão \"Selecionar família\" (devolve a família)",
     "hides": ""
    },
    {
     "id": "semFamilia",
     "label": "Sem família",
     "when": "extra family nulo — FamilyProductsActivity.java:45-49",
     "shows": "tela fecha",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "loadFamilyProducts — FamilyProductsActivity.java:101,105,113",
     "shows": "progressBar central visível",
     "hides": ""
    },
    {
     "id": "toastErro",
     "label": "Erro ao carregar",
     "when": "onFailure — FamilyProductsActivity.java:112-117",
     "shows": "Toast longo com a mensagem ou \"Não foi possível carregar os produtos da família.\"; lista vazia",
     "hides": "progressBar"
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "produtos nulos/vazios — FamilyProductsActivity.java:106-108",
     "shows": "lista vazia (sem blank slate), botão \"Selecionar família\" continua",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociacaoDigitada",
   "title": "Associar (produto digitado)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/TypedAssociationActivity",
   "layout": "activity_typed_association",
   "from": [
    "eslBuscaProduto"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Produto escolhido",
     "when": "padrão (produto vem no extra) — TypedAssociationActivity.kt:67-195,240-283",
     "shows": "Toolbar \"Associar\"; \"Siga os passos abaixo:\"; passo 1 com card do produto (título, \"código | EAN\" ou \"Sem Gtin\", vazio se EAN > 34; imagem ou noIcon) e \"Limpar produto\"; passo 2 habilitado com campo da etiqueta focado/teclado e câmera; botão \"Associar\" (habilitado só com texto — :109,282)",
     "hides": "selectProductLayout; boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "algum gateway != CONNECTED ou erro — TypedAssociationActivity.kt:215-238",
     "shows": "faixa \"Gateway offline. A associação será realizada e a alteração se refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera — TypedAssociationActivity.kt:118-145",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39 sem Finalizar; leitura preenche o campo e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — TypedAssociationActivity.kt:94-98,299-306",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "enviado",
     "label": "Enviado",
     "when": "logo após chamar sendAssociate (resposta da API ignorada) — TypedAssociationActivity.kt:392-398",
     "shows": "tela fecha com showSnack=true (a busca mostra o snackbar de sucesso)",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — TypedAssociationActivity.kt:325-327,410-418",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\" (progress continua aberto)",
     "hides": ""
    },
    {
     "id": "limparOuVoltar",
     "label": "Limpar produto / voltar",
     "when": "\"Limpar produto\" ou navegação da toolbar — TypedAssociationActivity.kt:83-89,178-184",
     "shows": "fecha sem snackbar (showSnack=false)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslAssociacaoFamiliaDigitada",
   "title": "Associar (família digitada)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/TypedFamilyAssociationActivity",
   "layout": "activity_typed_family_association",
   "from": [
    "eslBuscaFamilia"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Família escolhida",
     "when": "padrão (família no extra product) — TypedFamilyAssociationActivity.kt:67-195,241-279",
     "shows": "Toolbar \"Associar\"; passo 1 \"Busque a família.\" / \"Bipe ou digite a família que deve estar na etiqueta.\" com card da família (descrição, código, imagem ou noIcon) e \"Limpar produto\"; passo 2 habilitado; botão \"Associar\" habilitado só com texto",
     "hides": "selectProductLayout; boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "algum gateway != CONNECTED ou erro — TypedFamilyAssociationActivity.kt:216-239",
     "shows": "faixa \"Gateway offline. A associação será realizada…\"",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera — TypedFamilyAssociationActivity.kt:118-145",
     "shows": "GenericMLBarcodeReader CODE_128/CODE_39; leitura preenche e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — TypedFamilyAssociationActivity.kt:282-292",
     "shows": "CustomProgressDialog \"Associando produto a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "enviado",
     "label": "Enviado",
     "when": "após sendAssociateProductFamily (resposta ignorada) — TypedFamilyAssociationActivity.kt:378-385",
     "shows": "fecha com showSnack=true",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — TypedFamilyAssociationActivity.kt:310-312,397-405",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "limparOuVoltar",
     "label": "Limpar / voltar",
     "when": "\"Limpar produto\" ou navegação — TypedFamilyAssociationActivity.kt:83-89,178-184",
     "shows": "fecha sem snackbar",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslMulti",
   "title": "Leitor ESL · multiassociação",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/MultiAssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_multi_associate_component",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Aguardando etiqueta",
     "when": "esl nula — MultiAssociateMLKit.java:63-97,301-332",
     "shows": "Painel mlkit_multi_associate_component: bloco info1 \"Escolha a etiqueta — Comece escaneando o código da etiqueta e, depois, escolha o template.\", título \"Associação\" e card \"Etiqueta — Escaneie o código da etiqueta\"",
     "hides": "info2; card openStackButton; noProductView; botão \"Finalizar\" (sem produtos, :309); bloco limits; botões de busca/troca de câmera/Finalizar padrão e texto inferior (:66-69)"
    },
    {
     "id": "buscandoTemplate",
     "label": "Buscando template",
     "when": "1ª leitura (etiqueta) — MultiAssociateMLKit.java:106-110",
     "shows": "CustomProgressDialog \"Carregando\" enquanto busca o template da etiqueta",
     "hides": ""
    },
    {
     "id": "snackbarTemplateFalhou",
     "label": "Falha no template",
     "when": "getEslTemplate onFailure — MultiAssociateMLKit.java:124-131",
     "shows": "Snackbar com a mensagem; volta a aguardar etiqueta",
     "hides": ""
    },
    {
     "id": "etiquetaLida",
     "label": "Etiqueta lida, sem produtos",
     "when": "esl preenchida e products vazia — MultiAssociateMLKit.java:313-320",
     "shows": "card noProductView \"Produto — Escaneie o código de barras\" e aviso info2 \"Atente-se a quantidade de itens que o template suporta.\"",
     "hides": "info1; eslView; openStackButton"
    },
    {
     "id": "comProdutos",
     "label": "Com produtos",
     "when": "products não vazia — MultiAssociateMLKit.java:307-309,321-324",
     "shows": "card openStackButton \"[n]/[max] itens\" (max = quantidade do template, 9999 sem template) que abre MultiAssociateRevisionActivity; botão \"Finalizar\"",
     "hides": "info2"
    },
    {
     "id": "limiteAtingido",
     "label": "Limite do template",
     "when": "products.size >= max — MultiAssociateMLKit.java:310-311",
     "shows": "bloco limits \"Limite atingido — O template já pode ser usado. Pressione o botão abaixo para finalizar.\"",
     "hides": "productAndEslViews (cards de leitura)"
    },
    {
     "id": "snackbarProdutoNaoEncontrado",
     "label": "Produto não encontrado / erro",
     "when": "busca vazia ou onFail — MultiAssociateMLKit.java:151-153,158-161",
     "shows": "Snackbar \"Nenhum produto encontrado para o codigo:<código>\" ou \"Erro:<mensagem>\"",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Multiassociação enviada",
     "when": "botão \"Finalizar\" — MultiAssociateMLKit.java:91-96,196-276",
     "shows": "progress e depois Snackbar \"Enviado para fila de processo.\"; tudo é limpo e volta ao estado padrão (o scanner continua aberto)",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — MultiAssociateMLKit.java:214-217,278-297",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslMultiRevisao",
   "title": "Multiassociação · revisão (título \"Template\")",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/MultiAssociateRevisionActivity",
   "layout": "activity_multiassociate_revision (item_multiassociate_product)",
   "from": [
    "leitorEslMulti"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de produtos",
     "when": "payload.products não vazia — MultiAssociateRevisionActivity.java:57,62-85",
     "shows": "Toolbar \"Template\"; contador \"[n]/[max] Itens\" (max = 0 quando não há template); lista item_multiassociate_product com a descrição de etiqueta de cada produto",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Sem produtos",
     "when": "payload.products vazia — MultiAssociateRevisionActivity.java:59-61",
     "shows": "blank_slate \"Sem produtos — Não há produtos ainda.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — MultiAssociateRevisionActivity.java:42-48",
     "shows": "fecha devolvendo o payload (o MultiAssociateMLKit ignora o retorno)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslTemplate",
   "title": "Template da ESL",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ChooseESLTemplateActivity",
   "layout": "activity_choose_esl_template",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "@Deprecated; chamada comentada em MultiAssociateMLKit.java:117-121",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de templates",
     "when": "eslTemplateList não vazia — ChooseESLTemplateActivity.java:57-89",
     "shows": "Toolbar \"Template\"; lista item_choose_family com nome amigável do template e \"[N] itens\"; toque devolve o template escolhido",
     "hides": "blank_slate"
    },
    {
     "id": "vazio",
     "label": "Sem template",
     "when": "eslTemplateList vazia — ChooseESLTemplateActivity.java:54-56",
     "shows": "blank_slate \"Etiqueta não possui template. — Não há templates associados a esta etiqueta.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "voltar",
     "label": "Voltar",
     "when": "navegação da toolbar — ChooseESLTemplateActivity.java:39-46",
     "shows": "fecha devolvendo selectedOption = null",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslDesassociar",
   "title": "Leitor ESL · desassociar",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/DisassociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_disassociate_component",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner sem etiquetas",
     "when": "tagList vazia — DisassociateMLKit.java:31-51,80-85",
     "shows": "Câmera MLKit (CODE_128/CODE_39/EAN_13) com painel mlkit_disassociate_component: aviso \"Desassocie em massa sem fechar a câmera: repita o passo abaixo.\", título \"Desassociar\", card \"Etiqueta — Escaneie o código da etiqueta\"",
     "hides": "card openRevision; botões de busca/troca de câmera/Finalizar e texto inferior do leitor (:34-37)"
    },
    {
     "id": "comEtiquetas",
     "label": "Com etiquetas lidas",
     "when": "tagList não vazia — DisassociateMLKit.java:81-84",
     "shows": "card openRevision \"Revisão — [N] etiquetas\" (abre RevisionActivity)",
     "hides": "aviso boxMsg"
    },
    {
     "id": "snackbarNovaEtiqueta",
     "label": "Etiqueta adicionada",
     "when": "código ainda não lido — DisassociateMLKit.java:73-76,87-91",
     "shows": "Snackbar \"Enviado para fila de conferência.\"",
     "hides": ""
    },
    {
     "id": "desassociacaoConcluida",
     "label": "Desassociação concluída",
     "when": "RevisionActivity devolve RESULT_OK — DisassociateMLKit.java:53-64",
     "shows": "scanner fecha e chama onFinished (tela de origem mostra \"Desassociação finalizada.\")",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslRevisao",
   "title": "Revisão (desassociação)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/RevisionActivity",
   "layout": "activity_revision (revision_item_tag)",
   "from": [
    "leitorEslDesassociar"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Revisão de desassociação",
     "when": "padrão — RevisionActivity.java:46-58,114-148",
     "shows": "Toolbar \"Revisão\"; contador \"[N] etiquetas\" (:61-62); lista de MACs com checkbox marcado por padrão (toque na linha alterna); botão \"Finalizar\"",
     "hides": ""
    },
    {
     "id": "dialogConfirmar",
     "label": "Popup confirmar desassociação",
     "when": "toque em \"Finalizar\" — RevisionActivity.java:64-88",
     "shows": "PopupDialog de alerta \"Desassociação\" / \"Tem certeza que deseja desassociar as etiquetas eletrônicas?\" com \"Cancelar\" e \"Confirmar\" (não fecha ao tocar fora)",
     "hides": ""
    },
    {
     "id": "enviando",
     "label": "Desassociando",
     "when": "Confirmar — RevisionActivity.java:171-192",
     "shows": "CustomProgressDialog \"Carregando\"; envia só as etiquetas marcadas",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Desassociado",
     "when": "desassociarLD — RevisionActivity.java:104-111",
     "shows": "fecha com RESULT_OK (o leitor fecha e a origem mostra \"Desassociação finalizada.\")",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — RevisionActivity.java:90-102",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslExplorador",
   "title": "Revisão · fila de processo",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/AssociationExplorerActivity",
   "layout": "activity_association_explorer (item_association_explorer, association_explorer_tab_item)",
   "from": [
    "leitorEslProduto",
    "leitorEslFamilia",
    "leitorEslReassociarFamilia",
    "eslHistorico"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Detalhe da sessão",
     "when": "padrão — AssociationExplorerActivity.java:66-84,144-196",
     "shows": "Toolbar com título = extra \"descricao\" (:259; ex. \"Fila de processo\" vindo dos leitores); abas customizadas \"Todos\" / \"Sucesso\" / \"Erro\" (:287-335, aba selecionada com fundo preenchido #cce8e3, demais contornadas); contador labelCount; lista de taggedCard (texto = descrição da etiqueta, subtexto \"código - GTIN\" ou só código, tag inferior = MAC)",
     "hides": ""
    },
    {
     "id": "contadorAssociacao",
     "label": "Contador associação",
     "when": "acao == 1 (ou outro valor) — AssociationExplorerActivity.java:121-127",
     "shows": "\"[N] etiquetas\"",
     "hides": ""
    },
    {
     "id": "contadorDesassociacao",
     "label": "Contador desassociação",
     "when": "acao == 2 — AssociationExplorerActivity.java:123-124",
     "shows": "\"[N] etiquetas desassociadas\"",
     "hides": ""
    },
    {
     "id": "itemErro",
     "label": "Item com erro",
     "when": "status == 0 — AssociationExplorerActivity.java:163-168",
     "shows": "tag superior \"Erro\" vermelha (warningRed) e texto da mensagem de erro",
     "hides": "botão de reenviar (setSendBackVisible(false))"
    },
    {
     "id": "itemSucesso",
     "label": "Item com sucesso",
     "when": "status == 1 — AssociationExplorerActivity.java:182-187",
     "shows": "tag superior \"Sucesso\" verde (popup_green)",
     "hides": "texto de erro; botão reenviar"
    },
    {
     "id": "itemProcessando",
     "label": "Item processando",
     "when": "status == 2 — AssociationExplorerActivity.java:188-193",
     "shows": "tag superior \"Processando\" (textColor)",
     "hides": "texto de erro; botão reenviar"
    },
    {
     "id": "comErros",
     "label": "Sessão com erros",
     "when": "extra numErrors > 0 — AssociationExplorerActivity.java:220-235",
     "shows": "bloco errorsView (molecule_association_error_status) com \"Houve 1 erro\" ou \"Houveram [N] erros\" e botão \"Reassociar\" (btnAssociarTodos → progress + retryLinkDeviceErrors; ao concluir fecha com retry-link — :133-141)",
     "hides": ""
    },
    {
     "id": "semErros",
     "label": "Sessão sem erros",
     "when": "numErrors == 0 (ex. aberto pelos leitores MLKit) — AssociationExplorerActivity.java:236-238",
     "shows": "",
     "hides": "bloco errorsView"
    },
    {
     "id": "carregando",
     "label": "Carregando / troca de aba",
     "when": "onCreate, refresh por troca de aba — AssociationExplorerActivity.java:71,82-83,275-285,296-307,337-349",
     "shows": "CustomProgressDialog \"Carregando\"; lista recarregada com filtro (Todos=null, Sucesso=1, Erro=0)",
     "hides": ""
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — AssociationExplorerActivity.java:97-111",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem; paginação interrompida",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslHistorico",
   "title": "Histórico (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ErrorsActivity",
   "layout": "activity_errors (item_error_card)",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Histórico de sessões",
     "when": "sessoesFluxoLD — ErrorsActivity.kt:114-125,141-180",
     "shows": "Toolbar \"Histórico\"; contador \"[totalRecords] ações\" (:120); cards M3SimpleCardWithStatus por sessão: título = descrição, subtítulo \"<totalEtiquetas> <prefixo da descrição antes do '-' em minúsculas>\", usuário e data/hora; paginação por scroll (:188-201). Toque abre AssociationExplorerActivity (sessaoID, acao, numErrors, descricao) (:172-179)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate e downloadMore — ErrorsActivity.kt:63-67,74-75,209-213",
     "shows": "CustomProgressDialog \"Carregando\"; contador vazio",
     "hides": ""
    },
    {
     "id": "itemComErros",
     "label": "Item com erros",
     "when": "totalEtiquetasErro > 0 — ErrorsActivity.kt:165-169",
     "shows": "selo de erro \"1 erro\" ou \"[N] erros\" no card",
     "hides": ""
    },
    {
     "id": "itemSemErros",
     "label": "Item sem erros",
     "when": "totalEtiquetasErro == 0 — ErrorsActivity.kt:162-163 (M3SimpleCardWithStatus.setError(null) oculta errorTextView)",
     "shows": "",
     "hides": "selo de erro do card"
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — ErrorsActivity.kt:98-111",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": ""
    },
    {
     "id": "snackbarReassociar",
     "label": "Snackbar reassociação",
     "when": "retorno da AssociationExplorerActivity com retry-link=true — ErrorsActivity.kt:80-95,215-223",
     "shows": "Snackbar \"Associando novamente, ao terminar, verifique o histórico.\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Lista vazia",
     "when": "nenhuma sessão retornada — sem tratamento em código (ErrorsActivity.kt:120-121)",
     "shows": "contador \"0 ações\" e lista vazia; o blankSlate \"Nenhum Registro No Histórico\" do layout activity_errors nunca é exibido por código",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslPendencias",
   "title": "Pendências",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/PendingAssociationActivity",
   "layout": "activity_pending_associations",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Pendências",
     "when": "padrão — PendingAssociationActivity.kt:16-45",
     "shows": "Toolbar \"Pendências\"; abas \"Associar\" e \"Desassociar\" (ViewPager com PendingAssociationFragment false/true)",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslPendenciasPagina",
   "title": "Pendências · aba (Associar/Desassociar)",
   "group": "Etiquetas eletrônicas",
   "kind": "fragment",
   "cls": "view/menus/associateEletronicTags/PendingAssociationFragment",
   "layout": "fragment_pending_association_page (item_pending_association_product)",
   "from": [
    "eslPendencias"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de pendências",
     "when": "getPendingAssociationsLD com itens — PendingAssociationFragment.kt:84-109,119-148",
     "shows": "contador \"[N] produtos aguardando associação\" (aba Associar) ou \"[N] produtos aguardando desassociação\" (aba Desassociar) (:188-195); cards com tipo da pendência (tipoPendenciaMensagem ou \"Família do produto associado\"), título (descrição ou \"PRODUTO\"), \"código | GTIN\"/\"Sem GTIN\", ação \"Associar\"/\"Desassociar\" conforme a aba; paginação por scroll",
     "hides": "blankSlate"
    },
    {
     "id": "tagEtiqueta",
     "label": "Item com etiqueta",
     "when": "mac não vazio — PendingAssociationFragment.kt:128-132",
     "shows": "linha \"Etiqueta: <mac>\"",
     "hides": ""
    },
    {
     "id": "tagSemEtiqueta",
     "label": "Item sem etiqueta",
     "when": "mac vazio — PendingAssociationFragment.kt:129",
     "shows": "",
     "hides": "linha da etiqueta"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "1º onResume e cada página — PendingAssociationFragment.kt:60-66,168-181",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": ""
    },
    {
     "id": "vazio",
     "label": "Nenhuma pendência",
     "when": "1ª página vazia — PendingAssociationFragment.kt:91-95,183-186",
     "shows": "blankSlate \"Nenhum produto pendente — Não há produtos pendentes para exibir.\"; contador \"Nenhum produto pendente\"",
     "hides": "RecyclerView"
    },
    {
     "id": "erro",
     "label": "Erro",
     "when": "singleErrorLD — PendingAssociationFragment.kt:74-82,197-200",
     "shows": "Snackbar com a mensagem ou \"Ocorreu um erro inesperado.\"; se a lista estiver vazia mostra o blankSlate",
     "hides": ""
    },
    {
     "id": "acaoFamilia",
     "label": "Ação em pendência de família",
     "when": "pendenciaFamilia == true — PendingAssociationFragment.kt:137-141",
     "shows": "abre leitor ReAssociateFamilyMLKit",
     "hides": ""
    },
    {
     "id": "acaoProduto",
     "label": "Ação em pendência de produto",
     "when": "pendenciaFamilia == false — PendingAssociationFragment.kt:142-146 (mesmo na aba Desassociar abre o leitor de associação)",
     "shows": "abre leitor ReAssociateMLKit",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslReassociar",
   "title": "Leitor ESL · reassociar produto",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ReAssociateMLKit",
   "layout": "activity_mlkit_scanner + mlkit_reassociate_component",
   "from": [
    "eslPendenciasPagina"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner de pendência (produto)",
     "when": "padrão — ReAssociateMLKit.java:68-91,251-262",
     "shows": "Câmera MLKit com painel mlkit_reassociate_component: título \"Associação\", card \"Produto\" já preenchido com a descrição e o GTIN da pendência (sem X), card \"Etiqueta — Escaneie o código da etiqueta\" (cinza-médio), botão \"Finalizar\"",
     "hides": "aviso boxMsg \"Associe uma etiqueta ao item\" (sempre GONE, :252); X de limpar produto (:261); botões de busca/troca de câmera/texto inferior do leitor (:71-74)"
    },
    {
     "id": "ignoraGtin",
     "label": "Leitura do próprio GTIN",
     "when": "código lido == GTIN da pendência — ReAssociateMLKit.java:100",
     "shows": "leitura ignorada",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de outro código — ReAssociateMLKit.java:101-102,206-225",
     "shows": "Snackbar \"Enviado para fila de processo.\"; novas leituras bloqueadas e o scanner fecha sozinho após 1 s",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — ReAssociateMLKit.java:136-138,228-247",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — ReAssociateMLKit.java:84-90",
     "shows": "fecha o scanner",
     "hides": ""
    }
   ]
  },
  {
   "id": "leitorEslReassociarFamilia",
   "title": "Leitor ESL · reassociar família",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/ReAssociateFamilyMLKit",
   "layout": "activity_mlkit_scanner + mlkit_reassociate_family_component",
   "from": [
    "eslPendenciasPagina"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Scanner de pendência (família)",
     "when": "padrão — família pré-preenchida no construtor (ReAssociateFamilyMLKit.java:66-74) e updateViews (:316-334)",
     "shows": "Painel mlkit_reassociate_family_component: card \"Família\" preenchido com a descrição da pendência e o código da família (sem X), card \"Etiqueta — Escaneie o código da etiqueta\" cinza-médio, botão \"Finalizar\"",
     "hides": "boxMsg (:317); noProductView (:318); openStackButton (sempre GONE, :322); X de limpar (:332)"
    },
    {
     "id": "ignoraGtin",
     "label": "Leitura do GTIN original",
     "when": "código lido == GTIN da pendência (readedGtin) — ReAssociateFamilyMLKit.java:149",
     "shows": "leitura ignorada",
     "hides": ""
    },
    {
     "id": "enviadoFila",
     "label": "Etiqueta enviada",
     "when": "leitura de outro código — ReAssociateFamilyMLKit.java:150-151,270-289",
     "shows": "Snackbar \"Enviado para fila de processo.\"; scanner fecha após 1 s",
     "hides": ""
    },
    {
     "id": "dialogErroSessao",
     "label": "Popup erro de sessão",
     "when": "createSession onFailure — ReAssociateFamilyMLKit.java:199-202,292-311",
     "shows": "PopupDialog de alerta \"Ops\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "finalizar",
     "label": "Finalizar",
     "when": "botão \"Finalizar\" — ReAssociateFamilyMLKit.java:105-111",
     "shows": "fecha o scanner",
     "hides": ""
    }
   ]
  },
  {
   "id": "eslDashboard",
   "title": "Dashboard (ESL)",
   "group": "Etiquetas eletrônicas",
   "kind": "activity",
   "cls": "view/menus/associateEletronicTags/statistic/DashboardStatisticActivity",
   "layout": "activity_dashboard_statistic",
   "from": [
    "esl"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Dashboard",
     "when": "getDataLD — DashboardStatisticActivity.java:78-156",
     "shows": "Toolbar \"Dashboard\"; cards de rosca: \"Etiquetas\" (total no centro; \"N Associadas\"/\"N Não associadas\"), \"Status\" (\"X% atualizada\"/\"X% processando\"/\"X% erro\"), \"Produtos\" (\"N Cadastrados\"/\"N Associados\") e card \"gateway\" (total, online, offline)",
     "hides": ""
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreate — DashboardStatisticActivity.java:39-48,158-161",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "os 4 cards (etiquetas, status, produtos, gateway)"
    },
    {
     "id": "dialogErro",
     "label": "Popup de erro",
     "when": "singleErrorLD — DashboardStatisticActivity.java:64-76",
     "shows": "PopupDialog ErrorTheme \"Oops!\" com a mensagem",
     "hides": "os 4 cards continuam ocultos"
    },
    {
     "id": "semEtiquetas",
     "label": "Loja sem etiquetas",
     "when": "totalLabelCount == 0 — DashboardStatisticActivity.java:124-126 (divisão por zero)",
     "shows": "percentuais do card Status ficam \"0%\" (NaN convertido) e rosca sem dados válidos",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratosPrincipal",
   "title": "Associar Pratos · Principal",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "view/menus/associatePlates/AssociatePlatesFragment",
   "layout": "fragment_associate_plates (item_esl_search_plate)",
   "from": [
    "pratos"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo (nenhum prato)",
     "when": "padrão — AssociatePlatesFragment.kt:86-188 (aba \"Principal\" do novo v2/pricefy/ui/fragments/AssociatePlatesFragment)",
     "shows": "Título \"Associar Pratos\" não é aplicado (a Activity v2 não implementa ToolbarTitleIntf — :95-98); \"Siga os passos abaixo:\"; passo 1 \"Busque o prato.\" / \"Bipe ou digite o prato que estará na etiqueta.\" com botão \"Prato\" (→ PlateSearchActivity); passo 2 desabilitado (campo da etiqueta desabilitado, câmera cinza-clara não clicável — :174-181); botão \"Associar\" desabilitado",
     "hides": "activeProductLayout (:103-104); boxWarningGateway"
    },
    {
     "id": "gatewayOffline",
     "label": "Gateway offline",
     "when": "onResume: algum gateway != CONNECTED ou erro — AssociatePlatesFragment.kt:190-218",
     "shows": "faixa \"Gateway offline. A associação será realizada e alteração na ESL refletirá quando estiver online.\"",
     "hides": ""
    },
    {
     "id": "pratoSelecionado",
     "label": "Prato selecionado",
     "when": "retorno da PlateSearchActivity — AssociatePlatesFragment.kt:63-69,219-253",
     "shows": "card do prato (descrição; \"código | id\") sem ícone placeholder (:239) e \"Limpar prato\"; passo 2 habilitado (step_2_enable, campo e câmera); \"Associar\" habilitado se houver texto",
     "hides": "selectProductLayout"
    },
    {
     "id": "botaoAssociarHabilitado",
     "label": "Botão Associar habilitado",
     "when": "texto no campo da etiqueta — AssociatePlatesFragment.kt:111-122",
     "shows": "botão \"Associar\" habilitado",
     "hides": ""
    },
    {
     "id": "leitorEtiqueta",
     "label": "Leitor de etiqueta",
     "when": "toque na câmera do passo 2 — AssociatePlatesFragment.kt:124-149",
     "shows": "GenericMLBarcodeReader (todos os formatos) sem Finalizar e sem busca; leitura preenche o campo e associa",
     "hides": ""
    },
    {
     "id": "associando",
     "label": "Associando",
     "when": "associateTags — AssociatePlatesFragment.kt:89-93,274-277",
     "shows": "CustomProgressDialog \"Associando prato a etiqueta eletrônica.\"",
     "hides": ""
    },
    {
     "id": "sucesso",
     "label": "Prato associado",
     "when": "onSuccess — AssociatePlatesFragment.kt:290-306",
     "shows": "Toast longo \"Prato associado com sucesso, a mudança na etiqueta pode demorar alguns segundos.\"; volta ao estado padrão",
     "hides": ""
    },
    {
     "id": "dialogPratoNaoEncontrado",
     "label": "Popup prato não encontrado",
     "when": "erro \"Produto não encontrado\" — AssociatePlatesFragment.kt:313-318",
     "shows": "PopupDialog de alerta \"Verificar código do prato.\" / \"Não encontramos o prato. Confira se o código buscado está correto.\" + \"Verificar\"",
     "hides": ""
    },
    {
     "id": "dialogEtiquetaNaoEncontrada",
     "label": "Popup etiqueta não sincronizada",
     "when": "erro \"Etiqueta não está sincronizada com a base.\" — AssociatePlatesFragment.kt:319-324",
     "shows": "PopupDialog \"Verificar código da etiqueta eletrônica\" / \"Não encontramos a etiqueta eletrônica…\"",
     "hides": ""
    },
    {
     "id": "dialogErroGenerico",
     "label": "Popup erro genérico",
     "when": "outro erro — AssociatePlatesFragment.kt:325-330",
     "shows": "PopupDialog \"Desculpe\" / mensagem ou \"Algo deu errado, tente novamente em instantes.\"",
     "hides": ""
    },
    {
     "id": "enterSemEtiqueta",
     "label": "Enter com campo vazio",
     "when": "tecla Enter no campo da etiqueta — AssociatePlatesFragment.kt:161-168 (agora só associa se eslMac não estiver vazio)",
     "shows": "nada acontece (sem crash)",
     "hides": ""
    },
    {
     "id": "limparPrato",
     "label": "Limpar prato",
     "when": "\"Limpar prato\" — AssociatePlatesFragment.kt:183-186,254-270",
     "shows": "volta ao estado padrão",
     "hides": "activeProductLayout"
    }
   ]
  },
  {
   "id": "pratosErros",
   "title": "Associar Pratos · Erros",
   "group": "Pratos",
   "kind": "fragment",
   "cls": "view/menus/associatePlates/AssociatePlatesErrorsFragment",
   "layout": "fragment_associate_electronic_errors",
   "from": [
    "pratos"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Lista de erros",
     "when": "itemCount > 0 — AssociatePlatesErrorsFragment.kt:171-176",
     "shows": "contador \"[N] erros de associação\"; lista com descrição do prato e código do prato (:78-80); últimos 30 dias, paginado",
     "hides": "blankSlate"
    },
    {
     "id": "carregando",
     "label": "Carregando",
     "when": "onCreateView — AssociatePlatesErrorsFragment.kt:54-55,119-121",
     "shows": "CustomProgressDialog \"Carregando\"",
     "hides": "RecyclerView e blankSlate"
    },
    {
     "id": "vazio",
     "label": "Vazio / erro",
     "when": "itemCount == 0 após sucesso ou onFailure — AssociatePlatesErrorsFragment.kt:159-166,176-180",
     "shows": "blankSlate \"Nenhum Registro No Histórico\" / \"Não foi encontrado nenhum registro no histórico para os filtros selecionados.\"",
     "hides": "RecyclerView"
    },
    {
     "id": "dialogDetalhes",
     "label": "Popup de detalhes",
     "when": "toque num item — AssociatePlatesErrorsFragment.kt:82-95",
     "shows": "PopupDialog \"Detalhes\" com \"Erro: …\\nEtiqueta eletrônica: <mac>\" e \"Fechar\"",
     "hides": ""
    }
   ]
  },
  {
   "id": "pratoBusca",
   "title": "Pesquisa um prato",
   "group": "Pratos",
   "kind": "activity",
   "cls": "view/menus/associatePlates/PlateSearchActivity",
   "layout": "activity_plate_search",
   "from": [
    "pratosPrincipal"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Busca vazia",
     "when": "padrão — PlateSearchActivity.java:49-68,169",
     "shows": "barra de busca (voltar, campo \"Descrição ou código do prato\"), contador \"Pesquisa um prato\"",
     "hides": "progressBar; botão X"
    },
    {
     "id": "digitando",
     "label": "Texto digitado",
     "when": "texto não vazio — PlateSearchActivity.java:139-143",
     "shows": "botão X",
     "hides": ""
    },
    {
     "id": "buscando",
     "label": "Buscando",
     "when": "debounce 750 ms — PlateSearchActivity.java:200-203",
     "shows": "progressBar",
     "hides": ""
    },
    {
     "id": "resultados",
     "label": "Resultados",
     "when": "getPlatesLD — PlateSearchActivity.java:187-198",
     "shows": "contador \"[N] Resultados para <texto>\"; lista com descrição do prato, \"código | id\" e ícone placeholder (PlateSearchAdapter.java:58-99)",
     "hides": "progressBar"
    },
    {
     "id": "buscaLimpa",
     "label": "Campo vazio",
     "when": "texto vazio — PlateSearchActivity.java:204-207",
     "shows": "lista limpa e contador \"Pesquisa um prato\"",
     "hides": ""
    },
    {
     "id": "autoSelecao",
     "label": "Seleção automática",
     "when": "Enter/Done ou autoSelect e 1 resultado — PlateSearchActivity.java:193-197",
     "shows": "devolve o prato e fecha",
     "hides": ""
    }
   ]
  },
  {
   "id": "scanner",
   "title": "Scanner (câmera ML Kit)",
   "group": "Outros",
   "kind": "activity",
   "cls": "util/mlKit/MLKitScannerActivity",
   "layout": "activity_mlkit_scanner",
   "from": [],
   "reachable": true,
   "origin": "herdado",
   "note": "host de todos os leitores *MLKit (GenericMLBarcodeReader/PrinterGenericMLBarcodeReader), aberto via MLController",
   "states": [
    {
     "id": "conteudo",
     "label": "Câmera ML Kit",
     "when": "padrão: permissão de câmera concedida — MLKitScannerActivity.java:507-514",
     "shows": "Preview da câmera com overlay; áreas top/bottom/left/right/toolbar ficam ocultas até um leitor inflar conteúdo nelas",
     "hides": ""
    },
    {
     "id": "areaInflada",
     "label": "Área inflada pelo leitor",
     "when": "leitor chama inflate(layout, Location) — MLKitScannerActivity.java:1054-1090",
     "shows": "A área correspondente (TOP/BOTTOM/LEFT/RIGHT/TOOLBAR/CENTER) fica visível com o layout do leitor",
     "hides": ""
    },
    {
     "id": "semPermissaoCamera",
     "label": "Sem permissão de câmera",
     "when": "permissão negada — MLKitScannerActivity.java:476-509",
     "shows": "AlertDialog \"POC RA\" / \"Se você negar essa permissão, os recursos básicos do seu dispositivo podem não funcionar conforme o esperado\" com \"Fechar\" e \"Ir para configurações\"",
     "hides": ""
    },
    {
     "id": "erroProcessador",
     "label": "Erro de inicialização",
     "when": "falha ao criar o image processor — MLKitScannerActivity.java:704-716",
     "shows": "Toast \"Can not create image processor: ...\"",
     "hides": ""
    },
    {
     "id": "botoesOcultos",
     "label": "Botões ocultados pelo leitor",
     "when": "set{Back,Search,Flash,Flip}ButtonVisible(false) — GenericMLBarcodeReader.java:305-331 / :437-444",
     "shows": "",
     "hides": "botão e o separador adjacente"
    },
    {
     "id": "textoInferior",
     "label": "Texto/visibilidade inferior",
     "when": "setBottomText / setBottomTextVisible / setFinishButtonText / setFinishButtonVisible — GenericMLBarcodeReader.java:334-383",
     "shows": "Texto e botão inferiores trocados pelo leitor (ex.: \"Aponte a câmera para o QR Code\", \"VER RELATÓRIO\")",
     "hides": ""
    },
    {
     "id": "toolbarVisivel",
     "label": "Toolbar visível",
     "when": "setToolbarVisible(true) — GenericMLBarcodeReader.java:268-274",
     "shows": "Toolbar superior com título (setToolbarText) e ícone colorido",
     "hides": ""
    },
    {
     "id": "snackbar",
     "label": "Mensagens",
     "when": "showSnackBar — GenericMLBarcodeReader.java:447-455",
     "shows": "Snackbar curta ancorada em positionSnackBar (ou na tela de busca, se aberta)",
     "hides": ""
    },
    {
     "id": "impressoraConectada",
     "label": "Impressora conectada",
     "when": "onPrinterConnected — PrinterGenericMLBarcodeReader.java:61-73",
     "shows": "\"Impressora conectada\" com ícone verde (#1AAA42); scanner habilitado",
     "hides": ""
    },
    {
     "id": "impressoraDesconectada",
     "label": "Impressora desconectada",
     "when": "onPrinterDisconnected — PrinterGenericMLBarcodeReader.java:76-104",
     "shows": "\"Impressora desconectada\" com ícone vermelho (#F04D51); se requestActiveConnectionToProceed: PopupDialog de alerta \"Impressora desconectada\" / \"A conexão bluetooth com a impressora térmica foi perdida!\" com botão \"Conectar\" (fecha a câmera); senão segue lendo",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogEscolha",
   "title": "Diálogo de escolha",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/ChoiceDialog",
   "layout": "choice_dialog",
   "from": [
    "etiqueta",
    "etiquetaTermica",
    "etiquetaDinamica",
    "leitorAuditoria",
    "leitorAuditoriaTermica",
    "leitorAuditoriaCartaz",
    "auditoriaResumo",
    "auditoriaCartazResumo"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo de escolha",
     "when": "padrão — ChoiceDialog.java:42-51",
     "shows": "Ícone opcional no topo, título 1, título 2, botão esquerdo e botão direito (fundo configurável: verde/vermelho)",
     "hides": ""
    },
    {
     "id": "semIcone",
     "label": "Sem ícone",
     "when": "resourceIconCode == 0 — ChoiceDialog.java:95-100",
     "shows": "",
     "hides": "ícone do topo"
    },
    {
     "id": "semTitulo1",
     "label": "Sem título principal",
     "when": "title1Txt == null — ChoiceDialog.java:83-87",
     "shows": "",
     "hides": "dialog_title_1"
    },
    {
     "id": "semTitulo2",
     "label": "Sem subtítulo",
     "when": "title2Txt == null — ChoiceDialog.java:89-93",
     "shows": "",
     "hides": "dialog_title_2"
    },
    {
     "id": "botaoUnico",
     "label": "Um botão",
     "when": "leftBtnTxt ou rightBtnTxt == null — ChoiceDialog.java:71-81",
     "shows": "",
     "hides": "botão correspondente"
    }
   ]
  },
  {
   "id": "dialogLista",
   "title": "Diálogo de lista",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/CustomDialog",
   "layout": "item_list_dialog",
   "from": [
    "auditoria",
    "auditoriaTermica",
    "leitorAuditoriaTermica"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo customizado",
     "when": "padrão — CustomDialog.kt:37-58",
     "shows": "AlertDialog não cancelável, largura total, título (ou título customizado centralizado com tamanho/cor — :155-162), mensagem, botão positivo amarelo (popup_yellow, texto branco) e negativo com texto amarelo, botões 153×60 dp",
     "hides": ""
    },
    {
     "id": "escolhaUnica",
     "label": "Lista de escolha única",
     "when": "withSingleChoice — CustomDialog.kt:43-45",
     "shows": "Lista de RadioButtons no lugar da mensagem",
     "hides": "mensagem"
    },
    {
     "id": "escolhaMultipla",
     "label": "Lista de múltipla escolha",
     "when": "withMultipleChoice — CustomDialog.kt:46-48",
     "shows": "Lista de checkboxes (1º marcado)",
     "hides": "mensagem"
    },
    {
     "id": "infoProduto",
     "label": "Bloco de informações",
     "when": "withInfoView(primary, secondary, third) — CustomDialog.kt:59-76",
     "shows": "item_list_dialog com até 3 linhas (descrição do produto, preços); 2ª/3ª linha só se não vazias",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogListaUtil",
   "title": "Diálogo de lista (util)",
   "group": "Outros",
   "kind": "dialog",
   "cls": "util/CustomDialog",
   "layout": "item_list_dialog",
   "from": [],
   "reachable": false,
   "origin": "herdado",
   "note": "duplicata de view/CustomDialog; os imports usam a de view/",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo customizado",
     "when": "padrão — CustomDialog.kt:37-58",
     "shows": "AlertDialog não cancelável, largura total, título (ou título customizado centralizado com tamanho/cor — :155-162), mensagem, botão positivo amarelo (popup_yellow, texto branco) e negativo com texto amarelo, botões 153×60 dp",
     "hides": ""
    },
    {
     "id": "escolhaUnica",
     "label": "Lista de escolha única",
     "when": "withSingleChoice — CustomDialog.kt:43-45",
     "shows": "Lista de RadioButtons no lugar da mensagem",
     "hides": "mensagem"
    },
    {
     "id": "escolhaMultipla",
     "label": "Lista de múltipla escolha",
     "when": "withMultipleChoice — CustomDialog.kt:46-48",
     "shows": "Lista de checkboxes (1º marcado)",
     "hides": "mensagem"
    },
    {
     "id": "infoProduto",
     "label": "Bloco de informações",
     "when": "withInfoView(primary, secondary, third) — CustomDialog.kt:59-76",
     "shows": "item_list_dialog com até 3 linhas (descrição do produto, preços); 2ª/3ª linha só se não vazias",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogSimples",
   "title": "Diálogo simples",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/SimpleDialogComp",
   "layout": "(AlertDialog sem layout próprio)",
   "from": [
    "buscaCartaz",
    "leitorCartaz",
    "leitorEtiqueta",
    "leitorTermico",
    "auditoriaResumo",
    "auditoriaCartazResumo",
    "buscarImpressoras"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Alerta simples",
     "when": "padrão — SimpleDialogComp.java:34-43",
     "shows": "AlertDialog com título, mensagem e botão \"Ok\"",
     "hides": ""
    },
    {
     "id": "comCancelar",
     "label": "Com cancelar",
     "when": "negativeClickListener != null — SimpleDialogComp.java:44-51",
     "shows": "Botão \"Cancelar\" adicional",
     "hides": ""
    }
   ]
  },
  {
   "id": "dialogCriarEtiqueta",
   "title": "Deseja criar a etiqueta?",
   "group": "Etiquetas",
   "kind": "dialog",
   "cls": "util/BigTextDialog",
   "layout": "big_text_dialog_layout",
   "from": [
    "leitorEtiqueta"
   ],
   "reachable": true,
   "origin": "herdado",
   "states": [
    {
     "id": "conteudo",
     "label": "Diálogo de texto longo",
     "when": "padrão — BigTextDialog.kt:47-104",
     "shows": "AlertDialog não cancelável de largura total, título (ou título customizado), botão positivo verde (popup_green) e negativo com texto verde",
     "hides": ""
    },
    {
     "id": "comMensagem",
     "label": "Com mensagem",
     "when": "message != null — BigTextDialog.kt:66-75",
     "shows": "big_text_dialog_layout com TextView adicionado em código (rolável) contendo o texto",
     "hides": ""
    }
   ]
  },
  {
   "id": "carregando",
   "title": "Carregando",
   "group": "Outros",
   "kind": "dialog",
   "cls": "view/dialog/CustomProgressDialog",
   "layout": "(ProgressDialog)",
   "from": [],
   "reachable": true,
   "origin": "herdado",
   "note": "loading modal usado em quase todas as telas",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  },
  {
   "id": "popup",
   "title": "Pop-up (Oops!/Aviso/Confirmação/Detalhes)",
   "group": "Outros",
   "kind": "dialog",
   "cls": "priceComponents: br/com/pricefy/com/components/dialogs/PopupDialog",
   "layout": "(módulo priceComponents)",
   "from": [],
   "reachable": true,
   "origin": "herdado",
   "note": "pop-up padrão de erro/aviso/confirmação usado por quase todas as telas",
   "states": [
    {
     "id": "conteudo",
     "label": "Conteúdo",
     "when": "padrão",
     "shows": "",
     "hides": ""
    }
   ]
  }
 ]
};
