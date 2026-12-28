# Correspondência v2 atual → v2 novo

Gerado por `tools/correspondencia.sh` a partir de `js/correspondencia.js`; não edite à mão. A conferência automática (`tools/check.sh`, campo `corresp`) garante que todo estado do v2 atual aponta para uma tela e um estado que existem no v2 novo, ou para uma remoção registrada.

**Totais:** 185 telas do v2 atual (158 com equivalente no v2 novo, 27 removidas por decisão registrada) e 1035 estados: 536 igual, 346 equivalente, 25 navegação, 75 variação, 52 removida, 1 mensagem. O v2 novo tem 145 telas.

**Tipos:** *igual* (mesmo estado) · *equivalente* (outro nome ou outra tela) · *navegação* (não é estado visual: é a ação que a tela faz, e o v2 novo faz a mesma ação) · *variação* (mesmo desenho com outros dados ou permissões) · *mensagem* (aviso curto sobre o conteúdo) · *removida* (decisão registrada, com o motivo).

## Acesso

### Login (`login`) → Login (`login`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`login:conteudo`) | igual |  |
| Login ADFS (WebView) (`modoAdfs`) | Login da empresa (ADFS) (`login:adfs`) | equivalente |  |
| ADFS carregando (`adfsCarregando`) | ADFS carregando (`login:adfsCarregando`) | igual |  |
| Token ADFS inválido (`dialogTokenAdfsInvalido`) | Token ADFS inválido (`login:adfsErro`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`login:carregando`) | igual |  |
| Senha inválida (`erroSenha`) | Erro (`login:erro`) | equivalente |  |
| Usuário incorreto (`erroUsuario`) | Erro (`login:erro`) | equivalente |  |
| Credenciais inválidas (`erroUsuarioSenha`) | Erro (`login:erro`) | equivalente |  |
| Sem permissão MN-APP-ATIVIDADES (`semPermissaoApp`) | Sem permissão (`login:semPermissao`) | equivalente |  |
| Problemas ao acessar? (`dialogSugerirTrocaAmbiente`) | Problemas ao acessar? · Conteúdo (`problemasAcesso:conteudo`) | equivalente |  |
| Diálogo de ambiente (`dialogAmbiente`) | Ambiente de acesso · Conteúdo (`ambiente:conteudo`) | equivalente |  |
| Token expirado (`toastTokenExpirado`) | Sessão expirada (`login:sessaoExpirada`) | equivalente |  |
| Teclado aberto (`tecladoAberto`) | Conteúdo (`login:conteudo`) | equivalente | Em telas pequenas o formulário rola acima do teclado. |
| Atualização baixada (`snackbarAtualizacao`) | Atualização baixada (`login:atualizacao`) | equivalente |  |
| Whitelist SaaS → ADFS (`saasRedirecionaAdfs`) | Login da empresa (ADFS) (`login:adfs`) | equivalente | O login SaaS com e-mail da lista ADFS troca para o modo ADFS. |
| Escolher bandeira (`escolherBandeira`) | Escolha de loja · Conteúdo (`loja:conteudo`) | equivalente |  |

### Ambiente de acesso (`ambiente`) → Ambiente de acesso (`ambiente`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`ambiente:conteudo`) | igual |  |
| Confirmar desabilitado (`botaoDesabilitado`) | Vazio (`ambiente:vazio`) | equivalente |  |
| Ambiente inválido (`erroAmbienteInvalido`) | Erro (`ambiente:erro`) | equivalente |  |
| Ambiente válido (`ambienteValido`) | Login · Conteúdo (`login:conteudo`) | navegação | navegação: confirma e volta ao login. |

### Onboarding (`onboarding`) → Onboarding (`onboarding`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`onboarding:conteudo`) | igual |  |
| Só termos (`somenteTermos`) | Só termos (`onboarding:somenteTermos`) | igual |  |
| Onboarding já concluído (`jaConcluido`) | Onboarding já concluído (`onboarding:jaConcluido`) | igual |  |
| Termos não aceitos (`termosNaoAceitos`) | Termos não aceitos (`onboarding:termosNaoAceitos`) | igual |  |
| Termos aceitos (`termosAceitos`) | Termos aceitos (`onboarding:termosAceitos`) | igual |  |

### Tire uma foto e atualize preços (`onboardingPasso1`) → Tire uma foto e atualize preços (`onboardingPasso1`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`onboardingPasso1:conteudo`) | igual |  |

### Imprima cartazes em segundos (`onboardingPasso2`) → Onboarding · Imprima cartazes em segundos (`onboardingPasso2`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`onboardingPasso2:conteudo`) | igual |  |

### Garanta preços corretos no PDV (`onboardingPasso3`) → Onboarding · Garanta preços corretos no PDV (`onboardingPasso3`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`onboardingPasso3:conteudo`) | igual |  |

### Termos e condições de uso (`onboardingTermos`) → Termos e condições de uso (`onboardingTermos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Termos não aceitos (`termosNaoAceitos`) | Conteúdo (`onboardingTermos:conteudo`) | equivalente |  |
| Termos aceitos (`termosAceitos`) | Aceite marcado (`onboardingTermos:checkboxMarcada`) | equivalente |  |
| Conteúdo (`conteudo`) | Conteúdo (`onboardingTermos:conteudo`) | igual |  |
| Aceite marcado (`checkboxMarcada`) | Aceite marcado (`onboardingTermos:checkboxMarcada`) | igual |  |

### Selecione a loja (`loja`) → Escolha de loja (`loja`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loja:conteudo`) | igual |  |
| Filtro por nome (`filtrado`) | Conteúdo (`loja:conteudo`) | equivalente | A busca filtra a lista no próprio conteúdo. |
| Filtro sem resultado (`filtroSemResultado`) | Vazio (`loja:vazio`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`loja:carregando`) | igual |  |
| Loja escolhida (`lojaSelecionada`) | Atividades · Conteúdo (`atividades:conteudo`) | navegação | navegação. |

### Abertura (`splash`) → Abertura (`splash`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`splash:conteudo`) | igual |  |
| Sessão ativa (`sessaoAtiva`) | Atividades · Conteúdo (`atividades:conteudo`) | equivalente |  |
| Termos de uso pendentes (`termosPendentes`) | Termos e condições de uso · Só termos (`onboardingTermos:somenteTermos`) | equivalente |  |
| Onboarding não concluído (`onboarding`) | Onboarding · Conteúdo (`onboarding:conteudo`) | equivalente |  |
| Sem sessão / falha (`semSessao`) | Login · Conteúdo (`login:conteudo`) | equivalente |  |

### Problemas ao acessar? (`problemasAcesso`) → Problemas ao acessar? (`problemasAcesso`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`problemasAcesso:conteudo`) | igual |  |

### Escolha de ambiente (activity) (`ambienteAntigo`) → Ambiente de acesso (`ambiente`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`ambiente:conteudo`) | equivalente |  |
| Confirmar desabilitado (`botaoDesabilitado`) | Vazio (`ambiente:vazio`) | equivalente |  |
| Código inválido (`erroCodigoInvalido`) | Erro (`ambiente:erro`) | equivalente |  |

### Selecione a bandeira (`bandeira`) → Escolha de loja (`loja`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loja:conteudo`) | equivalente |  |
| Erro ao continuar login (`toastErroLogin`) | Erro (`loja:erro`) | equivalente |  |
| Sem permissão MN-APP-ATIVIDADES (`semPermissaoApp`) | Login · Sem permissão (`login:semPermissao`) | equivalente |  |
| Erro do ViewModel (`dialogErro`) | Erro (`loja:erro`) | equivalente |  |
| Login concluído (`logado`) | Atividades · Conteúdo (`atividades:conteudo`) | navegação | navegação. |


## Início

### Atividades (`atividades`) → Atividades (`atividades`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividades:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`atividades:vazio`) | igual |  |
| concluidasVazio (`concluidasVazio`) | Atividades · todas · Sem concluídas (`atividadesLista:vazioConcluidas`) | equivalente |  |

