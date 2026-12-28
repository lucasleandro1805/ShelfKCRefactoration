/*
 * Telas do v1 e do v2 atual sem captura real: por que não há foto e onde isso está no código.
 * Caminhos relativos a app/src/main/java/ do repositório indicado (v1 = Shelf antigo 3.3.0, v2 = feature/v2-refactor),
 * salvo quando começam por outra pasta. Conferido no código em 28/12/2026.
 * Motivos: sem chamador · chamada comentada · fora do Manifest · @Deprecated · componente genérico ·
 *          inalcançável por bug · só pelo menu legado · classe removida.
 */
(function () {
  const P = "br/com/pricefy/";
  const SC = (motivo, origem, detalhe) => ({ motivo, origem, detalhe });
  // telas mortas iguais nas duas versões (o v2 herdou o código do v1)
  const comuns = (r) => ({
    atividadesVazioFrag: SC("sem chamador", `${r}: ${P}view/menus/dashboard/EmptyDashboardFragment.java:21`, "Nenhuma classe instancia o fragment; as listas inflam o layout de vazio direto."),
    cartazAbasAntigo: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PosterSeparateTabsActivity.java:28`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    cartazAntigoPromocao: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PosterSeparatePromotionFragment.java:35`, "Aba de PosterSeparateTabsActivity, que nenhum código abre."),
    cartazAntigoFormato: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PosterSeparateFormatFragment.java:27`, "Aba de PosterSeparateTabsActivity, que nenhum código abre."),
    cartazAntigoTema: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PosterSeparateThemeFragment.java:27`, "Aba de PosterSeparateTabsActivity, que nenhum código abre."),
    cartazAntigoSalvar: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PosterSeparateSaveFragment.java:40`, "Aba de PosterSeparateTabsActivity, que nenhum código abre."),
    imprimirCartazAntigo: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/PrintPosterSeparateActivity.java:42`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    dinamicaInfoLista: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/DynamicInfoListActivity.java:11`, "Activity sem lógica e sem chamador; o layout é um ConstraintLayout vazio."),
    produtoDescricaoLista: SC("sem chamador", `${r}: ${P}view/menus/posterSeparate/ProductDescriptionListActivity.java:14`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    cartazPreviewAntigo: SC("fora do Manifest", `${r}: ${P}view/menus/posterSeparate/PosterPreviewActivity.java:31-256`, "A classe inteira está comentada e não está no Manifest."),
    dialogFormatoCartaz: SC("sem chamador", `${r}: ${P}view/dialog/PosterFormatSelectDialog.java:18`, "Só a pré-visualização antiga (comentada) abria este diálogo."),
    dialogTemaCartaz: SC("sem chamador", `${r}: ${P}view/dialog/PosterThemeSelectDialog.java:18`, "Só a pré-visualização antiga (comentada) abria este diálogo."),
    opcoesImpressora: SC("chamada comentada", `${r}: ${P}view/menus/priceAudit/fragments/BaseAuditFragment.java:${r === "v1" ? 230 : 231}`, "showOptionsPrinter() está dentro de um bloco comentado."),
    eslTemplate: SC("chamada comentada", `${r}: ${P}view/menus/associateEletronicTags/MultiAssociateMLKit.java:117-121`, "@Deprecated (ChooseESLTemplateActivity.java:23); a única abertura está comentada."),
    fitaDinamica: SC("chamada comentada", `${r}: ${P}view/menus/fitas/FitasMainActivity.java:261`, "A aba DINÂMICA das fitas está comentada; o fragment (fitas/ProductDescriptionFragment.java:41) não aparece."),
    fitaCampos: SC("sem chamador", `${r}: ${P}view/menus/fitas/FitasFieldsFragment.java:37`, "Nenhum adapter nem Activity adiciona este fragment."),
    fitaFormato: SC("sem chamador", `${r}: ${P}view/menus/fitas/CartazSelectFragment.java:21`, "Nenhum código usa a cópia de fitas/; os cartazes usam posterSeparate/CartazSelectFragment."),
    rebaixaLista: SC("sem chamador", `${r}: ${P}view/menus/demote/DemoteListActivity.java:30`, "Marcada com TODO \"APAGAR ESSA ACTIVITY DEPOIS\" e sem chamador."),
    historicoActivityAntiga: SC("fora do Manifest", `${r}: ${P}view/menus/printHistoric/PrintHistoryActivity.java:17`, "Não está no Manifest e nenhum código a abre."),
    historicoAbaItens: SC("sem chamador", `${r}: ${P}view/menus/printHistoric/PrintHistoryFragmentTabItems.java:18`, "Fragment de modelo do Android Studio, sem uso."),
    historicoAvulsosAntigo: SC("sem chamador", `${r}: ${P}view/menus/printHistoric/ItemHistoricPrintAvulsos.java:18`, "Fragment sem uso."),
    dialogListaUtil: SC("sem chamador", `${r}: ${P}util/CustomDialog.kt:21`, "Duplicata de view/CustomDialog; todos os imports usam a de view/."),
    scanner: SC("componente genérico", `${r}: ${P}util/mlKit/MLKitScannerActivity.java:${r === "v1" ? 88 : 83}`, "Host de todos os leitores; aparece nas capturas dos leitores (leitorEtiqueta, leitorAuditoria, leitorEsl…)."),
    dialogEscolha: SC("componente genérico", `${r}: ${P}view/dialog/ChoiceDialog.java:14`, "Aparece dentro de etiqueta, auditorias e resumos; ver os estados dialog* dessas telas."),
    dialogLista: SC("componente genérico", `${r}: ${P}view/CustomDialog.kt:21`, "Aparece dentro das auditorias; ver os estados dialog* dessas telas."),
    dialogSimples: SC("componente genérico", `${r}: ${P}view/dialog/SimpleDialogComp.java:10`, "Aparece dentro de leitores, resumos e busca de impressoras."),
    carregando: SC("componente genérico", `${r}: ${P}view/dialog/CustomProgressDialog.java:16`, "Modal de carregamento usado em quase todas as telas; ver os estados carregando."),
    popup: SC("componente genérico", "priceComponents/src/main/java/br/com/pricefy/com/components/dialogs/PopupDialog.kt:32", "Pop-up de erro/aviso/confirmação usado por quase todas as telas; ver os estados de erro."),
  });
  const v1 = Object.assign(comuns("v1"), {
    buscaCartazAntiga: SC("sem chamador", `v1: ${P}view/menus/posterSeparate/SearchPosterSeparateActivity.java:58`, "@Deprecated, declarada no Manifest e sem chamador."),
    dinamicaLista: SC("sem chamador", `v1: ${P}view/menus/posterSeparate/DynamicListActivity.java:23`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    buscaEtiqueta: SC("sem chamador", `v1: ${P}view/menus/tags/SearchTagActivity.java:61`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    eslImplantar: SC("classe removida", "v1: app/src/grupoCasasBahia/java/br/com/overridables/DashboardNavController.kt:154", "O item nav_implement_electronic_tag está comentado no menu (grupoCasasBahia/res/menu/activity_dashboard_drawer.xml:67) e a classe não existe mais; só o layout ficou."),
    testeNovaUi: SC("sem chamador", `v1: ${P}view/TestNewUIActivity.java:14`, "Tela de teste exportada no Manifest, sem navegação no app."),
  });
  const LEG = "v2: br/com/pricefy/view/menus/dashboard/DashboardActivity.java:312";
  const legado = "Só o DashboardActivity legado abre esta tela (pelo DashboardNavController dos flavors), e o v2 pricefy/shelf não abre o DashboardActivity: o único uso é no flavor demo.";
  const v2a = Object.assign(comuns("v2"), {
    buscaCartazAntiga: SC("sem chamador", `v2: ${P}view/menus/posterSeparate/SearchPosterSeparateActivity.java:56`, "@Deprecated, declarada no Manifest e sem chamador."),
    dinamicaLista: SC("sem chamador", `v2: ${P}view/menus/posterSeparate/DynamicListActivity.java:20`, "Declarada no Manifest, mas nenhum código abre a Activity."),
    ambienteAntigo: SC("@Deprecated", "v2: v2/pricefy/ui/activities/login/SelectServerActivity.java:19", "Substituída pelo diálogo de ambiente do login; continua no Manifest, sem chamador."),
    maisGrade: SC("sem chamador", "v2: v2/pricefy/ui/components/moreOptions/MoreOptionsBottomSheet.kt:16", "Nenhuma tela instancia este sheet."),
    menuLegado: SC("só pelo menu legado", LEG, "DashboardActivity continua no Manifest, mas só o flavor demo a abre (demo/…/BeepProductFragment.kt:120)."),
    vencimentos: SC("sem chamador", `v2: ${P}view/menus/signs/SignsActivity.java:40`, "Nenhum código do v2 abre a SignsActivity."),
    etiqueta: SC("inalcançável por bug", "v2: v2/pricefy/ui/features/tags/LooseTagsListFragment.kt:132", "O toque na linha nunca chega ao setOnItemClickListener: o botão de excluir do ListProductCard (v2/pricefy/ui/components/ListProductCard.kt:40) fica com o foco da linha."),
    auditoriaLegado: SC("só pelo menu legado", "v2: app/src/shelf/java/br/com/overridables/DashboardNavController.kt:138", "Substituído pelas Activities de features/audit; " + legado),
    auditoriaTermicaLegado: SC("só pelo menu legado", `v2: ${P}view/menus/priceAudit/fragments/TermicAuditFragment.java:11`, "Substituído pelas Activities de features/audit; " + legado),
    auditoriaCartazesLegado: SC("só pelo menu legado", `v2: ${P}view/menus/priceAudit/fragments/PosterAuditFragment.java:29`, "Substituído pelas Activities de features/audit; " + legado),
    auditoriaEscolha: SC("chamada comentada", "v2: v2/pricefy/domain/repository/MenuFragmentsRepository.kt:177-184", "@Deprecated(\"Old\") (ChooseAuditTypeFragment.kt:12); o item Auditoria do menu está comentado."),
    eslAssociar: SC("só pelo menu legado", "v2: app/src/pricefy/java/br/com/overridables/DashboardNavController.kt:164", legado + " O menu novo abre a tela nova de Etiquetas eletrônicas."),
    eslAssociarPrincipal: SC("só pelo menu legado", "v2: app/src/pricefy/java/br/com/overridables/DashboardNavController.kt:164", "Aba de AssociateElectronicTagsFragmentParent. " + legado),
    eslAssociarErros: SC("só pelo menu legado", "v2: app/src/pricefy/java/br/com/overridables/DashboardNavController.kt:164", "Aba de AssociateElectronicTagsFragmentParent. " + legado),
    positivacao: SC("sem chamador", `v2: ${P}view/menus/positivation/PositivationActivity.java:25`, "Nenhum código do v2 abre a PositivationActivity (só há um cast em PositivationMasonryFragment.java:82)."),
    positivacaoGrade: SC("sem chamador", `v2: ${P}view/menus/positivation/PositivationMasonryFragment.java:42`, "Fragment da PositivationActivity, que nenhum código do v2 abre."),
    positivacaoImagem: SC("sem chamador", `v2: ${P}view/menus/positivation/PositivationImageActivity.java:38`, "Só abre a partir da grade de positivação, que o v2 não alcança."),
    camera: SC("sem chamador", `v2: ${P}view/camera/CameraActivity.java:62`, "Só a positivação abre (PositivationMasonryFragment.java:210, PositivationImageActivity.java:96), e ela não é alcançável no v2."),
    cameraConfirmacao: SC("sem chamador", `v2: ${P}view/camera/ConfirmationActivity.java:14`, "Só abre depois da CameraActivity, que não é alcançável no v2."),
    testeActivity: SC("chamada comentada", "v2: v2/pricefy/domain/repository/MenuFragmentsRepository.kt:204-212", "Tela de teste; a única abertura está num laço comentado."),
    testeFragment: SC("sem chamador", "v2: v2/pricefy/ui/fragments/TestFragment.kt:13", "Fragment de teste sem uso."),
    exemploSheet: SC("sem chamador", "v2: v2/pricefy/ui/components/ExampleBottomSheet.kt:6", "Nunca instanciado; o layout é reaproveitado pelo FastBottomSheet."),
  });
  window.SEM_CAPTURA = { v1, v2a };
  for (const [ver, map] of Object.entries(window.SEM_CAPTURA)) for (const s of window.REG[ver] || []) if (map[s.id] && !s.ref) s.semCaptura = map[s.id];
})();
