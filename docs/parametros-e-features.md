# Parâmetros e features que mudam telas

Gerado por `tools/flags-doc.sh` a partir de `js/flags.js` e `js/flags-catalogo.js`. Não editar à mão.

Caminhos de código relativos a `app/src` do v1 e do v2. No protótipo, o painel **Parâmetros e features** da moldura lista só o que afeta a tela aberta e guarda a configuração na URL (`flags=`).

- Itens que mudam telas: **44** (30 feature, 11 parâmetro, 2 premissa da loja, 1 configuração local)
- Telas afetadas: v1 **30** · v2 atual **31** · v2 novo **31**
- Itens lidos pelo app sem efeito em tela: **6** (no fim)

| Item | Tipo | Padrão no protótipo | Ausente no app | v1 | v2 atual | v2 novo |
|---|---|---|---|---|---|---|
| `MN-APP-ATIVIDADES` | Feature | ligado | login bloqueado | 1 | 1 | 1 |
| `MN-APP-CARTAZ_AVULSO` | Feature | ligado | desligada | 2 | 7 | 7 |
| `MN-APP-FITAS` | Feature | ligado | desligada | 1 | — | 1 |
| `MN-APP-ETQ-AVULSA` | Feature | ligado | desligada | 2 | 7 | 7 |
| `AC-APP-PERMITE-CONFERENCIA-ETIQUETA` | Feature | desligado | desligada | 2 | 8 | 7 |
| `AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE` | Feature | ligado | desligada | 1 | 8 | 7 |
| `MN-APP-AUDITORIA` | Feature | ligado | desligada | 1 | 6 | 5 |
| `MN-APP-AUDITORIA-BLUETOOTH` | Feature | ligado | desligada | 1 | 6 | 5 |
| `MN-APP-ETIQUETA-AVULSA-BLUETOOTH` | Feature | ligado | desligada | 1 | 6 | 5 |
| `AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE` | Feature | ligado | desligada | 1 | 2 | 1 |
| `MN-APP-AUDITORIA-CARTAZ` | Feature | ligado | desligada | 1 | 1 | 1 |
| `MN-APP-FACING` | Feature | ligado | desligada | 1 | 1 | 1 |
| `AC-APP-PERMITE-HISTORICO` | Feature | ligado | desligada | 1 | 1 | 1 |
| `MN-APP-SOLICITACAO-REBAIXA` | Feature | ligado | desligada | 1 | 1 | 1 |
| `MN-APP-ASSOCIA-PRATO` | Feature | ligado | desligada | 1 | — | 1 |
| `MN-APP-ASSOCIA-ESL` | Feature | ligado | desligada | 1 | 6 | 5 |
| `MN-APP-NOVO-ASSOCIA-ESL` | Feature | ligado | desligada | 2 | 7 | 6 |
| `MN-SINALIZACAO-COMUNICADOS-ANGULAR` | Feature | ligado | desligada | 2 | — | 2 |
| `MN-APP-CONSULTA-PRECO-PROMOCAO` | Feature | ligado | desligada | 1 | — | 1 |
| `AC-APP-PERMITE-DOWNLOAD` | Feature | ligado | desligada | 6 | 4 | 5 |
| `IMPRESSORAS_LOJA` | Premissa da loja | ligado | sem impressora | 4 | 4 | 3 |
| `AC-APP-PERMITE-ASSISTENTE-IMPRESSAO` | Feature | ligado | desligada (em build de debug, sempre ligada) | 1 | 2 | 1 |
| `AC-CTZ-OPCAO-IMPRIMIR-TEMA` | Feature | ligado | desligada | 1 | 1 | 1 |
| `IMPTEMA` | Parâmetro | desligado | desligado | 1 | 1 | 1 |
| `AC-APP-PERMITE-ALTERAR-PRECO` | Feature | ligado | desligada | 2 | 2 | 2 |
| `AC-APP-PERMITE-ALTERAR-DINAMICA` | Feature | ligado | desligada | 2 | 2 | 2 |
| `AC-APP-PERMITE-ALTERAR-FORMATO` | Feature | ligado | desligada | 1 | 1 | 1 |
| `AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO` | Feature | ligado | desligada | 1 | 1 | 1 |
| `AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA` | Feature | ligado | desligada | 2 | 2 | 2 |
| `AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS` | Feature | desligado | desligada | 2 | 2 | 2 |
| `AC-APP-POSITIVAR` | Feature | ligado | desligada | 1 | — | 2 |
| `AC-APP-SUBSTITUIR-POSITIVADA` | Feature | ligado | desligada | 1 | — | 1 |
| `PRIORIZA_BUSCA_MANUAL_SHELF` | Parâmetro | desligado | false (abre o leitor) | 1 | 2 | 1 |
| `PERMITEMULTIASSOCICAOSHELF` | Parâmetro | ligado | false | 1 | 1 | 1 |
| `PERMITEASSOCIARFAMILIASHELF` | Parâmetro | ligado | false | 1 | 1 | 1 |
| `SOMENTEDINAMICASCOMDADOSDEINTEGRACAO` | Parâmetro | desligado | false (lista todas) | 2 | 1 | 1 |
| `FORMATOPADRAOPARADINAMICA` | Parâmetro | não configurado | não configurado (escolha livre) | 3 | 3 | 1 |
| `CONFIGURACAOMOTORINTEGRACAO` | Parâmetro | configurado (filtra modelos) | lista completa | 1 | 1 | 1 |
| `HTMLMODALAJUDA` | Parâmetro | configurado no parâmetro | busca na API (getHtmlAjuda) | 1 | 1 | 2 |
| `CONSULTAPRODUTOCODIGONUMERICO` | Parâmetro | desligado | false | 1 | 1 | — |
| `PERMITECHECAGEMDEVERSAODOAPP` | Parâmetro | ligado | ligado | 1 | — | — |
| `LINGUA` | Parâmetro | Português (pt) | idioma do aparelho | 1 | 1 | 1 |
| `tiposEtiquetasAvulsas` | Premissa da loja | vários tipos | lista vazia | 4 | 2 | 2 |
| `AMBIENTE_ADFS` | Configuração local | desligado | login com usuário e senha | 1 | 1 | 1 |