### Cartazes (`cartazes`) → Cartazes (`cartazes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Abre direto nas abas (`abasDiretas`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Conteúdo (`conteudo`) | Conteúdo (`cartazes:conteudo`) | igual |  |
| Home com cards (`homeComAuditoria`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem MN-APP-CARTAZ_AVULSO (`semPermissaoAvulsos`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem AC-APP-PERMITE-IMPRESSAO-CARTAZ_LOTE (`semPermissaoLotes`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem MN-APP-AUDITORIA-CARTAZ (`semPermissaoAuditoria`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Contadores carregados (`contadores`) | Conteúdo (`cartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Novo cartaz por busca manual (`buscaManualPriorizada`) | Novo cartaz (ler ou buscar) · Conteúdo (`buscaCartaz:conteudo`) | equivalente | Com PRIORIZA_BUSCA_MANUAL_SHELF, Novo cartaz abre já na busca por texto. |
| Novo cartaz por câmera (`leituraCodigoBarras`) | Conteúdo (`cartazes:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |
| Destinos (`navegacao`) | Conteúdo (`cartazes:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Etiquetas (`etiquetas`) → Etiquetas (`etiquetas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetas:conteudo`) | igual |  |
| Abre direto nas etiquetas impressas (`abrirDiretoImpressas`) | Etiquetas (abas Avulsas/Lotes) · Conteúdo (`etiquetasAbas:conteudo`) | equivalente |  |
| Sem avulsas (`semAvulsas`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem lotes (`semLotes`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Não há auditorias (`semAuditoria`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem bluetooth (`semImpressoraPortatil`) | Sem impressora (`etiquetas:semImpressora`) | equivalente |  |
| Sem etiqueta térmica (`semEtiquetaTermica`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem auditoria térmica (`semAuditoriaTermica`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem nenhum card térmico (`semCardsTermicos`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Contadores carregados (`contadores`) | Conteúdo (`etiquetas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Destinos (`navegacao`) | Conteúdo (`etiquetas:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Etiquetas eletrônicas (`esl`) → Etiquetas eletrônicas (`esl`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`esl:conteudo`) | igual |  |
| Acesso pelo menu (permissões) (`menuPermissao`) | Conteúdo (`esl:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Com pendências (`comPendencias`) | Conteúdo (`esl:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem pendências (`semPendencias`) | Sem pendências (`esl:semPendencias`) | igual |  |
| Multiassociação habilitada (`multiAssociacao`) | Conteúdo (`esl:conteudo`) | equivalente | O card de multiassociação aparece quando o parâmetro PERMITEMULTIASSOCICAOSHELF está ligado (sem ele: semMultiAssociacao). |
| Multiassociação desligada (`semMultiAssociacao`) | Multiassociação desligada (`esl:semMultiAssociacao`) | igual |  |
| Snackbar desassociação finalizada (`snackbarDesassociacao`) | Desassociação finalizada (`esl:desassociacaoFinalizada`) | equivalente |  |

### Mais (outras opções) (`mais`) → Mais opções (`mais`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`mais:conteudo`) | igual |  |
| Apenas um item (`umItem`) | Conteúdo (`mais:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Clique em item (`cliqueItem`) | Conteúdo (`mais:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Perfil (`perfil`) → Perfil (`perfil`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`perfil:conteudo`) | igual |  |
| Sem usuário em memória (`semUsuario`) | Conteúdo (`perfil:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Logo do cliente (`logoCliente`) | Conteúdo (`perfil:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Loja única (`lojaUnica`) | Conteúdo (`perfil:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Nome da loja (`nomeLoja`) | Conteúdo (`perfil:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Usuário com várias bandeiras (`variasBandeiras`) | Conteúdo (`perfil:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Trocar loja (`dialogTrocarLoja`) | Escolha de loja · Conteúdo (`loja:conteudo`) | equivalente |  |
| Sair (`logout`) | Login · Conteúdo (`login:conteudo`) | navegação | navegação: sai e volta ao login. |

### Início (barra inferior) (`menu`) → Atividades (`atividades`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividades:conteudo`) | equivalente |  |
| Sem abas (`semAbas`) | Mais opções · Conteúdo (`mais:conteudo`) | equivalente | Sem nenhuma permissão de aba, o usuário só vê Mais e Perfil. |
| Bottom sheet Mais (`sheetMais`) | Mais opções · Conteúdo (`mais:conteudo`) | equivalente |  |
| Subtítulo da loja (`subtituloLoja`) | Conteúdo (`atividades:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Loja única (`lojaUnica`) | Conteúdo (`atividades:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Selecionar loja pós-login (`dialogSelecionarLoja`) | Escolha de loja · Conteúdo (`loja:conteudo`) | equivalente |  |
| Ações da toolbar por fragmento (`acoesTopbar`) | Conteúdo (`atividades:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Abas desativadas no código (`abasComentadas`) | Conteúdo (`atividades:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Ordem e transbordo para o Mais (`ordemEOverflow`) | Conteúdo (`atividades:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Aba Cartazes (`abaCartazes`) | Cartazes · Conteúdo (`cartazes:conteudo`) | equivalente |  |
| Aba Fitas (`abaFitas`) | Fitas · Conteúdo (`fitas:conteudo`) | equivalente |  |
| Aba Etiquetas (`abaEtiquetas`) | Etiquetas · Conteúdo (`etiquetas:conteudo`) | equivalente |  |
| Aba Etiq. Eletrônicas (`abaEtiquetasEletronicas`) | Etiquetas eletrônicas · Conteúdo (`esl:conteudo`) | equivalente |  |
| Aba Histórico (`abaHistorico`) | Histórico · Conteúdo (`historico:conteudo`) | equivalente |  |
| Aba Pratos (`abaPratos`) | Pratos (associar) · Conteúdo (`pratos:conteudo`) | equivalente |  |
| Aba Rebaixas (`abaRebaixas`) | Rebaixas · Conteúdo (`rebaixas:conteudo`) | equivalente |  |
| Aba Comunicados (`abaComunicados`) | Comunicados · Conteúdo (`comunicados:conteudo`) | equivalente |  |
| Aba Facing (`abaFacing`) | Facing · Conteúdo (`facing:conteudo`) | equivalente |  |
| Aba Produtos (`abaProdutos`) | Consulta de produto · Conteúdo (`consulta:conteudo`) | equivalente |  |
| Aba Ajuda (`abaAjuda`) | Central de ajuda · Conteúdo (`ajuda:conteudo`) | equivalente |  |

### Mais (grade paginada, antigo) (`maisGrade`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. A grade paginada virou a folha Mais. Origem: `v2: v2/pricefy/ui/components/moreOptions/MoreOptionsBottomSheet.kt:16`.

### Atividades · lista (Pendentes/Concluídas) (`atividadesLista`) → Atividades · todas (`atividadesLista`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividadesLista:conteudo`) | igual |  |
| Aba Concluídas (`concluidas`) | Aba Concluídas (`atividadesLista:concluidas`) | igual |  |
| Carregando (`carregando`) | Carregando (`atividadesLista:carregando`) | igual |  |
| Sem pendentes (`vazioPendentes`) | Sem pendentes (`atividadesLista:vazioPendentes`) | igual |  |
| Sem concluídas (`vazioConcluidas`) | Sem concluídas (`atividadesLista:vazioConcluidas`) | igual |  |
| Erro (`erro`) | Erro (`atividadesLista:erro`) | igual |  |
| Status do card (`statusCard`) | Conteúdo (`atividadesLista:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Clique no card (`cliqueCard`) | Conteúdo (`atividadesLista:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Detalhes (lote de cartaz/etiqueta) (`atividadeLote`) → Atividade · lote para imprimir (`atividadeLote`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividadeLote:conteudo`) | igual |  |
| Iniciada (`emAndamento`) | Iniciada (`atividadeLote:emAndamento`) | igual |  |
| Concluída (`concluida`) | Concluída (`atividadeLote:concluida`) | igual |  |
| Lote de etiqueta (`loteEtiqueta`) | Lote de etiqueta (`atividadeLote:loteEtiqueta`) | igual |  |
| Sem lotes (`semLotes`) | Sem lotes (`atividadeLote:semLotes`) | igual |  |
| Toast sem loja (`toastSemLoja`) | Loja indisponível (`atividadeLote:semLoja`) | equivalente |  |
| Toast sem lote (`toastSemLote`) | Sem lotes (`atividadeLote:semLotes`) | equivalente |  |
| Progresso atualizado (`progressoAtualizado`) | Iniciada (`atividadeLote:emAndamento`) | equivalente |  |
| Voltou do cartaz (finalizar) (`fluxoFinalizado`) | Atividade concluída! · Conteúdo (`atividadeConcluida:conteudo`) | equivalente |  |

### Detalhes (comunicado) (`atividadeComunicado`) → Atividade · comunicado (`atividadeComunicado`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividadeComunicado:conteudo`) | igual |  |
| Comunicado carregando (`carregandoComunicados`) | Comunicado carregando (`atividadeComunicado:carregandoComunicados`) | igual |  |
| Concluída (`concluida`) | Concluída (`atividadeComunicado:concluida`) | igual |  |
| Toasts (`toasts`) | Erro (`atividadeComunicado:erro`) | equivalente |  |
| Abrir comunicado (`abrirComunicado`) | Detalhe do comunicado · Conteúdo (`comunicadoDetalhe:conteudo`) | equivalente |  |

### Remover sinalizações (`atividadeRemocao`) → Atividade · remover sinalizações (`atividadeRemocao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividadeRemocao:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`atividadeRemocao:carregando`) | igual |  |
| Remoção de etiqueta (`etiqueta`) | Remoção de etiqueta (`atividadeRemocao:etiqueta`) | igual |  |
| Itens marcados (`itemMarcado`) | Itens marcados (`atividadeRemocao:itemMarcado`) | igual |  |
| Todos marcados (`todosMarcados`) | Todos marcados (`atividadeRemocao:todosMarcados`) | igual |  |
| Vazio (`vazio`) | Vazio (`atividadeRemocao:vazio`) | igual |  |
| Erro (`erroToast`) | Erro (`atividadeRemocao:erro`) | equivalente |  |
| Finalizado com tudo marcado (`finalizadoCompleto`) | Atividade concluída! · Conteúdo (`atividadeConcluida:conteudo`) | equivalente |  |
| Progresso salvo (parcial) (`progressoSalvo`) | Itens marcados (`atividadeRemocao:itemMarcado`) | equivalente |  |

### Atividade concluída! (`atividadeConcluida`) → Atividade concluída! (`atividadeConcluida`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`atividadeConcluida:conteudo`) | igual |  |
| Com lembrete (`comLembrete`) | Com lembrete (`atividadeConcluida:comLembrete`) | igual |  |
| Sem dados da atividade (`semModelo`) | Sem dados da atividade (`atividadeConcluida:semModelo`) | igual |  |

### Menu lateral (DashboardActivity legada) (`menuLegado`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. O menu lateral legado foi substituído pela barra inferior (MenuActivity) e pela folha Mais. Origem: `v2: br/com/pricefy/view/menus/dashboard/DashboardActivity.java:312`.

### Vencimentos (`vencimentos`) → Vencimentos (`vencimentos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`vencimentos:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`vencimentos:carregando`) | igual |  |
| Aba Hoje (`abaHoje`) | Aba Hoje (`vencimentos:abaHoje`) | igual |  |
| Aba Amanhã (`abaAmanha`) | Aba Amanhã (`vencimentos:abaAmanha`) | igual |  |
| Tipo sem itens (`cardDesabilitado`) | Tipo sem itens (`vencimentos:cardDesabilitado`) | igual |  |
| Sem permissão de etiqueta (`semPermissaoEtiqueta`) | Sem permissão de etiqueta (`vencimentos:semPermissaoEtiqueta`) | igual |  |
| Sem permissão de cartaz (`semPermissaoCartaz`) | Sem permissão de cartaz (`vencimentos:semPermissaoCartaz`) | igual |  |
| Sem permissão de comunicados (`semPermissaoComunicado`) | Sem permissão de comunicados (`vencimentos:semPermissaoComunicado`) | igual |  |
| Erro em um tipo (`erroCarregamento`) | Erro em um tipo (`vencimentos:erroCarregamento`) | igual |  |
| Baixando PDF (`baixandoRelatorio`) | Baixando PDF (`vencimentos:baixandoRelatorio`) | igual |  |
| Erro ao salvar PDF (`toastErroPdf`) | Erro ao salvar PDF (`vencimentos:erroPdf`) | equivalente |  |

### Nenhuma atividade pendente (fragment avulso) (`atividadesVazioFrag`) → Atividades · todas (`atividadesLista`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Sem pendentes (`atividadesLista:vazioPendentes`) | equivalente |  |


## Cartazes

### Cartazes · Avulsos (`cartazesAvulsos`) → Cartazes avulsos (`cartazesAvulsos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazesAvulsos:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`cartazesAvulsos:vazio`) | igual |  |
| Baixando dinâmicas de cartaz (`carregandoDinamicas`) | Carregando (`cartazesAvulsos:carregando`) | equivalente |  |
| Falha nas dinâmicas (`erroDinamicas`) | Erro (`cartazesAvulsos:erro`) | equivalente |  |
| Novo cartaz por busca manual (`buscaManualPriorizada`) | Novo cartaz (ler ou buscar) · Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Novo cartaz por câmera (`leituraCodigoBarras`) | Novo cartaz (ler ou buscar) · Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Excluir cartaz (swipe) (`excluirCartaz`) | Conteúdo (`cartazesAvulsos:conteudo`) | equivalente | Excluir pela seleção múltipla (toque longo) com Desfazer. |
| Abrir cartaz (`abrirCartaz`) | Editor de cartaz (5 abas) · Conteúdo (`cartazEditor:conteudo`) | equivalente |  |

### Cartazes · Lotes (`cartazesLotes`) → Lotes de cartazes (`cartazesLotes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazesLotes:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`cartazesLotes:vazio`) | igual |  |
| Carregando (`carregando`) | Carregando (`cartazesLotes:carregando`) | igual |  |
| Erro (`erro`) | Erro (`cartazesLotes:erro`) | igual |  |
| Abrir lote (`abrirLote`) | Lote de cartazes · Conteúdo (`loteCartazes:conteudo`) | equivalente |  |

### Leitor de código (cartaz) (`leitorCartaz`) → Novo cartaz (ler ou buscar) (`buscaCartaz`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Sem botão de busca (`semBuscaManual`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`buscaCartaz:carregando`) | igual |  |
| Produto não encontrado (`dialogProdutoNaoEncontrado`) | Vazio (`buscaCartaz:vazio`) | equivalente |  |
| Produto inativo (`dialogProdutoInativo`) | Vazio (`buscaCartaz:vazio`) | equivalente |  |
| Produto bloqueado p/ cartaz (`dialogProdutoBloqueado`) | Vazio (`buscaCartaz:vazio`) | equivalente |  |
| Erro (`erro`) | Sem internet (`buscaCartaz:offline`) | equivalente |  |
| Cartaz salvo (continuar lendo) (`snackCartazSalvo`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |
| Voltou do cartaz (finalizar) (`fluxoFinalizado`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |

### Novo cartaz (editor) (`cartazEditor`) → Editor de cartaz (5 abas) (`cartazEditor`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazEditor:conteudo`) | igual |  |
| Produto sem GTIN (`semGtin`) | Produto sem GTIN (`cartazEditor:semGtin`) | igual |  |
| Teclado aberto (`tecladoAberto`) | Teclado aberto (`cartazEditor:tecladoAberto`) | igual |  |
| Teclado fechado (após ter aberto) (`tecladoFechado`) | Conteúdo (`cartazEditor:conteudo`) | equivalente |  |
| Carregando campos (`carregandoCampos`) | Carregando campos (`cartazEditor:carregandoCampos`) | igual |  |
| Erro na geração (`dialogErroModelo`) | Erro na geração (`cartazEditor:dialogErroModelo`) | igual |  |
| Aberta pela auditoria (`modoAuditoria`) | Aberta pela auditoria (`cartazEditor:modoAuditoria`) | igual |  |
| Editando cartaz salvo (`edicaoCartazExistente`) | Editando cartaz salvo (`cartazEditor:edicaoCartazExistente`) | igual |  |
| App reaberto (rascunho) (`memoriaPerdida`) | App reaberto (rascunho) (`cartazEditor:memoriaPerdida`) | igual |  |

### Novo Cartaz (busca antiga) (`buscaCartazAntiga`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/SearchPosterSeparateActivity.java:56`.

### Descrição do Produto (abas antigas) (`cartazAbasAntigo`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterSeparateTabsActivity.java:28`.

### Cartaz antigo · promoção (`cartazAntigoPromocao`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterSeparatePromotionFragment.java:35`.

### Cartaz antigo · formato (`cartazAntigoFormato`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterSeparateFormatFragment.java:27`.

### Cartaz antigo · tema (`cartazAntigoTema`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterSeparateThemeFragment.java:27`.

### Cartaz antigo · salvar (`cartazAntigoSalvar`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterSeparateSaveFragment.java:40`.

### Imprimir cartaz avulso (antiga) (`imprimirCartazAntigo`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PrintPosterSeparateActivity.java:42`.

### Detalhes da Dinâmica (`dinamicaLista`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/DynamicListActivity.java:20`.

### Lista de dinâmicas (info) (`dinamicaInfoLista`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/DynamicInfoListActivity.java:11`.

### Detalhes do Produto (`produtoDescricaoLista`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/ProductDescriptionListActivity.java:14`.

### Pré-visualização de cartaz (antiga) (`cartazPreviewAntigo`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/posterSeparate/PosterPreviewActivity.java:31-256`.

### Escolha o formato (diálogo) (`dialogFormatoCartaz`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/dialog/PosterFormatSelectDialog.java:18`.

### Escolha o tema (diálogo) (`dialogTemaCartaz`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/dialog/PosterThemeSelectDialog.java:18`.

### Editar em lote (`loteEditar`) → Editar em lote (`loteEditar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteEditar:conteudo`) | igual |  |
| Edição concluída (`retornoSucesso`) | Edição concluída (`loteEditar:retornoSucesso`) | igual |  |

### Editar em lote · formato (`loteEditarFormato`) → Editar em lote · formato (`loteEditarFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteEditarFormato:conteudo`) | igual |  |
| Formato selecionado (`itemSelecionado`) | Formato selecionado (`loteEditarFormato:itemSelecionado`) | igual |  |
| Salvar habilitado (`salvarHabilitado`) | Salvar habilitado (`loteEditarFormato:salvarHabilitado`) | igual |  |
| Salvando (`salvando`) | Salvando (`loteEditarFormato:salvando`) | igual |  |
| Erro do ViewModel (`dialogErro`) | Erro do ViewModel (`loteEditarFormato:dialogErro`) | igual |  |

### Editar em lote · fundo (`loteEditarFundo`) → Editar em lote · fundo (`loteEditarFundo`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteEditarFundo:conteudo`) | igual |  |
| Formato selecionado (`itemSelecionado`) | Formato selecionado (`loteEditarFundo:itemSelecionado`) | igual |  |
| Salvar habilitado (`salvarHabilitado`) | Salvar habilitado (`loteEditarFundo:salvarHabilitado`) | igual |  |
| Salvando (`salvando`) | Salvando (`loteEditarFundo:salvando`) | igual |  |
| Erro do ViewModel (`dialogErro`) | Erro do ViewModel (`loteEditarFundo:dialogErro`) | igual |  |

### Filtros (`filtros`) → Filtros do lote (`filtros`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`filtros:conteudo`) | igual |  |
| Nenhum filtro (`nenhumFiltro`) | Nenhum filtro (`filtros:nenhumFiltro`) | igual |  |
| Filtros selecionados (`filtrosSelecionados`) | Conteúdo (`filtros:conteudo`) | equivalente | Os filtros marcados aparecem como chips no topo. |
| Buscando na árvore (`buscaFiltro`) | Buscando na árvore (`filtros:buscaFiltro`) | igual |  |
| Elemento sem checkbox (`itemSemCheckbox`) | Conteúdo (`filtros:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem conexão do assistente (`semConexao`) | Sem conexão do assistente (`filtros:semConexao`) | igual |  |

### Cartazes (abas Avulsos/Lotes) (`cartazesAbas`) → Cartazes (abas Avulsos/Lotes) (`cartazesAbas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazesAbas:conteudo`) | igual |  |
| avulsos (`avulsos`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |
| lotes (`lotes`) | Lotes de cartazes · Conteúdo (`cartazesLotes:conteudo`) | equivalente |  |
| Ícone imprimir na topbar (`botaoImprimir`) | Imprimir via assistente (`cartazesAbas:imprimirComAssistente`) | equivalente |  |
| Sem abas (`semAbas`) | Sem abas (`cartazesAbas:semAbas`) | igual |  |
| Ação imprimir (`acaoImprimir`) | Imprimir sem assistente (`cartazesAbas:imprimirSemAssistente`) | equivalente |  |
| Imprimir via assistente (`imprimirComAssistente`) | Imprimir via assistente (`cartazesAbas:imprimirComAssistente`) | igual |  |
| Imprimir sem assistente (`imprimirSemAssistente`) | Imprimir sem assistente (`cartazesAbas:imprimirSemAssistente`) | igual |  |


## Cartazes (herdadas do v1)

### Busca de produto (cartaz) (`buscaCartaz`) → Novo cartaz (ler ou buscar) (`buscaCartaz`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`buscaCartaz:conteudo`) | igual |  |
| Texto digitado (`digitando`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Buscando (`buscando`) | Carregando (`buscaCartaz:carregando`) | equivalente |  |
| Resultados (`resultados`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |
| Busca vazia (`campoVazio`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente | O botão Buscar fica desabilitado com o campo vazio. |
| Seleção automática (`autoSelecao`) | Editor de cartaz (5 abas) · Conteúdo (`cartazEditor:conteudo`) | navegação | navegação: um resultado só abre direto. |
| Carregando dados do cartaz (`carregandoProduto`) | Carregando (`buscaCartaz:carregando`) | equivalente |  |
| Produto não encontrado (`dialogProdutoNaoEncontrado`) | Vazio (`buscaCartaz:vazio`) | equivalente |  |
| Produto inativo (`dialogProdutoInativo`) | Vazio (`buscaCartaz:vazio`) | equivalente | O aviso diz que o produto está inativo. |
| Produto bloqueado p/ cartaz (`dialogProdutoBloqueado`) | Vazio (`buscaCartaz:vazio`) | equivalente | O aviso diz que o produto está bloqueado. |
| Erro do ProductViewModel (`erroBusca`) | Sem internet (`buscaCartaz:offline`) | equivalente | Falha de rede na busca vira o aviso de sem conexão com Tentar de novo. |
| Voltou do cartaz (continuar) (`cartazSalvoContinuar`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |
| Voltou do cartaz (finalizar) (`fluxoFinalizado`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |
| Leitor pela câmera (`leitorCamera`) | Conteúdo (`buscaCartaz:conteudo`) | equivalente |  |

### Cartaz · Dinâmica (`cartazDinamica`) → Cartaz · 1 Dinâmica (`cartazDinamica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazDinamica:conteudo`) | igual |  |
| Card da dinâmica selecionada (`dinamicaSelecionada`) | Conteúdo (`cartazDinamica:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Card não selecionado (`dinamicaNaoSelecionada`) | Conteúdo (`cartazDinamica:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Dinâmica sem dados (só rótulo) (`dinamicaSemDadosIntegrados`) | Conteúdo (`cartazDinamica:conteudo`) | equivalente | A dinâmica sem dados integrados aparece desabilitada com o motivo. |
| Dinâmicas de telefonia filtradas (`semDinamicasTelefonia`) | Conteúdo (`cartazDinamica:conteudo`) | equivalente |  |
| Dinâmica exige dado integrado (`snackSemDadosIntegrados`) | Conteúdo (`cartazDinamica:conteudo`) | equivalente |  |
| Seleção avança (`selecionarAvanca`) | Cartaz · 2 Campos · Conteúdo (`cartazCampos:conteudo`) | equivalente |  |

### Cartaz · Campos (`cartazCampos`) → Cartaz · 2 Campos (`cartazCampos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazCampos:conteudo`) | igual |  |
| Todos os tipos de campo (`todosTipos`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Teclado aberto (`tecladoAberto`) | Conteúdo (`cartazCampos:conteudo`) | variação | O teclado aberto não muda o desenho: o conteúdo rola acima dele. |
| Campo TEXTO/TEXTAREA/BUSCAPRODUTO (`campoTexto`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo TextArea (`campoTextArea`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo NUMERICO/PERCENTUAL (`campoNumerico`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo MONETARIO/DECIMAL (`campoMonetario`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo DATA (`campoData`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo Lista (`campoLista`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo Decimal (`campoDecimal`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo Percentual (`campoPercentual`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo tipo CondicaoPagamento (inflação dinâmica) (`campoCondicaoPagamento`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Falha na condição de pagamento (`erroCondicaoPagamento`) | Erro (`cartazCampos:erro`) | equivalente |  |
| Campos não exibidos (`camposIgnorados`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo desabilitado (`campoSomenteLeitura`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo liberado por grupo de acesso (`desbloqueioPorGrupo`) | Conteúdo (`cartazCampos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Campo obrigatório sem erro (`campoObrigatorio`) | Erro (`cartazCampos:erro`) | equivalente |  |
| Campo inválido (`erroValidacao`) | Erro (`cartazCampos:erro`) | equivalente |  |
| PRÓXIMO desabilitado (`proximoDesabilitado`) | Erro (`cartazCampos:erro`) | equivalente |  |

### Cartaz · Formato (`cartazFormato`) → Cartaz · 3 Formato e fundo (`cartazFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazFormato:conteudo`) | igual |  |
| Aba Fundo (`fundo`) | Conteúdo (`cartazFormato:conteudo`) | equivalente | Formato e fundo ficam na mesma etapa. |
| Formato travado por parâmetro (`formatoTravado`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |
| Sem formatos/temas (`listaVazia`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |

### Cartaz · Fundo (`cartazFundo`) → Cartaz · 3 Formato e fundo (`cartazFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |
| Aba Fundo (`fundo`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |
| Formato travado por parâmetro (`formatoTravado`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |
| Sem formatos/temas (`listaVazia`) | Conteúdo (`cartazFormato:conteudo`) | equivalente |  |

### Cartaz · Visualizar (`cartazVisualizar`) → Cartaz · 4 Revisar e imprimir (`cartazVisualizar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cartazVisualizar:conteudo`) | igual |  |
| Fluxo de auditoria (`auditoria`) | Fluxo de auditoria (`cartazVisualizar:auditoria`) | igual |  |
| Aberta pela auditoria (`modoAuditoria`) | Fluxo de auditoria (`cartazVisualizar:auditoria`) | equivalente |  |
| Carregando pré-visualização (`carregandoPreview`) | Conteúdo (`cartazVisualizar:conteudo`) | equivalente |  |
| Pré-visualização pronta (`previewCarregado`) | Conteúdo (`cartazVisualizar:conteudo`) | equivalente |  |
| 'Salvar cartaz' desabilitado (`salvarDesabilitado`) | Conteúdo (`cartazVisualizar:conteudo`) | equivalente |  |
| Salvando (`salvando`) | Conteúdo (`cartazVisualizar:conteudo`) | equivalente |  |
| Erro ao salvar (lista) (`dialogErroSalvarDetalhado`) | Editor de cartaz (5 abas) · Erro na geração (`cartazEditor:dialogErroModelo`) | equivalente |  |
| Erro ao salvar (genérico) (`dialogErroSalvar`) | Editor de cartaz (5 abas) · Erro na geração (`cartazEditor:dialogErroModelo`) | equivalente |  |
| Salvo e continuar lendo (`salvoContinuar`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |
| Salvo e finalizar (`salvoFinalizar`) | Cartazes avulsos · Conteúdo (`cartazesAvulsos:conteudo`) | equivalente |  |

### Imprimir (por formato) (`imprimirFormato`) → Imprimir cartazes (`loteImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Sem formatos (`semCartazes`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Volta da impressão (`retornoImpressao`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| App reaberto (rascunho) (`memoriaPerdida`) | Conteúdo (`loteImprimir:conteudo`) | equivalente | O lote é recarregado do repositório; não se perde ao reabrir. |

### Configurar impressão (`configImpressao`) → Imprimir cartazes (`loteImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Só download (`download`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Só salvar (`salvar`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Carregando (`carregando`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Com impressora (`comImpressora`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Sem impressora, com download (`semImpressoraComDownload`) | Sem impressora (`loteImprimir:semImpressora`) | equivalente |  |
| Somente salvar (`semImpressoraSemDownload`) | Sem impressora (`loteImprimir:semImpressora`) | equivalente |  |
| Enviando foto (`enviando`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Impressão enviada (`sucessoImpressao`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Salvo (`sucessoSalvar`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Serviço indisponível (`erroServico`) | Erro (`loteImprimir:erro`) | equivalente |  |
| Vários cartazes com erro (`dialogInconsistenciasVarias`) | Cartazes/Etiquetas com problemas · Conteúdo (`errosCartaz:conteudo`) | equivalente |  |
| Um cartaz com erro (`dialogInconsistenciaUnica`) | Cartazes/Etiquetas com problemas · Conteúdo (`errosCartaz:conteudo`) | equivalente |  |
| Limite de geração de PDF (`erroPdfLimite`) | Erro (`loteImprimir:erro`) | equivalente |  |
| Erro da API (`erroGenerico`) | Erro (`loteImprimir:erro`) | equivalente |  |

### Lote de cartazes (`loteCartazes`) → Lote de cartazes (`loteCartazes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteCartazes:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`loteCartazes:carregando`) | igual |  |
| Vários lotes (novo) (`multiplosLotes`) | Conteúdo (`loteCartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Lote sem cartazes (`loteVazio`) | Vazio (`loteCartazes:vazio`) | equivalente |  |
| Com cartazes selecionados (`selecionados`) | Conteúdo (`loteCartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Nenhum selecionado (`semSelecao`) | Conteúdo (`loteCartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Cartaz em impressão (`cartazEmImpressao`) | Conteúdo (`loteCartazes:conteudo`) | equivalente |  |
| Filtro sem resultado (`filtroSemResultado`) | Vazio (`loteCartazes:vazio`) | equivalente |  |
| Voltou do cartaz (finalizar) (`fluxoFinalizado`) | Atividade concluída! · Conteúdo (`atividadeConcluida:conteudo`) | equivalente |  |
| Edição em lote salva (`snackEdicaoLote`) | Conteúdo (`loteCartazes:conteudo`) | equivalente |  |
| Erro (`erro`) | Erro (`loteCartazes:erro`) | igual |  |

### Lote · escolher formato (`loteFormato`) → Imprimir cartazes (`loteImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Card de formato horizontal (`formatoHorizontal`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Formato impresso (`formatoImpresso`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |

### Lote · imprimir (`loteImprimir`) → Imprimir cartazes (`loteImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteImprimir:conteudo`) | igual |  |
| Só download (`download`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Sem configuração de página (`semConfigPagina`) | Erro (`loteImprimir:erro`) | equivalente |  |
| Sem impressora (`semImpressora`) | Sem impressora (`loteImprimir:semImpressora`) | igual |  |
| Com impressora (`comImpressora`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Download (sem impressora) (`downloadSemImpressora`) | Sem impressora (`loteImprimir:semImpressora`) | equivalente |  |
| Sem impressora e sem download (`semAcao`) | Sem impressora (`loteImprimir:semImpressora`) | equivalente |  |
| Formato sem configuração de página (`semConfiguracaoPagina`) | Erro (`loteImprimir:erro`) | equivalente |  |
| Nenhuma impressora cadastrada (`semImpressoraCadastrada`) | Sem impressora (`loteImprimir:semImpressora`) | equivalente |  |
| Gerando PDF / download (`gerandoPdf`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Enviado para impressão (`impresso`) | Conteúdo (`loteImprimir:conteudo`) | equivalente |  |
| Erros (`erros`) | Erro (`loteImprimir:erro`) | equivalente |  |


## Etiquetas

### Etiquetas · Avulsas (`etiquetasAvulsas`) → Etiquetas · Avulsas (`etiquetasAvulsas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Vazio (`vazio`) | Vazio (`etiquetasAvulsas:vazio`) | igual |  |
| Conteúdo (`conteudo`) | Conteúdo (`etiquetasAvulsas:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetasAvulsas:carregando`) | igual |  |
| Erro ao carregar a premissa (`erroPremissa`) | Erro ao carregar a premissa (`etiquetasAvulsas:erroPremissa`) | igual |  |
| Excluir etiqueta (`excluirItem`) | Excluir etiqueta (`etiquetasAvulsas:excluirItem`) | igual |  |
| Abrir etiqueta (`abrirEtiqueta`) | Detalhe da etiqueta · Conteúdo (`etiqueta:conteudo`) | equivalente |  |

### Etiquetas · Lotes (`etiquetasLotes`) → Etiquetas · Lotes (`etiquetasLotes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetasLotes:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`etiquetasLotes:vazio`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetasLotes:carregando`) | igual |  |
| Loja indisponível (`semLoja`) | Loja indisponível (`etiquetasLotes:semLoja`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`etiquetasLotes:erroRede`) | igual |  |

### Lote de etiquetas (`loteEtiquetas`) → Lote de etiquetas · imprimir (`loteEtiquetas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteEtiquetas:conteudo`) | igual |  |
| Sem impressora (`semImpressora`) | Sem impressora (`loteEtiquetas:semImpressora`) | igual |  |
| Formato sem configuração de página (`semConfiguracaoPagina`) | Formato sem configuração de página (`loteEtiquetas:semConfiguracaoPagina`) | igual |  |
| Carregando (`carregando`) | Carregando (`loteEtiquetas:carregando`) | igual |  |
| Erro (`erro`) | Erro (`loteEtiquetas:erro`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`loteEtiquetas:sucesso`) | igual |  |

### Nova etiqueta · tipo (`novaEtiqueta`) → Nova etiqueta (selecione o tipo) (`novaEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`novaEtiqueta:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`novaEtiqueta:vazio`) | igual |  |
| Tipo único — pula para a câmera (`tipoUnico`) | Tipo único — pula para a câmera (`novaEtiqueta:tipoUnico`) | igual |  |
| Quem abre (`origem`) | Conteúdo (`novaEtiqueta:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Etiqueta térmica · tipo (`termicas`) → Etiqueta térmica (tipo) (`termicas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`termicas:conteudo`) | igual |  |
| Fechamento automático (`fechar`) | Conteúdo (`termicas:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |
| Quem abre (`origem`) | Conteúdo (`termicas:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |
| Somente tipos de impressora térmica (`filtroTermica`) | Somente tipos de impressora térmica (`termicas:filtroTermica`) | igual |  |
| Vazio (`vazio`) | Vazio (`termicas:vazio`) | igual |  |
| Tipo único — pula para a câmera (`tipoUnico`) | Tipo único — pula para a câmera (`termicas:tipoUnico`) | igual |  |

### Leitor de código (etiqueta) (`leitorEtiqueta`) → Leitor de código (etiqueta) (`leitorEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEtiqueta:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`leitorEtiqueta:carregando`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`leitorEtiqueta:sucesso`) | igual |  |
| Não encontrado (`naoEncontrado`) | Não encontrado (`leitorEtiqueta:naoEncontrado`) | igual |  |
| Produto inativo (`produtoInativo`) | Produto inativo (`leitorEtiqueta:produtoInativo`) | igual |  |
| Modo conferência de etiquetas (`modoConferencia`) | Modo conferência de etiquetas (`leitorEtiqueta:modoConferencia`) | igual |  |

### Deseja criar a etiqueta? (`dialogCriarEtiqueta`) → Deseja criar a etiqueta? (`dialogCriarEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`dialogCriarEtiqueta:conteudo`) | igual |  |
| Com mensagem (`comMensagem`) | Com mensagem (`dialogCriarEtiqueta:comMensagem`) | igual |  |

### Lote de etiquetas · enviado (`loteEtiquetasConfirmacao`) → Lote de etiquetas · enviado (`loteEtiquetasConfirmacao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`loteEtiquetasConfirmacao:conteudo`) | igual |  |
| Nenhuma impressa (`nenhuma`) | Nenhuma impressa (`loteEtiquetasConfirmacao:nenhuma`) | igual |  |

### Pesquisar etiqueta (`buscaEtiqueta`) → Leitor de código (etiqueta) (`leitorEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEtiqueta:conteudo`) | equivalente |  |
| Busca numérica (`somenteNumeros`) | Conteúdo (`leitorEtiqueta:conteudo`) | equivalente |  |
| Busca vazia (`campoVazio`) | Conteúdo (`leitorEtiqueta:conteudo`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`leitorEtiqueta:carregando`) | equivalente |  |
| Produto encontrado (`resultado`) | Sucesso (API respondeu) (`leitorEtiqueta:sucesso`) | equivalente |  |
| Produto inativo (`produtoInativo`) | Produto inativo (`leitorEtiqueta:produtoInativo`) | igual |  |
| Não encontrado (`naoEncontrado`) | Não encontrado (`leitorEtiqueta:naoEncontrado`) | igual |  |

### Detalhe da etiqueta (`etiqueta`) → Detalhe da etiqueta (`etiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiqueta:conteudo`) | igual |  |
| menuAberto (`menuAberto`) | Conteúdo (`etiqueta:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem permissão para alterar preço (`semPermissaoAlterarPreco`) | Sem permissão para alterar preço (`etiqueta:semPermissaoAlterarPreco`) | igual |  |
| Sem permissão para alterar dinâmica (`semPermissaoAlterarDinamica`) | Sem permissão para alterar dinâmica (`etiqueta:semPermissaoAlterarDinamica`) | igual |  |
| Sem permissão para alterar formato (`semPermissaoAlterarFormato`) | Sem permissão para alterar formato (`etiqueta:semPermissaoAlterarFormato`) | igual |  |
| Quantidade +1 ao abrir (`quantidadeIncrementada`) | Quantidade +1 ao abrir (`etiqueta:quantidadeIncrementada`) | igual |  |
| Limite de quantidade (`quantidadeLimite`) | Limite de quantidade (`etiqueta:quantidadeLimite`) | igual |  |
| Voltar descarta etiqueta recém-criada (`descartarNova`) | Voltar descarta etiqueta recém-criada (`etiqueta:descartarNova`) | igual |  |
| Recarregar após alteração (`retornoAlteracao`) | Recarregar após alteração (`etiqueta:retornoAlteracao`) | igual |  |
| Confirmar (`confirmar`) | Voltar descarta etiqueta recém-criada (`etiqueta:descartarNova`) | equivalente |  |

### Escolha a dinâmica (`etiquetaDinamica`) → Escolha a dinâmica (`etiquetaDinamica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetaDinamica:conteudo`) | igual |  |
| Dinâmicas filtradas pelo grupo de modelos da loja (`filtroGrupoModelo`) | Dinâmicas filtradas pelo grupo de modelos da loja (`etiquetaDinamica:filtroGrupoModelo`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetaDinamica:carregando`) | igual |  |
| Confirmar troca de dinâmica (`dialogConfirmarDinamica`) | Confirmar troca de dinâmica (`etiquetaDinamica:dialogConfirmarDinamica`) | igual |  |

### Escolha o formato (`etiquetaFormato`) → Escolha o formato (`etiquetaFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetaFormato:conteudo`) | igual |  |
| Nenhum formato selecionado (`nenhumSelecionado`) | Nenhum formato selecionado (`etiquetaFormato:nenhumSelecionado`) | igual |  |
| Dinâmicas filtradas pelo grupo de modelos da loja (`filtroGrupoModelo`) | Dinâmicas filtradas pelo grupo de modelos da loja (`etiquetaFormato:filtroGrupoModelo`) | igual |  |
| Alterar apenas o formato (`modoSoFormato`) | Alterar apenas o formato (`etiquetaFormato:modoSoFormato`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetaFormato:carregando`) | igual |  |

### Alterar campos (`etiquetaCampos`) → Alterar campos (`etiquetaCampos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetaCampos:conteudo`) | igual |  |
| Campo tipo DATA (`campoData`) | Campo tipo DATA (`etiquetaCampos:campoData`) | igual |  |
| Campo NUMERICO/PERCENTUAL (`campoNumerico`) | Campo NUMERICO/PERCENTUAL (`etiquetaCampos:campoNumerico`) | igual |  |
| Campo MONETARIO/DECIMAL (`campoMonetario`) | Campo MONETARIO/DECIMAL (`etiquetaCampos:campoMonetario`) | igual |  |
| Campo TEXTO/TEXTAREA/BUSCAPRODUTO (`campoTexto`) | Campo TEXTO/TEXTAREA/BUSCAPRODUTO (`etiquetaCampos:campoTexto`) | igual |  |
| Dinâmica sem campos exibíveis (`semCampos`) | Dinâmica sem campos exibíveis (`etiquetaCampos:semCampos`) | igual |  |
| Dinâmica não encontrada (`dadosNaoEncontrados`) | Dinâmica não encontrada (`etiquetaCampos:dadosNaoEncontrados`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`etiquetaCampos:erroRede`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetaCampos:carregando`) | igual |  |
| Voltar (`voltarPasso`) | Conteúdo (`etiquetaCampos:conteudo`) | equivalente |  |

### Imprimir (formatos de etiqueta) (`etiquetasImprimirFormato`) → Imprimir (formatos de etiqueta) (`etiquetasImprimirFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetasImprimirFormato:conteudo`) | igual |  |
| Card de formato horizontal (`cardHorizontal`) | Card de formato horizontal (`etiquetasImprimirFormato:cardHorizontal`) | igual |  |
| Todos os formatos impressos (`todosImpressos`) | Todos os formatos impressos (`etiquetasImprimirFormato:todosImpressos`) | igual |  |

### Imprimir etiquetas (`etiquetasImprimir`) → Imprimir etiquetas (`etiquetasImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetasImprimir:conteudo`) | igual |  |
| Sem impressora — com permissão de download (`semImpressoraDownload`) | Sem impressora — com permissão de download (`etiquetasImprimir:semImpressoraDownload`) | igual |  |
| Sem impressora e sem permissão de download (`semImpressoraSalvar`) | Sem impressora e sem permissão de download (`etiquetasImprimir:semImpressoraSalvar`) | igual |  |
| Formato sem configuração de página (`semConfiguracaoPagina`) | Formato sem configuração de página (`etiquetasImprimir:semConfiguracaoPagina`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetasImprimir:carregando`) | igual |  |
| Gerando PDF / download (`gerandoPdf`) | Gerando PDF / download (`etiquetasImprimir:gerandoPdf`) | igual |  |
| Inconsistências (`dialogInconsistencias`) | Inconsistências (`etiquetasImprimir:dialogInconsistencias`) | igual |  |
| Erro ao salvar etiquetas (`dialogErroImpressao`) | Erro ao salvar etiquetas (`etiquetasImprimir:dialogErroImpressao`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`etiquetasImprimir:erroRede`) | igual |  |
| Limite de tentativas do PDF (`erroLimitePdf`) | Limite de tentativas do PDF (`etiquetasImprimir:erroLimitePdf`) | igual |  |
| Impressão enviada (`sucessoImpressao`) | Impressão enviada (`etiquetasImprimir:sucessoImpressao`) | igual |  |
| Impressão de um grupo de formato (`grupoFormato`) | Impressão de um grupo de formato (`etiquetasImprimir:grupoFormato`) | igual |  |

### Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`) → Etiquetas (abas Avulsas/Lotes) (`etiquetasAbas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetasAbas:conteudo`) | igual |  |
| abaLotes (`abaLotes`) | Etiquetas · Lotes · Conteúdo (`etiquetasLotes:conteudo`) | equivalente |  |
| Aba Avulsas (`chromeAvulsas`) | Conteúdo (`etiquetasAbas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Só uma aba (`abaUnica`) | Só uma aba (`etiquetasAbas:abaUnica`) | igual |  |
| Sem abas (`semAbas`) | Sem abas (`etiquetasAbas:semAbas`) | igual |  |
| Botões embutidos (`chromeEmbutido`) | Conteúdo (`etiquetasAbas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Botões no host (`chromeDoHost`) | Conteúdo (`etiquetasAbas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Imprimir (`imprimirVisivel`) | Conteúdo (`etiquetasAbas:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Ação imprimir (`acaoImprimir`) | Conteúdo (`etiquetasAbas:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |


## Etiquetas térmicas

### Leitor de código (etiqueta térmica) (`leitorTermico`) → Leitor de código (etiqueta térmica) (`leitorTermico`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorTermico:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`leitorTermico:carregando`) | igual |  |
| Não encontrado (`naoEncontrado`) | Não encontrado (`leitorTermico:naoEncontrado`) | igual |  |
| Produto inativo (`produtoInativo`) | Produto inativo (`leitorTermico:produtoInativo`) | igual |  |
| Produto encontrado (`encontrado`) | Produto encontrado (`leitorTermico:encontrado`) | igual |  |

### Etiqueta térmica (`etiquetaTermica`) → Etiqueta térmica (`etiquetaTermica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`etiquetaTermica:conteudo`) | igual |  |
| menuAberto (`menuAberto`) | Conteúdo (`etiquetaTermica:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem permissão para alterar preço (`semPermissaoAlterarPreco`) | Sem permissão para alterar preço (`etiquetaTermica:semPermissaoAlterarPreco`) | igual |  |
| Sem permissão para alterar dinâmica (`semPermissaoAlterarDinamica`) | Sem permissão para alterar dinâmica (`etiquetaTermica:semPermissaoAlterarDinamica`) | igual |  |
| Sem impressora (`semImpressora`) | Sem impressora (`etiquetaTermica:semImpressora`) | igual |  |
| Carregando (`carregando`) | Carregando (`etiquetaTermica:carregando`) | igual |  |
| Erro ao salvar (`erroSalvar`) | Erro ao salvar (`etiquetaTermica:erroSalvar`) | igual |  |
| Erro ao imprimir (`erroImpressao`) | Erro ao imprimir (`etiquetaTermica:erroImpressao`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`etiquetaTermica:sucesso`) | igual |  |


## Auditoria

### Auditoria de Preços (`auditoria`) → Auditoria de preços (`auditoria`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoria:conteudo`) | igual |  |
| Carregando (`carregando`) | Conteúdo (`auditoria:conteudo`) | equivalente | Carregando as auditorias: o card mostra o indicador no lugar do botão. |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoria:prontoParaAuditar`) | igual |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoria:semAuditoria`) | igual |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoria:auditoriaEmAndamento`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoria:erroRede`) | igual |  |
| Sem tratamento de retorno (`obsSemRetorno`) | Conteúdo (`auditoria:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Quem abre (`origem`) | Conteúdo (`auditoria:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Auditoria de Preços Térmica (`auditoriaTermica`) → Auditoria de preços térmica (`auditoriaTermica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaTermica:conteudo`) | igual |  |
| Carregando (`carregando`) | Conteúdo (`auditoriaTermica:conteudo`) | equivalente | Carregando as auditorias: o card mostra o indicador no lugar do botão. |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoriaTermica:prontoParaAuditar`) | igual |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoriaTermica:semAuditoria`) | igual |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoriaTermica:auditoriaEmAndamento`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoriaTermica:erroRede`) | igual |  |
| Sem tratamento de retorno (`obsSemRetorno`) | Conteúdo (`auditoriaTermica:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Quem abre (`origem`) | Conteúdo (`auditoriaTermica:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Fragment legado CommonAuditFragment (`auditoriaLegado`) → Auditoria de preços (`auditoria`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoria:conteudo`) | equivalente |  |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoria:prontoParaAuditar`) | equivalente |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoria:semAuditoria`) | equivalente |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoria:auditoriaEmAndamento`) | equivalente |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoria:erroRede`) | equivalente |  |
| Retorno da auditoria (`auditoriaFinalizada`) | Auditoria de Preços (resumo) · Conteúdo (`auditoriaResumo:conteudo`) | equivalente | A auditoria concluída abre o resumo. |

### Fragment legado TermicAuditFragment (`auditoriaTermicaLegado`) → Auditoria de preços térmica (`auditoriaTermica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaTermica:conteudo`) | equivalente |  |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoriaTermica:prontoParaAuditar`) | equivalente |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoriaTermica:semAuditoria`) | equivalente |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoriaTermica:auditoriaEmAndamento`) | equivalente |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoriaTermica:erroRede`) | equivalente |  |
| Retorno da auditoria (`auditoriaFinalizada`) | Conteúdo (`auditoriaTermica:conteudo`) | equivalente | Concluir encerra sem relatório e volta ao início da auditoria (R10). |

### Fragment legado PosterAuditFragment (`auditoriaCartazesLegado`) → Auditoria de cartazes (`auditoriaCartazes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaCartazes:conteudo`) | equivalente |  |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoriaCartazes:prontoParaAuditar`) | equivalente |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoriaCartazes:semAuditoria`) | equivalente |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoriaCartazes:auditoriaEmAndamento`) | equivalente |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoriaCartazes:erroRede`) | equivalente |  |
| Retorno da auditoria (`auditoriaFinalizada`) | Resumo da auditoria (cartazes) · Conteúdo (`auditoriaCartazResumo:conteudo`) | equivalente | A auditoria concluída abre o resumo. |
| Baixando dinâmicas de cartaz (`carregandoDinamicas`) | Baixando dinâmicas de cartaz (`auditoriaCartazes:carregandoDinamicas`) | equivalente |  |
| Falha nas dinâmicas (`erroDinamicas`) | Falha nas dinâmicas (`auditoriaCartazes:erroDinamicas`) | equivalente |  |
| Iniciar (`iniciar`) | Auditoria pronta (`auditoriaCartazes:prontoParaAuditar`) | equivalente |  |

### Auditoria de cartazes (`auditoriaCartazes`) → Auditoria de cartazes (`auditoriaCartazes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaCartazes:conteudo`) | igual |  |
| Auditoria pronta (`prontoParaAuditar`) | Auditoria pronta (`auditoriaCartazes:prontoParaAuditar`) | igual |  |
| Não há auditorias (`semAuditoria`) | Não há auditorias (`auditoriaCartazes:semAuditoria`) | igual |  |
| Auditoria em andamento (somente cartazes) (`auditoriaEmAndamento`) | Auditoria em andamento (somente cartazes) (`auditoriaCartazes:auditoriaEmAndamento`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`auditoriaCartazes:erroRede`) | igual |  |
| Sem tratamento de retorno (`obsSemRetorno`) | Conteúdo (`auditoriaCartazes:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Baixando dinâmicas de cartaz (`carregandoDinamicas`) | Baixando dinâmicas de cartaz (`auditoriaCartazes:carregandoDinamicas`) | igual |  |
| Falha nas dinâmicas (`erroDinamicas`) | Falha nas dinâmicas (`auditoriaCartazes:erroDinamicas`) | igual |  |
| Iniciar (`iniciar`) | Auditoria pronta (`auditoriaCartazes:prontoParaAuditar`) | equivalente |  |
| Quem abre (`origem`) | Conteúdo (`auditoriaCartazes:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Escolha o tipo de auditoria (`auditoriaEscolha`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. As três auditorias aparecem direto na aba Etiquetas e na folha Mais. Origem: `v2: v2/pricefy/domain/repository/MenuFragmentsRepository.kt:177-184`.

### Auditoria · tipo de etiqueta (`auditoriaTipoEtiqueta`) → Auditoria · tipo de etiqueta (`auditoriaTipoEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaTipoEtiqueta:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`auditoriaTipoEtiqueta:vazio`) | igual |  |
| Tipo único — pula para a câmera (`tipoUnico`) | Tipo único — pula para a câmera (`auditoriaTipoEtiqueta:tipoUnico`) | igual |  |
| Auditoria encerrada (`fimAuditoria`) | Auditoria encerrada (`auditoriaTipoEtiqueta:fimAuditoria`) | igual |  |
| Quem abre (`origem`) | Conteúdo (`auditoriaTipoEtiqueta:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Auditoria térmica · tipo de etiqueta (`auditoriaTermicaTipoEtiqueta`) → Auditoria térmica · tipo de etiqueta (`auditoriaTermicaTipoEtiqueta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaTermicaTipoEtiqueta:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`auditoriaTermicaTipoEtiqueta:vazio`) | igual |  |
| Tipo único — pula para a câmera (`tipoUnico`) | Tipo único — pula para a câmera (`auditoriaTermicaTipoEtiqueta:tipoUnico`) | igual |  |
| Auditoria encerrada (`fimAuditoria`) | Auditoria encerrada (`auditoriaTermicaTipoEtiqueta:fimAuditoria`) | igual |  |
| Quem abre (`origem`) | Conteúdo (`auditoriaTermicaTipoEtiqueta:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Leitor da auditoria de preços (`leitorAuditoria`) → Leitor da auditoria de preços (`leitorAuditoria`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorAuditoria:conteudo`) | igual |  |
| Card verde "Preço OK" (`cardPrecoOk`) | Card verde "Preço OK" (`leitorAuditoria:cardPrecoOk`) | igual |  |
| Card amarelo "Enviado para impressão" (`cardDivergente`) | Card amarelo "Enviado para impressão" (`leitorAuditoria:cardDivergente`) | igual |  |
| Card vermelho "Produto não encontrado" (`cardNaoEncontrado`) | Card vermelho "Produto não encontrado" (`leitorAuditoria:cardNaoEncontrado`) | igual |  |
| QR Code inválido (`qrInvalido`) | QR Code inválido (`leitorAuditoria:qrInvalido`) | igual |  |
| Sair da auditoria (`dialogSairAuditoria`) | Sair da auditoria (`leitorAuditoria:dialogSairAuditoria`) | igual |  |
| Ver relatório (`verRelatorio`) | Auditoria de Preços (resumo) · Conteúdo (`auditoriaResumo:conteudo`) | equivalente |  |

### Leitor da auditoria térmica (`leitorAuditoriaTermica`) → Leitor da auditoria térmica (`leitorAuditoriaTermica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorAuditoriaTermica:conteudo`) | igual |  |
| verificandoImpressora (`verificandoImpressora`) | Conteúdo (`leitorAuditoriaTermica:conteudo`) | equivalente |  |
| Card verde "Preço OK" (`cardPrecoOk`) | Conteúdo (`leitorAuditoriaTermica:conteudo`) | equivalente |  |
| Card amarelo "Enviado para impressão" (`cardDivergente`) | Imprimir etiqueta — dinâmica DE-POR (`leitorAuditoriaTermica:dialogImprimirDePor`) | equivalente |  |
| Card vermelho "Produto não encontrado" (`cardNaoEncontrado`) | Buscando descrição do produto (`leitorAuditoriaTermica:buscandoDescricao`) | equivalente |  |
| Imprimir etiqueta — dinâmica DE-POR (`dialogImprimirDePor`) | Imprimir etiqueta — dinâmica DE-POR (`leitorAuditoriaTermica:dialogImprimirDePor`) | igual |  |
| Imprimir etiqueta — FIDELIDADE (`dialogImprimirFidelidade`) | Imprimir etiqueta — FIDELIDADE (`leitorAuditoriaTermica:dialogImprimirFidelidade`) | igual |  |
| Imprimir etiqueta — REGULAR (`dialogImprimirRegular`) | Imprimir etiqueta — REGULAR (`leitorAuditoriaTermica:dialogImprimirRegular`) | igual |  |
| Buscando descrição do produto (`buscandoDescricao`) | Buscando descrição do produto (`leitorAuditoriaTermica:buscandoDescricao`) | igual |  |
| Imprimindo (`imprimindo`) | Imprimindo (`leitorAuditoriaTermica:imprimindo`) | igual |  |
| Erro ao salvar PDF (`erroPdf`) | Erro ao salvar PDF (`leitorAuditoriaTermica:erroPdf`) | igual |  |
| Impressora desconectada (`impressoraDesconectada`) | Impressora desconectada (`leitorAuditoriaTermica:impressoraDesconectada`) | igual |  |
| Sair da auditoria (`dialogSairAuditoria`) | Sair da auditoria (`leitorAuditoriaTermica:dialogSairAuditoria`) | igual |  |
| QR Code inválido (`qrInvalido`) | QR Code inválido (`leitorAuditoriaTermica:qrInvalido`) | igual |  |

### Leitor da auditoria de cartazes (`leitorAuditoriaCartaz`) → Leitor da auditoria de cartazes (`leitorAuditoriaCartaz`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorAuditoriaCartaz:conteudo`) | igual |  |
| Card verde "Preço OK" (`cardPrecoOk`) | Conteúdo (`leitorAuditoriaCartaz:conteudo`) | equivalente |  |
| Divergência no cartaz (`dialogDivergencia`) | Divergência no cartaz (`leitorAuditoriaCartaz:dialogDivergencia`) | igual |  |
| Produto sem informações (`erroProduto`) | Produto sem informações (`leitorAuditoriaCartaz:erroProduto`) | igual |  |
| Sair da auditoria (`dialogSairAuditoria`) | Sair da auditoria (`leitorAuditoriaCartaz:dialogSairAuditoria`) | igual |  |
| QR Code inválido (`qrInvalido`) | QR Code inválido (`leitorAuditoriaCartaz:qrInvalido`) | igual |  |

### Auditoria de Preços (resumo) (`auditoriaResumo`) → Auditoria de Preços (resumo) (`auditoriaResumo`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaResumo:conteudo`) | igual |  |
| Nada auditado (`semLeituras`) | Nada auditado (`auditoriaResumo:semLeituras`) | igual |  |
| Confirmar conclusão (`dialogConcluir`) | Confirmar conclusão (`auditoriaResumo:dialogConcluir`) | igual |  |
| Nada para imprimir (`nadaParaImprimir`) | Nada para imprimir (`auditoriaResumo:nadaParaImprimir`) | igual |  |
| Carregando (`carregando`) | Carregando (`auditoriaResumo:carregando`) | igual |  |
| Erro (`erro`) | Erro (`auditoriaResumo:erro`) | igual |  |
| Sair da auditoria (`dialogSairAuditoria`) | Sair da auditoria (`auditoriaResumo:dialogSairAuditoria`) | igual |  |

### Resumo da auditoria (cartazes) (`auditoriaCartazResumo`) → Resumo da auditoria (cartazes) (`auditoriaCartazResumo`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaCartazResumo:conteudo`) | igual |  |
| Nada auditado (`semLeituras`) | Nada auditado (`auditoriaCartazResumo:semLeituras`) | igual |  |
| Confirmar conclusão (`dialogConcluir`) | Confirmar conclusão (`auditoriaCartazResumo:dialogConcluir`) | igual |  |
| Nada para imprimir (`nadaParaImprimir`) | Nada para imprimir (`auditoriaCartazResumo:nadaParaImprimir`) | igual |  |
| Assistente de impressão (`assistenteImpressao`) | Assistente de impressão (`auditoriaCartazResumo:assistenteImpressao`) | igual |  |
| Erro (`erro`) | Erro (`auditoriaCartazResumo:erro`) | igual |  |
| Sair da auditoria (`dialogSairAuditoria`) | Sair da auditoria (`auditoriaCartazResumo:dialogSairAuditoria`) | igual |  |

### Lista de impressão da auditoria (`auditoriaListaImpressao`) → Lista de impressão da auditoria (`auditoriaListaImpressao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaListaImpressao:conteudo`) | igual |  |
| Data na toolbar (`comData`) | Data na toolbar (`auditoriaListaImpressao:comData`) | igual |  |
| Erro (`erro`) | Erro (`auditoriaListaImpressao:erro`) | igual |  |

### Imprimir (formato da auditoria) (`auditoriaFormato`) → Imprimir (formato da auditoria) (`auditoriaFormato`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaFormato:conteudo`) | igual |  |
| Todos os formatos impressos (`todosImpressos`) | Todos os formatos impressos (`auditoriaFormato:todosImpressos`) | igual |  |

### Configuração de impressão (auditoria) (`auditoriaImprimir`) → Imprimir correções da auditoria (`auditoriaImprimir`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`auditoriaImprimir:conteudo`) | igual |  |
| Com impressora (`comImpressora`) | Conteúdo (`auditoriaImprimir:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Download (`soDownload`) | Download (`auditoriaImprimir:soDownload`) | igual |  |
| Somente salvar (`soSalvar`) | Somente salvar (`auditoriaImprimir:soSalvar`) | igual |  |
| Imprimir fundo (`switchFundo`) | Imprimir fundo (`auditoriaImprimir:switchFundo`) | igual |  |
| Produto encontrado (`resultado`) | Produto encontrado (`auditoriaImprimir:resultado`) | igual |  |
| Erro (`erro`) | Erro (`auditoriaImprimir:erro`) | igual |  |

### Você irá utilizar qual impressora? (`opcoesImpressora`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. A escolha de impressora é feita em Conexões de impressora. Origem: `v2: br/com/pricefy/view/menus/priceAudit/fragments/BaseAuditFragment.java:231`.


## Etiquetas eletrônicas

### Associar · modo (`eslModo`) → Associar (o que e como) (`eslModo`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslModo:conteudo`) | igual |  |
| Associação de famílias habilitada (`comFamilias`) | Conteúdo (`eslModo:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem associação de famílias (`semFamilias`) | Sem associação de famílias (`eslModo:semFamilias`) | igual |  |
| Fechamento em cascata (`fechamentoEmCascata`) | Etiquetas eletrônicas · Conteúdo (`esl:conteudo`) | equivalente |  |

### Associar · busca (`eslBuscaProduto`) → Busca de produto (ESL) (`eslBuscaProduto`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Vazio (`vazio`) | Vazio (`eslBuscaProduto:vazio`) | igual |  |
| Conteúdo (`conteudo`) | Conteúdo (`eslBuscaProduto:conteudo`) | igual |  |
| Texto digitado (`digitando`) | Sucesso (API respondeu) (`eslBuscaProduto:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Buscando (`buscando`) | Carregando (`eslBuscaProduto:carregando`) | equivalente |  |
| Resultados (`resultados`) | Sucesso (API respondeu) (`eslBuscaProduto:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Busca vazia (`buscaLimpa`) | Busca vazia (`eslBuscaProduto:buscaLimpa`) | igual |  |
| Seleção automática (`autoSelecao`) | Sucesso (API respondeu) (`eslBuscaProduto:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Produto tocado (`produtoEscolhido`) | Sucesso (API respondeu) (`eslBuscaProduto:sucesso`) | equivalente |  |
| Associação concluída (`snackbarSucesso`) | Sucesso (API respondeu) (`eslBuscaProduto:sucesso`) | equivalente |  |

### Dashboard (`eslDashboard`) → Painel (ESL) (`eslDashboard`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslDashboard:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`eslDashboard:carregando`) | igual |  |
| Erro do ViewModel (`dialogErro`) | Erro (`eslDashboard:erro`) | equivalente |  |
| Loja sem etiquetas (`semEtiquetas`) | Loja sem etiquetas (`eslDashboard:semEtiquetas`) | igual |  |

### Histórico (erros) (`eslHistorico`) → Histórico (ESL) (`eslHistorico`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Vazio (`vazio`) | Vazio (`eslHistorico:vazio`) | igual |  |
| Conteúdo (`conteudo`) | Conteúdo (`eslHistorico:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`eslHistorico:carregando`) | igual |  |
| Item com erros (`itemComErros`) | Só com erro (`eslHistorico:soErros`) | equivalente |  |
| Item sem erros (`itemSemErros`) | Conteúdo (`eslHistorico:conteudo`) | equivalente |  |
| Erro do ViewModel (`dialogErro`) | Erro (`eslHistorico:erro`) | equivalente |  |
| Snackbar reassociação (`snackbarReassociar`) | Reassociando (`eslHistorico:reassociando`) | equivalente |  |

### Associar · câmera (`leitorEslProduto`) → Leitor ESL · produto (`leitorEslProduto`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslProduto:conteudo`) | igual |  |
| Buscando produto (`buscandoProduto`) | Buscando produto (`leitorEslProduto:buscandoProduto`) | igual |  |
| Produto selecionado (`produtoSelecionado`) | Produto lido (`leitorEslProduto:produtoLido`) | equivalente |  |
| Produto não encontrado (`snackbarProdutoNaoEncontrado`) | Produto não encontrado (`leitorEslProduto:produtoNaoEncontrado`) | equivalente |  |
| Erro na busca (`snackbarErroBusca`) | Erro no envio (`leitorEslProduto:erroEnvio`) | equivalente |  |
| Etiqueta enviada (`enviadoFila`) | Enviado e confirmado (`leitorEslProduto:enviado`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`leitorEslProduto:erroSessao`) | equivalente |  |
| Finalizar (`finalizar`) | Etiquetas eletrônicas · Conteúdo (`esl:conteudo`) | equivalente |  |

### Desassociar (câmera) (`leitorEslDesassociar`) → Leitor ESL · desassociar (`leitorEslDesassociar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslDesassociar:conteudo`) | igual |  |
| Com etiquetas lidas (`comEtiquetas`) | Com etiquetas lidas (`leitorEslDesassociar:comEtiquetas`) | igual |  |
| Etiqueta adicionada (`snackbarNovaEtiqueta`) | Com etiquetas lidas (`leitorEslDesassociar:comEtiquetas`) | equivalente |  |
| Desassociação concluída (`desassociacaoConcluida`) | Revisão (desassociação) · Conteúdo (`eslRevisao:conteudo`) | equivalente |  |

### Associar Etiqueta Eletrônica (`eslAssociar`) → Associar Etiqueta Eletrônica (fluxo antigo) (`eslAssociar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslAssociar:conteudo`) | igual |  |
| Acesso pelo menu (permissões) (`menuPermissao`) | Conteúdo (`eslAssociar:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Popup do botão de menu (`popupDesassociar`) | Leitor ESL · desassociar · Conteúdo (`leitorEslDesassociar:conteudo`) | equivalente |  |
| Snackbar desassociação finalizada (`snackbarDesassociacao`) | Etiquetas eletrônicas · Desassociação finalizada (`esl:desassociacaoFinalizada`) | equivalente |  |

### Associar ESL · Principal (antigo) (`eslAssociarPrincipal`) → Associar ESL · Principal (antigo) (`eslAssociarPrincipal`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslAssociarPrincipal:conteudo`) | igual |  |
| Gateway offline (`gatewayOffline`) | Gateway offline (`eslAssociarPrincipal:gatewayOffline`) | igual |  |
| Produto selecionado (`produtoSelecionado`) | Conteúdo (`eslAssociarPrincipal:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Botão Associar habilitado (`botaoAssociarHabilitado`) | Conteúdo (`eslAssociarPrincipal:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Leitor de produto (câmera) (`leitorProduto`) | Conteúdo (`eslAssociarPrincipal:conteudo`) | equivalente |  |
| Leitor de etiqueta (câmera) (`leitorEtiqueta`) | Lendo etiqueta (câmera) (`eslAssociarPrincipal:lendoEtiqueta`) | equivalente |  |
| Associando (`associando`) | Enviando foto (`eslAssociarPrincipal:enviando`) | equivalente |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`eslAssociarPrincipal:sucesso`) | igual |  |
| Produto não encontrado (`dialogProdutoNaoEncontrado`) | Produto não encontrado (`eslAssociarPrincipal:produtoNaoEncontrado`) | equivalente |  |
| Popup etiqueta não sincronizada (`dialogEtiquetaNaoEncontrada`) | Etiqueta não sincronizada (`eslAssociarPrincipal:etiquetaNaoSincronizada`) | equivalente |  |
| Popup erro genérico (`dialogErroGenerico`) | Erro da API (`eslAssociarPrincipal:erroGenerico`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`eslAssociarPrincipal:erroSessao`) | equivalente |  |
| Falha de rede (`falhaRede`) | Sem internet (`eslAssociarPrincipal:offline`) | equivalente |  |
| Limpar produto (`limparProduto`) | Sem produto escolhido (`eslAssociarPrincipal:semProduto`) | equivalente |  |

### Associar ESL · Erros (antigo) (`eslAssociarErros`) → Associar ESL · Erros (antigo) (`eslAssociarErros`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslAssociarErros:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`eslAssociarErros:carregando`) | igual |  |
| Vazio (`vazio`) | Vazio (`eslAssociarErros:vazio`) | igual |  |
| Popup de detalhes (`dialogDetalhes`) | Conteúdo (`eslAssociarErros:conteudo`) | equivalente | Os detalhes do erro abrem no próprio item (expandir). |

### Pesquisa um produto ou família (`buscaProduto`) → Pesquisa um produto ou família (`buscaProduto`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`buscaProduto:conteudo`) | igual |  |
| Leitor não encontrado (`semConexaoLeitor`) | Sem internet (`buscaProduto:offline`) | equivalente |  |
| Títulos de etiqueta (`tituloEtiqueta`) | Conteúdo (`buscaProduto:conteudo`) | equivalente |  |
| Texto digitado (`digitando`) | Sucesso (API respondeu) (`buscaProduto:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Buscando (`buscando`) | Carregando (`buscaProduto:carregando`) | equivalente |  |
| Resultados (`resultados`) | Sucesso (API respondeu) (`buscaProduto:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Busca vazia (`buscaLimpa`) | Busca vazia (`buscaProduto:buscaLimpa`) | igual |  |
| Seleção sem leitor (`semLeitor`) | Conteúdo (`buscaProduto:conteudo`) | equivalente |  |
| Seleção com leitor (`comLeitor`) | Conteúdo (`buscaProduto:conteudo`) | equivalente |  |

### Associar (produto ou família) (`eslProdutoOuFamilia`) → Associar (produto ou família) (`eslProdutoOuFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslProdutoOuFamilia:conteudo`) | igual |  |
| Sem modo (`semScanMode`) | Conteúdo (`eslProdutoOuFamilia:conteudo`) | equivalente |  |
| Modo câmera (`modoCamera`) | Leitor ESL · produto · Conteúdo (`leitorEslProduto:conteudo`) | equivalente |  |
| Modo busca (`modoBusca`) | Busca de produto (ESL) · Conteúdo (`eslBuscaProduto:conteudo`) | equivalente |  |

### Leitor ESL · família (`leitorEslFamilia`) → Leitor ESL · família (`leitorEslFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslFamilia:conteudo`) | igual |  |
| Buscando famílias (`buscandoFamilias`) | Buscando famílias (`leitorEslFamilia:buscandoFamilias`) | igual |  |
| Família escolhida (`familiaSelecionada`) | Família escolhida (`leitorEslFamilia:familiaSelecionada`) | igual |  |
| Escolha cancelada (`familiaCancelada`) | Escolher família (`leitorEslFamilia:escolherFamilia`) | equivalente |  |
| Erro na busca (`snackbarErroBusca`) | Erro ao buscar famílias (`leitorEslFamilia:erroFamilias`) | equivalente |  |
| Etiqueta enviada (`enviadoFila`) | Enviado e confirmado (`leitorEslFamilia:enviado`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro no envio (`leitorEslFamilia:erroEnvio`) | equivalente | A mensagem diz que a sessão de processo expirou e pede para ler de novo. |
| Finalizar (`finalizar`) | Conteúdo (`leitorEslFamilia:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Busca de família (ESL) (`eslBuscaFamilia`) → Busca de família (ESL) (`eslBuscaFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslBuscaFamilia:conteudo`) | igual |  |
| Texto digitado (`digitando`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Buscando (`buscando`) | Carregando (`eslBuscaFamilia:carregando`) | equivalente |  |
| Resultados (`resultados`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Busca vazia (`buscaLimpa`) | Busca vazia (`eslBuscaFamilia:buscaLimpa`) | igual |  |
| Seleção automática (`autoSelecao`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Família tocada (`familiaEscolhida`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente |  |
| Produto tocado (`produtoEscolhido`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente |  |
| Erro ao buscar famílias (`snackbarErroFamilias`) | Erro ao buscar famílias (`eslBuscaFamilia:erroFamilias`) | equivalente |  |
| Associação concluída (`snackbarSucesso`) | Sucesso (API respondeu) (`eslBuscaFamilia:sucesso`) | equivalente |  |

### Escolher família (`eslEscolherFamilia`) → Escolher família (`eslEscolherFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslEscolherFamilia:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`eslEscolherFamilia:vazio`) | igual |  |
| Voltar (`voltar`) | Conteúdo (`eslEscolherFamilia:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Selecionar família (produtos) (`eslProdutosFamilia`) → Conferir família (produtos) (`eslProdutosFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslProdutosFamilia:conteudo`) | igual |  |
| Produto sem família (`semFamilia`) | Vazio (`eslProdutosFamilia:vazio`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`eslProdutosFamilia:carregando`) | igual |  |
| Erro (`toastErro`) | Erro (`eslProdutosFamilia:erro`) | mensagem | Aviso curto (snackbar) mostrado sobre o conteúdo. |
| Vazio (`vazio`) | Vazio (`eslProdutosFamilia:vazio`) | igual |  |

### Associar (produto digitado) (`eslAssociacaoDigitada`) → Associar produto (etiqueta) (`eslAssociacaoDigitada`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslAssociacaoDigitada:conteudo`) | igual |  |
| Gateway offline (`gatewayOffline`) | Gateway offline (`eslAssociacaoDigitada:gatewayOffline`) | igual |  |
| Leitor de etiqueta (câmera) (`leitorEtiqueta`) | Lendo etiqueta (câmera) (`eslAssociacaoDigitada:lendoEtiqueta`) | equivalente |  |
| Associando (`associando`) | Enviando foto (`eslAssociacaoDigitada:enviando`) | equivalente |  |
| Enviado e confirmado (`enviado`) | Sucesso (API respondeu) (`eslAssociacaoDigitada:sucesso`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`eslAssociacaoDigitada:erroSessao`) | equivalente |  |
| Limpar produto / voltar (`limparOuVoltar`) | Sem produto escolhido (`eslAssociacaoDigitada:semProduto`) | equivalente |  |

### Associar (família digitada) (`eslAssociacaoFamiliaDigitada`) → Associar família (etiqueta) (`eslAssociacaoFamiliaDigitada`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslAssociacaoFamiliaDigitada:conteudo`) | igual |  |
| Gateway offline (`gatewayOffline`) | Gateway offline (`eslAssociacaoFamiliaDigitada:gatewayOffline`) | igual |  |
| Leitor de etiqueta (câmera) (`leitorEtiqueta`) | Lendo etiqueta (câmera) (`eslAssociacaoFamiliaDigitada:lendoEtiqueta`) | equivalente |  |
| Associando (`associando`) | Enviando foto (`eslAssociacaoFamiliaDigitada:enviando`) | equivalente |  |
| Enviado e confirmado (`enviado`) | Sucesso (API respondeu) (`eslAssociacaoFamiliaDigitada:sucesso`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`eslAssociacaoFamiliaDigitada:erroSessao`) | equivalente |  |
| Limpar produto / voltar (`limparOuVoltar`) | Conteúdo (`eslAssociacaoFamiliaDigitada:conteudo`) | equivalente |  |

### Leitor ESL · multiassociação (`leitorEslMulti`) → Leitor ESL · multiassociação (`leitorEslMulti`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslMulti:conteudo`) | igual |  |
| Buscando template (`buscandoTemplate`) | Buscando template (`leitorEslMulti:buscandoTemplate`) | igual |  |
| Falha no template (`snackbarTemplateFalhou`) | Falha no template (`leitorEslMulti:templateFalhou`) | equivalente |  |
| Etiqueta lida (`etiquetaLida`) | Etiqueta lida (`leitorEslMulti:etiquetaLida`) | igual |  |
| Com produtos (`comProdutos`) | Com produtos (`leitorEslMulti:comProdutos`) | igual |  |
| Limite do template (`limiteAtingido`) | Limite do template (`leitorEslMulti:limiteAtingido`) | igual |  |
| Produto não encontrado (`snackbarProdutoNaoEncontrado`) | Produto não encontrado (`leitorEslMulti:produtoNaoEncontrado`) | equivalente |  |
| Etiqueta enviada (`enviadoFila`) | Enviado e confirmado (`leitorEslMulti:enviado`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`leitorEslMulti:erroSessao`) | equivalente |  |

### Multiassociação · revisão (título "Template") (`eslMultiRevisao`) → Multiassociação · itens (`eslMultiRevisao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslMultiRevisao:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`eslMultiRevisao:vazio`) | igual |  |
| Voltar (`voltar`) | Conteúdo (`eslMultiRevisao:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Template da ESL (`eslTemplate`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. O template da multiassociação vem da API (leitorEslMulti: buscandoTemplate, semTemplate). Origem: `v2: br/com/pricefy/view/menus/associateEletronicTags/MultiAssociateMLKit.java:117-121`.

### Revisão (desassociação) (`eslRevisao`) → Revisão (desassociação) (`eslRevisao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslRevisao:conteudo`) | igual |  |
| Popup confirmar desassociação (`dialogConfirmar`) | Confirmar (`eslRevisao:confirmar`) | equivalente |  |
| Enviando foto (`enviando`) | Enviando foto (`eslRevisao:enviando`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Etiquetas eletrônicas · Desassociação finalizada (`esl:desassociacaoFinalizada`) | equivalente |  |
| Erro do ViewModel (`dialogErro`) | Erro (`eslRevisao:erro`) | equivalente |  |

### Revisão · fila de processo (`eslExplorador`) → Fila de processo (sessão) (`eslExplorador`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslExplorador:conteudo`) | igual |  |
| Contador associação (`contadorAssociacao`) | Conteúdo (`eslExplorador:conteudo`) | equivalente |  |
| Contador desassociação (`contadorDesassociacao`) | Sessão de desassociação (`eslExplorador:desassociacao`) | equivalente |  |
| Item com erro (`itemErro`) | Sessão com erros (`eslExplorador:comErros`) | equivalente |  |
| Item com sucesso (`itemSucesso`) | Conteúdo (`eslExplorador:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Item processando (`itemProcessando`) | Conteúdo (`eslExplorador:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sessão com erros (`comErros`) | Sessão com erros (`eslExplorador:comErros`) | igual |  |
| Sessão sem erros (`semErros`) | Conteúdo (`eslExplorador:conteudo`) | equivalente |  |
| Carregando (`carregando`) | Carregando (`eslExplorador:carregando`) | igual |  |
| Erro do ViewModel (`dialogErro`) | Erro (`eslExplorador:erro`) | equivalente |  |

### Pendências (`eslPendencias`) → Pendências (`eslPendencias`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslPendencias:conteudo`) | igual |  |

### Pendências · aba (Associar/Desassociar) (`eslPendenciasPagina`) → Pendências · aba (Associar/Desassociar) (`eslPendenciasPagina`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`eslPendenciasPagina:conteudo`) | igual |  |
| Item com etiqueta (`tagEtiqueta`) | Conteúdo (`eslPendenciasPagina:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Item sem etiqueta (`tagSemEtiqueta`) | Conteúdo (`eslPendenciasPagina:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Carregando (`carregando`) | Carregando (`eslPendenciasPagina:carregando`) | igual |  |
| Vazio (`vazio`) | Vazio (`eslPendenciasPagina:vazio`) | igual |  |
| Erro (`erro`) | Erro (`eslPendenciasPagina:erro`) | igual |  |
| Ação em pendência de família (`acaoFamilia`) | Conteúdo (`eslPendenciasPagina:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |
| Ação em pendência de produto (`acaoProduto`) | Conteúdo (`eslPendenciasPagina:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Leitor ESL · reassociar produto (`leitorEslReassociar`) → Leitor ESL · reassociar produto (`leitorEslReassociar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslReassociar:conteudo`) | igual |  |
| Leitura do próprio GTIN (`ignoraGtin`) | Conteúdo (`leitorEslReassociar:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Etiqueta enviada (`enviadoFila`) | Sucesso (API respondeu) (`leitorEslReassociar:sucesso`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`leitorEslReassociar:erroSessao`) | equivalente |  |
| Finalizar (`finalizar`) | Etiquetas eletrônicas · Conteúdo (`esl:conteudo`) | equivalente |  |

### Leitor ESL · reassociar família (`leitorEslReassociarFamilia`) → Leitor ESL · reassociar família (`leitorEslReassociarFamilia`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorEslReassociarFamilia:conteudo`) | igual |  |
| Leitura do próprio GTIN (`ignoraGtin`) | Conteúdo (`leitorEslReassociarFamilia:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Etiqueta enviada (`enviadoFila`) | Sucesso (API respondeu) (`leitorEslReassociarFamilia:sucesso`) | equivalente |  |
| Popup erro ao criar sessão (`dialogErroSessao`) | Erro ao abrir sessão (`leitorEslReassociarFamilia:erroSessao`) | equivalente |  |
| Finalizar (`finalizar`) | Etiquetas eletrônicas · Conteúdo (`esl:conteudo`) | equivalente |  |


## Pratos

### Associar Pratos (`pratos`) → Pratos (associar) (`pratos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`pratos:conteudo`) | igual |  |
| Acesso pelo menu (permissões) (`menuPermissao`) | Conteúdo (`pratos:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |

### Associar Pratos · Principal (`pratosPrincipal`) → Associar Pratos · Principal (`pratosPrincipal`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`pratosPrincipal:conteudo`) | igual |  |
| Gateway offline (`gatewayOffline`) | Gateway offline (`pratosPrincipal:gatewayOffline`) | igual |  |
| Prato escolhido (`pratoSelecionado`) | Prato escolhido (`pratosPrincipal:pratoSelecionado`) | igual |  |
| Botão Associar habilitado (`botaoAssociarHabilitado`) | Conteúdo (`pratosPrincipal:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Leitor de etiqueta (câmera) (`leitorEtiqueta`) | Lendo etiqueta (câmera) (`pratosPrincipal:lendoEtiqueta`) | equivalente |  |
| Associando (`associando`) | Enviando foto (`pratosPrincipal:enviando`) | equivalente |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`pratosPrincipal:sucesso`) | igual |  |
| Popup prato não encontrado (`dialogPratoNaoEncontrado`) | Prato não encontrado (`pratosPrincipal:pratoNaoEncontrado`) | equivalente |  |
| Popup etiqueta não sincronizada (`dialogEtiquetaNaoEncontrada`) | Etiqueta não sincronizada (`pratosPrincipal:etiquetaNaoSincronizada`) | equivalente |  |
| Popup erro genérico (`dialogErroGenerico`) | Erro da API (`pratosPrincipal:erroGenerico`) | equivalente |  |
| Enter com campo vazio (`enterSemEtiqueta`) | Etiqueta em branco (`pratosPrincipal:etiquetaVazia`) | equivalente |  |
| Limpar prato (`limparPrato`) | Conteúdo (`pratosPrincipal:conteudo`) | equivalente |  |

### Associar Pratos · Erros (`pratosErros`) → Pratos · erros (`pratosErros`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`pratosErros:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`pratosErros:carregando`) | igual |  |
| Vazio (`vazio`) | Vazio (`pratosErros:vazio`) | igual |  |
| Popup de detalhes (`dialogDetalhes`) | Conteúdo (`pratosErros:conteudo`) | equivalente | Os detalhes do erro abrem no próprio item (expandir). |

### Pesquisa um prato (`pratoBusca`) → Pesquisa um prato (`pratoBusca`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`pratoBusca:conteudo`) | igual |  |
| Texto digitado (`digitando`) | Conteúdo (`pratoBusca:conteudo`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Buscando (`buscando`) | Carregando (`pratoBusca:carregando`) | equivalente |  |
| Resultados (`resultados`) | Conteúdo (`pratoBusca:conteudo`) | equivalente | A busca mostra os resultados no próprio conteúdo. |
| Busca vazia (`buscaLimpa`) | Busca vazia (`pratoBusca:buscaLimpa`) | igual |  |
| Seleção automática (`autoSelecao`) | Conteúdo (`pratoBusca:conteudo`) | equivalente | A busca mostra os resultados no próprio conteúdo. |


## Facing

### Leitor de código (facing) (`leitorFacing`) → Leitor de código (facing) (`leitorFacing`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorFacing:conteudo`) | igual |  |
| Zoom alterado (`zoomSelecionado`) | Zoom alterado (`leitorFacing:zoomSelecionado`) | igual |  |
| Busca manual de produto (`buscaManual`) | Busca manual de produto (`leitorFacing:buscaManual`) | igual |  |
| Buscando (`buscando`) | Buscando (`leitorFacing:buscando`) | igual |  |
| Produto encontrado (`produtoEncontrado`) | Produto encontrado (`leitorFacing:produtoEncontrado`) | igual |  |
| Erro (`toastErro`) | Erro (`leitorFacing:toastErro`) | igual |  |

### Configurar Facing (`facingConfig`) → Configurar facing (`facingConfig`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`facingConfig:conteudo`) | igual |  |
| Lista de formatos (`listaCarregada`) | Conteúdo (`facingConfig:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Formatos filtrados pelo parâmetro do motor (`filtradoPorParametroMotor`) | Conteúdo (`facingConfig:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem parâmetro do motor (`semParametroMotor`) | Sem parâmetro do motor (`facingConfig:semParametroMotor`) | igual |  |
| Quantidade zero (`limiteMinimo`) | Quantidade zero (`facingConfig:limiteMinimo`) | igual |  |
| Quantidade 99 (`limiteMaximo`) | Quantidade 99 (`facingConfig:limiteMaximo`) | igual |  |
| Salvar habilitado (`salvarHabilitado`) | Salvar habilitado (`facingConfig:salvarHabilitado`) | igual |  |
| Salvo (`salvo`) | Salvo (`facingConfig:salvo`) | igual |  |
| Erro (`toastErro`) | Erro (`facingConfig:toastErro`) | igual |  |
| Teclado aberto (`tecladoAberto`) | Teclado aberto (`facingConfig:tecladoAberto`) | igual |  |

### Alteração salva (facing) (`facingConfirmacao`) → Alteração salva (facing) (`facingConfirmacao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`facingConfirmacao:conteudo`) | igual |  |


## Fitas

### Fitas (`fitas`) → Fitas (`fitas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitas:conteudo`) | igual |  |
| Baixando dinâmicas de cartaz (`carregandoDinamicas`) | Baixando dinâmicas de cartaz (`fitas:carregandoDinamicas`) | igual |  |
| Falha nas dinâmicas (`erroDinamicas`) | Falha nas dinâmicas (`fitas:erroDinamicas`) | igual |  |
| Sem dinâmica FITA (`semDinamicaFita`) | Sem dinâmica FITA (`fitas:semDinamicaFita`) | igual |  |
| Nova fita (`novaFita`) | Nova fita (`fitas:novaFita`) | igual |  |

### Nova fita (`fitaNova`) → Nova fita (`fitaNova`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitaNova:conteudo`) | igual |  |
| Teclado aberto (`tecladoAberto`) | Teclado aberto (`fitaNova:tecladoAberto`) | igual |  |
| Carregando campos (`carregandoCampos`) | Carregando campos (`fitaNova:carregandoCampos`) | igual |  |
| Sem dinâmica FITA (`semDinamicaFita`) | Sem dinâmica FITA (`fitaNova:semDinamicaFita`) | igual |  |
| Erro na geração (`dialogErroModelo`) | Erro na geração (`fitaNova:dialogErroModelo`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`fitaNova:sucesso`) | igual |  |

### Fita · Configurar (`fitaConfig`) → Fita · 1 Configurar (`fitaConfig`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitaConfig:conteudo`) | igual |  |
| Só um formato (`formatoUnico`) | Só um formato (`fitaConfig:formatoUnico`) | igual |  |
| Só um tema (`temaUnico`) | Só um tema (`fitaConfig:temaUnico`) | igual |  |
| PRÓXIMO desabilitado (`proximoDesabilitado`) | PRÓXIMO desabilitado (`fitaConfig:proximoDesabilitado`) | igual |  |
| Teclado aberto (`tecladoAberto`) | Teclado aberto (`fitaConfig:tecladoAberto`) | igual |  |
| Estados de campo (`estadosDeCampo`) | Estados de campo (`fitaConfig:estadosDeCampo`) | igual |  |

### Fita · Visualizar (`fitaVisualizar`) → Fita · 2 Revisar e imprimir (`fitaVisualizar`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitaVisualizar:conteudo`) | igual |  |
| Carregando pré-visualização (`carregandoPreview`) | Carregando pré-visualização (`fitaVisualizar:carregandoPreview`) | igual |  |
| Imprimir desabilitado (`imprimirDesabilitado`) | Imprimir desabilitado (`fitaVisualizar:imprimirDesabilitado`) | igual |  |
| Escolher impressora (`dialogSelecaoImpressora`) | Sem impressora (`fitaVisualizar:semImpressora`) | equivalente | A escolha da impressora abre Conexões de impressora. |
| Imprimindo (`imprimindo`) | Imprimindo (`fitaVisualizar:imprimindo`) | igual |  |
| Erro de impressora (`dialogErroImpressora`) | Erro de impressora (`fitaVisualizar:dialogErroImpressora`) | igual |  |
| Erro ao preparar fita (`erroPrepararFita`) | Erro ao preparar fita (`fitaVisualizar:erroPrepararFita`) | igual |  |
| Sucesso (API respondeu) (`sucesso`) | Sucesso (API respondeu) (`fitaVisualizar:sucesso`) | igual |  |
| Erro ao salvar (genérico) (`dialogErroSalvar`) | Erro ao salvar (genérico) (`fitaVisualizar:dialogErroSalvar`) | igual |  |

### Enviado para impressão (fita) (`fitaSucesso`) → Fita enviada para impressão (`fitaSucesso`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitaSucesso:conteudo`) | igual |  |
| Texto do botão personalizado (`mensagemCustomizada`) | Texto do botão personalizado (`fitaSucesso:mensagemCustomizada`) | igual |  |
| Voltar (`voltar`) | Conteúdo (`fitaSucesso:conteudo`) | navegação | Não é estado visual: é a ação que a tela faz; no v2 novo a mesma ação leva ao destino equivalente. |

### Fita · Dinâmica (`fitaDinamica`) → Fita · Dinâmica (`fitaDinamica`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`fitaDinamica:conteudo`) | igual |  |

### Fita · Campos (sem uso) (`fitaCampos`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/fitas/FitasFieldsFragment.java:37`.

### Fita · Formato (sem uso) (`fitaFormato`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/fitas/CartazSelectFragment.java:21`.


## Rebaixa

### Solicitação de Rebaixa · buscar produto (`rebaixaBusca`) → Rebaixa · 1 Produto (`rebaixaBusca`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaBusca:conteudo`) | igual |  |
| Buscando (`buscando`) | Buscando (`rebaixaBusca:buscando`) | igual |  |
| Produto encontrado (`produtoEncontrado`) | Produto encontrado (`rebaixaBusca:produtoEncontrado`) | igual |  |
| Nenhum produto (`semResultado`) | Nenhum produto (`rebaixaBusca:semResultado`) | igual |  |
| Erro (`toastErro`) | Erro (`rebaixaBusca:toastErro`) | igual |  |
| Leitor de EAN (`leitorEan`) | Conteúdo (`rebaixaBusca:conteudo`) | equivalente |  |

### Leitor de código (rebaixa) (`leitorRebaixa`) → Leitor de código (rebaixa) (`leitorRebaixa`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`leitorRebaixa:conteudo`) | igual |  |
| Zoom alterado (`zoomSelecionado`) | Zoom alterado (`leitorRebaixa:zoomSelecionado`) | igual |  |
| Busca manual de produto (`buscaManual`) | Busca manual de produto (`leitorRebaixa:buscaManual`) | igual |  |
| Buscando (`buscando`) | Buscando (`leitorRebaixa:buscando`) | igual |  |
| Produto encontrado (`produtoEncontrado`) | Produto encontrado (`leitorRebaixa:produtoEncontrado`) | igual |  |
| Nenhum produto (`semResultado`) | Nenhum produto (`leitorRebaixa:semResultado`) | igual |  |
| Erro (`toastErro`) | Erro (`leitorRebaixa:toastErro`) | igual |  |

### Solicitação de Rebaixa · produto (`rebaixaProduto`) → Solicitação de Rebaixa · produto (`rebaixaProduto`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaProduto:conteudo`) | igual |  |

### Solicitação de Rebaixa · fotos (`rebaixaFotos`) → Rebaixa · 2 Fotos (`rebaixaFotos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaFotos:conteudo`) | igual |  |
| Com fotos (`comFotos`) | Com fotos (`rebaixaFotos:comFotos`) | igual |  |
| Duas fotos (limite) (`limiteFotos`) | Duas fotos (limite) (`rebaixaFotos:limiteFotos`) | igual |  |
| Foto removida (`fotoRemovida`) | Foto removida (`rebaixaFotos:fotoRemovida`) | igual |  |

### Solicitação de Rebaixa · formulário (`rebaixaFormulario`) → Rebaixa · 3 Dados (`rebaixaFormulario`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaFormulario:conteudo`) | igual |  |
| Preço atual indisponível (`precoNaoEncontrado`) | Preço atual indisponível (`rebaixaFormulario:precoNaoEncontrado`) | igual |  |
| Preço atual encontrado (`precoEncontrado`) | Conteúdo (`rebaixaFormulario:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Formulário válido (`formularioValido`) | Formulário válido (`rebaixaFormulario:formularioValido`) | igual |  |
| Enviando foto (`enviando`) | Enviando foto (`rebaixaFormulario:enviando`) | igual |  |
| Aviso de erro (`dialogErroSolicitacao`) | Aviso de erro (`rebaixaFormulario:dialogErroSolicitacao`) | igual |  |
| Solicitação criada (`dialogSucesso`) | Solicitação criada (`rebaixaFormulario:dialogSucesso`) | igual |  |
| Escolhendo data (`seletorData`) | Escolhendo data (`rebaixaFormulario:seletorData`) | igual |  |

### Foto (tela cheia) (`rebaixaFoto`) → Foto em tela cheia (`rebaixaFoto`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaFoto:conteudo`) | igual |  |
| Foto do servidor (`fotoRemota`) | Foto do servidor (`rebaixaFoto:fotoRemota`) | igual |  |

### Detalhe da solicitação (`rebaixaDetalhe`) → Detalhe da solicitação (`rebaixaDetalhe`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixaDetalhe:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`rebaixaDetalhe:carregando`) | igual |  |
| Aprovada (`aprovado`) | Aprovada (`rebaixaDetalhe:aprovado`) | igual |  |
| Aprovada (status 4) (`aprovadoStatus4`) | Aprovada (status 4) (`rebaixaDetalhe:aprovadoStatus4`) | igual |  |
| Reprovada (`reprovado`) | Reprovada (`rebaixaDetalhe:reprovado`) | igual |  |
| Sem comentário (`semComentario`) | Sem comentário (`rebaixaDetalhe:semComentario`) | igual |  |
| Com comentário do aprovador (`comComentario`) | Com comentário do aprovador (`rebaixaDetalhe:comComentario`) | igual |  |
| Abrir foto (`previewFoto`) | Abrir foto (`rebaixaDetalhe:previewFoto`) | igual |  |

### Lista de rebaixas (antiga) (`rebaixaLista`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/demote/DemoteListActivity.java:30`.


## Consulta de produto

### Produtos (`consulta`) → Consulta de produto (`consulta`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`consulta:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`consulta:vazio`) | igual |  |
| Leitor de código (`leitorCodigo`) | Conteúdo (`consulta:conteudo`) | equivalente |  |
| Carregando (`carregando`) | Consultando produto (`consulta:consultando`) | equivalente |  |
| Produto encontrado (`produtoEncontrado`) | Detalhes do produto · Conteúdo (`consultaDetalhe:conteudo`) | equivalente |  |
| Produto não encontrado (`dialogProdutoNaoEncontrado`) | Não encontrado (`consulta:naoEncontrado`) | equivalente |  |

### Detalhes do produto (`consultaDetalhe`) → Detalhes do produto (`consultaDetalhe`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`consultaDetalhe:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`consultaDetalhe:carregando`) | igual |  |
| Sem código de barras (`semBarcode`) | Conteúdo (`consultaDetalhe:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Com foto do produto (`comImagem`) | Com foto do produto (`consultaDetalhe:comImagem`) | igual |  |
| Sem preço/promoção (`semPrecoPromocao`) | Sem preço/promoção (`consultaDetalhe:semPrecoPromocao`) | igual |  |
| GTINs adicionais (`gtinsAdicionais`) | GTINs adicionais (`consultaDetalhe:gtinsAdicionais`) | igual |  |
| Produto sem informações (`erroProduto`) | Produto sem informações (`consultaDetalhe:erroProduto`) | igual |  |
| Sem permissão Localizar (`semPermissaoLocalizar`) | Sem permissão Localizar (`consultaDetalhe:semPermissaoLocalizar`) | igual |  |
| Localizando etiqueta (`localizando`) | Localizando etiqueta (`consultaDetalhe:localizando`) | igual |  |
| LED piscando (`dialogLocalizarSucesso`) | LED piscando (`consultaDetalhe:localizarSucesso`) | equivalente |  |
| Erro ao localizar (`dialogLocalizarErro`) | Erro ao localizar (`consultaDetalhe:localizarErro`) | equivalente |  |
| Sem conexão (`dialogSemConexao`) | Sem internet (`consultaDetalhe:offline`) | equivalente |  |


## Comunicados

### Comunicados (`comunicados`) → Comunicados (`comunicados`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`comunicados:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`comunicados:vazio`) | igual |  |
| Carregando (`carregando`) | Carregando (`comunicados:carregando`) | igual |  |
| Erro (`erro`) | Erro (`comunicados:erro`) | igual |  |
| Retorno do detalhe (`retornoDetalhe`) | Removido após baixar (`comunicados:removidoAposAcao`) | equivalente |  |
| Assistente de impressão (`assistenteImpressao`) | Conteúdo (`comunicados:conteudo`) | equivalente | O assistente de impressão foi juntado à lista (R5). |

### Assistente · comunicados (`assistenteComunicados`) → Assistente · comunicados (`assistenteComunicados`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`assistenteComunicados:conteudo`) | igual |  |
| Sem impressora para o formato (`semImpressoraFormato`) | Sem impressora para o formato (`assistenteComunicados:semImpressoraFormato`) | igual |  |
| Com impressora (`comImpressora`) | Conteúdo (`assistenteComunicados:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Vazio (`vazio`) | Vazio (`assistenteComunicados:vazio`) | igual |  |
| Erro (`erro`) | Erro (`assistenteComunicados:erro`) | igual |  |
| Abrir detalhe (`abrirDetalhe`) | Detalhe do comunicado · Conteúdo (`comunicadoDetalhe:conteudo`) | equivalente |  |
| Removido após baixar (`removidoAposAcao`) | Removido após baixar (`assistenteComunicados:removidoAposAcao`) | igual |  |

### Detalhe do comunicado (`comunicadoDetalhe`) → Detalhe do comunicado (`comunicadoDetalhe`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`comunicadoDetalhe:conteudo`) | igual |  |
| Vigência indeterminada (`vigenciaIndeterminada`) | Vigência indeterminada (`comunicadoDetalhe:vigenciaIndeterminada`) | igual |  |
| Somente download (`somenteDownload`) | Somente download (`comunicadoDetalhe:somenteDownload`) | igual |  |
| Somente imprimir (`somenteImprimir`) | Somente imprimir (`comunicadoDetalhe:somenteImprimir`) | igual |  |
| Baixando PDF (`baixando`) | Baixando PDF (`comunicadoDetalhe:baixando`) | igual |  |
| Selecionar impressora (`dialogSelecionarImpressora`) | Escolher impressora (`comunicadoDetalhe:selecionarImpressora`) | equivalente |  |
| Impresso (`impressoSucesso`) | Impresso (`comunicadoDetalhe:impressoSucesso`) | igual |  |
| Erro (`erro`) | Erro (`comunicadoDetalhe:erro`) | igual |  |


## Histórico

### Histórico · Lotes (`historicoLotes`) → Histórico · Lotes (`historicoLotes`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`historicoLotes:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`historicoLotes:vazio`) | igual |  |
| Paginação (`paginacao`) | Paginação (`historicoLotes:paginacao`) | igual |  |
| Baixando comunicado (`baixandoComunicado`) | Baixando comunicado (`historicoLotes:baixandoComunicado`) | igual |  |
| Abrir lote (`abrirLote`) | Lote de etiquetas · imprimir · Reimpressão pelo histórico (`loteEtiquetas:historico`) | equivalente |  |

### Histórico · Avulsos (`historicoAvulsos`) → Histórico · Avulsos (`historicoAvulsos`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`historicoAvulsos:conteudo`) | igual |  |
| Vazio (`vazio`) | Vazio (`historicoAvulsos:vazio`) | igual |  |
| Carrega ao selecionar aba (`carregamentoAoSelecionarAba`) | Carrega ao selecionar aba (`historicoAvulsos:carregamentoAoSelecionarAba`) | igual |  |
| Paginação (`paginacao`) | Paginação (`historicoAvulsos:paginacao`) | igual |  |
| Abrir lote (`abrirLote`) | Lote de etiquetas · imprimir · Reimpressão pelo histórico (`loteEtiquetas:historico`) | equivalente |  |

### Histórico de impressão (activity antiga) (`historicoActivityAntiga`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/printHistoric/PrintHistoryActivity.java:17`.

### Histórico · aba de itens (antiga) (`historicoAbaItens`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/printHistoric/PrintHistoryFragmentTabItems.java:18`.

### Histórico · avulsos (antigo) (`historicoAvulsosAntigo`) → removida

Código morto no v2 atual (sem caminho no app; ver o motivo e o arquivo:linha na tela). Não volta no v2 novo. Origem: `v2: br/com/pricefy/view/menus/printHistoric/ItemHistoricPrintAvulsos.java:18`.


## Positivação

### Positivação (`positivacao`) → Positivação (`positivacao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`positivacao:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`positivacao:carregando`) | igual |  |
| Recarregando após positivar (`recarregandoAposPositivar`) | Atualizando após positivar (`positivacao:recarregando`) | equivalente |  |
| Erro (`toastErro`) | Erro (`positivacao:erro`) | equivalente |  |

### Positivação · grade de fotos (`positivacaoGrade`) → Positivação · grade de fotos (`positivacaoGrade`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`positivacaoGrade:conteudo`) | igual |  |
| Aba Pendentes (isTab0) (`abaPendentes`) | Conteúdo (`positivacaoGrade:conteudo`) | equivalente |  |
| Aba Positivados (`abaPositivados`) | Aba Positivados (`positivacaoGrade:positivados`) | equivalente |  |
| Carregando miniaturas (`carregandoMiniaturas`) | Carregando (`positivacaoGrade:carregando`) | equivalente |  |
| Miniatura indisponível (`semMiniatura`) | Miniatura indisponível (`positivacaoGrade:semMiniatura`) | igual |  |
| Sem descrição secundária (`semDescricaoSecundaria`) | Conteúdo (`positivacaoGrade:conteudo`) | variação | Mesma tela com outros dados ou permissões: o v2 novo aplica a mesma regra no conteúdo. |
| Sem departamento (`semDepartamento`) | Sem departamento (`positivacaoGrade:semDepartamento`) | igual |  |
| Vazio (`vazio`) | Vazio (`positivacaoGrade:vazio`) | igual |  |
| Pendente sem permissão de positivar (`cliquePendenteSemPermissao`) | Sem permissão de positivar (`positivacaoGrade:semPermissaoPositivar`) | equivalente |  |
| Positivar (câmera) (`cliquePendenteComPermissao`) | Câmera da positivação · Conteúdo (`camera:conteudo`) | equivalente |  |
| Câmera negada (`toastSemPermissaoCamera`) | Sem permissão de câmera (`positivacaoGrade:semPermissaoCamera`) | equivalente |  |
| Abrir positivação (`cliquePositivado`) | Positivação · foto · Conteúdo (`positivacaoImagem:conteudo`) | equivalente |  |

### Positivação · foto (`positivacaoImagem`) → Positivação · foto (`positivacaoImagem`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`positivacaoImagem:conteudo`) | igual |  |
| Sem permissão de positivar de novo (`semPermissaoPositivarNovamente`) | Sem permissão de positivar de novo (`positivacaoImagem:semPermissaoPositivarNovamente`) | igual |  |
| Câmera negada (`toastSemPermissaoCamera`) | Sem permissão de câmera (`positivacaoImagem:semPermissaoCamera`) | equivalente |  |
| Enviando foto (`enviando`) | Enviando foto (`positivacaoImagem:enviando`) | igual |  |
| Foto atualizada (`fotoAtualizada`) | Foto atualizada (`positivacaoImagem:fotoAtualizada`) | igual |  |
| Erro (`toastErro`) | Erro (`positivacaoImagem:erro`) | equivalente |  |

### Câmera (`camera`) → Câmera da positivação (`camera`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`camera:conteudo`) | igual |  |
| Carregando miniatura (`carregandoMiniatura`) | Carregando miniatura (`camera:carregandoMiniatura`) | igual |  |
| Miniatura carregada (`miniaturaCarregada`) | Conteúdo (`camera:conteudo`) | equivalente |  |
| Miniatura indisponível (`semMiniatura`) | Miniatura indisponível (`camera:semMiniatura`) | igual |  |
| Modelo em paisagem (`modeloPaisagem`) | Modelo em paisagem (`camera:modeloPaisagem`) | igual |  |
| Aparelho deitado (`orientacaoPaisagemDispositivo`) | Aparelho deitado (`camera:orientacaoPaisagemDispositivo`) | igual |  |
| Sem permissão de câmera (`semPermissaoCamera`) | Sem permissão de câmera (`camera:semPermissaoCamera`) | igual |  |
| Falha ao configurar câmera (`toastFalhaConfiguracao`) | Falha ao abrir a câmera (`camera:falhaCamera`) | equivalente |  |
| Foto capturada (`fotoCapturada`) | Confirmar foto · Conteúdo (`cameraConfirmacao:conteudo`) | equivalente |  |

### Confirmar foto (`cameraConfirmacao`) → Confirmar foto (`cameraConfirmacao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`cameraConfirmacao:conteudo`) | igual |  |


## Impressão

### Buscar nova impressora (`buscarImpressoras`) → Conexões de impressora (`impressoras`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`impressoras:conteudo`) | equivalente |  |
| Verificando bluetooth (`verificandoBluetooth`) | Buscando (`impressoras:buscando`) | equivalente |  |
| Procurando impressoras (`procurando`) | Buscando (`impressoras:buscando`) | equivalente |  |
| Vazio (`vazio`) | Sem impressora (`impressoras:semImpressora`) | equivalente |  |
| Dispositivo não é impressora (`naoEhImpressora`) | Falha ao conectar (`impressoras:falha`) | equivalente | O aparelho que não é impressora mostra o aviso de falha. |
| Bluetooth não ligado (`bluetoothRecusado`) | Bluetooth desligado (`impressoras:btDesligado`) | equivalente |  |
| Conectado (`conectado`) | Conteúdo (`impressoras:conteudo`) | equivalente |  |

### Conectar Impressora Portátil (`impressoras`) → Conexões de impressora (`impressoras`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`impressoras:conteudo`) | igual |  |
| Impressora conectada (`impressoraConectada`) | Conteúdo (`impressoras:conteudo`) | equivalente |  |
| Nenhuma impressora salva (`semImpressoraSalva`) | Sem impressora (`impressoras:semImpressora`) | equivalente |  |
| Desconectada (`desconectada`) | Falha ao conectar (`impressoras:falha`) | equivalente | A impressora salva aparece desconectada com Conectar. |
| Carregando (`carregando`) | Buscando (`impressoras:buscando`) | equivalente |  |
| Permissão bluetooth negada (`semPermissaoBluetooth`) | Sem permissão (`impressoras:semPermissao`) | equivalente |  |
| Bluetooth desligado (`bluetoothDesligado`) | Bluetooth desligado (`impressoras:btDesligado`) | equivalente |  |
| Falha ao conectar (`erroConexao`) | Falha ao conectar (`impressoras:falha`) | equivalente |  |

### Assistente de impressão (host) (`assistenteImpressao`) → Assistente de impressão (host) (`assistenteImpressao`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`assistenteImpressao:conteudo`) | igual |  |
| Sem conexão do assistente (`semConexao`) | Sem conexão do assistente (`assistenteImpressao:semConexao`) | igual |  |
| Voltar (`voltar`) | Voltar (`assistenteImpressao:voltar`) | igual |  |

### Assistente · tela (`assistenteTela`) → Assistente · tela (`assistenteTela`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`assistenteTela:conteudo`) | igual |  |
| Sem conexão/tela (`semScreen`) | Sem conexão/tela (`assistenteTela:semScreen`) | igual |  |

### Qual caminho você quer seguir? (`assistenteInicio`) → Qual caminho você quer seguir? (`assistenteInicio`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`assistenteInicio:conteudo`) | igual |  |
| Salvando (`salvando`) | Salvando (`assistenteInicio:salvando`) | igual |  |
| Salvo (`sucessoSalvar`) | Salvo (`assistenteInicio:sucessoSalvar`) | igual |  |
| Alguns com inconsistência (`dialogErrosParciais`) | Alguns com inconsistência (`assistenteInicio:dialogErrosParciais`) | igual |  |
| Todos com inconsistência (`dialogErrosTotais`) | Todos com inconsistência (`assistenteInicio:dialogErrosTotais`) | igual |  |
| Imprimir com Shelf (`imprimirComShelf`) | Imprimir na gôndola · Conteúdo (`assistenteImprimirGondola:conteudo`) | equivalente |  |

### Imprimir na gôndola (`assistenteImprimirGondola`) → Imprimir na gôndola (`assistenteImprimirGondola`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`assistenteImprimirGondola:conteudo`) | igual |  |
| Sem opção de fundo (`semOpcaoFundo`) | Sem opção de fundo (`assistenteImprimirGondola:semOpcaoFundo`) | igual |  |
| Imprimir sem fundo (`semFundo`) | Imprimir sem fundo (`assistenteImprimirGondola:semFundo`) | igual |  |
| Imprimir com fundo (`comFundo`) | Imprimir com fundo (`assistenteImprimirGondola:comFundo`) | igual |  |
| Escolher impressora (`dialogSelecaoImpressora`) | Escolher impressora (`assistenteImprimirGondola:dialogSelecaoImpressora`) | igual |  |
| Gerando PDF / download (`gerandoPdf`) | Gerando PDF / download (`assistenteImprimirGondola:gerandoPdf`) | igual |  |
| Erro ao salvar PDF (`erroPdf`) | Erro ao salvar PDF (`assistenteImprimirGondola:erroPdf`) | igual |  |
| Enviado para impressão (`impresso`) | Enviado para impressão (`assistenteImprimirGondola:impresso`) | igual |  |
| Inconsistências (`dialogInconsistencias`) | Inconsistências (`assistenteImprimirGondola:dialogInconsistencias`) | igual |  |
| Sem premissa de cartazes (`semPremissa`) | Sem premissa de cartazes (`assistenteImprimirGondola:semPremissa`) | igual |  |

### Impressora (seletor) (`seletorImpressora`) → Impressora (seletor) (`seletorImpressora`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`seletorImpressora:conteudo`) | igual |  |
| Sem impressoras (`semImpressoras`) | Sem impressoras (`seletorImpressora:semImpressoras`) | igual |  |

### Cartazes/Etiquetas com problemas (`errosCartaz`) → Cartazes/Etiquetas com problemas (`errosCartaz`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`errosCartaz:conteudo`) | igual |  |
| Sem argumentos (`semArgs`) | Sem argumentos (`errosCartaz:semArgs`) | igual |  |
| Copiado (`toastCopiado`) | Copiado (`errosCartaz:toastCopiado`) | igual |  |

### Adicionar impressora (`impressoraManual`) → Conexões de impressora (`impressoras`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Adicionar por endereço (`impressoras:manual`) | equivalente |  |
| Apelido vazio (`erroApelido`) | Endereço inválido (`impressoras:manualErro`) | equivalente |  |
| MAC inválido (`erroMac`) | Endereço inválido (`impressoras:manualErro`) | equivalente |  |
| Conectando (`conectando`) | Buscando (`impressoras:buscando`) | equivalente |  |
| Falha ao conectar (`erroConexao`) | Falha ao conectar (`impressoras:falha`) | equivalente |  |


## Mais

### Histórico (`historico`) → Histórico (`historico`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`historico:conteudo`) | igual |  |
| Sem swipe entre abas (`semSwipe`) | Sem swipe entre abas (`historico:semSwipe`) | igual |  |
| Aba Avulsos (`abaAvulsos`) | Histórico · Avulsos · Conteúdo (`historicoAvulsos:conteudo`) | equivalente |  |

### Rebaixas (`rebaixas`) → Rebaixas (`rebaixas`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`rebaixas:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`rebaixas:carregando`) | igual |  |
| Vazio (`vazio`) | Vazio (`rebaixas:vazio`) | igual |  |
| Erro de carregamento (`erroRede`) | Erro de carregamento (`rebaixas:erroRede`) | igual |  |
| Abrir detalhe (`detalhe`) | Abrir detalhe (`rebaixas:detalhe`) | igual |  |
| Nova solicitação (`novaSolicitacao`) | Nova solicitação (`rebaixas:novaSolicitacao`) | igual |  |

### Facing (`facing`) → Facing (`facing`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`facing:conteudo`) | igual |  |
| Buscando (`buscando`) | Buscando (`facing:buscando`) | igual |  |
| Campo de busca vazio (`toastCampoVazio`) | Campo de busca vazio (`facing:toastCampoVazio`) | igual |  |
| Produto encontrado (`produtoEncontrado`) | Produto encontrado (`facing:produtoEncontrado`) | igual |  |
| Erro (`toastErro`) | Erro (`facing:toastErro`) | igual |  |
| Leitor de código (`leitorCodigo`) | Conteúdo (`facing:conteudo`) | equivalente |  |

### Ajuda (`ajuda`) → Central de ajuda (`ajuda`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`ajuda:conteudo`) | igual |  |
| Carregando (`carregando`) | Carregando (`ajuda:carregando`) | igual |  |
| HTML da API (`htmlApi`) | HTML da API (`ajuda:htmlApi`) | igual |  |
| Página de debug (hml) (`fallbackDebug`) | Página de debug (hml) (`ajuda:fallbackDebug`) | igual |  |
| Vazio (`vazio`) | Vazio (`ajuda:vazio`) | igual |  |


## Outros

### Sem conexão com a internet (`erroRede`) → Padrão · sem conexão (tela cheia) (`erroRede`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`erroRede:conteudo`) | igual |  |
| Com detalhe técnico (`nomeExcecao`) | Com detalhe técnico (`erroRede:nomeExcecao`) | igual |  |
| Tentar de novo (sessão ok) (`tentarNovamenteLogado`) | Tentar de novo (sessão ok) (`erroRede:tentarNovamenteLogado`) | igual |  |
| Tentar de novo (sem sessão) (`tentarNovamenteSemSessao`) | Tentar de novo (sem sessão) (`erroRede:tentarNovamenteSemSessao`) | igual |  |

### Scanner (câmera ML Kit) (`scanner`) → Padrão · leitor de código (tela cheia) (`scanner`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`scanner:conteudo`) | igual |  |
| Painel do leitor (`areaInflada`) | Painel do leitor (`scanner:areaInflada`) | igual |  |
| Sem permissão de câmera (`semPermissaoCamera`) | Sem permissão de câmera (`scanner:semPermissaoCamera`) | igual |  |
| Erro ao iniciar leitor (`erroProcessador`) | Erro ao iniciar leitor (`scanner:erroProcessador`) | igual |  |
| Botões ocultos (`botoesOcultos`) | Botões ocultos (`scanner:botoesOcultos`) | igual |  |
| Texto inferior (`textoInferior`) | Texto inferior (`scanner:textoInferior`) | igual |  |
| Barra de título (`toolbarVisivel`) | Barra de título (`scanner:toolbarVisivel`) | igual |  |
| Mensagem (`snackbar`) | Mensagem (`scanner:snackbar`) | igual |  |
| Impressora conectada (`impressoraConectada`) | Impressora conectada (`scanner:impressoraConectada`) | igual |  |
| Impressora desconectada (`impressoraDesconectada`) | Impressora desconectada (`scanner:impressoraDesconectada`) | igual |  |

### Diálogo de escolha (`dialogEscolha`) → Padrão · diálogo de escolha (`dialogEscolha`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`dialogEscolha:conteudo`) | igual |  |
| Sem ícone (`semIcone`) | Sem ícone (`dialogEscolha:semIcone`) | igual |  |
| Sem título (`semTitulo1`) | Sem título (`dialogEscolha:semTitulo1`) | igual |  |
| Sem texto (`semTitulo2`) | Sem texto (`dialogEscolha:semTitulo2`) | igual |  |
| Um botão (`botaoUnico`) | Um botão (`dialogEscolha:botaoUnico`) | igual |  |

### Diálogo de lista (`dialogLista`) → Padrão · escolha em lista (`dialogLista`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`dialogLista:conteudo`) | igual |  |
| Escolha única (`escolhaUnica`) | Escolha única (`dialogLista:escolhaUnica`) | igual |  |
| Escolha múltipla (`escolhaMultipla`) | Escolha múltipla (`dialogLista:escolhaMultipla`) | igual |  |
| Bloco do produto (`infoProduto`) | Bloco do produto (`dialogLista:infoProduto`) | igual |  |

### Diálogo de lista (util) (`dialogListaUtil`) → Padrão · escolha em lista (`dialogLista`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`dialogLista:conteudo`) | equivalente |  |
| Escolha única (`escolhaUnica`) | Escolha única (`dialogLista:escolhaUnica`) | equivalente |  |
| Escolha múltipla (`escolhaMultipla`) | Escolha múltipla (`dialogLista:escolhaMultipla`) | equivalente |  |
| Bloco do produto (`infoProduto`) | Bloco do produto (`dialogLista:infoProduto`) | equivalente |  |

### Diálogo simples (`dialogSimples`) → Padrão · alerta simples (`dialogSimples`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`dialogSimples:conteudo`) | igual |  |
| Com cancelar (`comCancelar`) | Com cancelar (`dialogSimples:comCancelar`) | igual |  |

### Carregando (`carregando`) → Padrão · carregando (`carregando`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`carregando:conteudo`) | igual |  |

### Pop-up (Oops!/Aviso/Confirmação/Detalhes) (`popup`) → Padrão · pop-up (erro, aviso, confirmação, detalhes) (`popup`)

| Estado no v2 atual | No v2 novo | Tipo | Nota |
|---|---|---|---|
| Conteúdo (`conteudo`) | Conteúdo (`popup:conteudo`) | igual |  |

### TestActivity (`testeActivity`) → removida

Tela de teste dos desenvolvedores. Não entra no app. Origem: `v2: v2/pricefy/domain/repository/MenuFragmentsRepository.kt:204-212`.

### TestFragment (`testeFragment`) → removida

Tela de teste dos desenvolvedores. Não entra no app. Origem: `v2: v2/pricefy/ui/fragments/TestFragment.kt:13`.

### ExampleBottomSheet (`exemploSheet`) → removida

Exemplo de componente, nunca instanciado. Não entra no app. Origem: `v2: v2/pricefy/ui/components/ExampleBottomSheet.kt:6`.

