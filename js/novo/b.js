/*
 * v2 novo — grupo b: Etiquetas eletrônicas (ESL) e Pratos.
 * Associação (produto, família, multiassociação), desassociação, pendências/reassociação, histórico, fila de processo,
 * painel (implantação) e pratos. Regra transversal: sucesso só aparece depois da resposta da API (corrige o B18 do legado).
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, listItem, emptyState, errorState, offlineState } = window.UI;
  const M = window.MOCK;
  const S = window.REG.novo;
  const add = (s) => S.push(s);
  const ALL = ["conteudo", "carregando", "vazio", "erro", "offline"];
  const G = "Etiquetas eletrônicas", GP = "Pratos";

  if (!window.__bStyle && typeof document !== "undefined" && document.head && document.head.insertAdjacentHTML) {
    window.__bStyle = true;
    document.head.insertAdjacentHTML("beforeend", `<style id="b-style">
      .b-split { display: grid; grid-template-columns: 1fr; gap: var(--sp-4); }
      .b-split .b-cam .scanner { width: 100%; aspect-ratio: 16 / 10; }
      @container app (min-width: 840px) { .b-split { grid-template-columns: minmax(320px, 1fr) minmax(340px, 440px); align-items: start; } .b-split .b-cam { position: sticky; top: 0; } .b-split .b-cam .scanner { aspect-ratio: 4 / 3; } }
      .b-step { display: flex; gap: var(--sp-3); align-items: center; padding: var(--sp-3) var(--sp-4); border-radius: var(--r-l); border: 1px solid var(--outline-variant); background: var(--surface); min-height: 64px; }
      .b-step.on { border: 2px solid var(--primary); background: var(--primary-container); color: var(--on-primary-container); padding: calc(var(--sp-3) - 1px) calc(var(--sp-4) - 1px); }
      .b-step.off { opacity: .55; }
      .b-step.bad { border: 2px solid var(--error); }
      .b-step .b-n { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-container-high); font: var(--label-l); flex: none; }
      .b-step.on .b-n, .b-step.done .b-n { background: var(--primary); color: var(--on-primary); }
      .b-step .b-k { font: var(--label-m); color: var(--on-surface-variant); }
      .b-step.on .b-k { color: inherit; opacity: .8; }
      .b-step .b-v { font: var(--title-s); overflow-wrap: anywhere; }
      .b-step .b-s { font: var(--body-s); color: var(--on-surface-variant); }
      .b-step .b-e { font: var(--body-s); color: var(--error); margin-top: 2px; }
      .b-mono { font-family: ui-monospace, "Roboto Mono", monospace; letter-spacing: .02em; }
      .b-spin { width: 18px; height: 18px; border-width: 2px; flex: none; }
      .b-check { width: 20px; height: 20px; border-radius: 4px; border: 2px solid var(--on-surface-variant); flex: none; display: grid; place-items: center; }
      .b-check.on { background: var(--primary); border-color: var(--primary); color: var(--on-primary); }
      .b-check .icon { font-size: 16px; }
      .b-donut { width: 112px; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; flex: none; }
      .b-donut > span { width: 70%; aspect-ratio: 1; border-radius: 50%; background: var(--surface); display: grid; place-items: center; text-align: center; font: var(--title-m); line-height: 1.1; }
      .b-donut small { display: block; font: var(--label-s); color: var(--on-surface-variant); }
      .b-leg { display: flex; flex-direction: column; gap: 6px; font: var(--body-m); }
      .b-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; margin-right: 8px; flex: none; }
      .b-bar { height: 8px; border-radius: 4px; background: var(--surface-container-high); overflow: hidden; }
      .b-bar > span { display: block; height: 100%; background: var(--primary); border-radius: 4px; }
    </style>`);
  }

  /* ---------- Dados de exemplo ---------- */
  const P = { name: M.product.name, code: M.product.code, gtin: M.product.gtin };
  const P2 = { name: "CERVEJA HEINEKEN LATA 350ML", code: "200145", gtin: "7896045506873" };
  const FAMS = [{ code: "F-1203", name: "ARROZ TIO JOÃO TIPO 1", n: 4 }, { code: "F-1188", name: "ARROZ BRANCO TIPO 1 5KG", n: 7 }];
  const FAM_PRODS = [["ARROZ TIO JOÃO TIPO 1 5KG", "102938", "7896006716112"], ["ARROZ TIO JOÃO TIPO 1 2KG", "102937", "7896006716105"], ["ARROZ TIO JOÃO TIPO 1 1KG", "102939", "7896006716129"], ["ARROZ TIO JOÃO PARBOILIZADO 1KG", "102951", ""]];
  const TAGS = ["4A0B9C21E3F7", "4A0B9C21E402", "4A0B9C21E3A9", "4A0B9C21E511"];
  const PLATES = [{ name: "PARMEGIANA DE FRANGO", code: "PR-0012", id: "318" }, { name: "FEIJOADA COMPLETA", code: "PR-0007", id: "305" }, { name: "SALADA CAESAR", code: "PR-0021", id: "342" }];
  const ERR = {
    produto: "Não encontramos o produto. Confira se o código buscado está correto.",
    prato: "Não encontramos o prato. Confira se o código buscado está correto.",
    etiqueta: "Não encontramos a etiqueta eletrônica. Confira se o código identificado está correto.",
    generico: "Algo deu errado, tente novamente em instantes.",
    gateway: "Gateway offline. A associação será feita e a etiqueta muda quando ele voltar a ficar online.",
  };
  const OK_MSG = { produto: "Produto associado. A mudança na etiqueta pode levar alguns segundos.", familia: "Família associada. A mudança na etiqueta pode levar alguns segundos.", prato: "Prato associado. A mudança na etiqueta pode levar alguns segundos." };

  Object.assign(window.STATE_LABELS, {
    semPendencias: "Sem pendências", semMultiAssociacao: "Multiassociação desligada", desassociacaoFinalizada: "Desassociação finalizada",
    semFamilias: "Sem associação de famílias", semProduto: "Sem produto escolhido", pratoSelecionado: "Prato escolhido", preenchido: "Etiqueta digitada",
    gatewayOffline: "Gateway offline", lendoEtiqueta: "Lendo etiqueta (câmera)", enviando: "Enviando (aguarda a API)", sucesso: "Sucesso (API respondeu)",
    produtoNaoEncontrado: "Produto não encontrado", pratoNaoEncontrado: "Prato não encontrado", etiquetaNaoSincronizada: "Etiqueta não sincronizada", erroGenerico: "Erro da API",
    erroSessao: "Erro ao abrir sessão", etiquetaVazia: "Etiqueta em branco", buscandoProduto: "Buscando produto", produtoLido: "Produto lido", enviado: "Enviado e confirmado",
    erroEnvio: "Erro no envio", buscandoFamilias: "Buscando famílias", escolherFamilia: "Escolher família", semFamilia: "Produto sem família", confirmarFamilia: "Confirmar família",
    familiaSelecionada: "Família escolhida", lerEtiqueta: "Ler etiqueta", buscandoTemplate: "Buscando template", templateFalhou: "Falha no template", etiquetaLida: "Etiqueta lida",
    comProdutos: "Com produtos", limiteAtingido: "Limite do template", semTemplate: "Etiqueta sem template", comEtiquetas: "Com etiquetas lidas", jaLida: "Etiqueta já lida",
    confirmar: "Confirmar", comErros: "Sessão com erros", desassociacao: "Sessão de desassociação", filtroErro: "Filtro Erro", reassociando: "Reassociando",
    soErros: "Só com erro", abaDesassociar: "Aba Desassociar", semEtiquetas: "Loja sem etiquetas", buscaLimpa: "Busca vazia", erroFamilias: "Erro ao buscar famílias",
  });

  /* ---------- Peças compartilhadas ---------- */
  const spin = `<span class="spinner b-spin"></span>`;
  const sub = (o) => `Cód. ${o.code}${o.gtin !== undefined ? ` · ${o.gtin ? `GTIN ${o.gtin}` : "Sem GTIN"}` : ""}`;
  const notice = (tone, icon, t1, t2, act) => `<div class="notice ${tone}">${icon === "spin" ? spin : ic(icon)}<div class="txt"><div class="t1">${t1}</div>${t2 ? `<div class="t2">${t2}</div>` : ""}${act ? `<div class="act">${act}</div>` : ""}</div></div>`;
  const step = (n, k, v, o = {}) => `<div class="b-step ${o.cls || ""}"><span class="b-n">${o.cls && o.cls.includes("done") ? ic("check", "s18") : n}</span>
    <div class="grow"><div class="b-k">${k}</div><div class="b-v">${v}</div>${o.s ? `<div class="b-s">${o.s}</div>` : ""}${o.e ? `<div class="b-e">${o.e}</div>` : ""}</div>${o.trail || ""}</div>`;
  const clearBtn = (label) => `<button class="icon-btn" aria-label="${label}">${ic("close")}</button>`;
  const manual = (label, val = "") => `<div class="row"><div class="field grow"><div class="box"><input value="${val}" inputmode="text" placeholder="${label}"></div><label class="floating">${label}</label></div><button class="btn tonal" aria-label="Confirmar código">${ic("keyboard_return")}</button></div>`;
  const camBlock = (ctx, hint) => ctx.state === "semPermissao"
    ? notice("", "no_photography", "Permita o uso da câmera", "Para ler os códigos. Enquanto isso, digite o código no campo abaixo.", `<button class="btn filled">Permitir</button>`)
    : `<div class="scanner"><div class="frame"></div><div class="laser"></div><div class="tools"><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button><button class="icon-btn" aria-label="Zoom">${ic("zoom_in")}</button></div><div class="hint">${hint}</div></div>`;
  const sheet = (title, body) => `<div class="overlay"><div class="sheet"><div class="handle"></div><div class="sheet-title">${title}</div><div class="sheet-body">${body}</div></div></div>`;
  const qRow = (tag, name, st) => {
    const map = { env: [`${spin}`, "Enviando…", "info"], ok: [ic("check_circle", "s18"), "Associada", "ok"], err: [ic("error", "s18"), "Erro", "err"], proc: [ic("schedule", "s18"), "Processando", "neutral"] };
    const [i, l, c] = map[st];
    return `<div class="list-item"><span class="txt"><span class="t1">${name}</span><span class="t2 b-mono">Etiqueta ${tag}</span>${st === "err" ? `<span class="t3" style="color:var(--error)">Etiqueta não está sincronizada com a base.</span>` : ""}</span><span class="trail"><span class="status ${c}">${i}${l}</span></span></div>`;
  };
  const queue = (rows, n) => `${sectionHead("Nesta sessão", `${n} etiquetas enviadas`, `<button class="btn text" data-go="eslExplorador">Ver fila</button>`)}<div class="list">${rows.join("")}</div>`;
  const famChoices = (go) => `<div class="col" role="radiogroup">${FAMS.map((f, i) => `<button class="choice ${i === 0 ? "on" : ""}" ${go ? `data-go="${go}"` : ""}><span class="radio"></span><span class="grow"><span class="t-title-s">${f.name}</span><span class="t-body-s muted" style="display:block">${f.code} · ${f.n} itens</span></span></button>`).join("")}</div>`;
  const famProducts = () => `<div class="list">${FAM_PRODS.map(([n, c, g]) => listItem({ tile: "inventory_2", tone: "neutral", t1: n, t2: c || g ? sub({ code: c, gtin: g }) : undefined })).join("")}</div>`;
  const famSheets = (ctx) => ctx.state === "escolherFamilia"
    ? sheet("Escolher família", `<div class="t-body-s muted">Famílias do produto ${P.name} · GTIN ${P.gtin}</div>${famChoices()}<div class="bottom-actions" style="position:static"><button class="btn text">Cancelar</button><button class="btn filled">Ver produtos da família</button></div>`)
    : ctx.state === "semFamilia"
    ? sheet("Escolher família", emptyState({ icon: "category", title: "Produto sem família", text: "Não há famílias associadas a este produto. Leia outro produto.", fill: false }) + `<button class="btn tonal block">Ler outro produto</button>`)
    : ctx.state === "confirmarFamilia"
    ? sheet(`${FAMS[0].name}`, `<div class="t-body-s muted">${FAMS[0].code} · ${FAM_PRODS.length} produtos nesta família</div>${famProducts()}<div class="bottom-actions" style="position:static"><button class="btn outlined">Voltar</button><button class="btn filled">${ic("check")}Selecionar família</button></div>`)
    : "";
  const ESL_SCAN_NOTE = "Leitura pela câmera com alternativa de digitar o código (leitor sem câmera ou etiqueta danificada) e estado sem permissão de câmera.";
  const B18_NOTE = "Corrige o B18: o v1 mostrava \"Enviado\"/sucesso antes da API responder (callbacks comentados). Agora há o estado \"Enviando…\" e o sucesso ou o erro só aparecem com a resposta.";

  /** Tela de leitor (câmera + painel de etapas). */
  function scanPage(ctx, o) {
    const offline = ctx.state === "offline";
    const body = `<div class="content"><div class="b-split">
        <div class="b-cam col">${camBlock(ctx, o.hint)}${offline ? notice("error", "cloud_off", "Sem internet", "A associação precisa de conexão. As leituras ficam pausadas até a internet voltar.") : ""}</div>
        <div class="col">${o.top || ""}${o.steps}${o.manual === false ? "" : manual(o.manualLabel || "Digitar código")}${o.below || ""}</div>
      </div></div>
      <div class="bottom-actions">${o.actions || `<button class="btn filled" data-go="${o.finishGo || "esl"}">${ic("done_all")}Finalizar</button>`}</div>`;
    return scaffold(ctx, { top: topBar(ctx, { title: o.title, subtitle: o.subtitle, back: o.back || "esl" }), body, cached: false, overlay: o.overlay || "" });
  }

  /** Associação com o item já escolhido (produto, família ou prato) e etiqueta digitada ou lida. */
  function typedPage(ctx, o) {
    const st = ctx.state, k = o.kind;
    const has = !["semProduto", "semPrato"].includes(st);
    const sending = st === "enviando", done = st === "sucesso";
    const tagVal = ["preenchido", "enviando", "sucesso", "etiquetaNaoSincronizada", "erroGenerico", "erroSessao", "produtoNaoEncontrado", "pratoNaoEncontrado", "offline"].includes(st) ? TAGS[0] : "";
    const badItem = st === "produtoNaoEncontrado" || st === "pratoNaoEncontrado";
    const itemStep = has
      ? step(1, o.k1, o.item.name, { cls: `done ${badItem ? "bad" : ""}`, s: o.itemSub, e: badItem ? ERR[k === "prato" ? "prato" : "produto"] : "", trail: sending || done ? "" : `<button class="btn text" data-go="${o.searchGo}">Trocar</button>` })
      : step(1, o.k1, o.pick, { cls: "on", s: o.pickSub, trail: "" }) + `<div class="row">${o.scanItemGo ? `<button class="btn tonal grow" data-go="${o.scanItemGo}">${ic("barcode_scanner")}Ler código</button>` : ""}<button class="btn filled grow" data-go="${o.searchGo}">${ic("search")}Buscar ${o.noun}</button></div>`;
    const tagErr = st === "etiquetaNaoSincronizada" ? ERR.etiqueta : st === "etiquetaVazia" ? "Leia ou digite o código da etiqueta antes de associar." : "";
    const field = `<div class="field ${tagErr ? "error" : ""}" ${has ? "" : `style="opacity:.5"`}><div class="box">${ic("tablet_android")}<input value="${tagVal}" ${has && !sending && !done ? "" : "disabled"} placeholder="Código da etiqueta"><button class="icon-btn" aria-label="Ler etiqueta com a câmera" ${has && !sending ? "" : "disabled"}>${ic("barcode_scanner")}</button></div><label class="floating">Etiqueta eletrônica</label>${tagErr ? `<div class="support">${tagErr}</div>` : `<div class="support">Leia com a câmera ou digite o código impresso na etiqueta.</div>`}</div>`;
    const tagStep = step(2, "Etiqueta", has ? "Identifique a etiqueta eletrônica" : "Escolha primeiro o " + o.noun, { cls: has ? (tagVal && !tagErr ? "done" : "on") : "off" });
    const status = st === "gatewayOffline" ? notice("", "router", "Gateway offline", ERR.gateway)
      : sending ? notice("info", "spin", `Associando ${o.noun} à etiqueta…`, "Aguardando a resposta do servidor. O resultado aparece aqui; não precisa ficar na tela.")
      : done ? notice("ok", "check_circle", OK_MSG[k], `Etiqueta ${TAGS[0]} · ${o.item.name}`, `<button class="btn tonal" data-go="${o.searchGo}">${ic("add_link")}Associar outro ${o.noun}</button>`)
      : st === "erroGenerico" ? notice("error", "error", `Não foi possível associar o ${o.noun}`, ERR.generico, `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`)
      : st === "erroSessao" ? notice("error", "error", "Não foi possível abrir a sessão de associação", "O servidor recusou a criação da sessão. Nada foi enviado.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`)
      : st === "offline" ? notice("error", "cloud_off", "Sem internet: a associação não foi enviada", "Confira a conexão e toque em Associar de novo. Os dados digitados continuam aqui.")
      : "";
    const enabled = has && tagVal && !sending && !done && st !== "offline";
    const btn = done ? `<button class="btn outlined" data-go="${o.doneGo}">Concluir</button><button class="btn filled" data-go="${o.searchGo}">${ic("add_link")}Associar outro</button>`
      : `<button class="btn filled" ${enabled ? `data-go="${o.selfId}"` : "disabled"}>${sending ? `${spin}Associando…` : `${ic("add_link")}Associar`}</button>`;
    const help = `<div class="card filled col"><div class="t-title-m">Como funciona</div>
      <div class="row"><span class="tile sm">${ic(o.icon)}</span><div class="t-body-s">${o.help1}</div></div>
      <div class="row"><span class="tile sm">${ic("tablet_android")}</span><div class="t-body-s">Leia ou digite o código da etiqueta eletrônica.</div></div>
      <div class="row"><span class="tile sm">${ic("task_alt")}</span><div class="t-body-s">O resultado só aparece quando o servidor confirmar.</div></div></div>`;
    const body = `${o.tabs || ""}<div class="content"><div class="panes"><div class="col">${status}${itemStep}${tagStep}${has ? field : ""}</div><div class="pane-detail">${help}</div></div></div><div class="bottom-actions">${btn}</div>`;
    const overlay = st === "lendoEtiqueta" || (st === "semPermissao")
      ? sheet("Ler etiqueta", `${camBlock(ctx, "Aponte para o código da etiqueta")}${manual("Digitar código da etiqueta")}<button class="btn text">Cancelar</button>`) : "";
    return scaffold(ctx, { top: topBar(ctx, { title: o.title, subtitle: o.subtitle || ctx.store, back: o.back }), body, overlay });
  }
  const TYPED_STATES = ["conteudo", "preenchido", "gatewayOffline", "lendoEtiqueta", "semPermissao", "etiquetaVazia", "enviando", "sucesso", "etiquetaNaoSincronizada", "erroGenerico", "erroSessao", "offline"];

  /* ===================== Home ESL (liga as entradas) ===================== */
  const home = S.find((s) => s.id === "esl");
  if (home) {
    home.states = [...ALL, "semPendencias", "semMultiAssociacao", "desassociacaoFinalizada"];
    home.render = (ctx) => {
      const st = ctx.state, pend = st !== "semPendencias", multi = st !== "semMultiAssociacao";
      const action = (go, icon, tone, t, d) => `<button class="card" data-go="${go}"><div class="tile ${tone}">${ic(icon)}</div><div class="t-title-m" style="margin-top:12px">${t}</div><div class="t-body-s muted">${d}</div></button>`;
      const body = `<div class="content pad-fab">
        ${pend ? `<div class="notice info">${ic("hourglass_top")}<div class="txt"><div class="t1">7 pendências</div><div class="t2">Produtos aguardando associação ou desassociação.</div></div><button class="btn text" data-go="eslPendencias">Ver</button></div>` : ""}
        ${sectionHead("Ações", "Associe ou remova etiquetas")}
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
          ${action("eslModo", "add_link", "", "Associar", "Produto ou família a uma etiqueta")}
          ${action("leitorEslDesassociar", "link_off", "error", "Desassociar", "Remover etiquetas de produtos")}
          ${multi ? action("leitorEslMulti", "dataset_linked", "tertiary", "Multiassociação", "Vários produtos em uma única etiqueta") : ""}
        </div>
        ${sectionHead("Análise")}
        <div class="list">
          ${listItem({ tile: "donut_large", t1: "Painel", t2: "Etiquetas, status, implantação e gateways", go: "eslDashboard" })}
          ${listItem({ tile: "history", t1: "Histórico", t2: "Sessões de associação e desassociação", trail: `<span class="status err">2 com erro</span>${ic("chevron_right")}`, go: "eslHistorico" })}
          ${pend ? listItem({ tile: "pending_actions", tone: "secondary", t1: "Pendências", t2: "5 para associar · 2 para desassociar", go: "eslPendencias" }) : ""}
        </div>
      </div>${st === "desassociacaoFinalizada" ? `<div class="snackbar"><span class="grow">Desassociação finalizada.</span><button data-go="eslHistorico">Ver</button></div>` : ""}`;
      return scaffold(ctx, {
        top: topBar(ctx, { kind: "home", title: "Etiquetas eletrônicas" }), nav: "esl",
        fab: { label: "Associar", icon: "add_link", go: "eslModo", needsNet: true },
        body: byState({ ...ctx, state: ["semPendencias", "semMultiAssociacao", "desassociacaoFinalizada"].includes(st) ? "conteudo" : st }, body, { offlineCached: true, empty: emptyState({ icon: "tablet_android", title: "Nenhuma etiqueta nesta loja", text: "Associe a primeira etiqueta eletrônica a um produto.", action: "Associar", go: "eslModo" }) }),
      });
    };
    home.notes = [
      "Entrada única para ESL: aparece com MN-APP-ASSOCIA-ESL ou MN-APP-NOVO-ASSOCIA-ESL; o fluxo antigo \"Associar Etiqueta Eletrônica\" (abas Principal/Erros) foi juntado aqui.",
      "Pendências: o v1 consulta a cada 1 s; aqui o contador atualiza ao abrir a tela e ao voltar dela, e some quando não há pendências.",
      "Multiassociação só aparece com o parâmetro PERMITEMULTIASSOCICAOSHELF = true.",
      "Os nomes longos deixam de ser cortados na barra inferior: a aba usa \"ESL\" e o título completo fica no topo.",
    ];
  }

  /* ===================== Associar: escolha do modo ===================== */
  add({
    id: "eslModo", group: G, title: "Associar (o que e como)", states: ["conteudo", "semFamilias", "offline"],
    cls: "Substitui ChooseAssociationModeActivity + ChooseProductOrFamilyActivity e o fluxo antigo AssociateElectronicTagsFragmentParent",
    render: (ctx) => {
      const fam = ctx.state !== "semFamilias";
      const card = (icon, t, d, cam, search) => `<div class="card outlined col"><div class="row"><span class="tile">${ic(icon)}</span><div class="grow"><div class="t-title-m">${t}</div><div class="t-body-s muted">${d}</div></div></div>
        <div class="row" style="flex-wrap:wrap"><button class="btn filled grow" data-go="${cam}">${ic("barcode_scanner")}Ler com a câmera</button><button class="btn tonal grow" data-go="${search}">${ic("search")}Buscar</button></div></div>`;
      const body = `<div class="content" style="max-width:720px">
        ${ctx.state === "offline" ? notice("error", "cloud_off", "Associar precisa de internet", "Você pode abrir o leitor ou a busca, mas o envio só acontece com conexão.") : ""}
        ${sectionHead("O que você quer associar?", "Leia em sequência com a câmera ou busque pelo nome")}
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">
          ${card("inventory_2", "Produto", "Um produto por etiqueta.", "leitorEslProduto", "eslBuscaProduto")}
          ${fam ? card("category", "Família", "Todos os produtos da família na mesma etiqueta.", "leitorEslFamilia", "eslBuscaFamilia") : ""}
        </div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Associar", subtitle: ctx.store, back: "esl" }), body });
    },
    notes: ["Duas telas de escolha (câmera ou busca, depois produto ou família) viram uma: o usuário escolhe o quê e o como no mesmo toque.",
      "Família só aparece com PERMITEASSOCIARFAMILIASHELF = true; sem ele, só Produto (como no v1).",
      "\"Finalizar\" no leitor volta direto para Etiquetas eletrônicas (o fechamento em cascata do v1 com resultCode 50)."],
  });

  /* ===================== Leitores de associação ===================== */
  add({
    id: "leitorEslProduto", group: G, title: "Leitor ESL · produto",
    states: ["conteudo", "buscandoProduto", "produtoNaoEncontrado", "produtoLido", "enviando", "enviado", "erroEnvio", "erroSessao", "semPermissao", "offline"],
    cls: "Substitui AssociateMLKit (mlkit_associate_component)",
    render: (ctx) => {
      const st = ctx.state;
      const prodOn = ["conteudo", "buscandoProduto", "produtoNaoEncontrado", "enviado", "erroSessao", "semPermissao", "offline"].includes(st);
      const s1 = st === "buscandoProduto" ? step(1, "Produto", `${spin} Buscando ${P.gtin}…`, { cls: "on" })
        : st === "produtoNaoEncontrado" ? step(1, "Produto", "Leia o código de barras do produto", { cls: "on bad", e: "Nenhum produto encontrado para o código 7890000000000." })
        : prodOn ? step(1, "Produto", "Leia o código de barras do produto", { cls: "on" })
        : step(1, "Produto", P.name, { cls: "done", s: `GTIN ${P.gtin}`, trail: st === "enviando" ? "" : clearBtn("Limpar produto") });
      const s2 = st === "enviando" ? step(2, "Etiqueta", `${spin} Associando ${TAGS[1]}…`, { cls: "on", s: "Leituras pausadas até o servidor responder." })
        : st === "erroEnvio" ? step(2, "Etiqueta", "Leia a etiqueta de novo", { cls: "on bad", e: ERR.etiqueta })
        : prodOn ? step(2, "Etiqueta", "Depois, leia o código da etiqueta", { cls: "off" })
        : step(2, "Etiqueta", "Leia o código da etiqueta", { cls: "on" });
      const rows = st === "enviando" ? [qRow(TAGS[1], P.name, "env"), qRow(TAGS[0], P2.name, "ok")]
        : st === "enviado" ? [qRow(TAGS[1], P.name, "ok"), qRow(TAGS[0], P2.name, "ok")]
        : st === "erroEnvio" ? [qRow(TAGS[1], P.name, "err"), qRow(TAGS[0], P2.name, "ok")] : [];
      const top = st === "conteudo" ? notice("info", "repeat", "Associe em sequência sem fechar a câmera", "Leia o produto e depois a etiqueta. Repita quantas vezes precisar.")
        : st === "erroSessao" ? notice("error", "error", "Não foi possível abrir a sessão de associação", "Nada foi enviado. Tente de novo.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`)
        : st === "enviado" ? notice("ok", "check_circle", OK_MSG.produto, `Etiqueta ${TAGS[1]} · ${P.name}`) : "";
      return scanPage(ctx, { title: "Associar produto", subtitle: "Leitor de etiquetas", back: "eslModo", hint: prodOn ? "Aponte para o código do produto" : "Aponte para o código da etiqueta", top, steps: s1 + s2, below: rows.length ? queue(rows, rows.length + 10) : "" });
    },
    notes: [B18_NOTE, "Ler de novo o GTIN do produto na etapa da etiqueta é ignorado, como no v1.", "\"Nesta sessão\" mostra cada etiqueta com o status real; \"Ver fila\" abre a fila de processo.", ESL_SCAN_NOTE],
  });

  add({
    id: "leitorEslFamilia", group: G, title: "Leitor ESL · família",
    states: ["conteudo", "buscandoFamilias", "escolherFamilia", "semFamilia", "confirmarFamilia", "familiaSelecionada", "enviando", "enviado", "erroEnvio", "erroFamilias", "semPermissao", "offline"],
    cls: "Substitui AssociateFamilyMLKit (+ ChooseFamilyActivity e FamilyProductsActivity abertas por cima)",
    render: (ctx) => {
      const st = ctx.state;
      const waiting = ["conteudo", "buscandoFamilias", "escolherFamilia", "semFamilia", "confirmarFamilia", "enviado", "erroFamilias", "semPermissao", "offline"].includes(st);
      const s1 = st === "buscandoFamilias" ? step(1, "Produto", `${spin} Buscando famílias de ${P.gtin}…`, { cls: "on" })
        : st === "erroFamilias" ? step(1, "Produto", "Leia o código de barras de um produto da família", { cls: "on bad", e: "Erro ao buscar as famílias deste produto. Leia de novo." })
        : ["escolherFamilia", "semFamilia", "confirmarFamilia"].includes(st) ? step(1, "Produto", P.name, { cls: "done", s: `GTIN ${P.gtin}` })
        : waiting ? step(1, "Produto", "Leia o código de barras de um produto da família", { cls: "on" })
        : step(1, "Família", FAMS[0].name, { cls: "done", s: `${FAMS[0].code} · ${FAMS[0].n} itens · lida pelo ${P.gtin}`, trail: st === "enviando" ? "" : clearBtn("Limpar família") });
      const s2 = ["escolherFamilia", "semFamilia", "confirmarFamilia"].includes(st) ? step(2, "Família", "Escolha e confirme a família", { cls: "on" })
        : waiting ? step(2, "Família", "Escolha a família do produto", { cls: "off" }) : "";
      const s3 = st === "enviando" ? step(3, "Etiqueta", `${spin} Associando ${TAGS[2]}…`, { cls: "on", s: "Leituras pausadas até o servidor responder." })
        : st === "erroEnvio" ? step(3, "Etiqueta", "Leia a etiqueta de novo", { cls: "on bad", e: ERR.etiqueta })
        : waiting ? step(3, "Etiqueta", "Depois, leia a etiqueta", { cls: "off" }) : step(3, "Etiqueta", "Leia o código da etiqueta", { cls: "on" });
      const rows = st === "enviando" ? [qRow(TAGS[2], FAMS[0].name, "env")] : st === "enviado" ? [qRow(TAGS[2], FAMS[0].name, "ok")] : st === "erroEnvio" ? [qRow(TAGS[2], FAMS[0].name, "err")] : [];
      const top = st === "enviado" ? notice("ok", "check_circle", OK_MSG.familia, `Etiqueta ${TAGS[2]} · ${FAMS[0].name}`) : st === "conteudo" ? notice("info", "repeat", "Associe famílias em sequência", "Leia um produto, escolha a família, confirme e leia a etiqueta.") : "";
      return scanPage(ctx, { title: "Associar família", subtitle: "Leitor de etiquetas", back: "eslModo", hint: waiting ? "Aponte para o código do produto" : "Aponte para o código da etiqueta", top, steps: s1 + s2 + s3, below: rows.length ? queue(rows, 4) : "", overlay: famSheets(ctx) });
    },
    notes: ["Fluxo do v1 mantido: ler produto → escolher a família → conferir os produtos e confirmar → ler a etiqueta → enviar.",
      "Escolher família e conferir produtos viram folhas sobre o leitor (no v1 eram duas telas abertas por cima da câmera); cancelar volta a aguardar o produto.", B18_NOTE, ESL_SCAN_NOTE],
  });

  /* ===================== Busca e associação digitada ===================== */
  const searchPage = (ctx, o) => {
    const st = ctx.state;
    const results = st === "buscaLimpa" ? emptyState({ icon: "manage_search", title: o.idleTitle, text: o.idleText, fill: false })
      : st === "vazio" ? emptyState({ icon: "search_off", title: "Nada encontrado", text: "Confira o código ou tente parte do nome, por exemplo \"arroz 5kg\".", fill: false })
      : `<div class="t-body-s muted">${o.items.length} resultados para "${o.q}"</div><div class="list">${o.items.join("")}</div>`;
    const body = `<div class="content"><div class="panes"><div class="col">
      <div class="search">${ic("search")}<input value="${st === "buscaLimpa" ? "" : st === "vazio" ? "7890000000000" : o.q}" placeholder="${o.ph}">${st === "buscaLimpa" ? "" : ic("close")}</div>
      ${st === "carregando" ? `<div class="progress-linear"></div>` : ""}
      ${o.extra || ""}${st === "carregando" ? `<div class="sk row"></div><div class="sk row"></div><div class="sk row"></div>` : results}</div>
      <div class="pane-detail">${o.detail || ""}</div></div></div>${o.snack || ""}`;
    return scaffold(ctx, { top: topBar(ctx, { title: o.title, subtitle: ctx.store, back: o.back, actions: o.scanGo ? [{ icon: "barcode_scanner", label: "Ler com a câmera", go: o.scanGo }] : [] }), body: byState({ ...ctx, state: ["vazio", "carregando"].includes(st) ? "conteudo" : st }, body, { offlineCached: true }) });
  };
  const SEARCH_STATES = ["conteudo", "buscaLimpa", "carregando", "vazio", "sucesso", "offline"];

  add({
    id: "eslBuscaProduto", group: G, title: "Busca de produto (ESL)", states: SEARCH_STATES,
    cls: "Substitui ProductSearchForAssociationActivity e ProductSearchActivity (busca do fluxo antigo)",
    render: (ctx) => searchPage(ctx, {
      title: "Associar produto", back: "eslModo", q: "arroz tio", ph: "Descrição, código do produto ou GTIN", scanGo: "leitorEslProduto",
      idleTitle: "Busque o produto", idleText: "Digite a descrição, o código ou o GTIN. Com um único resultado, o Enter já escolhe.",
      items: M.searchResults.map((r, i) => listItem({ tile: "inventory_2", tone: "neutral", t1: r.name, t2: sub(r), t3: i === 0 ? "GTINs: 7896006716112, 17896006716119" : undefined, go: "eslAssociacaoDigitada" })),
      snack: ctx.state === "sucesso" ? `<div class="snackbar"><span class="grow">${OK_MSG.produto}</span><button data-go="eslHistorico">Histórico</button></div>` : "",
    }),
    notes: ["Resultado com código ou GTIN exato vem primeiro; se o GTIN digitado bater com um GTIN secundário, ele segue para a associação.",
      "O aviso de sucesso só aparece quando a API confirma (no v1 aparecia ao fechar a tela, sem resposta).", "Ícone de câmera no topo leva ao leitor contínuo."],
  });

  add({
    id: "eslBuscaFamilia", group: G, title: "Busca de família (ESL)", states: [...SEARCH_STATES, "erroFamilias"],
    cls: "Substitui FamilySearchForAssociationActivity",
    render: (ctx) => searchPage(ctx, {
      title: "Associar família", back: "eslModo", q: "arroz tio", ph: "Família, produto, código ou GTIN", scanGo: "leitorEslFamilia",
      idleTitle: "Busque a família", idleText: "Busque a família pelo nome ou código (F-…), ou um produto para ver as famílias dele.",
      extra: ctx.state === "erroFamilias" ? notice("error", "error", "Erro ao buscar as famílias do produto", "Tente de novo em instantes.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`) : "",
      items: [...FAMS.map((f) => listItem({ tile: "category", tone: "tertiary", t1: f.name, t2: `${f.code} · família · ${f.n} itens`, go: "eslProdutosFamilia" })),
        ...M.searchResults.slice(0, 2).map((r) => listItem({ tile: "inventory_2", tone: "neutral", t1: r.name, t2: `${sub(r)} · ver famílias`, go: "eslEscolherFamilia" }))],
      snack: ctx.state === "sucesso" ? `<div class="snackbar"><span class="grow">${OK_MSG.familia}</span><button data-go="eslHistorico">Histórico</button></div>` : "",
    }),
    notes: ["Famílias (código F-…) e produtos na mesma lista, com ícones diferentes: família abre os produtos dela; produto abre a escolha de família."],
  });

  add({
    id: "eslEscolherFamilia", group: G, title: "Escolher família", states: ["conteudo", "carregando", "vazio", "erro"],
    cls: "Substitui ChooseFamilyActivity",
    render: (ctx) => {
      const body = `<div class="content" style="max-width:720px">${step(1, "Produto", P.name, { cls: "done", s: sub(P) })}
        ${sectionHead("Famílias deste produto", "Toque para conferir os produtos")}
        <div class="list">${FAMS.map((f) => listItem({ tile: "category", tone: "tertiary", t1: f.name, t2: `${f.code} · ${f.n} itens`, go: "eslProdutosFamilia" })).join("")}</div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Escolher família", subtitle: P.name, back: "eslBuscaFamilia" }),
        body: byState(ctx, body, { loading: "list", empty: emptyState({ icon: "category", title: "Produto sem família", text: "Não há famílias associadas a este produto. Volte e escolha outro.", action: "Buscar outro", actionIcon: "search", go: "eslBuscaFamilia" }) }) });
    },
    notes: ["Voltar não escolhe nada (devolve vazio, como no v1). No leitor, esta escolha aparece como folha sobre a câmera."],
  });

  add({
    id: "eslProdutosFamilia", group: G, title: "Conferir família (produtos)", states: ["conteudo", "carregando", "vazio", "erro", "offline"],
    cls: "Substitui FamilyProductsActivity",
    render: (ctx) => {
      const st = ctx.state;
      const list = st === "carregando" ? `<div class="sk row"></div><div class="sk row"></div><div class="sk row"></div>`
        : st === "erro" ? notice("error", "error", "Não foi possível carregar os produtos da família", "Você ainda pode selecionar a família.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`)
        : st === "vazio" ? notice("info", "info", "Nenhum produto listado nesta família", "A família pode ser selecionada mesmo assim.")
        : famProducts();
      const body = `<div class="content" style="max-width:720px">${sectionHead(`${FAM_PRODS.length} produtos`, `${FAMS[0].code} · todos vão aparecer na etiqueta`)}${list}</div>
        <div class="bottom-actions"><button class="btn filled" data-go="eslAssociacaoFamiliaDigitada">${ic("check")}Selecionar família</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: FAMS[0].name, subtitle: "Confira os produtos", back: "back" }), body: st === "offline" ? offlineState() : body });
    },
    notes: ["Erro ao carregar vira aviso na própria tela (no v1 era um toast e a lista ficava vazia sem explicação).", "Produto sem código e sem GTIN mostra só a descrição."],
  });

  add({
    id: "eslAssociacaoDigitada", group: G, title: "Associar produto (etiqueta)", states: ["conteudo", "semProduto", ...TYPED_STATES.slice(1), "produtoNaoEncontrado"],
    cls: "Substitui TypedAssociationActivity e AssociateElectronicTagsFragment (Principal do fluxo antigo)",
    render: (ctx) => typedPage(ctx, { kind: "produto", noun: "produto", k1: "Produto", item: P, itemSub: sub(P), pick: "Busque o produto", pickSub: "Bipe ou digite o produto que vai aparecer na etiqueta.",
      searchGo: "eslBuscaProduto", scanItemGo: "leitorEslProduto", title: "Associar produto", back: "eslBuscaProduto", selfId: "eslAssociacaoDigitada", doneGo: "esl", icon: "inventory_2", help1: "Busque ou leia o produto." }),
    notes: [B18_NOTE, "Erros no lugar certo: produto não encontrado no card do produto, etiqueta não sincronizada no campo da etiqueta, erro genérico e de sessão em aviso com \"Tentar de novo\" (no v1 eram popups e o de sessão travava o carregando).",
      "Associar só habilita com etiqueta preenchida; Enter com o campo vazio mostra o erro no campo.", "Aviso de gateway offline continua: a associação é feita e reflete quando o gateway voltar."],
  });

  add({
    id: "eslAssociacaoFamiliaDigitada", group: G, title: "Associar família (etiqueta)", states: TYPED_STATES,
    cls: "Substitui TypedFamilyAssociationActivity",
    render: (ctx) => typedPage(ctx, { kind: "familia", noun: "família", k1: "Família", item: FAMS[0], itemSub: `${FAMS[0].code} · ${FAMS[0].n} itens`, pick: "Busque a família", pickSub: "",
      searchGo: "eslBuscaFamilia", title: "Associar família", back: "eslBuscaFamilia", selfId: "eslAssociacaoFamiliaDigitada", doneGo: "esl", icon: "category", help1: "Busque a família e confira os produtos dela." }),
    notes: [B18_NOTE, "\"Limpar produto\" do v1 vira \"Trocar\", que volta para a busca de família."],
  });

  /* ===================== Multiassociação ===================== */
  add({
    id: "leitorEslMulti", group: G, title: "Leitor ESL · multiassociação",
    states: ["conteudo", "buscandoTemplate", "templateFalhou", "etiquetaLida", "semTemplate", "comProdutos", "produtoNaoEncontrado", "limiteAtingido", "enviando", "enviado", "erroSessao", "semPermissao", "offline"],
    cls: "Substitui MultiAssociateMLKit (mlkit_multi_associate_component)",
    render: (ctx) => {
      const st = ctx.state;
      const noTag = ["conteudo", "buscandoTemplate", "templateFalhou", "enviado", "erroSessao", "semPermissao", "offline"].includes(st);
      const n = st === "comProdutos" || st === "produtoNaoEncontrado" || st === "enviando" ? 2 : st === "limiteAtingido" ? 4 : 0;
      const max = st === "semTemplate" ? null : 4;
      const s1 = st === "buscandoTemplate" ? step(1, "Etiqueta", `${spin} Buscando o template de ${TAGS[3]}…`, { cls: "on" })
        : st === "templateFalhou" ? step(1, "Etiqueta", "Leia o código da etiqueta", { cls: "on bad", e: "Não foi possível buscar o template desta etiqueta. Leia de novo." })
        : noTag ? step(1, "Etiqueta", "Comece lendo o código da etiqueta", { cls: "on", s: "O template da etiqueta define quantos produtos cabem nela." })
        : step(1, "Etiqueta", TAGS[3], { cls: "done", s: max ? "Template Gôndola · 4 itens" : "Etiqueta sem template · sem limite de itens", trail: st === "enviando" ? "" : clearBtn("Limpar etiqueta") });
      const s2 = noTag ? step(2, "Produtos", "Depois, leia os produtos", { cls: "off" })
        : st === "limiteAtingido" ? notice("ok", "check_circle", "Limite atingido", "O template já pode ser usado. Toque em Enviar multiassociação.")
        : step(2, "Produtos", "Leia o código de barras de cada produto", { cls: `on ${st === "produtoNaoEncontrado" ? "bad" : ""}`, e: st === "produtoNaoEncontrado" ? "Nenhum produto encontrado para o código 7890000000000." : "", s: n === 0 && max ? "Atenção à quantidade de itens que o template suporta." : "" });
      const items = n ? `<button class="list-item" data-go="eslMultiRevisao"><span class="tile sm">${ic("format_list_numbered")}</span><span class="txt"><span class="t1">${n}/${max || "∞"} itens</span><span class="t2">${M.searchResults.slice(0, Math.min(n, 2)).map((r) => r.name).join(", ")}${n > 2 ? "…" : ""}</span></span><span class="trail">${ic("chevron_right")}</span></button>` : "";
      const top = st === "enviando" ? notice("info", "spin", "Enviando multiassociação…", "Aguardando a resposta do servidor. As leituras ficam pausadas.")
        : st === "enviado" ? notice("ok", "check_circle", "Multiassociação enviada", `Etiqueta ${TAGS[3]} com 4 produtos. Leia a próxima etiqueta.`, `<button class="btn text" data-go="eslExplorador">Ver fila</button>`)
        : st === "erroSessao" ? notice("error", "error", "Não foi possível abrir a sessão", "Os produtos lidos continuam aqui. Tente de novo.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`) : "";
      const canSend = n > 0 && st !== "enviando";
      return scanPage(ctx, { title: "Multiassociação", subtitle: "Vários produtos em uma etiqueta", back: "esl", hint: noTag ? "Aponte para o código da etiqueta" : "Aponte para o código do produto", top, steps: s1 + s2 + (items ? `<div class="list">${items}</div>` : ""),
        manual: st !== "limiteAtingido",
        actions: `<button class="btn outlined" data-go="esl">Sair</button><button class="btn filled" ${canSend ? `data-go="leitorEslMulti"` : "disabled"}>${st === "enviando" ? `${spin}Enviando…` : `${ic("send")}Enviar multiassociação`}</button>` });
    },
    notes: ["Etapas explícitas: etiqueta → template (automático) → produtos, com contador n/máximo que abre a revisão.",
      "Ao atingir o limite do template, os campos de leitura somem e fica só o envio (regra do v1).", "Sem template, não há limite (o v1 usava 9999).",
      "A tela de escolha de template (ChooseESLTemplateActivity) não é aberta por nenhum fluxo do v1; o template vem da etiqueta.", B18_NOTE],
  });

  add({
    id: "eslMultiRevisao", group: G, title: "Multiassociação · itens", states: ["conteudo", "vazio", "semTemplate"],
    cls: "Substitui MultiAssociateRevisionActivity (título \"Template\")",
    render: (ctx) => {
      const max = ctx.state === "semTemplate" ? "sem limite" : "4";
      const body = `<div class="content" style="max-width:720px">${sectionHead(`2/${max === "sem limite" ? "∞" : max} itens`, `Etiqueta ${TAGS[3]} · ${max === "sem limite" ? "sem template" : "template Gôndola"}`)}
        <div class="list">${M.searchResults.slice(0, 2).map((r) => listItem({ tile: "inventory_2", tone: "neutral", t1: r.name, t2: sub(r) })).join("")}</div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Itens da etiqueta", subtitle: "Multiassociação", back: "leitorEslMulti" }),
        body: byState(ctx, body, { empty: emptyState({ icon: "inventory_2", title: "Sem produtos", text: "Ainda não há produtos nesta etiqueta. Volte e leia os produtos.", fill: true }) }) });
    },
    notes: ["Título \"Template\" vira \"Itens da etiqueta\", com o template no subtítulo.", "Só consulta, como no v1 (o retorno da revisão não altera a lista)."],
  });

  /* ===================== Desassociação ===================== */
  add({
    id: "leitorEslDesassociar", group: G, title: "Leitor ESL · desassociar", states: ["conteudo", "comEtiquetas", "jaLida", "semPermissao"],
    cls: "Substitui DisassociateMLKit (mlkit_disassociate_component)",
    render: (ctx) => {
      const st = ctx.state, n = st === "conteudo" || st === "semPermissao" ? 0 : 3;
      const top = n ? "" : notice("info", "repeat", "Desassocie em sequência sem fechar a câmera", "Leia todas as etiquetas. Nada é removido antes da revisão.");
      const steps = step(1, "Etiquetas", "Leia o código de cada etiqueta", { cls: `on ${st === "jaLida" ? "bad" : ""}`, e: st === "jaLida" ? `A etiqueta ${TAGS[0]} já está na lista.` : "" });
      const list = n ? `${sectionHead(`${n} etiquetas lidas`, "Confira antes de desassociar")}<div class="list">${TAGS.slice(0, n).map((t) => listItem({ tile: "tablet_android", tone: "neutral", t1: `<span class="b-mono">${t}</span>` })).join("")}</div>` : "";
      return scanPage(ctx, { title: "Desassociar", subtitle: "Leitor de etiquetas", back: "esl", hint: "Aponte para o código da etiqueta", top, steps, below: list, manualLabel: "Digitar código da etiqueta",
        actions: `<button class="btn outlined" data-go="esl">Sair</button><button class="btn filled" ${n ? `data-go="eslRevisao"` : "disabled"}>${ic("fact_check")}Revisar ${n || ""} etiquetas</button>` });
    },
    notes: ["\"Enviado para fila de conferência\" do v1 vira a lista visível das etiquetas lidas; a remoção só acontece na revisão.", "Etiqueta repetida avisa no próprio passo em vez de ser ignorada em silêncio.", ESL_SCAN_NOTE],
  });

  add({
    id: "eslRevisao", group: G, title: "Revisão (desassociação)", states: ["conteudo", "confirmar", "enviando", "erro", "vazio"],
    cls: "Substitui RevisionActivity",
    render: (ctx) => {
      const st = ctx.state, none = st === "vazio";
      const row = (t, on) => `<button class="list-item"><span class="b-check ${on ? "on" : ""}">${on ? ic("check") : ""}</span><span class="txt"><span class="t1 b-mono">${t}</span></span></button>`;
      const n = none ? 0 : 3;
      const body = `<div class="content" style="max-width:720px">
        ${st === "erro" ? notice("error", "error", "Não foi possível desassociar", "Nenhuma etiqueta foi removida. Tente de novo.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`) : ""}
        ${st === "enviando" ? notice("info", "spin", "Desassociando 3 etiquetas…", "Aguardando a resposta do servidor.") : ""}
        ${sectionHead(`${n} de 3 etiquetas marcadas`, "Desmarque as que não devem sair", `<button class="btn text">${none ? "Marcar todas" : "Desmarcar todas"}</button>`)}
        <div class="list">${TAGS.slice(0, 3).map((t) => row(t, !none)).join("")}</div></div>
        <div class="bottom-actions"><button class="btn danger" ${n && st !== "enviando" ? `data-go="eslRevisao"` : "disabled"}>${st === "enviando" ? `${spin}Desassociando…` : `${ic("link_off")}Desassociar ${n || ""}`}</button></div>`;
      const overlay = st === "confirmar" ? `<div class="overlay center"><div class="dialog" role="alertdialog"><span class="icon hero">link_off</span><div class="h">Desassociar 3 etiquetas?</div>
        <div class="p">Os produtos deixam de aparecer nessas etiquetas eletrônicas.</div><div class="acts"><button class="btn text" data-go="eslRevisao">Cancelar</button><button class="btn filled" data-go="esl" data-toast="Desassociação finalizada.">Desassociar</button></div></div></div>` : "";
      return scaffold(ctx, { top: topBar(ctx, { title: "Revisão", subtitle: "Desassociação", back: "leitorEslDesassociar" }), body, overlay });
    },
    notes: ["Confirmação mantida (ação destrutiva), mas com o número de etiquetas no título e só as marcadas são enviadas.",
      "\"Desassociação finalizada.\" só aparece depois da resposta da API (estado Enviando); em erro nada sai e a lista continua.", "Botão desabilitado sem nenhuma etiqueta marcada."],
  });

  /* ===================== Fila de processo e histórico ===================== */
  add({
    id: "eslExplorador", group: G, title: "Fila de processo (sessão)", states: ["conteudo", "comErros", "reassociando", "filtroErro", "desassociacao", "carregando", "vazio", "erro"],
    cls: "Substitui AssociationExplorerActivity",
    render: (ctx) => {
      const st = ctx.state, errs = ["comErros", "reassociando", "filtroErro"].includes(st), dis = st === "desassociacao";
      const all = [[P.name, sub(P), TAGS[0], errs ? "err" : "ok"], [P2.name, sub(P2), TAGS[1], "ok"], [FAMS[0].name, FAMS[0].code, TAGS[2], errs ? "err" : "proc"], ["BANANA PRATA KG", "Cód. 300120", TAGS[3], "ok"]];
      const list = st === "filtroErro" ? all.filter((x) => x[3] === "err") : all;
      const chip = { ok: ["ok", "Sucesso"], err: ["err", "Erro"], proc: ["neutral", "Processando"] };
      const items = list.map(([t, s, m, k]) => `<div class="list-item"><span class="txt"><span class="t1">${t}</span><span class="t2">${s}</span><span class="t3 b-mono">Etiqueta ${m}</span>${k === "err" ? `<span class="t3" style="color:var(--error)">Etiqueta não está sincronizada com a base.</span>` : ""}</span><span class="trail"><span class="status ${chip[k][0]}">${dis && k === "ok" ? "Desassociada" : chip[k][1]}</span></span></div>`).join("");
      const nErr = errs ? 2 : 0;
      const body = `<div class="content" style="padding-bottom:0"><div class="chips"><button class="chip ${st !== "filtroErro" ? "on" : ""}">Todos 4</button><button class="chip">Sucesso ${errs ? 2 : dis ? 4 : 3}</button><button class="chip ${st === "filtroErro" ? "on" : ""}">Erro ${nErr}</button></div></div>
        <div class="content" style="max-width:860px">
        ${nErr ? notice("error", "error", `Houve ${nErr} erros nesta sessão`, "Reassocie para tentar de novo só as etiquetas com erro.", st === "reassociando" ? `<button class="btn filled" disabled>${spin}Reassociando…</button>` : `<button class="btn filled" data-go="eslHistorico" data-toast="Associando novamente. Ao terminar, verifique o histórico.">${ic("refresh")}Reassociar ${nErr}</button>`) : ""}
        <div class="t-body-s muted">${dis ? "4 etiquetas desassociadas" : "4 etiquetas"}</div>
        <div class="list">${items}</div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: dis ? "Desassociação - Revisão" : errs ? "Associação - Busca" : "Fila de processo", subtitle: errs || dis ? "Lucas Leandro · hoje, 09:15" : "Sessão atual", back: "back" }),
        body: byState(ctx, body, { loading: "list", empty: emptyState({ icon: "filter_alt_off", title: "Nada neste filtro", text: "Escolha outro filtro para ver as etiquetas da sessão." }), error: { text: "Não foi possível carregar as etiquetas desta sessão. Tente de novo." } }) });
    },
    notes: ["Abas Todos/Sucesso/Erro viram chips de filtro com contagem.", "Bloco de erros com \"Reassociar\" só quando a sessão tem erros (aberta pelo histórico); pelos leitores, não aparece.",
      "Erro de carregamento vira estado na tela, sem popup \"Oops!\"."],
  });

  add({
    id: "eslHistorico", group: G, title: "Histórico (ESL)", states: ["conteudo", "soErros", "reassociando", "carregando", "vazio", "erro", "offline"],
    cls: "Substitui ErrorsActivity e AssociateElectronicTagsErrorsFragment (erros do fluxo antigo)",
    render: (ctx) => {
      const st = ctx.state;
      const ses = [["Associação - Leitor ESL", 12, 0, "Hoje, 10:42"], ["Associação - Busca", 5, 2, "Hoje, 09:15"], ["Desassociação - Revisão", 3, 0, "Ontem, 17:30"], ["Multiassociação - Template", 4, 0, "Ontem, 16:02"], ["Reassociação - Pendências", 1, 1, "16/12, 08:11"]];
      const list = (st === "soErros" ? ses.filter((x) => x[2]) : ses).map(([d, n, e, w]) => listItem({ tile: d.startsWith("Desassoc") ? "link_off" : "add_link", tone: d.startsWith("Desassoc") ? "error" : "", t1: d, t2: `${n} etiquetas · ${d.split(" - ")[0].toLowerCase()}`, t3: `Lucas Leandro · ${w}`,
        trail: `${e ? `<span class="status err">${e === 1 ? "1 erro" : `${e} erros`}</span>` : ""}${ic("chevron_right")}`, go: "eslExplorador" })).join("");
      const body = `<div class="content" style="max-width:860px">
        <div class="chips"><button class="chip ${st !== "soErros" ? "on" : ""}">Todas 128</button><button class="chip ${st === "soErros" ? "on" : ""}">Com erro 2</button></div>
        <div class="t-body-s muted">${st === "soErros" ? "2 ações com erro nos últimos 30 dias" : "128 ações"}</div><div class="list">${list}</div></div>
        ${st === "reassociando" ? `<div class="snackbar"><span class="grow">Associando novamente. Ao terminar, verifique o histórico.</span></div>` : ""}`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Histórico", subtitle: ctx.store, back: "esl" }),
        body: byState({ ...ctx, state: ["soErros", "reassociando"].includes(st) ? "conteudo" : st }, body, { loading: "list", offlineCached: true, empty: emptyState({ icon: "history", title: "Nenhum registro no histórico", text: "As associações e desassociações feitas nesta loja aparecem aqui." }) }) });
    },
    notes: ["A lista de erros de 30 dias do fluxo antigo vira o filtro \"Com erro\"; o detalhe (erro + etiqueta) está na sessão, sem popup.",
      "Lista vazia agora mostra o estado vazio (no v1 o blank slate existia no layout mas nunca aparecia).", "Paginação por rolagem mantida."],
  });

  /* ===================== Pendências e reassociação ===================== */
  add({
    id: "eslPendencias", group: G, title: "Pendências", states: ["conteudo", "abaDesassociar", "carregando", "vazio", "erro", "offline"],
    cls: "Substitui PendingAssociationActivity + PendingAssociationFragment (abas Associar/Desassociar)",
    render: (ctx) => {
      const dis = ctx.state === "abaDesassociar";
      const items = dis
        ? [{ type: "Produto fora de linha", p: P2, mac: TAGS[1], fam: false }, { type: "Troca de gôndola", p: { name: "PRODUTO", code: "300120", gtin: "" }, mac: TAGS[3], fam: false }]
        : [{ type: "Produto sem etiqueta", p: P2, mac: "", fam: false }, { type: "Família do produto associado", p: P, mac: TAGS[0], fam: true }, { type: "Novo produto na gôndola", p: { name: "BANANA PRATA KG", code: "300120", gtin: "" }, mac: "", fam: false }];
      const card = (x) => `<div class="card outlined col" style="gap:8px"><div class="row"><span class="status ${x.fam ? "info" : "neutral"}">${x.type}</span></div>
        <div><div class="t-title-s">${x.p.name}</div><div class="t-body-s muted">${sub(x.p)}</div>${x.mac ? `<div class="t-body-s muted b-mono">Etiqueta: ${x.mac}</div>` : ""}</div>
        <div class="row" style="justify-content:flex-end"><button class="btn ${dis ? "outlined" : "filled"}" data-go="${x.fam ? "leitorEslReassociarFamilia" : "leitorEslReassociar"}" ${ctx.state === "offline" ? "disabled" : ""}>${ic(dis ? "link_off" : "add_link")}${dis ? "Desassociar" : "Associar"}</button></div></div>`;
      const body = `<div class="tabs"><button class="tab ${dis ? "" : "on"}">Associar <span class="count">5</span></button><button class="tab ${dis ? "on" : ""}">Desassociar <span class="count">2</span></button></div>
        <div class="content"><div class="t-body-s muted">${dis ? "2 produtos aguardando desassociação" : "5 produtos aguardando associação"}</div>
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${items.map(card).join("")}</div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Pendências", subtitle: ctx.store, back: "esl" }),
        body: byState({ ...ctx, state: dis ? "conteudo" : ctx.state }, body, { loading: "list", offlineCached: true,
          empty: `<div class="tabs"><button class="tab on">Associar</button><button class="tab">Desassociar</button></div>` + emptyState({ icon: "task_alt", title: "Nenhum produto pendente", text: "Não há produtos pendentes para exibir." }),
          error: { text: "Ocorreu um erro inesperado ao carregar as pendências. Tente de novo." } }) });
    },
    notes: ["Pendência de família abre a reassociação de família; de produto, a de produto (regra do v1).",
      "Ambíguo no v1 (inventário §7): na aba Desassociar o botão também abre a reassociação. Mantido igual até o negócio confirmar.",
      "Sem internet: a lista salva aparece, mas as ações ficam desabilitadas.", "Contador por aba no rótulo; paginação por rolagem mantida."],
  });

  const pendCard = (fam) => `<div class="card filled row" style="padding:12px"><span class="tile sm secondary">${ic("pending_actions")}</span><div class="grow"><div class="t-label muted">Pendência · ${fam ? "Família do produto associado" : "Produto sem etiqueta"}</div><div class="t-title-s">${fam ? P.name : P2.name}</div><div class="t-body-s muted">${sub(fam ? P : P2)}</div></div></div>`;
  add({
    id: "leitorEslReassociar", group: G, title: "Leitor ESL · reassociar produto", states: ["conteudo", "enviando", "sucesso", "erroEnvio", "erroSessao", "semPermissao", "offline"],
    cls: "Substitui ReAssociateMLKit (mlkit_reassociate_component)",
    render: (ctx) => {
      const st = ctx.state;
      const s1 = step(1, "Produto da pendência", P2.name, { cls: "done", s: `GTIN ${P2.gtin}` });
      const s2 = st === "enviando" ? step(2, "Etiqueta", `${spin} Associando ${TAGS[0]}…`, { cls: "on" }) : st === "sucesso" ? step(2, "Etiqueta", TAGS[0], { cls: "done" })
        : step(2, "Etiqueta", "Leia o código da etiqueta", { cls: `on ${st === "erroEnvio" ? "bad" : ""}`, e: st === "erroEnvio" ? ERR.etiqueta : "", s: st === "erroEnvio" ? "" : "Ler de novo o código do produto é ignorado." });
      const top = st === "sucesso" ? notice("ok", "check_circle", "Pendência resolvida", OK_MSG.produto) : st === "enviando" ? notice("info", "spin", "Enviando…", "Aguardando a resposta do servidor. A tela não fecha sozinha antes disso.")
        : st === "erroSessao" ? notice("error", "error", "Não foi possível abrir a sessão", "Nada foi enviado.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`) : "";
      return scanPage(ctx, { title: "Resolver pendência", subtitle: "Associar produto", back: "eslPendencias", hint: "Aponte para o código da etiqueta", top: top + pendCard(false), steps: s1 + s2, manual: st !== "sucesso",
        actions: st === "sucesso" ? `<button class="btn filled" data-go="eslPendencias">${ic("arrow_back")}Voltar às pendências</button>` : `<button class="btn outlined" data-go="eslPendencias">Cancelar</button>` });
    },
    notes: ["Produto vem da pendência e não pode ser trocado (sem X, como no v1).", B18_NOTE + " No v1 o leitor também fechava sozinho 1 s depois do envio; agora fecha só após a confirmação."],
  });

  add({
    id: "leitorEslReassociarFamilia", group: G, title: "Leitor ESL · reassociar família",
    states: ["conteudo", "buscandoFamilias", "escolherFamilia", "semFamilia", "confirmarFamilia", "lerEtiqueta", "enviando", "sucesso", "erroEnvio", "erroSessao", "semPermissao", "offline"],
    cls: "Substitui ReAssociateFamilyMLKit (+ ChooseFamilyActivity e FamilyProductsActivity)",
    render: (ctx) => {
      const st = ctx.state;
      const readP = ["conteudo", "semPermissao", "offline", "erroSessao"].includes(st), picking = ["escolherFamilia", "semFamilia", "confirmarFamilia"].includes(st);
      const s1 = st === "buscandoFamilias" ? step(1, "Produto", `${spin} Buscando famílias de ${P.gtin}…`, { cls: "on" })
        : readP ? step(1, "Produto", "Leia o código de barras do produto", { cls: "on" }) : step(1, "Produto", P.name, { cls: "done", s: `GTIN ${P.gtin}` });
      const s2 = picking ? step(2, "Família", "Escolha e confirme a família", { cls: "on" }) : readP || st === "buscandoFamilias" ? step(2, "Família", "Escolha a família", { cls: "off" })
        : step(2, "Família", FAMS[0].name, { cls: "done", s: `${FAMS[0].code} · ${FAMS[0].n} itens` });
      const s3 = st === "enviando" ? step(3, "Etiqueta", `${spin} Associando ${TAGS[0]}…`, { cls: "on" }) : st === "sucesso" ? step(3, "Etiqueta", TAGS[0], { cls: "done" })
        : ["lerEtiqueta", "erroEnvio"].includes(st) ? step(3, "Etiqueta", "Leia o código da etiqueta", { cls: `on ${st === "erroEnvio" ? "bad" : ""}`, e: st === "erroEnvio" ? ERR.etiqueta : "", s: st === "erroEnvio" ? "" : "Ler de novo o código do produto é ignorado." })
        : step(3, "Etiqueta", "Por fim, leia a etiqueta", { cls: "off" });
      const top = st === "sucesso" ? notice("ok", "check_circle", "Pendência resolvida", OK_MSG.familia) : st === "enviando" ? notice("info", "spin", "Enviando…", "Aguardando a resposta do servidor.")
        : st === "erroSessao" ? notice("error", "error", "Não foi possível abrir a sessão", "Nada foi enviado.", `<button class="btn filled">${ic("refresh")}Tentar de novo</button>`) : "";
      return scanPage(ctx, { title: "Resolver pendência", subtitle: "Associar família", back: "eslPendencias", hint: readP ? "Aponte para o código do produto" : "Aponte para o código da etiqueta", top: top + pendCard(true), steps: s1 + s2 + s3, manual: st !== "sucesso",
        overlay: famSheets(ctx),
        actions: st === "sucesso" ? `<button class="btn filled" data-go="eslPendencias">${ic("arrow_back")}Voltar às pendências</button>` : `<button class="btn outlined" data-go="eslPendencias">Cancelar</button>` });
    },
    notes: ["Mesmo fluxo do v1 para família: ler produto → escolher a família → conferir e confirmar → ler a etiqueta → enviar (com o id da pendência).",
      "Escolha e conferência da família aparecem como folhas sobre o leitor; cancelar volta a aguardar o produto.", B18_NOTE],
  });

  /* ===================== Painel (dashboard + implantação) ===================== */
  add({
    id: "eslDashboard", group: G, title: "Painel (ESL)", states: ["conteudo", "carregando", "erro", "semEtiquetas", "offline"],
    cls: "Substitui DashboardStatisticActivity (e cobre a antiga ImplementElectronicTagsFragment, removida)",
    render: (ctx) => {
      const z = ctx.state === "semEtiquetas";
      const donut = (parts, center, label) => {
        let a = 0; const g = parts.filter((p) => p[1] > 0).map(([c, v]) => { const s = `${c} ${a}% ${a + v}%`; a += v; return s; }).join(",");
        return `<div class="b-donut" style="background:${g ? `conic-gradient(${g})` : "var(--surface-container-high)"}" role="img" aria-label="${label}"><span>${center}</span></div>`;
      };
      const leg = (rows) => `<div class="b-leg">${rows.map(([c, t]) => `<div class="row" style="gap:0"><span class="b-dot" style="background:${c}"></span>${t}</div>`).join("")}</div>`;
      const box = (t, inner) => `<div class="card outlined col"><div class="t-title-m">${t}</div><div class="row" style="flex-wrap:wrap;gap:16px">${inner}</div></div>`;
      const C1 = "var(--primary)", C2 = "var(--warning)", C3 = "var(--error)", C0 = "var(--surface-container-highest)";
      const impl = z ? 0 : 32;
      const body = `<div class="content">
        ${z ? notice("info", "info", "Esta loja ainda não tem etiquetas eletrônicas", "Os números aparecem quando a primeira etiqueta for cadastrada e associada.") : notice("", "router", "1 gateway offline", "As etiquetas ligadas a ele só mudam quando ele voltar a ficar online.")}
        <div class="card filled col"><div class="row"><div class="grow"><div class="t-label muted">Implantação na loja</div><div class="t-headline">${impl}%</div><div class="t-body-s muted">${z ? "0 de 0" : "1.231 de 3.850"} produtos cadastrados já têm etiqueta</div></div><span class="tile">${ic("rocket_launch")}</span></div><div class="b-bar"><span style="width:${impl}%"></span></div></div>
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
          ${box("Etiquetas", donut(z ? [] : [[C1, 90.4], [C0, 9.6]], `${z ? 0 : "1.420"}<small>etiquetas</small>`, "Etiquetas associadas") + leg([[C1, `${z ? 0 : "1.284"} associadas`], [C0, `${z ? 0 : 136} não associadas`]]))}
          ${box("Status", donut(z ? [] : [[C1, 91], [C2, 7], [C3, 2]], `${z ? "0%" : "91%"}<small>atualizadas</small>`, "Status das etiquetas") + leg([[C1, `${z ? 0 : 91}% atualizadas`], [C2, `${z ? 0 : 7}% processando`], [C3, `${z ? 0 : 2}% com erro`]]))}
          ${box("Produtos", donut(z ? [] : [[C1, 32], [C0, 68]], `${z ? 0 : "3.850"}<small>cadastrados</small>`, "Produtos associados") + leg([[C0, `${z ? 0 : "3.850"} cadastrados`], [C1, `${z ? 0 : "1.231"} associados`]]))}
          ${box("Gateways", donut(z ? [] : [[C1, 75], [C3, 25]], `${z ? 0 : 4}<small>gateways</small>`, "Gateways") + leg([[C1, `${z ? 0 : 3} online`], [C3, `${z ? 0 : 1} offline`]]))}
        </div>
        ${z ? "" : `<div class="list">${listItem({ tile: "warning", tone: "error", t1: "Ver etiquetas com erro", t2: "2% das etiquetas não atualizaram", go: "eslHistorico" })}</div>`}
      </div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Painel", subtitle: `${ctx.store} · atualizado 10:42`, back: "esl", actions: [{ icon: "refresh", label: "Atualizar" }] }),
        body: byState(ctx, body, { loading: "cards", error: { text: "Não foi possível carregar o painel das etiquetas. Tente de novo." } }) });
    },
    notes: ["Implantação (antes uma tela própria, removida do v1) vira o destaque do painel: produtos com etiqueta ÷ produtos cadastrados.",
      "Loja sem etiquetas mostra zeros e uma explicação (no v1 a divisão por zero gerava NaN/0% sem contexto).", "Gateway offline vira aviso no topo, com o mesmo texto de consequência das telas de associação.",
      "Erro vira estado com \"Tentar de novo\" no lugar do popup \"Oops!\"."],
  });

  /* ===================== Pratos ===================== */
  const pratoTabs = (on) => `<div class="tabs"><button class="tab ${on === 0 ? "on" : ""}" data-go="pratos">Associar</button><button class="tab ${on === 1 ? "on" : ""}" data-go="pratosErros">Erros <span class="count">3</span></button></div>`;
  add({
    id: "pratos", group: GP, title: "Pratos (associar)", states: ["conteudo", "pratoSelecionado", ...TYPED_STATES.slice(1), "pratoNaoEncontrado"],
    cls: "Substitui AssociatePlatesFragmentParent (v1), AssociatePlatesFragment (v2 atual) e a aba Principal",
    render: (ctx) => typedPage({ ...ctx, state: ctx.state === "conteudo" ? "semPrato" : ctx.state === "pratoSelecionado" ? "conteudo" : ctx.state }, { kind: "prato", noun: "prato", k1: "Prato", item: PLATES[0], itemSub: `Cód. ${PLATES[0].code} · id ${PLATES[0].id}`,
      pick: "Busque o prato", pickSub: "Bipe ou digite o prato que vai aparecer na etiqueta.", searchGo: "pratoBusca", title: "Pratos", subtitle: "Associar placas de restaurante", back: "mais",
      selfId: "pratos", doneGo: "mais", icon: "restaurant", help1: "Busque o prato pelo nome ou código.", tabs: pratoTabs(0) }),
    notes: ["Abas Associar e Erros mantidas; o título \"Associar Pratos\" volta a aparecer (o v2 atual não aplicava).",
      "Corrige o crash do v1 com Enter no campo vazio: agora mostra \"Leia ou digite o código da etiqueta\" no campo (estado Etiqueta em branco).",
      "Leitor da etiqueta aceita todos os formatos, como no v1.", B18_NOTE],
  });

  add({
    id: "pratosErros", group: GP, title: "Pratos · erros", states: ["conteudo", "carregando", "vazio", "erro", "offline"],
    cls: "Substitui AssociatePlatesErrorsFragment",
    render: (ctx) => {
      const rows = [[PLATES[0], TAGS[0], "Etiqueta não está sincronizada com a base.", "Hoje, 11:20"], [PLATES[1], TAGS[1], "Produto não encontrado", "18/12, 12:05"], [PLATES[2], TAGS[2], "Tempo de resposta esgotado no gateway.", "02/12, 10:47"]];
      const list = rows.map(([p, m, e, w], i) => `<div class="card outlined col" style="gap:6px"><div class="row"><span class="tile sm error">${ic("error")}</span><div class="grow"><div class="t-title-s">${p.name}</div><div class="t-body-s muted">Cód. ${p.code} · ${w}</div></div></div>
        ${i === 0 ? `<div class="t-body-s"><b>Erro:</b> ${e}</div><div class="t-body-s b-mono"><b>Etiqueta:</b> ${m}</div><button class="btn text" style="align-self:flex-start">Ocultar detalhes</button>` : `<button class="btn text" style="align-self:flex-start">Ver detalhes</button>`}</div>`).join("");
      const body = `${pratoTabs(1)}<div class="content" style="max-width:860px"><div class="t-body-s muted">3 erros de associação nos últimos 30 dias</div>${list}</div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Pratos", subtitle: "Erros de associação", back: "mais" }),
        body: byState(ctx, body, { loading: "list", offlineCached: true, empty: pratoTabs(1) + emptyState({ icon: "task_alt", title: "Nenhum erro nos últimos 30 dias", text: "Os pratos que falharem ao associar aparecem aqui com o motivo." }) }) });
    },
    notes: ["Detalhes (erro e etiqueta) abrem no próprio card, sem popup.", "Erro ao carregar deixa de se disfarçar de lista vazia: tem estado próprio com \"Tentar de novo\"."],
  });

  add({
    id: "pratoBusca", group: GP, title: "Pesquisa um prato", states: ["conteudo", "buscaLimpa", "carregando", "vazio", "offline"],
    cls: "Substitui PlateSearchActivity",
    render: (ctx) => searchPage(ctx, {
      title: "Buscar prato", back: "pratos", q: "frango", ph: "Descrição ou código do prato",
      idleTitle: "Busque o prato", idleText: "Digite a descrição ou o código do prato. Com um único resultado, o Enter já escolhe.",
      items: PLATES.slice(0, 1).concat([{ name: "FRANGO GRELHADO C/ LEGUMES", code: "PR-0031", id: "361" }]).map((p) => listItem({ tile: "restaurant", tone: "neutral", t1: p.name, t2: `Cód. ${p.code} · id ${p.id}`, go: "pratos" })),
    }),
    notes: ["Mesma busca com espera curta ao digitar (750 ms no v1) e seleção automática com um resultado."],
  });

  /* ===================== Aliases (telas juntadas) ===================== */
  const alias = (id, title, target, group, cls) => {
    const t = S.find((s) => s.id === target);
    add({ id, group, title, cls, alias: target, states: t.states, render: (ctx) => S.find((s) => s.id === target).render(ctx), notes: [`Juntada em ${t.title} (${target}).`] });
  };
  alias("eslProdutoOuFamilia", "Associar (produto ou família)", "eslModo", G, "Substitui ChooseProductOrFamilyActivity");
  alias("eslAssociar", "Associar Etiqueta Eletrônica (fluxo antigo)", "eslModo", G, "Substitui AssociateElectronicTagsFragmentParent");
  alias("eslAssociarPrincipal", "Associar ESL · Principal (antigo)", "eslAssociacaoDigitada", G, "Substitui AssociateElectronicTagsFragment");
  alias("eslAssociarErros", "Associar ESL · Erros (antigo)", "eslHistorico", G, "Substitui AssociateElectronicTagsErrorsFragment");
  alias("buscaProduto", "Pesquisa um produto ou família", "eslBuscaProduto", G, "Substitui ProductSearchActivity");
  alias("eslPendenciasPagina", "Pendências · aba (Associar/Desassociar)", "eslPendencias", G, "Substitui PendingAssociationFragment");
  alias("pratosPrincipal", "Associar Pratos · Principal", "pratos", GP, "Substitui AssociatePlatesFragment (aba Principal)");

  // Mais: liga a linha "Pratos"
  const mais = S.find((s) => s.id === "mais");
  if (mais) {
    const orig = mais.render;
    mais.render = (ctx) => orig(ctx).replace(/(<button class="list-item\s*" data-go=")("(?:(?!<button)[\s\S])*?>Pratos<)/, "$1pratos$2");
  }
})();