## Acesso ao app (Atividades) — `MN-APP-ATIVIDADES`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** login bloqueado
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/viewmodel/LoginViewModel.java:336`
- **Código v2:** `main/java/br/com/pricefy/viewmodel/LoginViewModel.java:354`
- **No v2 novo:** mesma regra; o v2 novo explica o motivo em vez de só contar a tentativa falha (o v2 atual não mostra mensagem)

**v1**

- Login (`login`): Desligada: o login é recusado com "usuário sem permissões para acessar o aplicativo". → estado `semPermissaoApp`

**v2 atual**

- Login (`login`): Desligada: o login é recusado (sem mensagem na tela, só conta a tentativa falha). → estado `semPermissaoApp`

**v2 novo**

- Login (`login`): Desligada: o login é recusado e a tela explica que falta a permissão de Atividades. → estado `semPermissao`

## Cartazes avulsos — `MN-APP-CARTAZ_AVULSO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:61`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:93`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Cartazes avulsos" do menu lateral.
- Vencimentos (`vencimentos`): Desligada: some o card de cartazes (SignsActivity.java:149).

**v2 atual**

- Início (barra inferior) (`menu`): Desligada: some a aba Cartazes da barra inferior.
- Atividades (`atividades`): Desligada: some a aba Cartazes da barra inferior.
- Cartazes (`cartazes`): Desligada: some a aba Cartazes da barra inferior.
- Cartazes (`cartazes`): Desligada: somem o botão "Avulsos" e "Novo cartaz" (PosterHomeComponentFragment.kt:83,86).
- Etiquetas (`etiquetas`): Desligada: some a aba Cartazes da barra inferior.
- Etiquetas eletrônicas (`esl`): Desligada: some a aba Cartazes da barra inferior.
- Mais (outras opções) (`mais`): Desligada: some a aba Cartazes da barra inferior.
- Mais (outras opções) (`mais`): Desligada: some "Cartazes" da lista Mais.
- Cartazes · Avulsos (`cartazesAvulsos`): Desligada: somem a aba "Avulsos" e o botão "Novo cartaz" (PosterTabsComponentFragment.kt:53).

**v2 novo**

- Atividades (`atividades`): Desligada: some Cartazes da navegação principal.
- Cartazes (`cartazes`): Desligada: some Cartazes da navegação principal.
- Cartazes (`cartazes`): Desligada: some o card "Avulsos" e o atalho para a lista.
- Etiquetas (`etiquetas`): Desligada: some Cartazes da navegação principal.
- Etiquetas eletrônicas (`esl`): Desligada: some Cartazes da navegação principal.
- Mais opções (`mais`): Desligada: some Cartazes da navegação principal.
- Cartazes avulsos (`cartazesAvulsos`): Desligada: some o botão "Novo cartaz".
- Vencimentos (`vencimentos`): Desligada: some o card de cartazes.

## Fitas — `MN-APP-FITAS`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:64`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:101`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Fitas" do menu lateral.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Fitas" de Mais opções.

## Etiquetas avulsas — `MN-APP-ETQ-AVULSA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:54`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/TagsCapabilities.kt:39`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada (e sem conferência): some "Etiquetas" do menu lateral.
- Vencimentos (`vencimentos`): Desligada: some o card de etiquetas (SignsActivity.java:143).

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem etiquetas avulsas nem conferência: somem "Avulsas" e "Nova etiqueta" (TagsHomeComponentFragment.kt:125,128).
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Sem avulsas nem conferência: somem a aba "Avulsas" e o botão "Nova etiqueta" (PrintedTagsTabsComponentFragment.kt:54,105-110).

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem avulsas nem conferência: some o card "Avulsas".
- Etiquetas (`etiquetas`): Sem avulsas e sem lotes: some também o título "Gerenciar".
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Sem avulsas nem conferência: somem a aba "Avulsas" e o botão "Nova etiqueta".
- Vencimentos (`vencimentos`): Desligada: some o card de etiquetas.

## Conferência de etiquetas — `AC-APP-PERMITE-CONFERENCIA-ETIQUETA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:50`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/eanReader/ReadEanActivityMLKit.java:95`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Ligada: "Etiquetas avulsas" dá lugar a "Conferência de etiquetas".
- Nova etiqueta (selecione o tipo) (`novaEtiqueta`): Ligada: a nova etiqueta abre em modo conferência. → estado `modoConferencia`

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem etiquetas avulsas nem conferência: somem "Avulsas" e "Nova etiqueta" (TagsHomeComponentFragment.kt:125,128).
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Sem avulsas nem conferência: somem a aba "Avulsas" e o botão "Nova etiqueta" (PrintedTagsTabsComponentFragment.kt:54,105-110).
- Leitor de código (etiqueta) (`leitorEtiqueta`): Ligada: depois de ler, abre o diálogo de conferência em vez de inserir a etiqueta. → estado `modoConferencia`

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem avulsas nem conferência: some o card "Avulsas".
- Etiquetas (`etiquetas`): Sem avulsas e sem lotes: some também o título "Gerenciar".
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Sem avulsas nem conferência: somem a aba "Avulsas" e o botão "Nova etiqueta".
- Leitor de código (etiqueta) (`leitorEtiqueta`): Ligada: depois de ler, a etiqueta passa pela conferência. → estado `modoConferencia`

## Lotes de etiquetas — `AC-APP-PERMITE-IMPRESSAO-ETIQUETA_LOTE`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/dashboard/DashboardListFragment.java:86`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/TagsCapabilities.kt:41`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Atividades (`atividades`): Desligada: somem os lotes de etiqueta pendentes do dashboard.

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Desligada: some o botão "Lotes" (TagsHomeComponentFragment.kt:126).
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Desligada: some a aba "Lotes".
- Etiquetas · Lotes (`etiquetasLotes`): Desligada: a lista de lotes fica vazia (PrintedTagsLotsViewModel.kt:42). → estado `vazio`

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Desligada: some o card "Lotes".
- Etiquetas (`etiquetas`): Sem avulsas e sem lotes: some também o título "Gerenciar".
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Desligada: some a aba "Lotes".
- Etiquetas · Lotes (`etiquetasLotes`): Desligada: a lista de lotes fica vazia. → estado `vazio`

