/*
 * Correspondência v2 atual → v2 novo: para cada tela e cada estado do v2 atual, a tela e o estado
 * equivalentes no v2 novo, ou a decisão registrada de que deixou de existir (e por quê).
 * Conferida pelo tools/check.sh (corresp) e publicada em docs/correspondencia-v2-novo.md (tools/correspondencia.sh).
 *
 * Tipos: igual (mesmo estado) · equivalente (outro nome ou outra tela) · navegação (não é estado visual:
 * é a ação que a tela faz, e o v2 novo faz a mesma ação) · variação (mesmo desenho com outros dados ou
 * permissões) · mensagem (aviso curto sobre o conteúdo) · removida (decisão registrada, com motivo).
 */
(function () {
  const MORTO = "Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo.";
  const R = (motivo) => ({ removida: motivo });
  // Telas do v2 atual que mudam de id no v2 novo (ou deixam de existir)
  const SCREEN = {
    ambienteAntigo: "ambiente", bandeira: "loja", menu: "atividades", maisGrade: R(MORTO + " A grade paginada virou a folha Mais."),
    menuLegado: R(MORTO + " O menu lateral legado foi substituído pela barra inferior (MenuActivity) e pela folha Mais."),
    atividadesVazioFrag: "atividadesLista", leitorCartaz: "buscaCartaz",
    buscaCartazAntiga: R(MORTO), cartazAbasAntigo: R(MORTO), cartazAntigoPromocao: R(MORTO), cartazAntigoFormato: R(MORTO), cartazAntigoTema: R(MORTO),
    cartazAntigoSalvar: R(MORTO), imprimirCartazAntigo: R(MORTO), dinamicaLista: R(MORTO), dinamicaInfoLista: R(MORTO), produtoDescricaoLista: R(MORTO),
    cartazPreviewAntigo: R(MORTO), dialogFormatoCartaz: R(MORTO), dialogTemaCartaz: R(MORTO),
    cartazFundo: "cartazFormato", imprimirFormato: "loteImprimir", configImpressao: "loteImprimir", loteFormato: "loteImprimir",
    buscaEtiqueta: "leitorEtiqueta", auditoriaLegado: "auditoria", auditoriaTermicaLegado: "auditoriaTermica", auditoriaCartazesLegado: "auditoriaCartazes",
    auditoriaEscolha: R(MORTO + " As três auditorias aparecem direto na aba Etiquetas e na folha Mais."),
    opcoesImpressora: R(MORTO + " A escolha de impressora é feita em Conexões de impressora."),
    eslTemplate: R(MORTO + " O template da multiassociação vem da API (leitorEslMulti: buscandoTemplate, semTemplate)."),
    fitaCampos: R(MORTO), fitaFormato: R(MORTO), rebaixaLista: R(MORTO), historicoActivityAntiga: R(MORTO), historicoAbaItens: R(MORTO), historicoAvulsosAntigo: R(MORTO),
    buscarImpressoras: "impressoras", impressoraManual: "impressoras", dialogListaUtil: "dialogLista",
    testeActivity: R("Tela de teste dos desenvolvedores. Não entra no app."), testeFragment: R("Tela de teste dos desenvolvedores. Não entra no app."),
    exemploSheet: R("Exemplo de componente, nunca instanciado. Não entra no app."),
  };
  // Estados com destino escolhido à mão: "tela:estado" (ou só "estado" na tela equivalente) e, opcional, " | nota"
  const OV = {
    login: {
      modoAdfs: "adfs", adfsCarregando: "adfsCarregando", dialogTokenAdfsInvalido: "adfsErro", saasRedirecionaAdfs: "adfs | O login SaaS com e-mail da lista ADFS troca para o modo ADFS.",
      erroSenha: "erro", erroUsuario: "erro", erroUsuarioSenha: "erro", semPermissaoApp: "semPermissao",
      dialogSugerirTrocaAmbiente: "problemasAcesso:conteudo", dialogAmbiente: "ambiente:conteudo", toastTokenExpirado: "sessaoExpirada",
      tecladoAberto: "conteudo | Em telas pequenas o formulário rola acima do teclado.", snackbarAtualizacao: "atualizacao", escolherBandeira: "loja:conteudo",
    },
    ambiente: { botaoDesabilitado: "vazio", erroAmbienteInvalido: "erro", ambienteValido: "login:conteudo | navegação: confirma e volta ao login." },
    ambienteAntigo: { botaoDesabilitado: "vazio", erroCodigoInvalido: "erro" },
    onboardingTermos: { termosNaoAceitos: "conteudo", termosAceitos: "checkboxMarcada" },
    splash: { sessaoAtiva: "atividades:conteudo", termosPendentes: "onboardingTermos:somenteTermos", onboarding: "onboarding:conteudo", semSessao: "login:conteudo" },
    loja: { filtrado: "conteudo | A busca filtra a lista no próprio conteúdo.", filtroSemResultado: "vazio", lojaSelecionada: "atividades:conteudo | navegação." },
    bandeira: { toastErroLogin: "erro", semPermissaoApp: "login:semPermissao", dialogErro: "erro", logado: "atividades:conteudo | navegação." },
    menu: {
      semAbas: "mais:conteudo | Sem nenhuma permissão de aba, o usuário só vê Mais e Perfil.", sheetMais: "mais:conteudo", dialogSelecionarLoja: "loja:conteudo",
      abaCartazes: "cartazes:conteudo", abaFitas: "fitas:conteudo", abaEtiquetas: "etiquetas:conteudo", abaEtiquetasEletronicas: "esl:conteudo", abaHistorico: "historico:conteudo",
      abaPratos: "pratos:conteudo", abaRebaixas: "rebaixas:conteudo", abaComunicados: "comunicados:conteudo", abaFacing: "facing:conteudo", abaProdutos: "consulta:conteudo", abaAjuda: "ajuda:conteudo",
    },
    perfil: { dialogTrocarLoja: "loja:conteudo", logout: "login:conteudo | navegação: sai e volta ao login." },
    atividades: { concluidasVazio: "atividadesLista:vazioConcluidas" },
    atividadesVazioFrag: { conteudo: "vazioPendentes" },
    atividadeLote: { toastSemLoja: "semLoja", toastSemLote: "semLotes", progressoAtualizado: "emAndamento", fluxoFinalizado: "atividadeConcluida:conteudo" },
    atividadeComunicado: { toasts: "erro", abrirComunicado: "comunicadoDetalhe:conteudo" },
    atividadeRemocao: { erroToast: "erro", finalizadoCompleto: "atividadeConcluida:conteudo", progressoSalvo: "itemMarcado" },
    vencimentos: { toastErroPdf: "erroPdf" },
    cartazesAvulsos: { carregandoDinamicas: "carregando", erroDinamicas: "erro", buscaManualPriorizada: "buscaCartaz:conteudo", leituraCodigoBarras: "buscaCartaz:conteudo", excluirCartaz: "conteudo | Excluir pela seleção múltipla (toque longo) com Desfazer.", abrirCartaz: "cartazEditor:conteudo" },
    cartazesLotes: { abrirLote: "loteCartazes:conteudo" },
    cartazesAbas: { avulsos: "cartazesAvulsos:conteudo", lotes: "cartazesLotes:conteudo", botaoImprimir: "imprimirComAssistente", acaoImprimir: "imprimirSemAssistente" },
    buscaCartaz: {
      digitando: "conteudo", buscando: "carregando", resultados: "conteudo", campoVazio: "conteudo | O botão Buscar fica desabilitado com o campo vazio.", autoSelecao: "cartazEditor:conteudo | navegação: um resultado só abre direto.",
      carregandoProduto: "carregando", dialogProdutoNaoEncontrado: "vazio", dialogProdutoInativo: "vazio | O aviso diz que o produto está inativo.", dialogProdutoBloqueado: "vazio | O aviso diz que o produto está bloqueado.",
      erroBusca: "offline | Falha de rede na busca vira o aviso de sem conexão com Tentar de novo.", cartazSalvoContinuar: "cartazesAvulsos:conteudo", fluxoFinalizado: "cartazesAvulsos:conteudo", leitorCamera: "conteudo",
    },
    leitorCartaz: { semBuscaManual: "conteudo", carregando: "carregando", dialogProdutoNaoEncontrado: "vazio", dialogProdutoInativo: "vazio", dialogProdutoBloqueado: "vazio", erro: "offline", snackCartazSalvo: "cartazesAvulsos:conteudo", fluxoFinalizado: "cartazesAvulsos:conteudo" },
    cartazDinamica: { dinamicaSemDadosIntegrados: "conteudo | A dinâmica sem dados integrados aparece desabilitada com o motivo.", semDinamicasTelefonia: "conteudo", snackSemDadosIntegrados: "conteudo", selecionarAvanca: "cartazCampos:conteudo" },
    cartazEditor: { tecladoFechado: "conteudo" },
    cartazCampos: { erroCondicaoPagamento: "erro", erroValidacao: "erro", campoObrigatorio: "erro", proximoDesabilitado: "erro" },
    cartazFormato: { fundo: "conteudo | Formato e fundo ficam na mesma etapa.", formatoTravado: "conteudo", listaVazia: "conteudo" },
    cartazFundo: { fundo: "conteudo", formatoTravado: "conteudo", listaVazia: "conteudo" },
    cartazVisualizar: { modoAuditoria: "auditoria", carregandoPreview: "conteudo", previewCarregado: "conteudo", salvarDesabilitado: "conteudo", salvando: "conteudo", dialogErroSalvarDetalhado: "cartazEditor:dialogErroModelo", dialogErroSalvar: "cartazEditor:dialogErroModelo", salvoContinuar: "cartazesAvulsos:conteudo", salvoFinalizar: "cartazesAvulsos:conteudo" },
    loteCartazes: { loteVazio: "vazio", filtroSemResultado: "vazio", fluxoFinalizado: "atividadeConcluida:conteudo", snackEdicaoLote: "conteudo", cartazEmImpressao: "conteudo" },
    loteImprimir: { download: "conteudo", semConfigPagina: "erro", comImpressora: "conteudo", downloadSemImpressora: "semImpressora", semAcao: "semImpressora", semConfiguracaoPagina: "erro", semImpressoraCadastrada: "semImpressora", gerandoPdf: "conteudo", impresso: "conteudo", erros: "erro" },
    imprimirFormato: { semCartazes: "conteudo", retornoImpressao: "conteudo", memoriaPerdida: "conteudo | O lote é recarregado do repositório; não se perde ao reabrir." },
    configImpressao: { download: "conteudo", salvar: "conteudo", carregando: "conteudo", comImpressora: "conteudo", semImpressoraComDownload: "semImpressora", semImpressoraSemDownload: "semImpressora", enviando: "conteudo", sucessoImpressao: "conteudo", sucessoSalvar: "conteudo", erroServico: "erro", dialogInconsistenciasVarias: "errosCartaz:conteudo", dialogInconsistenciaUnica: "errosCartaz:conteudo", erroPdfLimite: "erro", erroGenerico: "erro" },
    loteFormato: { formatoHorizontal: "conteudo", formatoImpresso: "conteudo" },
    buscaEtiqueta: { somenteNumeros: "conteudo", campoVazio: "conteudo", resultado: "sucesso", produtoInativo: "produtoInativo", naoEncontrado: "naoEncontrado" },
    etiquetas: { abrirDiretoImpressas: "etiquetasAbas:conteudo" },
    etiquetasAvulsas: { abrirEtiqueta: "etiqueta:conteudo" },
    etiquetasAbas: { abaLotes: "etiquetasLotes:conteudo" },
    etiqueta: { confirmar: "descartarNova" },
    etiquetaCampos: { voltarPasso: "conteudo" },
    leitorAuditoria: { verRelatorio: "auditoriaResumo:conteudo" },
    leitorAuditoriaTermica: { verificandoImpressora: "conteudo", cardPrecoOk: "conteudo", cardDivergente: "dialogImprimirDePor", cardNaoEncontrado: "buscandoDescricao" },
    leitorAuditoriaCartaz: { cardPrecoOk: "conteudo" },
    auditoriaCartazes: { iniciar: "prontoParaAuditar" },
    auditoriaLegado: { auditoriaFinalizada: "auditoriaResumo:conteudo | A auditoria concluída abre o resumo." },
    auditoriaTermicaLegado: { auditoriaFinalizada: "conteudo | Concluir encerra sem relatório e volta ao início da auditoria (R10)." },
    auditoriaCartazesLegado: { iniciar: "prontoParaAuditar", auditoriaFinalizada: "auditoriaCartazResumo:conteudo | A auditoria concluída abre o resumo." },
    cartazes: { buscaManualPriorizada: "buscaCartaz:conteudo | Com PRIORIZA_BUSCA_MANUAL_SHELF, Novo cartaz abre já na busca por texto." },
    esl: { snackbarDesassociacao: "desassociacaoFinalizada", multiAssociacao: "conteudo | O card de multiassociação aparece quando o parâmetro PERMITEMULTIASSOCICAOSHELF está ligado (sem ele: semMultiAssociacao)." },
    filtros: { filtrosSelecionados: "conteudo | Os filtros marcados aparecem como chips no topo." },
    eslModo: { fechamentoEmCascata: "esl:conteudo" },
    eslAssociar: { popupDesassociar: "leitorEslDesassociar:conteudo", snackbarDesassociacao: "esl:desassociacaoFinalizada" },
    eslAssociarPrincipal: { leitorProduto: "conteudo", leitorEtiqueta: "lendoEtiqueta", associando: "enviando", dialogProdutoNaoEncontrado: "produtoNaoEncontrado", dialogEtiquetaNaoEncontrada: "etiquetaNaoSincronizada", dialogErroGenerico: "erroGenerico", dialogErroSessao: "erroSessao", falhaRede: "offline", limparProduto: "semProduto" },
    eslAssociacaoDigitada: { leitorEtiqueta: "lendoEtiqueta", associando: "enviando", enviado: "sucesso", limparOuVoltar: "semProduto" },
    eslAssociacaoFamiliaDigitada: { leitorEtiqueta: "lendoEtiqueta", associando: "enviando", enviado: "sucesso", limparOuVoltar: "conteudo" },
    eslProdutoOuFamilia: { semScanMode: "conteudo", modoCamera: "leitorEslProduto:conteudo", modoBusca: "eslBuscaProduto:conteudo" },
    leitorEslFamilia: { familiaCancelada: "escolherFamilia", snackbarErroBusca: "erroFamilias", dialogErroSessao: "erroEnvio | A mensagem diz que a sessão de processo expirou e pede para ler de novo." },
    eslProdutosFamilia: { semFamilia: "vazio" },
    eslRevisao: { dialogConfirmar: "confirmar", sucesso: "esl:desassociacaoFinalizada", dialogErro: "erro" },
    eslExplorador: { semErros: "conteudo", itemErro: "comErros", contadorAssociacao: "conteudo", contadorDesassociacao: "desassociacao" },
    leitorEslDesassociar: { snackbarNovaEtiqueta: "comEtiquetas", desassociacaoConcluida: "eslRevisao:conteudo" },
    leitorEslMulti: { snackbarTemplateFalhou: "templateFalhou" },
    pratosPrincipal: { leitorEtiqueta: "lendoEtiqueta", associando: "enviando", dialogPratoNaoEncontrado: "pratoNaoEncontrado", dialogEtiquetaNaoEncontrada: "etiquetaNaoSincronizada", dialogErroGenerico: "erroGenerico", enterSemEtiqueta: "etiquetaVazia", limparPrato: "conteudo" },
    consulta: { leitorCodigo: "conteudo", carregando: "consultando", produtoEncontrado: "consultaDetalhe:conteudo", dialogProdutoNaoEncontrado: "naoEncontrado" },
    consultaDetalhe: { dialogLocalizarSucesso: "localizarSucesso", dialogLocalizarErro: "localizarErro", dialogSemConexao: "offline" },
    comunicados: { retornoDetalhe: "removidoAposAcao", assistenteImpressao: "conteudo | O assistente de impressão foi juntado à lista (R5)." },
    assistenteComunicados: { abrirDetalhe: "comunicadoDetalhe:conteudo" },
    comunicadoDetalhe: { dialogSelecionarImpressora: "selecionarImpressora" },
    fitaVisualizar: { dialogSelecaoImpressora: "semImpressora | A escolha da impressora abre Conexões de impressora." },
    rebaixaBusca: { leitorEan: "conteudo" },
    positivacao: { recarregandoAposPositivar: "recarregando", toastErro: "erro" },
    positivacaoGrade: { abaPendentes: "conteudo", abaPositivados: "positivados", carregandoMiniaturas: "carregando", cliquePendenteSemPermissao: "semPermissaoPositivar", cliquePendenteComPermissao: "camera:conteudo", toastSemPermissaoCamera: "semPermissaoCamera", cliquePositivado: "positivacaoImagem:conteudo" },
    positivacaoImagem: { toastSemPermissaoCamera: "semPermissaoCamera", toastErro: "erro" },
    camera: { miniaturaCarregada: "conteudo", toastFalhaConfiguracao: "falhaCamera", fotoCapturada: "cameraConfirmacao:conteudo" },
    impressoras: { impressoraConectada: "conteudo", semImpressoraSalva: "semImpressora", desconectada: "falha | A impressora salva aparece desconectada com Conectar.", carregando: "buscando", semPermissaoBluetooth: "semPermissao", bluetoothDesligado: "btDesligado", erroConexao: "falha" },
    buscarImpressoras: { verificandoBluetooth: "buscando", procurando: "buscando", vazio: "semImpressora", naoEhImpressora: "falha | O aparelho que não é impressora mostra o aviso de falha.", bluetoothRecusado: "btDesligado", conectado: "conteudo" },
    impressoraManual: { conteudo: "manual", erroApelido: "manualErro", erroMac: "manualErro", conectando: "buscando", erroConexao: "falha" },
    historico: { abaAvulsos: "historicoAvulsos:conteudo" },
    historicoLotes: { abrirLote: "loteEtiquetas:historico" },
    historicoAvulsos: { abrirLote: "loteEtiquetas:historico" },
    facing: { leitorCodigo: "conteudo" },
    assistenteInicio: { imprimirComShelf: "assistenteImprimirGondola:conteudo" },
    auditoria: { carregando: "conteudo | Carregando as auditorias: o card mostra o indicador no lugar do botão." },
    auditoriaTermica: { carregando: "conteudo | Carregando as auditorias: o card mostra o indicador no lugar do botão." },
    eslHistorico: { itemComErros: "soErros", itemSemErros: "conteudo", dialogErro: "erro", snackbarReassociar: "reassociando" },
    eslAssociarErros: { dialogDetalhes: "conteudo | Os detalhes do erro abrem no próprio item (expandir)." },
    pratosErros: { dialogDetalhes: "conteudo | Os detalhes do erro abrem no próprio item (expandir)." },
    eslDashboard: { dialogErro: "erro" },
    eslBuscaProduto: { produtoEscolhido: "sucesso", snackbarSucesso: "sucesso" },
    eslBuscaFamilia: { familiaEscolhida: "sucesso", produtoEscolhido: "sucesso", snackbarErroFamilias: "erroFamilias", snackbarSucesso: "sucesso" },
    buscaProduto: { semConexaoLeitor: "offline", tituloEtiqueta: "conteudo", semLeitor: "conteudo", comLeitor: "conteudo" },
    leitorEslProduto: { produtoSelecionado: "produtoLido", snackbarProdutoNaoEncontrado: "produtoNaoEncontrado", snackbarErroBusca: "erroEnvio", enviadoFila: "enviado", dialogErroSessao: "erroSessao", finalizar: "esl:conteudo" },
    leitorEslReassociar: { enviadoFila: "sucesso", dialogErroSessao: "erroSessao", finalizar: "esl:conteudo" },
    leitorEslReassociarFamilia: { enviadoFila: "sucesso", dialogErroSessao: "erroSessao", finalizar: "esl:conteudo" },
  };
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Regras por categoria para o que não tem destino escolhido à mão: [padrão, tipo, candidatos no v2 novo, nota]
  const RULES = [
    [/sessao|token/i, "equivalente", ["erroSessao", "sessaoExpirada"], ""],
    [/semconexao|offline|falharede/i, "equivalente", ["offline", "semConexao"], ""],
    [/sempermiss/i, "equivalente", ["semPermissao", "semPermissaoCamera", "semPermissaoPositivar"], ""],
    [/semimpressora|impressoradesconectada/i, "equivalente", ["semImpressora", "impressoraDesconectada", "semImpressoraDownload"], ""],
    [/naoencontrad|inativo|bloquead/i, "equivalente", ["naoEncontrado", "produtoNaoEncontrado", "pratoNaoEncontrado", "semResultado", "erroProduto", "vazio"], ""],
    [/^(toast|snack)/i, "mensagem", ["erro", "sucesso", "conteudo"], "Aviso curto (snackbar) mostrado sobre o conteúdo."],
    [/erro|falha/i, "equivalente", ["erro", "erroRede", "erroEnvio", "erroGenerico", "falha", "erroProduto", "erroCarregamento", "toastErro", "erroSalvar", "erroPdf"], ""],
    [/carregando|buscando|consultando|associando|enviando|verificando|gerando/i, "equivalente", ["carregando", "buscando", "consultando", "enviando", "buscandoProduto", "carregandoCampos", "carregandoDinamicas", "gerandoPdf"], ""],
    [/vazio|semresultado|nenhum/i, "equivalente", ["vazio", "semResultado", "vazioPendentes", "nenhumFiltro", "semLotes"], ""],
    [/enviadofila|enviado|sucesso|salvo|impresso|conclu|finalizad/i, "equivalente", ["enviado", "sucesso", "salvo", "impressoSucesso", "sucessoImpressao", "concluida", "desassociacaoFinalizada"], ""],
    [/dialogconfirmar|^confirmar$/i, "equivalente", ["confirmar", "dialogConcluir"], ""],
    [/teclado/i, "variação", ["tecladoAberto", "conteudo"], "O teclado aberto não muda o desenho: o conteúdo rola acima dele."],
    [/^(digitando|resultados|autoselecao)$/i, "equivalente", ["sucesso", "conteudo"], "A busca mostra os resultados no próprio conteúdo."],
    [/^(abrir|clique|navegacao|origem|voltar|fechar|acao|limpar|finalizar|retorno|leitor|leitura|selecionar)/i, "navegação", ["conteudo"], "Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente."],
    [/^menu|^aba|^chrome|^tag|^item|^contador|^campo|^sem|^com|^todos|^umitem|^loja|^nome|^logo|^varias|^subtitulo|^acoes|^ordem|^status|^ignora|^multiplos|^selecionad|^formato|^dinamica|^botao|^produtoselecionado|^lista|^filtrad|^preco|^home|^abas|^imprimirvisivel|^obs|^desbloqueio|^modo/i, "variação", ["conteudo"], "Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo."],
  ];
  const resolveTarget = (spec, base) => {
    const [t, nota] = String(spec).split(" | ");
    const [a, b] = t.includes(":") ? t.split(":") : [base, t];
    return { tela: a, estado: b, nota: nota || "" };
  };
  function resolve(v2aScreen, state) {
    const id = v2aScreen.id, sc = SCREEN[id];
    if (sc && sc.removida) return { tipo: "removida", nota: sc.removida };
    const base = typeof sc === "string" ? sc : id;
    const nov = (window.REG.novo || []).find((x) => x.id === base);
    if (!nov) return { tipo: "sem destino", nota: "Tela " + base + " não existe no v2 novo." };
    const ov = OV[id] && OV[id][state];
    if (ov) { const r = resolveTarget(ov, base); return { tipo: r.tela !== base || r.estado !== state ? (/navegação/.test(r.nota) ? "navegação" : "equivalente") : "igual", ...r }; }
    if ((nov.states || ["conteudo"]).includes(state)) return { tipo: base === id ? "igual" : "equivalente", tela: base, estado: state, nota: "" };
    for (const [re, tipo, cands, nota] of RULES) {
      if (!re.test(state)) continue;
      const hit = cands.find((c) => (nov.states || ["conteudo"]).includes(c));
      if (hit) return { tipo, tela: base, estado: hit, nota, fonte: "regra" };
    }
    return { tipo: "sem destino", tela: base, nota: "Estado sem equivalente definido." };
  }
  window.CORRESP = { resolve, SCREEN, OV };
})();
