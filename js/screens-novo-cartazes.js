/*
 * v2 novo — leva 2: cartazes.
 * Substitui PosterSeparateFragment, ReadEanPosterActivityMLKit, ProductPosterSearchActivity, PosterMainActivity (5 abas),
 * FormatScreenActivity, PrintSettingsActivity, ListPostersLotActivity, FormatPostersLotActivity e LotPostersPrintActivity.
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, listItem, emptyState } = window.UI;
  const M = window.MOCK;
  const S = window.REG.novo;
  const add = (s) => S.push(s);
  const ALL = ["conteudo", "carregando", "vazio", "erro", "offline"];
  const art = (o) => window.POSTER_ART(o);

  /* ---------- Listas ---------- */
  add({
    id: "cartazesAvulsos", group: "Cartazes", title: "Cartazes avulsos", states: ALL,
    cls: "Substitui PosterSeparateFragment (v1) e PosterAvulsosListFragment (v2 atual)",
    render: (ctx) => {
      const list = `<div class="list" data-select data-unit="cartaz|cartazes" data-deletable>${M.loosePosters.map((p, i) => `<button class="list-item ${i === 0 ? "current" : ""}" data-item data-go="cartazVisualizar">
          <span style="width:40px;flex:none">${art({ name: p.product, price: p.price, from: p.from || false, theme: ["amarela", "neutro", "horti"][i], tag: p.dyn.toUpperCase() })}</span>
          <span class="txt"><span class="t1">${p.product}</span><span class="t2">${p.dyn} · ${p.format} · ${p.theme}</span><span class="t3">${p.time}</span></span>
          <span class="trail accent">R$ ${p.price}</span></button>`).join("")}</div>`;
      const body = `<div class="content pad-fab">
        <div class="search">${ic("search")}<input placeholder="Buscar cartaz por produto"></div>
        <div class="chips"><button class="chip on">Todos 3</button><button class="chip">A4</button><button class="chip">A5</button><button class="chip">A6</button></div>
        <div class="panes"><div class="col">${list}
          <div class="notice info">${ic("swipe_left")}<div class="txt"><div class="t2">Deslize um cartaz para excluir. Dá para desfazer logo depois.</div></div></div></div>
          <div class="pane-detail"><div class="card filled col" style="align-items:center"><div style="width:260px">${art({})}</div>
            <div class="row"><button class="btn tonal" data-go="cartazCampos">${ic("edit")}Editar</button><button class="btn filled" data-go="loteImprimir">${ic("print")}Imprimir</button></div></div></div>
        </div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Cartazes avulsos", subtitle: `${M.loosePosters.length} cartazes · ${ctx.store}`, back: "cartazes", printer: true }),
        fab: { label: "Novo cartaz", icon: "add", go: "buscaCartaz" },
        body: byState(ctx, body, { loading: "list", offlineCached: true, empty: emptyState({ icon: "request_quote", title: "Nenhum cartaz criado", text: "Crie um cartaz lendo o código de barras do produto ou buscando pelo nome.", action: "Novo cartaz", go: "buscaCartaz" }) })
          + (ctx.state === "conteudo" ? `<div class="bottom-actions"><button class="btn filled" data-go="loteImprimir" data-print-btn>${ic("print")}Imprimir todos (${M.loosePosters.length})</button></div>` : ""),
      });
    },
    notes: ["Lista e prévia lado a lado em tablet (lista-detalhe).", "Imprimir todos agrupa por formato sozinho: some a tela \"Imprimir por formato\" do v1.", "Excluir com desfazer, no lugar do deslizar sem confirmação."],
  });

  add({
    id: "cartazesLotes", group: "Cartazes", title: "Lotes de cartazes", states: ALL,
    cls: "Substitui \"Lotes de Cartazes Pendentes\" (Atividades do v1) e PosterLotsFragment (v2 atual)",
    render: (ctx) => {
      const body = `<div class="content">
        <div class="chips"><button class="chip on">Pendentes ${M.pendingPosterLots.length}</button><button class="chip">Impressos</button></div>
        <div class="list">${M.pendingPosterLots.map((l) => { const parts = l.name.split(" - "); return listItem({ tile: "print", tone: "tertiary", t1: parts[1], t2: `${l.count} cartazes · ${parts.pop()}`, t3: `Recebido em ${parts[2].split(" ")[0]}`, go: "loteCartazes" }); }).join("")}</div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Lotes de cartazes", subtitle: ctx.store, back: "cartazes", printer: true }),
        body: byState(ctx, body, { loading: "list", offlineCached: true, empty: emptyState({ icon: "inventory_2", title: "Nenhum lote pendente", text: "Quando a central enviar um lote de cartazes para esta loja, ele aparece aqui.", fill: true }) }),
      });
    },
  });

  /* ---------- Novo cartaz: ler ou buscar ---------- */
  add({
    id: "buscaCartaz", group: "Cartazes", title: "Novo cartaz (ler ou buscar)", states: ["conteudo", "carregando", "vazio", "offline", "semPermissao", "erroPremissa"],
    cls: "Substitui ReadEanPosterActivityMLKit + ProductPosterSearchActivity (v1 e v2 atual)",
    render: (ctx) => {
      const cam = ctx.state === "semPermissao"
        ? `<div class="notice">${ic("no_photography")}<div class="txt"><div class="t1">Permita o uso da câmera</div><div class="t2">Para ler o código de barras. Você também pode buscar pelo nome abaixo.</div><div class="act"><button class="btn filled">Permitir</button></div></div></div>`
        : `<div class="scanner" data-go="cartazDinamica" style="cursor:pointer;max-height:220px;width:100%"><div class="frame"></div><div class="laser"></div>
            <div class="tools"><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button></div><div class="hint">Aponte para o código de barras · toque para simular</div></div>`;
      const results = ctx.state === "erroPremissa"
        ? `<div class="notice error">${ic("cloud_alert")}<div class="txt"><div class="t1">Não foi possível baixar as dinâmicas de cartaz</div><div class="t2">Sem elas não dá para montar o cartaz. Confira a conexão e tente de novo.</div><div class="act"><button class="btn filled" data-state="conteudo" data-toast="Dinâmicas carregadas">Tentar de novo</button><button class="btn text" data-toast="Erro HTTP 500 ao baixar a premissa de cartazes">Detalhes</button></div></div></div>`
        : ctx.state === "carregando"
        ? `<div class="notice info">${ic("downloading")}<div class="txt"><div class="t1">Baixando produtos da loja · 62%</div><div class="t2">Só na primeira vez. Depois a busca funciona até sem internet.</div><div class="progress-linear" style="margin-top:8px"></div></div></div>`
        : ctx.state === "vazio"
        ? emptyState({ icon: "search_off", title: "Nenhum produto encontrado", text: "Confira o código ou tente parte do nome, por exemplo \"arroz 5kg\".", fill: false })
        : `<div class="t-body-s muted">${M.searchResults.length} resultados para "arroz tio"</div>
           <div class="list">${M.searchResults.map((r) => listItem({ tile: "inventory_2", tone: "neutral", t1: r.name, t2: `Cód. ${r.code} · GTIN ${r.gtin}`, trail: `R$ ${r.price}`, accent: true, go: "cartazDinamica" })).join("")}</div>`;
      const body = `<div class="content"><div class="panes"><div class="col">
          ${cam}
          <div class="search">${ic("search")}<input value="${ctx.state === "vazio" ? "7890000000000" : "arroz tio"}" placeholder="Nome, código ou GTIN">${ic("close")}</div>
          ${results}</div>
          <div class="pane-detail"><div class="card filled col"><div class="t-title-m">Como funciona</div>
            <div class="row"><span class="tile sm">${ic("barcode_scanner")}</span><div class="t-body-s">Leia o código ou busque o produto.</div></div>
            <div class="row"><span class="tile sm">${ic("sell")}</span><div class="t-body-s">Escolha a dinâmica comercial e confira os campos.</div></div>
            <div class="row"><span class="tile sm">${ic("print")}</span><div class="t-body-s">Escolha formato e fundo, salve ou imprima.</div></div></div></div>
        </div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Novo cartaz", subtitle: "Ler ou buscar produto", back: "cartazes" }), body });
    },
    notes: ["Câmera e busca na mesma tela: some a escolha entre leitor e busca manual (parâmetro PRIORIZA_BUSCA_MANUAL_SHELF só decide qual vem em foco).", "Produto inativo ou bloqueado: mesmo aviso do v1, com a ação de voltar à busca.", "A premissa e as dinâmicas de cartaz vêm do repositório antes de qualquer leitura, venha a tela de onde vier; se não carregarem, aparece o erro com Tentar de novo (corrige o bug P3 do v2 atual, que ficava em Carregando para sempre)."],
  });

  /* ---------- Editor em etapas ---------- */
  const STEPS = [["cartazDinamica", "Dinâmica"], ["cartazCampos", "Campos"], ["cartazFormato", "Formato e fundo"], ["cartazVisualizar", "Revisar"]];
  function editor(ctx, step, form, o = {}) {
    const idx = STEPS.findIndex(([id]) => id === step);
    const stepper = `<ol class="stepper">${STEPS.map(([id, t], i) => `<li class="${i < idx ? "done" : i === idx ? "on" : ""}"><button data-go="${id}"><span class="n">${i < idx ? ic("check", "s18") : i + 1}</span><span class="t">${t}</span></button></li>`).join("")}</ol>`;
    const product = `<div class="card outlined row" style="padding:12px"><span class="tile sm neutral">${ic("inventory_2")}</span><div class="grow"><div class="t-title-s">${M.product.name}</div><div class="t-body-s muted">Cód. ${M.product.code} · GTIN ${M.product.gtin}</div></div><button class="btn text" data-go="buscaCartaz">Trocar</button></div>`;
    const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">Prévia ao vivo</div><div style="width:min(100%,300px)">${art(o.art || {})}</div></div>`;
    const next = STEPS[idx + 1], prev = STEPS[idx - 1];
    const actions = o.actions || `<div class="bottom-actions">${prev ? `<button class="btn outlined" data-go="${prev[0]}">Voltar</button>` : ""}<button class="btn filled" data-go="${next[0]}">Continuar</button></div>`;
    const body = `${stepper}<div class="content"><div class="panes"><div class="col">${product}${form}</div><div class="pane-detail">${preview}</div></div></div>${actions}`;
    return scaffold(ctx, { top: topBar(ctx, { title: "Novo cartaz", subtitle: `Etapa ${idx + 1} de 4 · ${STEPS[idx][1]}`, back: "cartazes", printer: o.printer }), body: byState(ctx, body, { offlineCached: true }), cached: true });
  }
  const NOTE_STATE = "Rascunho salvo a cada etapa: se o app fechar ou o processo morrer, o cartaz volta na mesma etapa.";

  add({
    id: "cartazDinamica", group: "Cartazes", title: "Cartaz · 1 Dinâmica", states: ["conteudo", "offline"], cls: "Substitui a aba DINÂMICA (ProductDescriptionFragment)",
    render: (ctx) => editor(ctx, "cartazDinamica", `${window.UI.sectionHead("Dinâmica comercial", "Pré-formatadas para este produto")}
      <div class="col" role="radiogroup">${M.dynamics.map((d, i) => `<button class="choice ${i === 0 ? "on" : ""}" data-go="cartazCampos"><span class="radio"></span><span class="grow"><span class="t-title-s">${d.name}</span>
        <span class="kvs">${d.rows.map(([k, v]) => `<span><small>${k}</small>${v}</span>`).join("")}</span></span></button>`).join("")}</div>`),
    notes: ["Toque na dinâmica já avança; a escolha fica marcada se voltar.", NOTE_STATE],
  });

  add({
    id: "cartazCampos", group: "Cartazes", title: "Cartaz · 2 Campos", states: ["conteudo", "erro", "offline"], cls: "Substitui a aba CAMPOS (PosterFieldsFragment, campos texto/monetário/data/lista)",
    render: (ctx) => {
      const err = ctx.state === "erro";
      const f = (x) => {
        if (x.kind === "list") return `<div class="col" style="gap:6px"><div class="t-label muted">${x.label}</div><div class="chips">${x.options.map((o) => `<button class="chip ${o === x.value ? "on" : ""}">${o}</button>`).join("")}</div></div>`;
        const bad = err && x.label === "Preço Por";
        return `<div class="field ${bad ? "error" : ""}"><div class="box">${x.kind === "money" ? `<span class="muted">R$</span>` : ""}<input value="${bad ? "31,90" : x.value}" inputmode="${x.kind === "money" ? "decimal" : "text"}">${x.kind === "date" ? ic("calendar_month") : ""}</div><label class="floating">${x.label}</label>${bad ? `<div class="support">O preço "por" precisa ser menor que o preço "de".</div>` : ""}</div>`;
      };
      return editor(ctx, "cartazCampos", `${window.UI.sectionHead("Campos do cartaz", "Dinâmica De/Por")}<div class="col" style="gap:16px">${M.posterFields.map(f).join("")}</div>`, { art: err ? { price: "31,90" } : {} });
    },
    notes: ["Mesmas validações do v1 (motor Lua dos campos obrigatórios), mostradas no campo e não em diálogo.", "Condição de pagamento vira chips de escolha.", NOTE_STATE],
  });

  add({
    id: "cartazFormato", group: "Cartazes", title: "Cartaz · 3 Formato e fundo", states: ["conteudo", "offline"], cls: "Substitui as abas FORMATO e FUNDO (CartazSelectFragment)",
    render: (ctx) => editor(ctx, "cartazFormato", `${window.UI.sectionHead("Formato")}
      <div class="grid-auto fmt">${M.formats.slice(0, 4).map((x, i) => `<button class="choice tile-choice ${i === 0 ? "on" : ""}"><span class="paper" style="aspect-ratio:${x.id.endsWith("H") ? "297/210" : "210/297"}"></span><span class="t-title-s">${x.name}</span><span class="t-body-s muted">${x.size}</span></button>`).join("")}</div>
      ${window.UI.sectionHead("Fundo")}
      <div class="grid-auto fmt">${M.themes.map((t, i) => `<button class="choice tile-choice ${i === 1 ? "on" : ""}"><span class="paper" style="background:${t.bg};border-color:${t.acc}"></span><span class="t-title-s">${t.name}</span></button>`).join("")}</div>`),
    notes: ["Formato e fundo na mesma etapa, com miniatura: no v1 eram duas abas só com texto."],
  });

  add({
    id: "cartazVisualizar", group: "Cartazes", title: "Cartaz · 4 Revisar e imprimir", states: ["conteudo", "auditoria", "semImpressora", "offline"], cls: "Substitui a aba VISUALIZAR (PosterPreviewFragment, WebView)",
    render: (ctx) => {
      const noPrinter = ctx.state === "semImpressora" || ctx.printer === "off";
      const actions = ctx.state === "auditoria" ? `<div class="bottom-actions"><button class="btn filled" data-go="back" data-toast="Cartaz auditado">${ic("check")}Salvar e continuar a auditoria</button></div>` : `<div class="bottom-actions"><button class="btn tonal" data-go="cartazesAvulsos" data-toast="Cartaz salvo">${ic("save")}Salvar</button>
        <button class="btn filled" ${noPrinter ? `data-go="impressoras"` : `data-go="cartazesAvulsos" data-toast="Enviado para impressão"`}>${ic(noPrinter ? "print_disabled" : "print")}${noPrinter ? "Conectar impressora" : "Salvar e imprimir"}</button></div>`;
      return editor({ ...ctx, printer: noPrinter ? "off" : ctx.printer }, "cartazVisualizar", `<div class="col" style="align-items:center"><div style="width:min(100%,280px)" class="hide-wide">${art({})}</div></div>
        <div class="row" style="justify-content:space-between"><span class="t-title-s">Quantidade</span><span class="qty"><button class="icon-btn">${ic("remove")}</button><b>1</b><button class="icon-btn">${ic("add")}</button></span></div>
        ${noPrinter ? `<div class="notice">${ic("print_disabled")}<div class="txt"><div class="t1">Nenhuma impressora conectada</div><div class="t2">Salve agora e imprima depois, ou conecte uma impressora.</div></div></div>` : ""}`, { actions, printer: true });
    },
    notes: ["\"Salvar\" e \"Salvar e imprimir\" no lugar de \"Salvar cartaz\" e \"Salvar e Finalizar\".", "Sem impressora, o botão leva direto à tela de conexão (PrinterConnectionAction)."],
  });

  /* ---------- Lote e impressão ---------- */
  add({
    id: "loteCartazes", group: "Cartazes", title: "Lote de cartazes", states: ALL, cls: "Substitui ListPostersLotActivity",
    render: (ctx) => {
      const items = M.loosePosters.concat(M.loosePosters, M.loosePosters);
      const body = `<div class="content pad-fab">
        <div class="chips"><button class="chip on">Todos 38</button><button class="chip">A4 · 18</button><button class="chip">A5 · 12</button><button class="chip">A8 · 8</button></div>
        <div class="grid-auto thumbs" data-select data-unit="cartaz|cartazes">${items.map((p, i) => `<div class="thumb" data-item data-go="cartazVisualizar">${art({ name: p.product, price: p.price, from: p.from || false, theme: ["amarela", "neutro", "horti"][i % 3], tag: p.dyn.toUpperCase() })}<span class="t-body-s">${p.format}</span></div>`).join("")}</div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Ofertas de fim de semana", subtitle: "38 cartazes · recebido 13/12", back: "cartazesLotes", printer: true }),
        body: byState(ctx, body, { offlineCached: true, empty: emptyState({ icon: "filter_alt_off", title: "Nenhum cartaz neste filtro", text: "Escolha outro formato para ver os cartazes.", fill: true }) })
          + (ctx.state === "conteudo" ? `<div class="bottom-actions"><button class="btn filled" data-go="loteImprimir" data-print-btn>${ic("print")}Imprimir 38 cartazes</button></div>` : ""),
      });
    },
  });

  add({
    id: "loteImprimir", group: "Cartazes", title: "Imprimir cartazes", states: ["conteudo", "semImpressora", "erro"], cls: "Substitui FormatScreenActivity, PrintSettingsActivity, FormatPostersLotActivity e LotPostersPrintActivity",
    render: (ctx) => {
      const noP = ctx.state === "semImpressora";
      const body = `<div class="content"><div class="panes"><div class="col">
        ${sectionHead("O que vai ser impresso", "Agrupado por formato automaticamente")}
        <div class="list">${[["A4 Vertical", 18, "Papel A4 comum"], ["A5 Horizontal", 12, "Papel A4 · 2 por folha"], ["A8 (80 x 210mm)", 8, "Configuração não cadastrada"]].map(([f, n, c], i) => listItem({ tile: "description", tone: i === 2 ? "error" : "", t1: `${f} · ${n} cartazes`, t2: c, trail: i === 2 ? `<span class="status err">${ic("error", "s18")}Pendente</span>` : ic("expand_more") })).join("")}</div>
        ${ctx.state === "erro" ? `<div class="notice error">${ic("error")}<div class="txt"><div class="t1">O formato A8 não tem configuração de página</div><div class="t2">Os outros formatos imprimem normalmente. Peça ao administrador do setor para cadastrar o A8.</div></div></div>` : ""}
        ${sectionHead("Impressora")}
        ${noP ? `<div class="notice">${ic("print_disabled")}<div class="txt"><div class="t1">Nenhuma impressora cadastrada para esta loja</div><div class="t2">Baixe o PDF ou conecte uma impressora.</div><div class="act"><button class="btn filled" data-go="impressoras">Conectar impressora</button></div></div></div>`
          : listItem({ tile: "print", t1: "HP LaserJet · Escritório", t2: "Rede · pronta", trail: `<button class="btn text">Trocar</button>` })}
        <label class="row card outlined" style="padding:12px 16px"><span class="grow t-title-s">Imprimir fundo</span><span class="switch on"></span></label>
        </div><div class="pane-detail"><div class="card filled col" style="align-items:center"><div style="width:220px">${art({})}</div><div class="t-body-s muted">1ª página · A4 Vertical</div></div></div></div></div>
        <div class="bottom-actions"><button class="btn outlined">${ic("download")}PDF</button><button class="btn filled" ${noP ? "disabled" : `data-go="atividades" data-toast="38 cartazes enviados para impressão"`}>${ic("print")}Imprimir 38</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Imprimir cartazes", subtitle: "Ofertas de fim de semana", printer: true }), body });
    },
    notes: ["Quatro telas do v1 viram uma: escolher formato, papel, impressora e fundo no mesmo lugar.", "Um formato sem configuração não bloqueia os outros (no v1 a tela inteira mostrava o erro)."],
  });

  // Home de cartazes: liga os cards, os recentes e o botão Novo cartaz
  const home = S.find((s) => s.id === "cartazes");
  const orig = home.render;
  home.render = (ctx) => orig(ctx)
    .replace(/(<button class="card metric" data-go=")("[\s\S]*?Avulsos)/, "$1cartazesAvulsos$2")
    .replace(/(<button class="card metric" data-go=")("[\s\S]*?Lotes)/, "$1cartazesLotes$2")
    .replace(/(<button class="list-item\s*" data-go=")(")/g, "$1cartazVisualizar$2")
    .replace(/(<button class="fab[^"]*" data-go=")(")/, "$1buscaCartaz$2")
    .replace(/(<button class="fab square rail-fab" style="position:static" data-go=")(")/, "$1buscaCartaz$2")
    .replace(`<button class="btn text">Ver todos</button>`, `<button class="btn text" data-go="cartazesAvulsos">Ver todos</button>`);
})();