## Auditoria de etiquetas — `MN-APP-AUDITORIA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:46`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/TagsCapabilities.kt:42`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Auditoria de preços" do menu lateral.

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Desligada: some o card "Auditoria de etiquetas".
- Etiquetas (`etiquetas`): Sem nenhuma auditoria nem térmica (mas com avulsas ou lotes): a aba abre direto nas abas Avulsas/Lotes (TagsHomeFragment.kt:32-33). → estado `abrirDiretoImpressas`
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Desligada: some "Auditoria de etiquetas".
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.

## Auditoria térmica — `MN-APP-AUDITORIA-BLUETOOTH`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:92`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/TagsCapabilities.kt:43`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some a auditoria térmica do menu lateral.
- Menu lateral (`menu`): Sem as duas features térmicas: some "Conectar impressora portátil" (DashboardNavController.kt:104).

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Desligada: some o card "Auditoria térmica".
- Etiquetas (`etiquetas`): Sem as duas features térmicas: some o card da impressora portátil e a seção térmica.
- Etiquetas (`etiquetas`): Sem nenhuma auditoria nem térmica (mas com avulsas ou lotes): a aba abre direto nas abas Avulsas/Lotes (TagsHomeFragment.kt:32-33). → estado `abrirDiretoImpressas`
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Desligada: some "Auditoria térmica".
- Etiquetas (`etiquetas`): Sem as duas features térmicas: some a seção "Térmica" inteira.
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.

## Etiqueta térmica — `MN-APP-ETIQUETA-AVULSA-BLUETOOTH`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:95`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/TagsCapabilities.kt:36`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Etiquetas avulsas térmicas" do menu lateral.
- Menu lateral (`menu`): Sem as duas features térmicas: some "Conectar impressora portátil" (DashboardNavController.kt:104).

**v2 atual**

- Início (barra inferior) (`menu`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Etiquetas (`etiquetas`): Desligada: some "Criar etiqueta térmica".
- Etiquetas (`etiquetas`): Sem as duas features térmicas: some o card da impressora portátil e a seção térmica.
- Etiquetas (`etiquetas`): Sem nenhuma auditoria nem térmica (mas com avulsas ou lotes): a aba abre direto nas abas Avulsas/Lotes (TagsHomeFragment.kt:32-33). → estado `abrirDiretoImpressas`
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).
- Mais (outras opções) (`mais`): Sem nenhuma das 6 features de etiquetas: some a aba Etiquetas (MenuFragmentsRepository.kt:109-114).

**v2 novo**

- Atividades (`atividades`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Cartazes (`cartazes`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Etiquetas (`etiquetas`): Desligada: some "Criar etiqueta térmica".
- Etiquetas (`etiquetas`): Sem as duas features térmicas: some a seção "Térmica" inteira.
- Etiquetas eletrônicas (`esl`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.
- Mais opções (`mais`): Sem nenhuma das 6 features de etiquetas: some Etiquetas da navegação principal.

## Lotes de cartazes — `AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/dashboard/DashboardListFragment.java:85`
- **Código v2:** `main/java/v2/pricefy/ui/features/poster/PosterCapabilities.kt:31`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Atividades (`atividades`): Desligada: somem os lotes de cartaz do dashboard.

**v2 atual**

- Cartazes (`cartazes`): Desligada: some o botão "Lotes" (PosterHomeComponentFragment.kt:84).
- Cartazes · Avulsos (`cartazesAvulsos`): Desligada: some a aba "Lotes" (PosterTabsComponentFragment.kt:53).

**v2 novo**

- Cartazes (`cartazes`): Desligada: some o card "Lotes".

## Auditoria de cartazes — `MN-APP-AUDITORIA-CARTAZ`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:89`
- **Código v2:** `main/java/v2/pricefy/ui/features/poster/PosterCapabilities.kt:32`
- **No v2 novo:** o card some como no v2 atual; a tela inicial de Cartazes continua aparecendo (o v2 novo não pula direto para as abas)

**v1**

- Menu lateral (`menu`): Desligada: some "Auditoria de cartazes" do menu lateral.

**v2 atual**

- Cartazes (`cartazes`): Ligada: a home de Cartazes mostra o card "Auditoria de cartazes"; desligada, abre direto nas abas (PosterHomeFragment.kt:32-33). → estado `homeComAuditoria`

**v2 novo**

- Cartazes (`cartazes`): Desligada: some o card "Auditoria de cartazes".

## Facing — `MN-APP-FACING`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:58`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:162`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Facing" do menu lateral.

**v2 atual**

- Mais (outras opções) (`mais`): Desligada: some "Facing" da lista Mais.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Facing" de Mais opções.

## Histórico de impressão — `AC-APP-PERMITE-HISTORICO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:67`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:130`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Histórico de impressão" do menu lateral.

**v2 atual**

- Mais (outras opções) (`mais`): Desligada: some "Histórico" da lista Mais.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Histórico" de Mais opções.

## Solicitação de rebaixa — `MN-APP-SOLICITACAO-REBAIXA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:70`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:146`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Solicitação de rebaixa" do menu lateral.

**v2 atual**

- Mais (outras opções) (`mais`): Desligada: some "Rebaixas" da lista Mais.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Rebaixas" de Mais opções.

## Associar pratos — `MN-APP-ASSOCIA-PRATO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:73`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:138`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Associar pratos" do menu lateral.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Pratos" de Mais opções.

## Etiquetas eletrônicas — `MN-APP-ASSOCIA-ESL`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:79`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:122`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): A tela nova de ESL só aparece com as duas features.
- Menu lateral (`menu`): A tela antiga ("Associar etiqueta eletrônica") aparece com ASSOCIA-ESL e sem NOVO-ASSOCIA-ESL (DashboardNavController.kt:77-84).

**v2 atual**

- Início (barra inferior) (`menu`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Atividades (`atividades`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Cartazes (`cartazes`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Etiquetas (`etiquetas`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Etiquetas eletrônicas (`esl`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Mais (outras opções) (`mais`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Mais (outras opções) (`mais`): Sem as duas: some da lista Mais.

**v2 novo**

- Atividades (`atividades`): Sem as duas features de ESL: some ESL da navegação principal.
- Cartazes (`cartazes`): Sem as duas features de ESL: some ESL da navegação principal.
- Etiquetas (`etiquetas`): Sem as duas features de ESL: some ESL da navegação principal.
- Etiquetas eletrônicas (`esl`): Sem as duas features de ESL: some ESL da navegação principal.
- Mais opções (`mais`): Sem as duas features de ESL: some ESL da navegação principal.

## ESL nova (e Localizar na gôndola) — `MN-APP-NOVO-ASSOCIA-ESL`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:77`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:122`
- **No v2 novo:** como no v2 atual, os dois códigos abrem a mesma tela de ESL; Localizar na gôndola continua dependendo desta feature

**v1**

- Menu lateral (`menu`): A tela nova de ESL só aparece com as duas features.
- Menu lateral (`menu`): A tela antiga ("Associar etiqueta eletrônica") aparece com ASSOCIA-ESL e sem NOVO-ASSOCIA-ESL (DashboardNavController.kt:77-84).
- Detalhes do produto (`consultaDetalhe`): Desligada: some o botão "Localizar" (acende a ESL na gôndola) — ProductDetailsActivity.java:212.

**v2 atual**

- Início (barra inferior) (`menu`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Atividades (`atividades`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Cartazes (`cartazes`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Etiquetas (`etiquetas`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Etiquetas eletrônicas (`esl`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Mais (outras opções) (`mais`): Sem as duas features de ESL: some a aba Etiquetas eletrônicas.
- Mais (outras opções) (`mais`): Sem as duas: some da lista Mais.
- Detalhes do produto (`consultaDetalhe`): Desligada: some o botão "Localizar" (ProductDetailsActivity.java:212,261).

**v2 novo**

- Atividades (`atividades`): Sem as duas features de ESL: some ESL da navegação principal.
- Cartazes (`cartazes`): Sem as duas features de ESL: some ESL da navegação principal.
- Etiquetas (`etiquetas`): Sem as duas features de ESL: some ESL da navegação principal.
- Etiquetas eletrônicas (`esl`): Sem as duas features de ESL: some ESL da navegação principal.
- Mais opções (`mais`): Sem as duas features de ESL: some ESL da navegação principal.
- Detalhes do produto (`consultaDetalhe`): Desligada: some "Localizar na gôndola".

## Comunicados — `MN-SINALIZACAO-COMUNICADOS-ANGULAR`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:245`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:154`
- **No v2 novo:** mesma regra: Comunicados exige esta feature e AC-APP-PERMITE-DOWNLOAD

**v1**

- Menu lateral (`menu`): Comunicados só aparece com esta feature e AC-APP-PERMITE-DOWNLOAD.
- Vencimentos (`vencimentos`): Sem as duas: some o card de comunicados (SignsActivity.java:155).

**v2 novo**

- Mais opções (`mais`): Sem as duas: some "Comunicados" de Mais opções.
- Vencimentos (`vencimentos`): Sem as duas: some o card de comunicados.

## Consulta de produto — `MN-APP-CONSULTA-PRECO-PROMOCAO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `shelf/java/br/com/overridables/DashboardNavController.kt:109`
- **Código v2:** `main/java/v2/pricefy/domain/repository/MenuFragmentsRepository.kt:170`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Menu lateral (`menu`): Desligada: some "Consulta de produtos" do menu lateral.

**v2 novo**

- Mais opções (`mais`): Desligada: some "Consulta de produto" de Mais opções.

## Baixar PDF (download) — `AC-APP-PERMITE-DOWNLOAD`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:166`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:166`
- **No v2 novo:** mesma regra: sem impressora na loja, o download só aparece com a feature; sem ela o arquivo é salvo para imprimir depois

**v1**

- Menu lateral (`menu`): Comunicados só aparece com esta feature e AC-APP-PERMITE-DOWNLOAD.
- Vencimentos (`vencimentos`): Sem as duas: some o card de comunicados (SignsActivity.java:155).
- Configurar impressão (`configImpressao`): Sem impressora e sem download: mostra "Salvar" e esconde o switch de tema (PrintSettingsViewModel.java:261). → estado `semImpressoraSemDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Lote · imprimir (`loteImprimir`): Sem impressora e sem download: os botões somem. → estado `semAcao`

**v2 atual**

- Configurar impressão (`configImpressao`): Sem impressora e sem download: mostra "Salvar" e esconde o switch de tema (PrintSettingsViewModel.java:261). → estado `semImpressoraSemDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Lote · imprimir (`loteImprimir`): Sem impressora e sem download: os botões somem. → estado `semAcao`

**v2 novo**

- Mais opções (`mais`): Sem as duas: some "Comunicados" de Mais opções.
- Vencimentos (`vencimentos`): Sem as duas: some o card de comunicados.
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Imprimir correções da auditoria (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Imprimir cartazes (`loteImprimir`): Desligada: some o botão de PDF.

## Loja tem impressora cadastrada — `IMPRESSORAS_LOJA`

- **Tipo:** Premissa da loja, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** sem impressora
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/viewmodel/PrintSettingsViewModel.java:267`
- **Código v2:** `main/java/br/com/pricefy/viewmodel/PrintSettingsViewModel.java:267`
- **No v2 novo:** sem impressora, o v2 novo mostra o aviso e oferece PDF (com AC-APP-PERMITE-DOWNLOAD) ou salvar

**v1**

- Configurar impressão (`configImpressao`): Sem impressora: mostra "Download" (com a feature de download). → estado `semImpressoraComDownload`
- Configurar impressão (`configImpressao`): Sem impressora e sem download: mostra "Salvar" e esconde o switch de tema (PrintSettingsViewModel.java:261). → estado `semImpressoraSemDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora: oferece o download do PDF. → estado `semImpressoraDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora: só o download (PrintAuditViewModel.java:165). → estado `soDownload`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Lote · imprimir (`loteImprimir`): Sem impressora: entra em modo download (PrintPostersLotActivity.java:137). → estado `downloadSemImpressora`
- Lote · imprimir (`loteImprimir`): Sem impressora e sem download: os botões somem. → estado `semAcao`

**v2 atual**

- Configurar impressão (`configImpressao`): Sem impressora: mostra "Download" (com a feature de download). → estado `semImpressoraComDownload`
- Configurar impressão (`configImpressao`): Sem impressora e sem download: mostra "Salvar" e esconde o switch de tema (PrintSettingsViewModel.java:261). → estado `semImpressoraSemDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora: oferece o download do PDF. → estado `semImpressoraDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora: só o download (PrintAuditViewModel.java:165). → estado `soDownload`
- Configuração de impressão (auditoria) (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Lote · imprimir (`loteImprimir`): Sem impressora: entra em modo download (PrintPostersLotActivity.java:137). → estado `downloadSemImpressora`
- Lote · imprimir (`loteImprimir`): Sem impressora e sem download: os botões somem. → estado `semAcao`

**v2 novo**

- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora: oferece o download do PDF. → estado `semImpressoraDownload`
- Imprimir etiquetas (`etiquetasImprimir`): Sem impressora e sem download: só "Salvar" (PrintTagsActivity.java:166). → estado `semImpressoraSalvar`
- Imprimir correções da auditoria (`auditoriaImprimir`): Sem impressora: só o download (PrintAuditViewModel.java:165). → estado `soDownload`
- Imprimir correções da auditoria (`auditoriaImprimir`): Sem impressora e sem download: só "Salvar". → estado `soSalvar`
- Imprimir cartazes (`loteImprimir`): Sem impressora: aviso e as opções de PDF ou salvar. → estado `semImpressora`

## Assistente de impressão — `AC-APP-PERMITE-ASSISTENTE-IMPRESSAO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada (em build de debug, sempre ligada)
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/PosterSeparateFragment.java:104`
- **Código v2:** `main/java/v2/pricefy/ui/features/tags/PrintedTagsTabsComponentFragment.kt:133`
- **No v2 novo:** Imprimir abre o assistente com a feature e a impressão direta sem ela, como no v2 atual

**v1**

- Cartazes Avulsos (`cartazes`): Ligada: "Imprimir cartaz" abre o assistente de impressão; desligada, a escolha de formato.

**v2 atual**

- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Ligada: Imprimir abre o assistente (PrintOnShelfScreen); desligada, PrintTagsActivity ou o grupo de formatos.
- Cartazes (abas Avulsos/Lotes) (`cartazesAbas`): Desligada: Imprimir abre a tela de formato em vez do assistente (PosterTabsComponentFragment.kt:115). → estado `imprimirSemAssistente`

**v2 novo**

- Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`): Ligada: Imprimir abre o assistente; desligada, a impressão direta.

## Opção imprimir com fundo — `AC-CTZ-OPCAO-IMPRIMIR-TEMA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/util/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:127`
- **Código v2:** `main/java/v2/pricefy/ui/common/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:129`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Imprimir na gôndola (`assistenteImprimirGondola`): Desligada: some o toggle "Imprimir com fundo". → estado `semOpcaoFundo`

**v2 atual**

- Imprimir na gôndola (`assistenteImprimirGondola`): Desligada: some o toggle "Imprimir com fundo". → estado `semOpcaoFundo`

**v2 novo**

- Imprimir cartazes (`loteImprimir`): Desligada: some a opção "Imprimir fundo".

## Fundo ligado por padrão — `IMPTEMA`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** desligado
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/PrintSettingsActivity.java:507`
- **Código v2:** `main/java/v2/pricefy/ui/common/printAssist/features/posterAndTags/screens/PrintOnShelfScreen.java:124`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Imprimir na gôndola (`assistenteImprimirGondola`): Ligado: o toggle de fundo já começa ligado. → estado `comFundo`

**v2 atual**

- Imprimir na gôndola (`assistenteImprimirGondola`): Ligado: o toggle de fundo já começa ligado. → estado `comFundo`

**v2 novo**

- Imprimir cartazes (`loteImprimir`): Ligado: a opção de fundo já começa ligada.

## Alterar preço da etiqueta — `AC-APP-PERMITE-ALTERAR-PRECO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:170`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:169`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar preço" do menu da etiqueta. → estado `semPermissaoAlterarPreco`
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar preço" do menu da etiqueta. → estado `semPermissaoAlterarPreco`

**v2 atual**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar preço" do menu da etiqueta. → estado `semPermissaoAlterarPreco`
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar preço" do menu da etiqueta. → estado `semPermissaoAlterarPreco`

**v2 novo**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar preço e campos".
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar preço e campos".

## Alterar dinâmica da etiqueta — `AC-APP-PERMITE-ALTERAR-DINAMICA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:179`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:178`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar dinâmica" do menu da etiqueta. → estado `semPermissaoAlterarDinamica`
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar dinâmica" do menu da etiqueta. → estado `semPermissaoAlterarDinamica`

**v2 atual**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar dinâmica" do menu da etiqueta. → estado `semPermissaoAlterarDinamica`
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar dinâmica" do menu da etiqueta. → estado `semPermissaoAlterarDinamica`

**v2 novo**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar dinâmica".
- Etiqueta térmica (`etiquetaTermica`): Desligada: some "Alterar dinâmica".

## Alterar formato da etiqueta — `AC-APP-PERMITE-ALTERAR-FORMATO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:187`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/LooseTagActivity.java:186`
- **No v2 novo:** mesmo efeito; na etiqueta térmica o formato continua fixo

**v1**

- Detalhe da etiqueta (`etiqueta`): Desligada: some o botão "Alterar formato".

**v2 atual**

- Detalhe da etiqueta (`etiqueta`): Desligada: some o botão "Alterar formato".

**v2 novo**

- Detalhe da etiqueta (`etiqueta`): Desligada: some "Alterar formato".

## Campos de dados do produto — `AC-CTZ-ETQ-ALTERAR-DADOS-PRODUTO`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:114`
- **Código v2:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:114`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Cartaz · Campos (`cartazCampos`): Desligada: os campos de dados do produto não aparecem (só os "comuns"). → estado `camposIgnorados`

**v2 atual**

- Cartaz · Campos (`cartazCampos`): Desligada: os campos de dados do produto não aparecem (só os "comuns"). → estado `camposIgnorados`

**v2 novo**

- Cartaz · 2 Campos (`cartazCampos`): Desligada: somem os campos de dados do produto (Descrição, Complemento).

## Editar todos os campos da dinâmica — `AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:171`
- **Código v2:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:171`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Cartaz · Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura. → estado `campoSomenteLeitura`
- Fita · Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

**v2 atual**

- Cartaz · Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura. → estado `campoSomenteLeitura`
- Fita · Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

**v2 novo**

- Cartaz · 2 Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura.
- Fita · 1 Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

## Editar só campos vazios — `AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA-VAZIOS`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** desligada
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:173`
- **Código v2:** `main/java/br/com/pricefy/view/menus/posterSeparate/posterFields/utils/FieldBuilder.java:173`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Cartaz · Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura. → estado `campoSomenteLeitura`
- Cartaz · Campos (`cartazCampos`): Só com a de vazios: só os campos vazios ou zerados ficam editáveis. → estado `desbloqueioPorGrupo`
- Fita · Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

**v2 atual**

- Cartaz · Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura. → estado `campoSomenteLeitura`
- Cartaz · Campos (`cartazCampos`): Só com a de vazios: só os campos vazios ou zerados ficam editáveis. → estado `desbloqueioPorGrupo`
- Fita · Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

**v2 novo**

- Cartaz · 2 Campos (`cartazCampos`): Sem as duas: todos os campos ficam somente leitura.
- Cartaz · 2 Campos (`cartazCampos`): Só com a de vazios: os campos já preenchidos ficam somente leitura.
- Fita · 1 Configurar (`fitaConfig`): Sem as duas: os campos da fita ficam somente leitura. → estado `estadosDeCampo`

## Positivar cartaz — `AC-APP-POSITIVAR`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/positivation/PositivationMasonryFragment.java:199`
- **Código v2:** não existe
- **No v2 novo:** volta no v2 novo (D15) com a mesma regra; no v2 atual a positivação não é alcançável

**v1**

- Positivação · grade de fotos (`positivacaoGrade`): Desligada: tocar num cartaz pendente não abre a câmera.

**v2 novo**

- Positivação (`positivacao`): Desligada: os cartazes pendentes não abrem a câmera e a tela explica o motivo. → estado `semPermissaoPositivar`
- Positivação · grade de fotos (`positivacaoGrade`): Desligada: os cartazes pendentes não abrem a câmera e a tela explica o motivo. → estado `semPermissaoPositivar`

## Substituir foto positivada — `AC-APP-SUBSTITUIR-POSITIVADA`

- **Tipo:** Feature, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** desligada
- **Existe em:** v1, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/positivation/PositivationImageActivity.java:85`
- **Código v2:** não existe
- **No v2 novo:** volta no v2 novo (D15) com a mesma regra

**v1**

- Positivação · foto (`positivacaoImagem`): Desligada: some "Substituir foto".

**v2 novo**

- Positivação · foto (`positivacaoImagem`): Desligada: não dá para trocar a foto e a tela explica o motivo. → estado `semPermissaoPositivarNovamente`

## Novo cartaz abre na busca manual — `PRIORIZA_BUSCA_MANUAL_SHELF`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** false (abre o leitor)
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/posterSeparate/PosterSeparateFragment.java:232`
- **Código v2:** `main/java/v2/pricefy/ui/features/poster/PosterHomeComponentFragment.kt:134`
- **No v2 novo:** leitor e busca ficam na mesma tela; o parâmetro decide qual começa em foco

**v1**

- Cartazes Avulsos (`cartazes`): true: o botão + abre a busca manual em vez do leitor de código.

**v2 atual**

- Cartazes (`cartazes`): true: "Novo cartaz" abre a busca manual em vez do leitor (PosterAvulsosListFragment.kt:135).
- Cartazes · Avulsos (`cartazesAvulsos`): true: "Novo cartaz" abre a busca manual em vez do leitor (PosterAvulsosListFragment.kt:135).

**v2 novo**

- Novo cartaz (ler ou buscar) (`buscaCartaz`): true: a busca por texto começa em foco (a câmera continua na tela).

## Multiassociação de ESL — `PERMITEMULTIASSOCICAOSHELF`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** false
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/associateEletronicTags/ElectronicTagsFragment.kt:155`
- **Código v2:** `main/java/v2/pricefy/ui/features/eletronicTags/ElectronicTagsFragment.kt:108`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Etiquetas Eletrônicas (`esl`): true: aparece o botão "Multi-associar". → estado `multiAssociacao`

**v2 atual**

- Etiquetas eletrônicas (`esl`): true: aparece o botão "Multi-associar". → estado `multiAssociacao`

**v2 novo**

- Etiquetas eletrônicas (`esl`): false: some o card "Multiassociação".

## Associar ESL por família — `PERMITEASSOCIARFAMILIASHELF`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** false
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/associateEletronicTags/ChooseAssociationModeActivity.java:85`
- **Código v2:** `main/java/br/com/pricefy/view/menus/associateEletronicTags/ChooseAssociationModeActivity.java:85`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Associar (câmera ou busca) (`eslModo`): true: Câmera e Busca passam pela escolha entre Produto e Família. → estado `comFamilias`

**v2 atual**

- Associar · modo (`eslModo`): true: Câmera e Busca passam pela escolha entre Produto e Família. → estado `comFamilias`

**v2 novo**

- Associar (o que e como) (`eslModo`): false: some a opção "Família".

## Só dinâmicas com dados integrados — `SOMENTEDINAMICASCOMDADOSDEINTEGRACAO`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** false (lista todas)
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/viewmodel/ProductViewModel.java:353`
- **Código v2:** `main/java/br/com/pricefy/viewmodel/ProductViewModel.java:353`
- **No v2 novo:** mesma regra; o v2 novo avisa na escolha de dinâmica em vez de só recusar o produto

**v1**

- Novo Cartaz (busca antiga) (`buscaCartazAntiga`): true: produto sem dinâmica integrada mostra "produto sem dinâmicas" e não gera cartaz. → estado `dialogSemDinamicas`
- Cartaz · Dinâmica (`cartazDinamica`): true: somem as dinâmicas sem dados de integração do produto (no exemplo, Leve x Pague y e Clube).

**v2 atual**

- Cartaz · Dinâmica (`cartazDinamica`): true: somem as dinâmicas sem dados de integração do produto (no exemplo, Leve x Pague y e Clube).

**v2 novo**

- Cartaz · 1 Dinâmica (`cartazDinamica`): true: só aparecem dinâmicas com dados de integração.

## Formato fixo por dinâmica — `FORMATOPADRAOPARADINAMICA`

- **Tipo:** Parâmetro, lista de opções: `(vazio)` não configurado; `oferta` OFERTA → formato do campo integrado
- **Padrão no protótipo:** não configurado · **ausente no app:** não configurado (escolha livre)
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/viewmodel/PosterPreviewViewModel.java:328`
- **Código v2:** `main/java/br/com/pricefy/viewmodel/PosterPreviewViewModel.java:328`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Cartaz · Dinâmica (`cartazDinamica`): Configurado e sem formato integrado: a dinâmica é recusada com aviso. → estado `snackSemDadosIntegrados`
- Cartaz · Formato (`cartazFormato`): Configurado: o formato fica travado no valor integrado (radios desabilitados). → estado `formatoTravado`
- Cartaz · Fundo (`cartazFundo`): Configurado: o formato fica travado no valor integrado (radios desabilitados). → estado `formatoTravado`

**v2 atual**

- Cartaz · Dinâmica (`cartazDinamica`): Configurado e sem formato integrado: a dinâmica é recusada com aviso. → estado `snackSemDadosIntegrados`
- Cartaz · Formato (`cartazFormato`): Configurado: o formato fica travado no valor integrado (radios desabilitados). → estado `formatoTravado`
- Cartaz · Fundo (`cartazFundo`): Configurado: o formato fica travado no valor integrado (radios desabilitados). → estado `formatoTravado`

**v2 novo**

- Cartaz · 3 Formato e fundo (`cartazFormato`): Configurado: o formato vem travado pelo dado integrado.

## Configuração do motor (facing) — `CONFIGURACAOMOTORINTEGRACAO`

- **Tipo:** Parâmetro, lista de opções: `configurado` configurado (filtra modelos); `(vazio)` ausente
- **Padrão no protótipo:** configurado (filtra modelos) · **ausente no app:** lista completa
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/facing/FacingConfigActivity.java:175`
- **Código v2:** `main/java/br/com/pricefy/view/menus/facing/FacingConfigActivity.java:175`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Configurar Facing (`facingConfig`): Ausente: a lista não é filtrada pelo motor de integração. → estado `semParametroMotor`

**v2 atual**

- Configurar Facing (`facingConfig`): Ausente: a lista não é filtrada pelo motor de integração. → estado `semParametroMotor`

**v2 novo**

- Configurar facing (`facingConfig`): Ausente: a lista não é filtrada pelo motor de integração. → estado `semParametroMotor`

## HTML da Central de ajuda — `HTMLMODALAJUDA`

- **Tipo:** Parâmetro, lista de opções: `parametro` configurado no parâmetro; `(vazio)` vazio (busca na API)
- **Padrão no protótipo:** configurado no parâmetro · **ausente no app:** busca na API (getHtmlAjuda)
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/faq/FAQHomeFragment.java:121`
- **Código v2:** `main/java/v2/pricefy/ui/features/faq/FAQHomeFragment.kt:87`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Central de ajuda (`faq`): Vazio: o conteúdo vem da API de ajuda. → estado `htmlApi`

**v2 atual**

- Ajuda (`ajuda`): Vazio: o conteúdo vem da API de ajuda. → estado `htmlApi`

**v2 novo**

- Central de ajuda (v1) (`faq`): Vazio: o conteúdo vem da API de ajuda. → estado `htmlApi`
- Central de ajuda (`ajuda`): Vazio: o conteúdo vem da API de ajuda. → estado `htmlApi`

## Busca de etiqueta só com números — `CONSULTAPRODUTOCODIGONUMERICO`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** false
- **Existe em:** v1, v2 atual
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/SearchTagActivity.java:394`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/SearchTagActivity.java:349`
- **No v2 novo:** não existe no v2 novo: a busca de etiqueta aceita nome, código ou GTIN no mesmo campo (decisão em js/correspondencia.js, buscaEtiqueta → leitorEtiqueta)

**v1**

- Pesquisar etiqueta (`buscaEtiqueta`): true: o campo de busca aceita só números (teclado numérico). → estado `somenteNumeros`

**v2 atual**

- Pesquisar etiqueta (`buscaEtiqueta`): true: o campo de busca aceita só números (tela legada, sem chamador no v2). → estado `somenteNumeros`

## Checar atualização do app — `PERMITECHECAGEMDEVERSAODOAPP`

- **Tipo:** Parâmetro, liga/desliga
- **Padrão no protótipo:** ligado · **ausente no app:** ligado
- **Existe em:** v1
- **Código v1:** `main/java/br/com/pricefy/view/menus/dashboard/DashboardActivity.java:225`
- **Código v2:** `main/java/br/com/pricefy/view/menus/dashboard/DashboardActivity.java:226`
- **No v2 novo:** o v2 novo checa atualização no login, como o v2 atual (sem parâmetro); no v2 o parâmetro só é lido pela DashboardActivity legada, que não abre

**v1**

- Atividades (`atividades`): Desligado: o app não procura versão nova na loja ao abrir o dashboard; o aviso de atualização (estado "Atualização" do login) nunca aparece.

## Idioma do app — `LINGUA`

- **Tipo:** Parâmetro, lista de opções: `pt` Português (pt); `es` Espanhol (es); `en` Inglês (en)
- **Padrão no protótipo:** Português (pt) · **ausente no app:** idioma do aparelho
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/login/LoginActivity.java:469`
- **Código v2:** `main/java/v2/pricefy/ui/activities/login/LoginActivity.java:512`
- **No v2 novo:** 5 idiomas (D8); o protótipo só tem textos em pt-BR, então o idioma aparece como selo

**v1**

- Login (`login`): Troca o idioma de todos os textos do app depois do login.

**v2 atual**

- Login (`login`): Troca o idioma de todos os textos do app depois do login.

**v2 novo**

- Login (`login`): Troca o idioma de todos os textos do app depois do login.

## Tipos de etiqueta avulsa da loja — `tiposEtiquetasAvulsas`

- **Tipo:** Premissa da loja, lista de opções: `varios` vários tipos; `um` um tipo só; `nenhum` nenhum
- **Padrão no protótipo:** vários tipos · **ausente no app:** lista vazia
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/menus/tags/NewTagActivity.java:95`
- **Código v2:** `main/java/br/com/pricefy/view/menus/tags/NewTagActivity.java:70`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Nova etiqueta (selecione o tipo) (`novaEtiqueta`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Nova etiqueta (selecione o tipo) (`novaEtiqueta`): Nenhum tipo: mostra o estado vazio. → estado `vazio`
- Etiquetas Avulsas Térmicas (tipo) (`termicas`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Etiquetas Avulsas Térmicas (tipo) (`termicas`): Nenhum tipo: mostra o estado vazio. → estado `vazio`
- Auditoria · tipo de etiqueta (`auditoriaTipoEtiqueta`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Auditoria · tipo de etiqueta (`auditoriaTipoEtiqueta`): Nenhum tipo: mostra o estado vazio. → estado `vazio`
- Auditoria térmica · tipo de etiqueta (`auditoriaTermicaTipoEtiqueta`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Auditoria térmica · tipo de etiqueta (`auditoriaTermicaTipoEtiqueta`): Nenhum tipo: mostra o estado vazio. → estado `vazio`

**v2 atual**

- Nova etiqueta · tipo (`novaEtiqueta`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Nova etiqueta · tipo (`novaEtiqueta`): Nenhum tipo: mostra o estado vazio. → estado `vazio`
- Etiqueta térmica · tipo (`termicas`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Etiqueta térmica · tipo (`termicas`): Nenhum tipo: mostra o estado vazio. → estado `vazio`

**v2 novo**

- Nova etiqueta (selecione o tipo) (`novaEtiqueta`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Nova etiqueta (selecione o tipo) (`novaEtiqueta`): Nenhum tipo: mostra o estado vazio. → estado `vazio`
- Etiqueta térmica (tipo) (`termicas`): Um tipo só: a escolha é pulada e abre o leitor direto. → estado `tipoUnico`
- Etiqueta térmica (tipo) (`termicas`): Nenhum tipo: mostra o estado vazio. → estado `vazio`

## Ambiente com login da empresa (ADFS) — `AMBIENTE_ADFS`

- **Tipo:** Configuração local, liga/desliga
- **Padrão no protótipo:** desligado · **ausente no app:** login com usuário e senha
- **Existe em:** v1, v2 atual, v2 novo
- **Código v1:** `main/java/br/com/pricefy/view/login/LoginActivity.java:208`
- **Código v2:** `main/java/v2/pricefy/ui/activities/login/LoginActivity.java:205`
- **No v2 novo:** mesmo efeito do v1 e do v2 atual

**v1**

- Login (`login`): Ligado: somem usuário, senha e Entrar e aparece a página de login da empresa (SAML). → estado `modoAdfs`

**v2 atual**

- Login (`login`): Ligado: somem usuário, senha e Entrar e aparece a página de login da empresa (SAML). → estado `modoAdfs`

**v2 novo**

- Login (`login`): Ligado: o formulário dá lugar à página de login da empresa. → estado `adfs`

## Sem efeito visual

Lidos pelo app, mas não mudam nenhuma tela; por isso não aparecem no editor.

| Item | Tipo | Por que não muda a tela | v1 | v2 |
|---|---|---|---|---|
| `AC-APP-PERMITE-CACHE-PRODUTOS` | Feature | liga o cache local de produtos; muda desempenho, não a tela | `main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:112` | `main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:113` |
| `AC-APP-PERMITE-ALTERAR-TEMA` | Feature | declarada, mas o código que a usava está comentado | `main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:76` | `main/java/br/com/pricefy/featurePermissions/FeaturePermissionsSingleton.java:77` |
| `LEITURA_ETIQUETA_BALANCA` | Parâmetro | configura como o código de balança é decodificado na leitura | `main/java/br/com/pricefy/view/login/LoginActivity.java:480` | `main/java/v2/pricefy/ui/activities/login/LoginActivity.java:523` |
| `CompletaPesquisaGTINComZeroEsquerda` | Parâmetro | completa o GTIN com zeros à esquerda antes da busca | `main/java/br/com/pricefy/usecases/GetUserDataUseCases.java:363` | `main/java/br/com/pricefy/usecases/GetUserDataUseCases.java:379` |
| `CARACTERESEPARADORAUDITORIA` | Parâmetro | separador usado para ler o QR code da auditoria | `main/java/br/com/pricefy/model/menus/priceAudit/AuditProductQrCode.java:46` | `main/java/br/com/pricefy/model/menus/priceAudit/AuditProductQrCode.java:46` |
| `IMPTEMAETQ` | Parâmetro | imprime etiquetas com fundo; não há controle na tela de impressão de etiquetas | `main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:585` | `main/java/br/com/pricefy/view/menus/tags/PrintTagsActivity.java:576` |
