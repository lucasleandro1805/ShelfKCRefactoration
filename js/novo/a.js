/*
 * v2 novo — grupo a: Etiquetas, Etiquetas térmicas, Auditoria, Impressão (assistente) e Histórico.
 * Substitui PrintedTagsTabsActivity, LooseTagsListFragment, PrintedTagsLotsFragment, NewTagActivity, ReadEanActivityMLKit,
 * LooseTagActivity, UpdateTagSelectDynamic/Format/Fields, FormatTagsGroupActivity, PrintTagsActivity, PrintTagsLotActivity,
 * TermicTagType/TermicReadEan/TermicLooseTag, as auditorias (comum, térmica e de cartazes) com leitores e relatórios,
 * PriceAuditPrintList/FormatTagsGroup/PrintAudit, PrintHistory (abas) e o assistente de impressão (PrintAssist).
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, listItem, emptyState, errorState } = window.UI;
  const M = window.MOCK;
  const S = window.REG.novo;
  const L = window.STATE_LABELS;
  const ALL = ["conteudo", "carregando", "vazio", "erro", "offline"];
  const find = (id) => S.find((s) => s.id === id);
  const add = (s) => { const i = S.findIndex((x) => x.id === s.id); if (i >= 0) S.splice(i, 1); S.push(s); };
  const alias = (id, group, title, target, cls, states, map = {}) => add({
    id, group, title, cls, alias: target, states: states || ["conteudo"],
    render: (ctx) => find(target).render({ ...ctx, state: map[ctx.state] || ctx.state }),
    notes: [`Juntada em ${target}.`],
  });
  const label = (o) => Object.entries(o).forEach(([k, v]) => { if (!L[k]) L[k] = v; });

  /* ---------- Estilos do grupo (prefixo a-) ---------- */
  if (typeof document !== "undefined" && document.head && !(document.getElementById && document.getElementById("a-style"))) {
    document.head.insertAdjacentHTML("beforeend", `<style id="a-style">
      .a-tag{background:#fff;color:#1b1b1b;border:1px solid #c9c9c9;border-radius:6px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;font-family:inherit;box-shadow:0 1px 2px rgba(0,0,0,.12);min-width:0}
      .a-tag .a-tt{display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:.04em}
      .a-tag .a-tt b{background:#B00010;color:#fff;padding:1px 6px;border-radius:3px}
      .a-tag .a-tn{font-size:12px;font-weight:700;line-height:1.2;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .a-tag .a-tf{font-size:11px;color:#555}
      .a-tag .a-tp{font-size:34px;font-weight:800;line-height:1;color:#B00010}
      .a-tag .a-tp small{font-size:13px;margin-right:2px}.a-tag .a-tp sup{font-size:15px}
      .a-tag .a-tb{display:flex;justify-content:space-between;align-items:flex-end;font-size:10px;color:#444;gap:8px}
      .a-tag .a-bars{flex:1;max-width:110px;height:22px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 3px,#111 3px 4px,transparent 4px 6px,#111 6px 9px,transparent 9px 10px)}
      .a-tag.thermal{border-style:dashed;border-radius:2px}.a-tag.thermal .a-tp{color:#111}.a-tag.thermal .a-tt b{background:#111}
      .a-mini{width:56px;flex:none}.a-mini .a-tag{padding:6px 4px;gap:0;align-items:center}.a-mini .a-tn,.a-mini .a-tf,.a-mini .a-tb{display:none}.a-mini .a-tp{font-size:16px}.a-mini .a-tp small,.a-mini .a-tp sup{font-size:8px}.a-mini .a-tt{display:none}
      .a-row{display:flex;align-items:center;gap:4px;padding-right:8px}
      .a-open{display:flex;align-items:center;gap:16px;flex:1;min-width:0;min-height:56px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;padding:12px 0 12px 16px;cursor:pointer}
      .a-scan{cursor:pointer;width:100%}
      .a-ar{position:absolute;left:50%;top:22%;transform:translateX(-50%);min-width:180px;max-width:80%;border-radius:12px;padding:8px 12px;display:flex;gap:8px;align-items:center;box-shadow:0 4px 12px rgba(0,0,0,.35);font-size:13px;line-height:1.25;z-index:2}
      .a-ar b{display:block;font-size:14px}.a-ar.ok{background:#1E8E3E;color:#fff}.a-ar.warn{background:#F9C846;color:#3a2a00}.a-ar.err{background:#C62828;color:#fff}
      .a-tally{display:flex;gap:8px;flex-wrap:wrap}
      .a-kv{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font:var(--body-m)}.a-kv dt{color:var(--on-surface-variant)}.a-kv dd{margin:0;text-align:right;font-weight:600}
      .a-big{font:var(--num-l)}
      .a-center{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:24px 8px}
      .a-hero{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:var(--primary-container);color:var(--on-primary-container)}.a-hero .icon{font-size:36px}
      .a-hero.ok{background:var(--success-container);color:var(--on-success-container)}.a-hero.warn{background:var(--warning-container);color:var(--on-warning-container)}.a-hero.err{background:var(--error-container);color:var(--on-error-container)}
      .a-chiprow{display:flex;gap:8px;flex-wrap:wrap}
      .a-manual .field{flex:1;min-width:0}.a-manual input{width:0}
      .a-qrow{flex-wrap:wrap}.a-qrow .txt{flex:1 1 160px}.a-qrow .qty{margin-left:auto}
      .a-wrap{flex-wrap:wrap;justify-content:center}
    </style>`);
  }

  /* ---------- Helpers ---------- */
  const btn = (cls, icon, text, attrs = "") => `<button class="btn ${cls}" ${attrs}>${icon ? ic(icon) : ""}${text}</button>`;
  const notice = (tone, icon, t1, t2, act) => `<div class="notice ${tone || ""}" ${tone === "error" ? 'role="alert"' : ""}>${ic(icon)}<div class="txt"><div class="t1">${t1}</div>${t2 ? `<div class="t2">${t2}</div>` : ""}${act ? `<div class="act">${act}</div>` : ""}</div></div>`;
  const dialog = (o) => `<div class="overlay center"><div class="dialog" role="alertdialog" aria-label="${o.title}">${o.icon ? ic(o.icon, "hero") : ""}<div class="h">${o.title}</div>${o.text ? `<div class="p">${o.text}</div>` : ""}${o.body || ""}<div class="acts">${o.acts}</div></div></div>`;
  const sheet = (title, body) => `<div class="overlay"><div class="sheet" role="dialog" aria-label="${title}"><div class="handle"></div><div class="sheet-title">${title}</div><div class="sheet-body">${body}</div></div></div>`;
  const snack = (t, act) => `<div class="snackbar" role="status"><span class="grow">${t}</span>${act || ""}</div>`;
  const tabs = (items) => `<div class="tabs" role="tablist">${items.map(([t, n, go, on]) => `<button class="tab ${on ? "on" : ""}" role="tab" data-go="${go}">${t}${n != null ? ` <span class="count">${n}</span>` : ""}</button>`).join("")}</div>`;
  const off = (ctx) => ({ ...ctx, printer: "off" });
  const noPrinter = (ctx, ...states) => ctx.printer === "off" || states.includes(ctx.state);
  const connectNotice = (t2) => notice("", "print_disabled", "Nenhuma impressora conectada", t2 || "Conecte a impressora portátil para imprimir na hora.", btn("filled", "bluetooth", "Conectar impressora", 'data-go="impressoras"'));
  const camPermission = (what) => notice("", "no_photography", "Permita o uso da câmera", `Para ler ${what}. ${what === "o QR Code da etiqueta" ? "Sem a câmera não dá para auditar: o preço vem no QR Code." : "Você também pode digitar o código abaixo."}`, btn("filled", "", "Permitir"));

  /* Etiqueta impressa (o que sai da impressora). */
  const PROD = M.product;
  function tagArt(o = {}) {
    const p = o.p || PROD;
    const [r, c] = (o.price || p.price).split(",");
    const from = o.from === false ? null : o.from || p.from;
    return `<div class="a-tag ${o.thermal ? "thermal" : ""}" aria-label="Prévia da etiqueta">
      <div class="a-tt"><b>${(o.dyn || "De/Por").toUpperCase()}</b><span>${o.size || "100x35mm"}</span></div>
      <div class="a-tn">${p.name}</div>
      ${from ? `<div class="a-tf">De R$ ${from} por</div>` : `<div class="a-tf">${o.sub || "Preço unitário"}</div>`}
      <div class="a-tp"><small>R$</small>${r}<sup>,${c}</sup></div>
      <div class="a-tb"><span class="a-bars"></span><span>Cód. ${p.code} · ${p.unit || "UN"}</span></div></div>`;
  }
  const mini = (o) => `<span class="a-mini">${tagArt(o)}</span>`;

  /* ---------- Dados de exemplo ---------- */
  const TYPES = [
    { name: "Etiqueta de gôndola", desc: "Papel A4 · 24 por folha", icon: "sell", thermal: false },
    { name: "Etiqueta de pendurar 40x60mm", desc: "Papel adesivo · 12 por folha", icon: "label", thermal: false },
    { name: "Etiqueta 90x38mm (Térmica)", desc: "Impressora portátil", icon: "receipt_long", thermal: true },
    { name: "Etiqueta 60x40mm (Térmica)", desc: "Impressora portátil", icon: "receipt_long", thermal: true },
  ];
  const LOOSE = [
    { p: { name: "ARROZ TIO JOÃO TIPO 1 5KG", code: "102938", gtin: "7896006716112", price: "24,90", from: "29,90" }, dyn: "De/Por", fmt: "Gôndola 100x35mm", qty: 2, time: "há 10 min" },
    { p: { name: "CAFÉ PILÃO TRADICIONAL 500G", code: "301122", gtin: "7896089012347", price: "18,49" }, dyn: "Regular", fmt: "Gôndola 100x35mm", qty: 1, time: "há 25 min" },
    { p: { name: "LEITE INTEGRAL ITALAC 1L", code: "118540", gtin: "7898080640017", price: "5,29" }, dyn: "Leve 3 Pague 2", fmt: "Pendurar 40x60mm", qty: 6, time: "há 1 hora" },
    { p: { name: "SABÃO EM PÓ OMO 1,6KG", code: "405871", gtin: "7891150064300", price: "27,90" }, dyn: "Clube", fmt: "Pendurar 40x60mm", qty: 1, time: "ontem" },
  ];
  const LOOSE_QTY = LOOSE.reduce((a, t) => a + t.qty, 0);
  const LOTS = [
    { name: "Alteração de preços", n: 42, period: "21/12 a 27/12", when: "Hoje", fmt: "Gôndola 100x35mm", pages: 2, products: 42, rec: "21/12/2026 07:30" },
    { name: "Ofertas de Natal", n: 18, period: "20/12 a 26/12", when: "Ontem", fmt: "Pendurar 40x60mm", pages: 2, products: 18, rec: "20/12/2026 16:44" },
    { name: "Hortifruti semanal", n: 9, period: "Sem validade", when: "18/12", fmt: "Etiqueta 90x38mm (Térmica)", pages: 9, products: 9, rec: "18/12/2026 06:10" },
  ];
  const TAG_FIELDS = [
    { kind: "text", label: "Descrição da etiqueta", value: "ARROZ TIO JOÃO TIPO 1 5KG", rule: "Entre 3 e 40 caracteres" },
    { kind: "money", label: "Preço De", value: "29,90", rule: "Entre R$ 0,01 e R$ 9.999,99" },
    { kind: "money", label: "Preço Por", value: "24,90", rule: "Entre R$ 0,01 e R$ 9.999,99" },
    { kind: "number", label: "Limite por cliente", value: "5", rule: "Entre 1 e 99" },
    { kind: "date", label: "Validade da oferta", value: "27/12/2026", rule: "dd/mm/aaaa" },
  ];
  const TAG_FORMATS = [
    { name: "Gôndola 100x35mm", size: "100 x 35mm", h: true, paper: "Papel A4 · 24 por folha" },
    { name: "Pendurar 40x60mm", size: "40 x 60mm", h: false, paper: "Adesivo A4 · 12 por folha" },
    { name: "Gôndola dupla 100x70mm", size: "100 x 70mm", h: true, paper: "Papel A4 · 8 por folha" },
    { name: "Ilha 70x100mm", size: "70 x 100mm", h: false, paper: "Papel A4 · 6 por folha" },
  ];
  const DYNS = [
    { name: "DE/POR", rows: [["Preço De", "R$ 29,90"], ["Preço Por", "R$ 24,90"]] },
    { name: "REGULAR", rows: [["Preço", "R$ 24,90"]] },
    { name: "LEVE X PAGUE Y", rows: [["Leve", "3"], ["Pague", "2"]] },
    { name: "FIDELIDADE", rows: [["Preço regular", "R$ 24,90"], ["Preço fidelidade", "R$ 22,90"]] },
  ];
  const READS = [
    { name: "ARROZ TIO JOÃO TIPO 1 5KG", code: "102938", st: "ok", price: "24,90" },
    { name: "CAFÉ PILÃO TRADICIONAL 500G", code: "301122", st: "div", tag: "19,90", okp: "18,49", dyn: "Regular", fmt: "Gôndola 100x35mm" },
    { name: "LEITE INTEGRAL ITALAC 1L", code: "118540", st: "div", tag: "5,49", okp: "5,29", dyn: "De/Por", fmt: "Gôndola 100x35mm" },
    { name: "BISCOITO TRAKINAS 126G", code: "552301", st: "ok", price: "3,99" },
    { name: "Produto não cadastrado", code: "7891000055120", st: "nf" },
    { name: "SABÃO EM PÓ OMO 1,6KG", code: "405871", st: "div", tag: "29,90", okp: "27,90", dyn: "Clube", fmt: "Pendurar 40x60mm" },
  ];
  const HIST_LOTS = [
    { kind: "etiquetas", qty: 42, fmt: "Gôndola 100x35mm", pages: 2, desc: "Alteração de preços", user: "lucas.leandro", when: "Hoje, 09:12", go: "loteEtiquetas" },
    { kind: "cartazes", qty: 38, fmt: "A4 Vertical", pages: 38, desc: "Ofertas de fim de semana", user: "lucas.leandro", when: "Ontem, 17:40", go: "loteCartazes" },
    { kind: "etiquetas", qty: 18, fmt: "Pendurar 40x60mm", pages: 2, desc: "Ofertas de Natal", user: "maria.souza", when: "Ontem, 08:05", go: "loteEtiquetas" },
    { kind: "comunicados", qty: 1, fmt: "A4", desc: "Troca de gôndola · corredor 4", user: "central", when: "19/12, 08:00" },
  ];
  const HIST_SINGLE = [
    { kind: "etiquetas", qty: 6, fmt: "Gôndola 100x35mm", pages: 1, user: "lucas.leandro", when: "Hoje, 10:31", go: "loteEtiquetas" },
    { kind: "cartazes", qty: 3, fmt: "A4 Vertical", pages: 3, user: "lucas.leandro", when: "Hoje, 08:47", go: "loteCartazes" },
    { kind: "etiquetas", qty: 1, fmt: "90x38mm (Térmica)", pages: 1, user: "maria.souza", when: "Ontem, 15:02", go: "loteEtiquetas" },
  ];
  const ERRORS = [
    ["CAFÉ PILÃO TRADICIONAL 500G", "Cód. 301122", "O preço \"por\" (R$ 19,90) é maior que o preço \"de\" (R$ 18,49)."],
    ["LEITE INTEGRAL ITALAC 1L", "Cód. 118540", "O campo obrigatório \"Validade da oferta\" está vazio."],
    ["SABÃO EM PÓ OMO 1,6KG", "Cód. 405871", "O formato \"Pendurar 40x60mm\" não tem modelo para a dinâmica Clube."],
  ];
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  /* =====================================================================
   * Etiquetas: abas Avulsas / Lotes
   * ===================================================================== */
  function tagsScreen(ctx, tab, st) {
    const onlyOne = st === "abaUnica", none = st === "semAbas";
    const t = none ? "" : onlyOne ? "" : tabs([["Avulsas", LOOSE.length, "etiquetasAvulsas", tab === "avulsas"], ["Lotes", LOTS.length, "etiquetasLotes", tab === "lotes"]]);
    let body, actions = "", fab = null, overlay = "";
    if (none) {
      body = emptyState({ icon: "lock", title: "Sem acesso às etiquetas", text: "Seu usuário não tem permissão para ver etiquetas avulsas nem lotes. Peça a liberação ao administrador do setor." });
    } else if (tab === "avulsas") {
      const del = st === "excluirItem";
      const items = del ? LOOSE.slice(1) : LOOSE;
      const row = (t, i) => `<div class="list-item a-row ${i === 0 ? "current" : ""}" data-item>
          <button class="a-open" data-go="etiqueta">${mini({ p: t.p, dyn: t.dyn, from: t.p.from || false })}
            <span class="txt"><span class="t1">${t.p.name}</span><span class="t2">${t.dyn} · ${t.fmt}</span><span class="t3">${plural(t.qty, "etiqueta", "etiquetas")} · ${t.time}</span></span></button>
          <button class="icon-btn" aria-label="Excluir ${t.p.name}" data-go="etiquetasAvulsas" data-toast="Etiqueta excluída">${ic("delete")}</button></div>`;
      const list = `<div class="list" data-select data-unit="etiqueta|etiquetas" data-deletable>${items.map(row).join("")}</div>`;
      const first = LOOSE[0];
      const content = `<div class="content pad-fab">
        <div class="search">${ic("search")}<input placeholder="Buscar etiqueta por produto ou código"></div>
        <div class="chips"><button class="chip on">Todas ${items.length}</button>${TAG_FORMATS.slice(0, 2).map((f) => `<button class="chip">${f.name}</button>`).join("")}</div>
        <div class="panes"><div class="col">${list}</div>
          <div class="pane-detail"><div class="card filled col" style="gap:12px">
            <div class="t-label muted">Prévia · ${first.fmt}</div><div style="width:min(100%,320px)">${tagArt({ p: first.p, dyn: first.dyn })}</div>
            <div class="row"><span class="t-body-s grow">${plural(first.qty, "etiqueta", "etiquetas")}</span>${btn("tonal", "edit", "Abrir", 'data-go="etiqueta"')}</div></div></div></div></div>`;
      body = byState(ctx, content, {
        loading: "list", offlineCached: true,
        empty: emptyState({ icon: "sell", title: "Nenhuma etiqueta avulsa", text: "Leia o código de barras de um produto para criar a primeira etiqueta.", action: "Nova etiqueta", go: "novaEtiqueta" }),
      });
      if (st === "erroPremissa") body = errorState({ title: "Não foi possível carregar as etiquetas", text: "As configurações da loja não chegaram. Suas etiquetas continuam salvas no aparelho." });
      // criar = FAB; imprimir (depende da lista) = barra inferior
      if (["conteudo", "excluirItem", "offline", "abaUnica"].includes(st)) actions = `<div class="bottom-actions">${btn("filled", "print", `Imprimir ${LOOSE_QTY}`, 'data-go="etiquetasImprimir" data-print-btn')}</div>`;
      if (["conteudo", "excluirItem", "offline", "abaUnica", "vazio"].includes(st)) fab = { label: "Nova etiqueta", icon: "add", go: "novaEtiqueta" };
      if (del) overlay = snack("Etiqueta de ARROZ TIO JOÃO excluída", `<button data-go="etiquetasAvulsas" data-toast="Exclusão desfeita">Desfazer</button>`);
    } else {
      const lot = (l, i) => listItem({ tile: l.fmt.includes("Térmica") ? "receipt_long" : "inventory_2", tone: i === 0 ? "secondary" : "tertiary", t1: l.name, t2: `${plural(l.n, "etiqueta", "etiquetas")} · ${l.fmt}`, t3: `<span class="row" style="gap:8px;margin-top:4px"><span class="status ${l.when === "Hoje" ? "info" : "neutral"}">${l.when}</span>${l.period}</span>`, go: "loteEtiquetas" });
      const content = `<div class="content">
        ${st === "erroRede" ? notice("error", "cloud_alert", "Não foi possível atualizar os lotes", "Mostrando a última lista carregada.", btn("text", "", "Tentar de novo", 'data-go="etiquetasLotes"')) : ""}
        ${sectionHead("Pendentes de impressão", "Enviados pela central para esta loja")}
        <div class="list">${LOTS.map(lot).join("")}</div></div>`;
      body = st === "semLoja"
        ? emptyState({ icon: "storefront", title: "Nenhuma loja selecionada", text: "Escolha a loja para ver os lotes de etiquetas enviados para ela.", action: "Escolher loja", actionIcon: "storefront", go: "loja" })
        : byState(ctx, content, { loading: "list", offlineCached: true, empty: emptyState({ icon: "inventory_2", title: "Nenhum lote de etiquetas", text: "Quando a central enviar um lote para esta loja, ele aparece aqui." }) });
    }
    return scaffold(ctx, {
      top: topBar(ctx, { title: onlyOne ? "Etiquetas avulsas" : "Etiquetas", subtitle: ctx.store, back: "etiquetas", printer: true }),
      body: t + body + actions, fab, overlay,
    });
  }

  add({
    id: "etiquetasAbas", group: "Etiquetas", title: "Etiquetas (abas Avulsas/Lotes)",
    states: ["conteudo", "abaUnica", "semAbas", "carregando", "offline"],
    cls: "Substitui PrintedTagsTabsActivity + PrintedTagsTabsComponentFragment (v2 atual) e SearchTagActivity (v1)",
    render: (ctx) => tagsScreen(ctx, "avulsas", ctx.state),
    notes: [
      "Abas Avulsas e Lotes com contador. \"Nova etiqueta\" e Imprimir só aparecem na aba Avulsas, e Imprimir só quando há etiquetas (mesma regra do v2 atual). Com etiquetas, os dois ficam lado a lado na barra inferior (sem FAB por cima do Imprimir); sem etiquetas, \"Nova etiqueta\" vira FAB.",
      "Com permissão para só uma das listas, a barra de abas some e o título diz qual lista é. Sem nenhuma das duas permissões, mostra o motivo em vez de uma tela em branco.",
      "Os modos \"botões embutidos\" e \"botões do host\" deixam de existir: em Compose a mesma tela serve à aba Etiquetas e à abertura direta.",
      "Imprimir vai direto à tela única de impressão (etiquetasImprimir), que já agrupa por formato. Com o parâmetro do assistente de impressão ligado, abre o assistente (assistenteInicio).",
    ],
  });

  add({
    id: "etiquetasAvulsas", group: "Etiquetas", title: "Etiquetas · Avulsas",
    states: ["conteudo", "carregando", "vazio", "erroPremissa", "excluirItem", "offline"],
    cls: "Substitui LooseTagsListFragment (v2 atual) e a lista de SearchTagActivity (v1)",
    render: (ctx) => tagsScreen(ctx, "avulsas", ctx.state),
    notes: [
      "Excluir continua com um toque, mas agora mostra \"Desfazer\" (no v1 apagava sem volta e sem aviso).",
      "O vazio deixa de reaproveitar o texto de lotes (\"Nenhum lote de etiquetas\") e explica como criar a primeira etiqueta.",
      "Erro ao carregar a premissa vira estado de erro com Tentar de novo, no lugar do Toast + \"Nenhuma atividade pendente\".",
      "Em tablet, lista e prévia da etiqueta lado a lado.",
    ],
  });

  add({
    id: "etiquetasLotes", group: "Etiquetas", title: "Etiquetas · Lotes",
    states: ["conteudo", "carregando", "vazio", "semLoja", "erroRede", "offline"],
    cls: "Substitui PrintedTagsLotsFragment (v2 atual) e o grupo \"Lotes de Etiquetas Pendentes\" das Atividades (v1)",
    render: (ctx) => tagsScreen(ctx, "lotes", ctx.state),
    notes: [
      "Cada lote mostra quando chegou (Hoje/Ontem/data), período de validade ou \"Sem validade\", quantidade e formato.",
      "Sem a permissão de lotes (FEATURE_LOT_LABEL) a aba nem aparece, em vez de mostrar uma lista vazia.",
      "Erro de rede mantém a lista anterior com aviso no topo (no v1 era só Toast). Sem loja: ação para escolher a loja.",
    ],
  });

  /* =====================================================================
   * Nova etiqueta: tipo e leitor
   * ===================================================================== */
  function typeScreen(ctx, o) {
    const types = TYPES.filter((t) => (o.thermal ? t.thermal : true));
    const st = ctx.state;
    const one = st === "tipoUnico";
    const np = o.thermal && noPrinter(ctx, "semImpressora");
    const list = `<div class="col" role="radiogroup">${types.map((t) => `<button class="choice" data-go="${np ? "impressoras" : o.next}"><span class="tile sm ${t.thermal ? "tertiary" : ""}">${ic(t.icon)}</span><span class="grow"><span class="t-title-s">${t.name}</span><br><span class="t-body-s muted">${t.desc}</span></span>${ic("chevron_right")}</button>`).join("")}</div>`;
    const content = one
      ? `<div class="content"><div class="a-center"><div class="a-hero">${ic("barcode_scanner")}</div><div class="t-title-m">Abrindo o leitor…</div>
          <div class="t-body-m muted" style="max-width:360px">Só existe o tipo "${types[0].name}" para esta loja, então o app pula a escolha e abre o leitor direto.</div>
          ${btn("filled", "barcode_scanner", "Abrir leitor", `data-go="${o.next}"`)}</div></div>`
      : `<div class="content"><div class="panes"><div class="col">
          ${np ? connectNotice("A etiqueta térmica sai na hora pela impressora portátil.") : ""}
          ${o.thermal && st === "filtroTermica" ? notice("info", "filter_alt", "Só tipos de etiqueta térmica", "Os tipos de papel comum ficam em Nova etiqueta.") : ""}
          ${sectionHead("Selecione o tipo", o.thermal ? "Tipos para impressora portátil" : "Define o papel e o modelo da etiqueta")}${list}</div>
          <div class="pane-detail"><div class="card filled col" style="gap:12px"><div class="t-title-m">Como funciona</div>
            <div class="row"><span class="tile sm">${ic("category")}</span><div class="t-body-s">Escolha o tipo de etiqueta.</div></div>
            <div class="row"><span class="tile sm">${ic("barcode_scanner")}</span><div class="t-body-s">Leia o código de barras ou digite o código do produto.</div></div>
            <div class="row"><span class="tile sm">${ic(o.thermal ? "print" : "sell")}</span><div class="t-body-s">${o.thermal ? "Confira e imprima na hora." : "Cada leitura cria uma etiqueta (ou soma +1 se já existir)."}</div></div></div></div></div></div>`;
    const body = byState(ctx, content, { loading: "list", offlineCached: true, empty: emptyState({ icon: "category", title: "Nenhum tipo de etiqueta cadastrado", text: "Verifique com a administração do setor." }) });
    const c = np ? off(ctx) : ctx;
    return scaffold(c, { top: topBar(c, { title: o.title, subtitle: ctx.store, back: o.back, printer: !!o.thermal }), body });
  }

  add({
    id: "novaEtiqueta", group: "Etiquetas", title: "Nova etiqueta (selecione o tipo)",
    states: ["conteudo", "tipoUnico", "carregando", "vazio", "offline"],
    cls: "Substitui NewTagActivity (v1 e v2 atual)",
    render: (ctx) => typeScreen(ctx, { title: "Nova etiqueta", back: "etiquetas", next: "leitorEtiqueta" }),
    notes: [
      "Com um único tipo, pula direto para o leitor (regra do v1). Sem tipos, o vazio diz a quem recorrer; o botão \"IR PARA ATIVIDADES\" segue removido.",
      "Abre pela aba Etiquetas (FAB e botão Nova etiqueta) e pela aba Avulsas.",
    ],
  });

  function readerScreen(ctx, o) {
    const st = ctx.state;
    const noCam = st === "semPermissao";
    const busy = st === "carregando";
    const cam = noCam ? camPermission("o código de barras")
      : `<div class="scanner a-scan" data-go="${o.go}" style="max-height:${o.h || 240}px">${busy ? "" : `<div class="frame"></div><div class="laser"></div>`}
          <div class="tools"><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button><button class="icon-btn" aria-label="Trocar câmera">${ic("cameraswitch")}</button></div>
          ${busy ? `<div style="position:absolute;inset:0;display:grid;place-items:center"><span class="spinner"></span></div>` : ""}
          <div class="hint">${busy ? "Buscando produto…" : "Aponte para o código de barras · toque para simular"}</div></div>`;
    const typeChip = `<div class="a-chiprow"><span class="status neutral">${ic(o.thermal ? "receipt_long" : "sell", "s18")}${o.type}</span><button class="btn text" data-go="${o.typeGo}">Trocar tipo</button></div>`;
    const manual = `<div class="row a-manual" style="gap:8px"><div class="field grow"><div class="box">${ic("pin")}<input inputmode="numeric" value="${st === "naoEncontrado" ? "7890000000000" : ""}" placeholder="Código ou GTIN"></div></div>${btn("tonal", "", "Buscar", `data-go="${o.go}"`)}</div>`;
    const msg = {
      naoEncontrado: notice("error", "search_off", "O produto (7890000000000) não foi encontrado", "Confira o código ou leia de novo. Nada foi criado."),
      produtoInativo: notice("error", "block", "Produto inativo", "CAFÉ PILÃO TRADICIONAL 500G está inativo no cadastro e não pode ganhar etiqueta."),
    }[st] || "";
    return { cam, typeChip, manual, msg };
  }

  add({
    id: "leitorEtiqueta", group: "Etiquetas", title: "Leitor de código (etiqueta)",
    states: ["conteudo", "carregando", "sucesso", "naoEncontrado", "produtoInativo", "modoConferencia", "semPermissao", "offline"],
    cls: "Substitui ReadEanActivityMLKit + BigTextDialog \"Deseja criar a etiqueta?\" (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const r = readerScreen(ctx, { go: "leitorEtiqueta", type: "Etiqueta de gôndola", typeGo: "novaEtiqueta" });
      const created = st === "sucesso" ? 4 : 3;
      const session = `${sectionHead("Criadas agora", plural(created, "etiqueta nesta leitura", "etiquetas nesta leitura"))}
        <div class="list">${(st === "sucesso" ? [LOOSE[1], ...LOOSE.slice(0, 1), ...LOOSE.slice(2, 4)] : [LOOSE[0], LOOSE[2], LOOSE[3]]).map((t, i) => listItem({ tile: "sell", tone: i === 0 && st === "sucesso" ? "secondary" : "neutral", t1: t.p.name, t2: `${t.dyn} · R$ ${t.p.price}`, trail: i === 0 && st === "sucesso" ? `<span class="status ok">+1</span>` : `${t.qty}×`, go: "etiqueta" })).join("")}</div>`;
      const body = `<div class="content"><div class="panes"><div class="col">${r.typeChip}${r.cam}${r.manual}${r.msg}
          ${st === "offline" ? notice("info", "cloud_off", "Sem internet", "A busca usa os produtos já baixados. Produtos novos aparecem quando a conexão voltar.") : ""}</div>
        <div class="pane-detail">${session}</div></div>
        <div class="hide-wide" style="margin-top:16px">${session}</div></div>
        <div class="bottom-actions">${btn("filled", "check", "Concluir", 'data-go="etiquetasAvulsas"')}</div>`;
      let overlay = "";
      if (st === "sucesso") overlay = snack("Etiqueta criada: CAFÉ PILÃO 500G (já existia, somou +1)", `<button data-go="etiqueta">Ver</button>`);
      if (st === "modoConferencia") overlay = sheet("Deseja criar a etiqueta?", `
        <div class="card outlined col" style="gap:8px"><div class="t-title-s">CAFÉ PILÃO TRADICIONAL 500G</div><div class="t-body-s muted">Cód. 301122 · GTIN 7896089012347</div>
          <dl class="a-kv"><dt>Preço regular</dt><dd>R$ 18,49</dd><dt>Preço clube</dt><dd>R$ 16,90</dd><dt>Oferta até</dt><dd>27/12/2026</dd></dl></div>
        <div class="t-body-s muted">Confira os valores com a gôndola antes de criar. Conferência ligada para o seu usuário.</div>
        <div class="row">${btn("outlined grow", "", "Fechar", 'data-go="leitorEtiqueta"')}${btn("filled grow", "add", "Criar etiqueta", 'data-go="leitorEtiqueta" data-toast="Etiqueta criada com sucesso"')}</div>`);
      return scaffold(ctx, { top: topBar(ctx, { title: "Nova etiqueta", subtitle: "Ler ou digitar o produto", back: "novaEtiqueta" }), body, overlay, cached: true });
    },
    notes: [
      "Câmera e digitação na mesma tela (no v1 a busca manual era um botão escondido na barra da câmera).",
      "Cada leitura cria a etiqueta e mostra um aviso curto; se a etiqueta já existe, soma +1 (regra do v1). A lista \"Criadas agora\" deixa conferir sem sair do leitor.",
      "Produto não encontrado e inativo aparecem logo abaixo do campo, sem diálogo bloqueante; o leitor volta a ler sozinho depois de 2 s.",
      "Conferência de etiqueta (AC-APP-PERMITE-CONFERENCIA-ETIQUETA): os valores aparecem numa folha inferior com Fechar e Criar etiqueta, no lugar do BigTextDialog.",
      "Sem permissão de câmera, dá para seguir digitando o código.",
    ],
  });

  alias("dialogCriarEtiqueta", "Etiquetas", "Deseja criar a etiqueta?", "leitorEtiqueta", "Substitui util/BigTextDialog (conferência de etiqueta)", ["conteudo", "comMensagem"], { conteudo: "modoConferencia", comMensagem: "modoConferencia" });

  /* =====================================================================
   * Detalhe da etiqueta e edição (dinâmica → formato → campos)
   * ===================================================================== */
  function tagDetail(ctx, o) {
    const st = ctx.state;
    const t = LOOSE[0];
    const canPrice = st !== "semPermissaoAlterarPreco", canDyn = st !== "semPermissaoAlterarDinamica", canFmt = !o.thermal && st !== "semPermissaoAlterarFormato";
    const qty = st === "quantidadeLimite" ? 99 : st === "quantidadeIncrementada" ? t.qty + 1 : o.thermal ? 1 : t.qty;
    const fields = TAG_FIELDS.slice(0, 4).map((f) => `<dt>${f.label}</dt><dd>${f.kind === "money" ? "R$ " : ""}${f.value}</dd>`).join("") + `<dt>Validade da oferta</dt><dd>27/12/2026</dd>`;
    const edit = (go, icon, text, okk) => okk ? `<button class="list-item" data-go="${go}"><span class="lead">${ic(icon)}</span><span class="txt"><span class="t1">${text}</span></span><span class="trail">${ic("chevron_right")}</span></button>` : "";
    const changed = st === "retornoAlteracao";
    const printing = o.thermal && st === "carregando";
    const np = o.thermal && noPrinter(ctx, "semImpressora");
    const info = `<div class="card outlined col" style="gap:10px">
        <div class="t-title-m">${t.p.name}</div><div class="t-body-s muted">Cód. ${t.p.code} · GTIN ${t.p.gtin}</div>
        <div class="a-chiprow"><span class="status offer">${ic("sell", "s18")}${changed ? "Leve 3 Pague 2" : "De/Por"}</span><span class="status warn">${ic("straighten", "s18")}${o.thermal ? "90x38mm (Térmica)" : changed ? "Pendurar 40x60mm" : t.fmt}</span></div>
        <dl class="a-kv">${fields}</dl></div>`;
    const qtyRow = `<div class="card outlined row" style="padding:8px 8px 8px 16px"><div class="grow"><div class="t-title-s">Quantidade</div><div class="t-body-s muted">De 1 a 99${st === "quantidadeIncrementada" ? " · somou +1 com a nova leitura" : ""}</div></div>
        <span class="qty"><button class="icon-btn" aria-label="Diminuir" ${qty <= 1 ? "disabled" : ""}>${ic("remove")}</button><b>${qty}</b><button class="icon-btn" aria-label="Aumentar" ${qty >= 99 ? "disabled" : ""}>${ic("add")}</button></span></div>
        ${st === "quantidadeLimite" ? `<div class="t-body-s" style="color:var(--error);padding:0 16px">O máximo é 99 etiquetas por produto.</div>` : ""}`;
    const editList = (canPrice || canDyn || canFmt) ? `${sectionHead("Alterar")}<div class="list">${edit("etiquetaCampos", "payments", "Alterar preço e campos", canPrice)}${edit("etiquetaDinamica", "sell", "Alterar dinâmica", canDyn)}${edit("etiquetaFormato", "straighten", "Alterar formato", canFmt)}</div>` : "";
    const msgs = {
      semImpressora: "",
      erroSalvar: notice("error", "error", "Não foi possível salvar a etiqueta", "O preço \"por\" (R$ 31,90) é maior que o preço \"de\". Corrija em Alterar preço e campos.", btn("text", "", "Tentar de novo", 'data-go="etiquetaTermica"')),
      erroImpressao: notice("error", "print_disabled", "Houve um erro ao imprimir a etiqueta", "A impressora não respondeu. Confira papel e conexão; se continuar, fale com o administrador.", btn("filled", "refresh", "Tentar de novo", 'data-go="etiquetaTermica"') + btn("text", "", "Ver impressora", 'data-go="impressoras"')),
      descartarNova: notice("info", "info", "Etiqueta nova", "Se voltar sem confirmar, ela é descartada (como no v1). Toque em Confirmar para mantê-la."),
      retornoAlteracao: notice("ok", "check_circle", "Dinâmica e formato alterados", "A prévia e os dados já mostram os novos valores."),
    }[st] || "";
    const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">Prévia</div><div style="width:min(100%,320px)">${tagArt({ p: t.p, dyn: changed ? "Leve 3 Pague 2" : "De/Por", thermal: o.thermal, size: o.thermal ? "90x38mm" : "100x35mm" })}</div></div>`;
    const body = `<div class="content"><div class="panes"><div class="col">
        ${np ? connectNotice("A etiqueta térmica só pode ser impressa com a impressora portátil conectada.") : ""}${msgs}
        <div class="hide-wide">${preview}</div>${info}${qtyRow}${editList}
        ${!canPrice || !canDyn || (!o.thermal && !canFmt) ? `<div class="t-body-s muted">${ic("lock", "s18")} Algumas alterações dependem de permissão do seu usuário.</div>` : ""}
      </div><div class="pane-detail">${preview}</div></div></div>
      ${printing ? `<div class="bottom-actions"><div class="col grow" style="gap:6px"><div class="t-body-s">Imprimindo… enviando para a ZQ520</div><div class="progress-linear"></div></div></div>` : ""}`;
    const actions = printing ? "" : o.thermal
      ? `<div class="bottom-actions">${np ? btn("filled", "bluetooth", "Conectar impressora", 'data-go="impressoras"') : btn("filled", "print", `Imprimir ${qty}`, 'data-go="leitorTermico" data-toast="Etiqueta impressa com sucesso"')}</div>`
      : `<div class="bottom-actions">${st === "descartarNova" ? btn("outlined", "delete", "Descartar", 'data-go="leitorEtiqueta" data-toast="Etiqueta descartada"') : ""}${btn("filled", "check", "Confirmar", 'data-go="etiquetasAvulsas" data-toast="Quantidade salva"')}</div>`;
    const overlay = o.thermal && st === "sucesso" ? snack("Etiqueta impressa com sucesso", `<button data-go="leitorTermico">Próximo produto</button>`) : "";
    const c = np ? off(ctx) : ctx;
    return scaffold(c, { top: topBar(c, { title: o.thermal ? "Etiqueta térmica" : "Etiqueta", subtitle: o.thermal ? "Confira e imprima" : t.fmt, back: o.back, printer: !!o.thermal }), body: byState({ ...ctx, state: st === "carregando" && o.thermal ? "conteudo" : st }, body, { offlineCached: true }) + actions, overlay });
  }

  add({
    id: "etiqueta", group: "Etiquetas", title: "Detalhe da etiqueta",
    states: ["conteudo", "semPermissaoAlterarPreco", "semPermissaoAlterarDinamica", "semPermissaoAlterarFormato", "quantidadeIncrementada", "quantidadeLimite", "descartarNova", "retornoAlteracao", "carregando", "offline"],
    cls: "Substitui LooseTagActivity (v1 e v2 atual)",
    render: (ctx) => tagDetail(ctx, { back: "etiquetasAvulsas" }),
    notes: [
      "As ações do menu de três pontos (Alterar Dinâmica, Alterar Preço) e o link sublinhado \"alterar formato\" viram uma lista visível \"Alterar\"; cada item some sem a permissão correspondente (haveAcChangePrice, haveAcChangeDynamic, haveAcChangeFormat).",
      "Chips da dinâmica e do formato e os dados exibidos no relatório (exibirRelatorio) continuam; monetários formatados em reais.",
      "Quantidade com − e + de 1 a 99 e aviso quando chega ao limite. \"OK\" vira \"Confirmar\".",
      "Etiqueta recém-criada (createdNow) ainda é descartada ao voltar, mas a tela avisa e oferece \"Descartar\" explícito.",
      "Prévia da etiqueta ao lado em tablet.",
    ],
  });

  const ESTEPS = [["etiquetaDinamica", "Dinâmica"], ["etiquetaFormato", "Formato"], ["etiquetaCampos", "Campos"]];
  function tagEditor(ctx, step, form, o = {}) {
    const idx = ESTEPS.findIndex(([id]) => id === step);
    const stepper = o.single ? "" : `<ol class="stepper">${ESTEPS.map(([id, t], i) => `<li class="${i < idx ? "done" : i === idx ? "on" : ""}"><button data-go="${id}"><span class="n">${i < idx ? ic("check", "s18") : i + 1}</span><span class="t">${t}</span></button></li>`).join("")}</ol>`;
    const product = `<div class="card outlined row" style="padding:12px"><span class="tile sm neutral">${ic("sell")}</span><div class="grow"><div class="t-title-s">${PROD.name}</div><div class="t-body-s muted">Cód. ${PROD.code} · ${o.thermal ? "Etiqueta térmica" : "Etiqueta avulsa"}</div></div></div>`;
    const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">Prévia ao vivo</div><div style="width:min(100%,320px)">${tagArt(o.art || {})}</div></div>`;
    const next = ESTEPS[idx + 1], prev = ESTEPS[idx - 1];
    const actions = o.actions || `<div class="bottom-actions">${prev ? btn("outlined", "", "Voltar", `data-go="${prev[0]}"`) : btn("outlined", "", "Cancelar", 'data-go="etiqueta"')}${btn("filled", "", "Continuar", `${o.blocked ? "disabled" : ""} data-go="${next ? next[0] : "etiqueta"}"`)}</div>`;
    const body = `${stepper}<div class="content"><div class="panes"><div class="col">${product}${form}</div><div class="pane-detail">${preview}</div></div></div>${actions}`;
    const sub = o.single ? o.sub : `Etapa ${idx + 1} de 3 · ${ESTEPS[idx][1]}`;
    return scaffold(ctx, { top: topBar(ctx, { title: o.title || "Alterar etiqueta", subtitle: sub, back: "etiqueta" }), body: byState(ctx, body, { offlineCached: true, loading: "list" }) });
  }
  const NOTE_DRAFT = "A alteração fica em rascunho a cada etapa: se o app fechar, volta na mesma etapa com o que já foi escolhido.";

  add({
    id: "etiquetaDinamica", group: "Etiquetas", title: "Escolha a dinâmica",
    states: ["conteudo", "filtroGrupoModelo", "dialogConfirmarDinamica", "carregando", "offline"],
    cls: "Substitui UpdateTagSelectDynamicActivity (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const list = st === "filtroGrupoModelo" ? DYNS.slice(0, 2) : DYNS;
      const sel = st === "dialogConfirmarDinamica" ? 2 : 0;
      return tagEditor(ctx, "etiquetaDinamica", `
        ${st === "filtroGrupoModelo" ? notice("info", "filter_alt", "Só dinâmicas do grupo de modelos da loja", "A loja usa o grupo \"Supermercado padrão\"; as outras dinâmicas não têm modelo de etiqueta.") : ""}
        ${sectionHead("Dinâmica comercial", "A atual vem marcada")}
        <div class="col" role="radiogroup">${list.map((d, i) => `<button class="choice ${i === sel ? "on" : ""}" data-go="etiquetaDinamica"><span class="radio"></span><span class="grow"><span class="t-title-s">${d.name}${i === 0 ? ` <span class="status neutral">Atual</span>` : ""}</span><span class="kvs">${d.rows.map(([k, v]) => `<span><small>${k}</small>${v}</span>`).join("")}</span></span></button>`).join("")}</div>
        ${sel !== 0 ? notice("", "info", "Trocar a dinâmica pede todos os campos obrigatórios", "Nas próximas etapas você escolhe o formato e preenche os campos da nova dinâmica.") : ""}`, { art: { dyn: sel === 2 ? "Leve 3 Pague 2" : "De/Por", from: sel === 2 ? false : undefined } });
    },
    notes: [
      "Rádios criados em código viram uma lista de escolha com os valores de cada dinâmica, igual ao cartaz.",
      "Com grupo de modelos na loja, só aparecem as dinâmicas permitidas pelos modelos do grupo (regra do v1).",
      "O diálogo \"Deseja alterar a dinâmica?\" vira um aviso no próprio passo, antes de Continuar: mesma informação, sem interromper.",
      NOTE_DRAFT,
    ],
  });

  add({
    id: "etiquetaFormato", group: "Etiquetas", title: "Escolha o formato",
    states: ["conteudo", "nenhumSelecionado", "filtroGrupoModelo", "modoSoFormato", "carregando", "offline"],
    cls: "Substitui UpdateTagSelectFormatActivity (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const list = st === "filtroGrupoModelo" ? TAG_FORMATS.slice(0, 2) : TAG_FORMATS;
      const none = st === "nenhumSelecionado";
      const single = st === "modoSoFormato";
      const form = `${st === "filtroGrupoModelo" ? notice("info", "filter_alt", "Só formatos com modelo para a dinâmica escolhida", "Os demais não têm template para Leve 3 Pague 2.") : ""}
        ${sectionHead("Formato", single ? "Muda só o formato; dinâmica e campos ficam iguais" : "O atual vem marcado")}
        <div class="grid-auto fmt" role="radiogroup">${list.map((f, i) => `<button class="choice tile-choice ${!none && i === 0 ? "on" : ""}" data-go="etiquetaFormato"><span class="paper" style="aspect-ratio:${f.h ? "100/35" : "40/60"}"></span><span class="t-title-s">${f.name}</span><span class="t-body-s muted">${f.size}</span></button>`).join("")}</div>
        ${none ? `<div class="t-body-s" style="color:var(--error)">${ic("error", "s18")} Escolha um formato para continuar.</div>` : ""}`;
      return tagEditor(ctx, "etiquetaFormato", form, single
        ? { single: true, title: "Alterar formato", sub: "Etiqueta avulsa", actions: `<div class="bottom-actions">${btn("outlined", "", "Cancelar", 'data-go="etiqueta"')}${btn("filled", "check", "Concluir", 'data-go="etiqueta" data-toast="Formato alterado"')}</div>` }
        : { blocked: none });
    },
    notes: [
      "Formatos com miniatura proporcional (horizontal ou vertical) no lugar de rádios só com texto.",
      "Sem formato marcado, Continuar fica desabilitado e o motivo aparece logo abaixo (txt_validacao do v1).",
      "Aberto por \"Alterar formato\" no detalhe: sem etapas, botão Concluir (CHANGE_FORMAT).",
      "Só formatos com modelo para a dinâmica escolhida (e o grupo de modelos da loja, se houver).",
      NOTE_DRAFT,
    ],
  });

  add({
    id: "etiquetaCampos", group: "Etiquetas", title: "Alterar campos",
    states: ["conteudo", "soPreco", "campoTexto", "campoMonetario", "campoNumerico", "campoData", "semCampos", "dadosNaoEncontrados", "erroRede", "carregando", "offline"],
    cls: "Substitui UpdateTagFieldsActivity (assistente de um campo por passo)",
    render: (ctx) => {
      const st = ctx.state;
      const bad = { campoTexto: ["Descrição da etiqueta", "AR", "O tamanho deve ser entre 3 e 40 caracteres."], campoMonetario: ["Preço Por", "0,00", "O valor deve ser entre R$ 0,01 e R$ 9.999,99."], campoNumerico: ["Limite por cliente", "150", "O valor deve ser entre 1 e 99."], campoData: ["Validade da oferta", "31/02/2026", "Data inválida."] }[st];
      const f = (x) => {
        const err = bad && bad[0] === x.label;
        const v = err ? bad[1] : x.value;
        return `<div class="field ${err ? "error" : ""}"><div class="box">${x.kind === "money" ? `<span class="muted">R$</span>` : ""}<input value="${v}" inputmode="${x.kind === "money" ? "decimal" : x.kind === "number" ? "numeric" : "text"}" ${x.kind === "date" ? "readonly" : ""}>${x.kind === "date" ? ic("calendar_month") : ""}</div><label class="floating">${x.label}</label><div class="support">${err ? bad[2] : x.rule}</div></div>`;
      };
      if (st === "semCampos") return tagEditor({ ...ctx, state: "conteudo" }, "etiquetaCampos", emptyState({ icon: "edit_off", title: "Esta dinâmica não tem campos para alterar", text: "Nenhum campo da dinâmica aparece na etiqueta. Volte e escolha outra dinâmica, ou conclua assim.", fill: false }), { actions: `<div class="bottom-actions">${btn("outlined", "", "Voltar", 'data-go="etiquetaFormato"')}${btn("filled", "check", "Concluir", 'data-go="etiqueta"')}</div>` });
      if (st === "dadosNaoEncontrados") return tagEditor({ ...ctx, state: "conteudo" }, "etiquetaCampos", errorState({ icon: "search_off", title: "Dados não encontrados", text: "A dinâmica desta etiqueta não foi encontrada no servidor. Tente de novo ou escolha outra dinâmica." }), { actions: `<div class="bottom-actions">${btn("outlined", "", "Escolher dinâmica", 'data-go="etiquetaDinamica"')}</div>` });
      if (st === "erroRede") return tagEditor({ ...ctx, state: "erro" }, "etiquetaCampos", "");
      const single = st === "soPreco";
      const save = `<div class="bottom-actions">${btn("outlined", "", single ? "Cancelar" : "Voltar", `data-go="${single ? "etiqueta" : "etiquetaFormato"}"`)}${btn("filled", "save", "Salvar", `${bad ? "disabled" : ""} data-go="etiqueta" data-toast="Etiqueta alterada"`)}</div>`;
      return tagEditor(ctx, "etiquetaCampos", `${sectionHead("Campos da etiqueta", "Dinâmica De/Por · valores atuais já preenchidos")}<div class="col" style="gap:16px">${TAG_FIELDS.map(f).join("")}</div>`,
        { actions: save, single, title: single ? "Alterar preço" : undefined, sub: "Etiqueta avulsa", art: bad && bad[0] === "Preço Por" ? { price: "0,00" } : {} });
    },
    notes: [
      "O assistente de um campo por passo vira um formulário com todos os campos, já preenchidos com os valores da etiqueta.",
      "Mesmas validações por tipo, no próprio campo: texto (tamanho mínimo e máximo), monetário e numérico (faixa de valores), data (seletor de data, data inválida, obrigatório). Com erro, Salvar fica desabilitado.",
      "\"Alterar preço\" (no detalhe) abre só este passo, sem etapas. No fluxo de troca de dinâmica, é a etapa 3.",
      "Dinâmica sem campos exibíveis e \"Dados não encontrados\" viram estados explicados no lugar de tela vazia e Toast.",
      NOTE_DRAFT,
    ],
  });

  /* =====================================================================
   * Impressão (etiquetas avulsas, lotes e correções da auditoria)
   * Mesmo padrão de loteImprimir (cartazes): grupos por formato, página, impressora da loja, PDF.
   * ===================================================================== */
  function printBody(ctx, o) {
    const st = ctx.state;
    const mode = o.mode; // print | download | save
    const groups = o.groups.map(([f, n, paper, err], i) => listItem({ tile: o.hor && i === 0 ? "crop_landscape" : "description", tone: err ? "error" : "", t1: `${f} · ${plural(n, o.unit[0], o.unit[1])}`, t2: err ? "Configuração de página não cadastrada" : paper, trail: err ? `<span class="status err">${ic("error", "s18")}Pendente</span>` : `<button class="btn text">Trocar</button>` })).join("");
    const printer = mode === "print"
      ? listItem({ tile: "print", t1: "HP LaserJet · Escritório", t2: "Rede · compatível com os formatos", trail: `<button class="btn text">Trocar</button>` })
      : notice("", "print_disabled", "Nenhuma impressora da loja para este formato", mode === "download" ? "Baixe o PDF e imprima em outro computador, ou conecte uma impressora." : "Salve agora; elas ficam no histórico para imprimir depois.", btn("filled", "", "Conectar impressora", 'data-go="impressoras"'));
    return `${o.top || ""}${sectionHead("O que vai ser impresso", o.groupHint || "Agrupado por formato automaticamente")}
      <div class="list">${groups}</div>
      ${o.err || ""}
      ${o.metrics ? `<div class="grid-2 wide-4">${o.metrics.map(([v, l]) => `<div class="card outlined"><div class="a-big">${v}</div><div class="t-body-s muted">${l}</div></div>`).join("")}</div>` : ""}
      ${sectionHead("Impressora")}${printer}
      ${o.fundo ? `<label class="row card outlined" style="padding:12px 16px"><span class="grow t-title-s">Imprimir fundo</span><span class="switch on"></span></label>` : ""}`;
  }
  function printActions(o) {
    const n = o.count;
    if (o.mode === "save") return `<div class="bottom-actions">${btn("filled", "save", `Salvar ${n}`, `data-go="${o.done}" data-toast="Etiquetas salvas com sucesso"`)}</div>`;
    if (o.mode === "download") return `<div class="bottom-actions">${btn("filled", "download", "Baixar PDF", `data-go="${o.self}" data-toast="Download realizado com sucesso"`)}</div>`;
    return `<div class="bottom-actions">${btn("outlined", "download", "PDF", `data-go="${o.self}" data-toast="Download realizado com sucesso"`)}${btn("filled", "print", o.printLabel || `Imprimir ${n}`, `${o.blocked ? "disabled" : ""} data-go="${o.done}" data-toast="${o.toast || "Etiquetas enviadas para impressão com sucesso"}"`)}</div>`;
  }
  const pdfSheet = (pct) => sheet("Gerando PDF", `<div class="t-body-m">Página(s) ${Math.round(pct / 25)} de 4</div><div style="height:6px;border-radius:3px;background:var(--primary-container);overflow:hidden"><div style="width:${pct}%;height:100%;background:var(--primary)"></div></div><div class="t-body-s muted">Depois o download começa sozinho. Pode deixar o app aberto em segundo plano.</div>${btn("text", "", "Cancelar", 'data-go="back"')}`);
  const inconsistDialog = (self, unit) => dialog({ icon: "warning", title: `Encontramos 2 ${unit} com inconsistência`, text: "As outras serão impressas normalmente. Deseja continuar?", body: btn("text", "list_alt", "Ver detalhes dos erros", 'data-go="errosCartaz"'), acts: btn("text", "", "Não", 'data-go="back"') + btn("filled", "", "Sim, continuar", `data-go="${self}" data-toast="Enviado para impressão"`) });
  const fatalDialog = () => dialog({ icon: "error", title: "Não foi possível imprimir", text: "Foram encontradas inconsistências nas etiquetas selecionadas. Entre em contato com o seu administrador.", acts: btn("filled", "", "OK", 'data-go="back"') });

  add({
    id: "etiquetasImprimir", group: "Etiquetas", title: "Imprimir etiquetas",
    states: ["conteudo", "grupoFormato", "cardHorizontal", "semImpressoraDownload", "semImpressoraSalvar", "semConfiguracaoPagina", "carregando", "gerandoPdf", "dialogInconsistencias", "dialogErroImpressao", "erroRede", "erroLimitePdf", "sucessoImpressao", "todosImpressos"],
    cls: "Substitui FormatTagsGroupActivity + PrintTagsActivity (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const mode = st === "semImpressoraDownload" ? "download" : st === "semImpressoraSalvar" ? "save" : "print";
      const group = st === "grupoFormato";
      const g = [["Gôndola 100x35mm", 3, "Papel A4 · 24 por folha · 1 página"], ["Pendurar 40x60mm", 7, "Adesivo A4 · 12 por folha · 1 página", st === "semConfiguracaoPagina"]];
      const groups = group ? [g[0]] : g;
      const count = group ? 3 : st === "semConfiguracaoPagina" ? 3 : LOOSE_QTY;
      if (st === "todosImpressos" || st === "sucessoImpressao") {
        const body = `<div class="content"><div class="a-center"><div class="a-hero ok">${ic("task_alt")}</div><div class="t-title-l">Etiquetas enviadas para impressão</div>
          <div class="t-body-m muted">${LOOSE_QTY} etiquetas em 2 formatos. As avulsas impressas saem da lista e ficam no Histórico.</div>
          <div class="row a-wrap">${btn("tonal", "history", "Ver histórico", 'data-go="historicoAvulsos"')}${btn("filled", "", "Voltar às etiquetas", 'data-go="etiquetasAvulsas"')}</div></div></div>`;
        return scaffold(ctx, { top: topBar(ctx, { title: "Imprimir etiquetas", back: "etiquetasAvulsas", printer: true }), body });
      }
      const err = st === "semConfiguracaoPagina" ? notice("error", "error", "O formato Pendurar 40x60mm não tem configuração de página", "As 3 etiquetas de Gôndola imprimem normalmente. Contate o administrador do setor para cadastrar a página.")
        : st === "erroRede" ? notice("error", "cloud_alert", "Não foi possível carregar a configuração de impressão", "Confira a internet e tente de novo. Suas etiquetas continuam salvas.", btn("filled", "refresh", "Tentar de novo", 'data-go="etiquetasImprimir"'))
        : st === "erroLimitePdf" ? notice("error", "picture_as_pdf", "Erro na geração do PDF", "O limite de tentativas foi atingido. Tente mais tarde ou imprima direto na impressora da loja.") : "";
      const inner = st === "erroRede" ? err : printBody(ctx, { mode, groups, unit: ["etiqueta", "etiquetas"], err, hor: st === "cardHorizontal", groupHint: group ? "Só o formato escolhido" : undefined, metrics: [[group ? 1 : 2, "Páginas"], [count, "Etiquetas"], [group ? 2 : LOOSE.length, "Produtos"]] });
      const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">1ª página · Gôndola 100x35mm</div><div class="col" style="width:min(100%,300px);gap:6px">${LOOSE.slice(0, 2).map((t) => tagArt({ p: t.p, dyn: t.dyn })).join("")}</div></div>`;
      const body = `<div class="content"><div class="panes"><div class="col">${inner}</div><div class="pane-detail">${preview}</div></div></div>${st === "erroRede" ? "" : printActions({ mode, count, self: "etiquetasImprimir", done: "etiquetasImprimir", blocked: false, toast: "Etiquetas enviadas para impressão com sucesso" })}`;
      const overlay = st === "gerandoPdf" ? pdfSheet(50) : st === "dialogInconsistencias" ? inconsistDialog("etiquetasImprimir", "etiquetas") : st === "dialogErroImpressao" ? fatalDialog() : "";
      return scaffold(ctx, { top: topBar(ctx, { title: "Imprimir etiquetas", subtitle: group ? "Gôndola 100x35mm" : `${count} etiquetas avulsas`, back: "etiquetasAvulsas", printer: true }), body: st === "carregando" ? window.UI.skeleton("list") : body, overlay });
    },
    notes: [
      "Duas telas do v1 viram uma, como em cartazes: os formatos aparecem agrupados, cada um com sua configuração de página, e um só botão imprime todos.",
      "Contagem de páginas, etiquetas e produtos sempre visível (no v1 \"Número de Páginas\" vinha da API depois).",
      "Sem impressora da loja: com permissão de download mostra Baixar PDF; sem ela, só Salvar (mesma regra do v1, haveDownloadPermission).",
      "Formato sem configuração de página não bloqueia os outros formatos; o v1 trocava o botão por \"Voltar para Etiquetas Avulsas\".",
      "Inconsistências: diálogo com Não/Sim e \"Ver detalhes dos erros\" (errosCartaz). Falha total: diálogo só com OK. PDF: folha com progresso por página.",
      "Depois de imprimir, as avulsas saem da lista (regra do v1) e a tela mostra o resultado em vez de fechar sem aviso.",
    ],
  });
  alias("etiquetasImprimirFormato", "Etiquetas", "Imprimir (formatos de etiqueta)", "etiquetasImprimir", "Substitui FormatTagsGroupActivity (v1 e v2 atual)", ["conteudo", "cardHorizontal", "todosImpressos"]);

  /* ---------- Lote de etiquetas ---------- */
  add({
    id: "loteEtiquetas", group: "Etiquetas", title: "Lote de etiquetas · imprimir",
    states: ["conteudo", "historico", "semImpressora", "semConfiguracaoPagina", "carregando", "gerandoPdf", "erro", "sucesso"],
    cls: "Substitui PrintTagsLotActivity (v1 e v2 atual), aberto por Lotes, Atividades (\"Lotes de Etiquetas Pendentes\") e Histórico",
    render: (ctx) => {
      const st = ctx.state;
      if (st === "sucesso") return find("loteEtiquetasConfirmacao").render({ ...ctx, state: "conteudo" });
      const l = LOTS[0];
      const noCfg = st === "semConfiguracaoPagina";
      const mode = st === "semImpressora" ? "download" : "print";
      const hist = st === "historico";
      const err = noCfg ? notice("error", "error", "Configuração de página não cadastrada", "Contate o administrador do setor. Sem a página, o lote não pode ser impresso.") : st === "erro" ? notice("error", "cloud_alert", "Não foi possível enviar o lote", "O servidor de impressão não respondeu. O lote continua pendente; tente de novo.", btn("filled", "refresh", "Tentar de novo", 'data-go="loteEtiquetas"')) : "";
      const head = `<div class="card filled col" style="gap:8px"><div class="row"><span class="tile">${ic("inventory_2")}</span><div class="grow"><div class="t-title-m">${l.name}</div><div class="t-body-s muted">Recebido em ${l.rec} · válido ${l.period}</div></div>${hist ? `<span class="status neutral">Já impresso</span>` : `<span class="status info">Pendente</span>`}</div></div>
        ${hist ? notice("info", "history", "Reimpressão pelo histórico", "Impresso hoje às 09:12 por lucas.leandro. Imprimir de novo não altera o lote original.") : ""}`;
      const inner = printBody(ctx, { mode, top: head, groups: [[l.fmt, l.n, "Papel A4 · 24 por folha", noCfg]], unit: ["etiqueta", "etiquetas"], err, metrics: [[l.pages, "Páginas"], [l.n, "Etiquetas"], [l.products, "Produtos"]], groupHint: "Formato definido pela central" });
      const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">1ª página · ${l.fmt}</div><div class="col" style="width:min(100%,300px);gap:6px">${LOOSE.slice(0, 3).map((t) => tagArt({ p: t.p, dyn: t.dyn, from: t.p.from || false })).join("")}</div></div>`;
      const acts = noCfg ? `<div class="bottom-actions">${btn("outlined", "", "Voltar aos lotes", 'data-go="etiquetasLotes"')}</div>` : printActions({ mode, count: l.n, self: "loteEtiquetas", done: "loteEtiquetasConfirmacao", printLabel: `Enviar ${l.n}`, toast: "Lote enviado para impressão" });
      const body = `<div class="content"><div class="panes"><div class="col">${inner}</div><div class="pane-detail">${preview}</div></div></div>${acts}`;
      return scaffold(ctx, { top: topBar(ctx, { title: l.name, subtitle: `${l.n} etiquetas · ${l.when.toLowerCase() === "hoje" ? "recebido hoje" : l.when}`, back: hist ? "historicoLotes" : "etiquetasLotes", printer: true }), body: st === "carregando" ? window.UI.skeleton("list") : body, overlay: st === "gerandoPdf" ? pdfSheet(75) : "" });
    },
    notes: [
      "Mesmo desenho de Imprimir cartazes (loteImprimir): o que vai ser impresso, página, impressora da loja, PDF e um botão principal.",
      "Abre pela aba Lotes, pelo grupo \"Lotes de Etiquetas Pendentes\" das Atividades (atividadeLote) e pelo Histórico (reimpressão, FEATURE_HISTORY_LOT/SINGLE).",
      "Nome do lote inteiro no título (no v1 era cortado em 30 caracteres) e contagens em cartões.",
      "Sem impressora da loja: Baixar PDF. Sem configuração de página: explica e oferece voltar aos lotes.",
    ],
  });

  add({
    id: "loteEtiquetasConfirmacao", group: "Etiquetas", title: "Lote de etiquetas · enviado",
    states: ["conteudo", "nenhuma"],
    cls: "Substitui PrintTagsLotConfirmationActivity (v1 e v2 atual)",
    render: (ctx) => {
      const none = ctx.state === "nenhuma";
      const l = LOTS[0];
      const body = `<div class="content"><div class="a-center">
        <div class="a-hero ${none ? "warn" : "ok"}">${ic(none ? "print_disabled" : "task_alt")}</div>
        <div class="t-title-l">${none ? "Nenhuma etiqueta impressa!" : `${l.n} etiquetas impressas com sucesso!`}</div>
        <div class="t-body-m muted" style="max-width:420px">${l.name} · ${l.fmt}. ${none ? "Confira a impressora e tente de novo pelo Histórico." : "O lote sai dos pendentes e fica no Histórico por 3 dias."}</div>
        <div class="row a-wrap">${btn("tonal", "history", "Ver no histórico", 'data-go="historicoLotes"')}${btn("filled", "", "Voltar aos lotes", 'data-go="etiquetasLotes"')}</div></div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: l.name, subtitle: "Enviado para impressão", back: "etiquetasLotes" }), body });
    },
    notes: ["Mensagem no plural correto e caso zero (\"Nenhuma etiqueta impressa!\"), como no v1, com atalhos para Histórico e Lotes."],
  });

  /* =====================================================================
   * Etiquetas térmicas
   * ===================================================================== */
  add({
    id: "termicas", group: "Etiquetas térmicas", title: "Etiqueta térmica (tipo)",
    states: ["conteudo", "filtroTermica", "tipoUnico", "semImpressora", "vazio", "carregando", "offline"],
    cls: "Substitui TermicTagTypeActivity + TermicTagTypeContentView (v2 atual)",
    render: (ctx) => typeScreen(ctx, { title: "Etiqueta térmica", back: "etiquetas", next: "leitorTermico", thermal: true }),
    notes: [
      "Só tipos com impressoraTermica = true (regra do v1). Um tipo só: abre o leitor direto e a tela fecha ao voltar.",
      "Sem impressora conectada, o aviso com \"Conectar impressora\" aparece antes de escolher o tipo (no v1 a etiqueta fechava sozinha depois).",
    ],
  });

  add({
    id: "leitorTermico", group: "Etiquetas térmicas", title: "Leitor de código (etiqueta térmica)",
    states: ["conteudo", "carregando", "encontrado", "naoEncontrado", "produtoInativo", "semImpressora", "semPermissao"],
    cls: "Substitui TermicReadEanActivityMLKit (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const np = noPrinter(ctx, "semImpressora");
      const r = readerScreen(ctx, { go: "etiquetaTermica", type: "Etiqueta 90x38mm (Térmica)", typeGo: "termicas", thermal: true });
      const body = `<div class="content"><div class="panes"><div class="col">${np ? connectNotice("Leia o produto agora e imprima quando a impressora conectar.") : ""}${r.typeChip}${r.cam}${r.manual}${r.msg}</div>
        <div class="pane-detail"><div class="card filled col" style="gap:12px"><div class="t-title-m">Etiqueta na hora</div>
          <div class="t-body-s">Cada produto lido abre a etiqueta para conferir e imprimir. A etiqueta térmica anterior é substituída (só existe uma por vez).</div></div></div></div></div>`;
      const overlay = st === "encontrado" ? snack("ARROZ TIO JOÃO TIPO 1 5KG encontrado", `<button data-go="etiquetaTermica">Abrir</button>`) : "";
      const c = np ? off(ctx) : ctx;
      return scaffold(c, { top: topBar(c, { title: "Etiqueta térmica", subtitle: "Ler ou digitar o produto", back: "termicas", printer: true }), body, overlay });
    },
    notes: [
      "Mesmo leitor da etiqueta comum, com a ação de impressora no topo (verde quando conectada).",
      "Produto ativo encontrado: apaga a etiqueta térmica local anterior e abre a nova (regra do v1, agora explicada na tela).",
      "Não encontrado e inativo aparecem abaixo do campo; sem câmera dá para digitar.",
    ],
  });

  add({
    id: "etiquetaTermica", group: "Etiquetas térmicas", title: "Etiqueta térmica",
    states: ["conteudo", "semPermissaoAlterarPreco", "semPermissaoAlterarDinamica", "semImpressora", "carregando", "erroSalvar", "erroImpressao", "sucesso"],
    cls: "Substitui TermicLooseTagActivity (v1 e v2 atual)",
    render: (ctx) => tagDetail(ctx, { thermal: true, back: "leitorTermico" }),
    notes: [
      "Mesmo detalhe da etiqueta avulsa, com o botão principal \"Imprimir\" e sem \"Alterar formato\" (sempre oculto no v1).",
      "Sem impressora, a tela mostra \"Conectar impressora\" em vez de fechar sozinha.",
      "Progresso da impressão na barra inferior; erros de salvar e de imprimir aparecem na tela com Tentar de novo, no lugar do popup \"Oops!\".",
      "Impressa: aviso curto e atalho para ler o próximo produto.",
    ],
  });

  /* =====================================================================
   * Auditoria: início (carga + tipo), leitores, resumo e impressão das correções
   * ===================================================================== */
  const AUD = {
    tag: { title: "Auditoria de etiquetas", icon: "fact_check", back: "etiquetas", reader: "leitorAuditoria", what: "etiquetas" },
    termic: { title: "Auditoria térmica", icon: "price_check", back: "etiquetas", reader: "leitorAuditoriaTermica", what: "etiquetas" },
    poster: { title: "Auditoria de cartazes", icon: "request_quote", back: "cartazes", reader: "leitorAuditoriaCartaz", what: "cartazes" },
  };
  function auditStart(ctx, kind) {
    const a = AUD[kind];
    const st = ctx.state;
    const np = kind === "termic" && noPrinter(ctx, "semImpressora");
    const loading = st === "conteudo" || st === "carregandoDinamicas";
    const ready = ["prontoParaAuditar", "iniciar", "tipoUnico", "semImpressora", "origem", "obsSemRetorno"].includes(st) || (st === "auditoriaEmAndamento" && kind !== "poster");
    let hero, main = "", acts = "";
    if (st === "auditoriaEmAndamento" && kind === "poster") {
      hero = `<div class="a-hero warn">${ic("pending_actions")}</div><div class="t-title-l">Auditoria em andamento</div><div class="t-body-m muted">Iniciada hoje às 08:40 · 23 cartazes lidos, 2 com divergência.</div>`;
      acts = `<div class="bottom-actions">${btn("outlined", "restart_alt", "Iniciar nova", 'data-go="auditoriaCartazes" data-toast="Leituras anteriores descartadas"')}${btn("filled", "play_arrow", "Continuar", `data-go="${a.reader}"`)}</div>`;
    } else if (st === "semAuditoria") {
      hero = `<div class="a-hero">${ic("event_busy")}</div><div class="t-title-l">Não há auditorias no momento</div><div class="t-body-m muted">Quando a central liberar preços para auditar nesta loja, eles aparecem aqui.</div>`;
      acts = `<div class="bottom-actions">${btn("outlined", "refresh", "Verificar de novo", `data-go="${kind === "tag" ? "auditoria" : kind === "termic" ? "auditoriaTermica" : "auditoriaCartazes"}"`)}</div>`;
    } else if (st === "erroRede" || st === "erroDinamicas") {
      hero = `<div class="a-hero err">${ic("cloud_alert")}</div><div class="t-title-l">${st === "erroDinamicas" ? "Não foi possível baixar as dinâmicas" : "Não foi possível carregar a auditoria"}</div><div class="t-body-m muted">Confira a internet. A carga recomeça de onde parou.</div>`;
      acts = `<div class="bottom-actions">${btn("filled", "refresh", "Tentar de novo", `data-go="${kind === "tag" ? "auditoria" : kind === "termic" ? "auditoriaTermica" : "auditoriaCartazes"}"`)}</div>`;
    } else if (st === "semTipos") {
      hero = `<div class="a-hero">${ic("category")}</div><div class="t-title-l">Nenhum tipo de etiqueta cadastrado</div><div class="t-body-m muted">Verifique com a administração do setor.</div>`;
    } else if (loading) {
      const pct = st === "carregandoDinamicas" ? 20 : 64;
      hero = `<div class="a-hero">${ic("downloading")}</div><div class="t-title-l">Preparando a auditoria</div><div class="t-body-m muted">Aguarde enquanto carregamos os produtos no seu dispositivo.</div>
        <div style="width:min(100%,360px)" class="col"><div class="row t-body-s"><span class="grow" style="text-align:left">${st === "carregandoDinamicas" ? "Baixando dinâmicas de cartazes" : "Realizando carga de ofertas"}</span><b>${pct}%</b></div>
        <div style="height:6px;border-radius:3px;background:var(--primary-container);overflow:hidden"><div style="width:${pct}%;height:100%;background:var(--primary)"></div></div></div>`;
      acts = `<div class="bottom-actions">${btn("filled", "play_arrow", "Iniciar auditoria", "disabled")}</div>`;
    } else if (ready) {
      hero = `<div class="a-hero ok">${ic("check_circle")}</div><div class="t-title-l">Auditoria pronta para começar</div><div class="t-body-m muted">1.248 preços e 86 ofertas carregados. Funciona mesmo se a internet cair.</div>`;
    }
    if (ready && kind !== "poster") {
      const one = st === "tipoUnico";
      main = one ? notice("info", "sell", `Tipo: ${TYPES[kind === "termic" ? 2 : 0].name}`, "Só há um tipo cadastrado, então ele já vem escolhido.")
        : `${sectionHead("Tipo de etiqueta", "Define o modelo da etiqueta de correção")}<div class="col" role="radiogroup">${TYPES.filter((t) => kind === "termic" || !t.thermal).map((t, i) => `<button class="choice ${i === 0 ? "on" : ""}" data-go="${kind === "termic" ? "auditoriaTermicaTipoEtiqueta" : "auditoriaTipoEtiqueta"}"><span class="radio"></span><span class="grow"><span class="t-title-s">${t.name}</span><br><span class="t-body-s muted">${t.desc}</span></span></button>`).join("")}</div>`;
    }
    if (ready) acts = `<div class="bottom-actions">${btn("filled", "qr_code_scanner", "Iniciar auditoria", np ? "disabled" : `data-go="${a.reader}"`)}</div>`;
    const how = `<div class="card filled col" style="gap:12px"><div class="t-title-m">Como funciona</div>
        <div class="row"><span class="tile sm">${ic("qr_code_scanner")}</span><div class="t-body-s">Leia o QR Code de cada ${kind === "poster" ? "cartaz" : "etiqueta"} na gôndola.</div></div>
        <div class="row"><span class="tile sm ${kind === "termic" ? "tertiary" : ""}">${ic(kind === "termic" ? "print" : "compare_arrows")}</span><div class="t-body-s">${kind === "termic" ? "Preço errado: imprima a etiqueta certa na hora." : kind === "poster" ? "Cartaz divergente: crie o cartaz certo na hora." : "O app compara com o preço e a oferta vigentes."}</div></div>
        <div class="row"><span class="tile sm">${ic("summarize")}</span><div class="t-body-s">${kind === "termic" ? "Conclua quando terminar o corredor." : "No fim, o resumo gera o lote de impressão das correções."}</div></div></div>`;
    const body = `<div class="content"><div class="panes"><div class="col">${np ? connectNotice("A auditoria térmica imprime a etiqueta certa na hora.") : ""}
        <div class="a-center">${hero}</div>${main}
        ${kind !== "poster" && st === "auditoriaEmAndamento" ? notice("info", "info", "A auditoria de etiquetas não fica em andamento", "Só a de cartazes pode ser retomada. Aqui, cada auditoria começa do zero.") : ""}</div>
      <div class="pane-detail">${how}</div></div></div>${acts}`;
    const c = np ? off(ctx) : ctx;
    return scaffold(c, { top: topBar(c, { title: a.title, subtitle: ctx.store, back: a.back, printer: kind === "termic" }), body: st === "offline" ? window.UI.offlineState({ text: "A carga da auditoria precisa de internet. Depois de carregada, a leitura funciona sem conexão." }) : body, cached: false });
  }
  const startStates = ["conteudo", "prontoParaAuditar", "semAuditoria", "auditoriaEmAndamento", "tipoUnico", "semTipos", "erroRede", "offline"];
  const startNotes = (extra) => [
    "Uma tela para a carga e para a escolha do tipo de etiqueta: o seletor de tipo (SelectTagTypeActivity) vira parte do início, e com um tipo só ele já vem escolhido.",
    "Progresso da carga com percentual, botão Iniciar desabilitado até terminar (regra do v1), estados \"pronta\", \"não há auditorias\" e erro com Tentar de novo (no v1 era Toast).",
    "Ao concluir, o fluxo volta para a aba de origem (v1: MenuActivity com fragType=1, que limpa a pilha).",
    ...extra,
  ];

  add({
    id: "auditoria", group: "Auditoria", title: "Auditoria de preços", states: startStates,
    cls: "Substitui CommonAuditActivity (v2 atual), BaseAuditFragment (v1) e SelectTagTypeActivity da auditoria",
    render: (ctx) => auditStart(ctx, "tag"),
    notes: startNotes(["Aberta pelo item \"Auditoria de etiquetas\" da aba Etiquetas (permissão haveMnAuditPermission)."]),
  });
  add({
    id: "auditoriaTermica", group: "Auditoria", title: "Auditoria de preços térmica", states: [...startStates.slice(0, 5), "semImpressora", "semTipos", "erroRede", "offline"],
    cls: "Substitui TermicAuditActivity (v2 atual) e SelectTagTypeActivity térmica",
    render: (ctx) => auditStart(ctx, "termic"),
    notes: startNotes(["Aberta por \"Auditoria térmica\" na aba Etiquetas (permissão haveMnAppAuditoriaBlueetooth). Sem impressora, pede a conexão antes de iniciar."]),
  });
  add({
    id: "auditoriaCartazes", group: "Auditoria", title: "Auditoria de cartazes",
    states: ["conteudo", "carregandoDinamicas", "prontoParaAuditar", "auditoriaEmAndamento", "semAuditoria", "erroRede", "erroDinamicas", "offline"],
    cls: "Substitui PosterAuditActivity (v2 atual) e a auditoria de cartazes do v1",
    render: (ctx) => auditStart(ctx, "poster"),
    notes: [
      "Baixa as dinâmicas de cartazes antes da carga, se faltarem (PosterAuditActivity); a falha vira estado com Tentar de novo (no v2 atual era Toast sem acentos).",
      "Auditoria em andamento: Continuar ou Iniciar nova, como no v1.",
      "Aberta a partir da aba Cartazes. Sem seleção de tipo (é cartaz).",
    ],
  });
  alias("auditoriaTipoEtiqueta", "Auditoria", "Auditoria · tipo de etiqueta", "auditoria", "Substitui view/menus/priceAudit/tagReader/SelectTagTypeActivity", ["conteudo", "vazio", "tipoUnico", "fimAuditoria"], { conteudo: "prontoParaAuditar", vazio: "semTipos", fimAuditoria: "prontoParaAuditar" });
  alias("auditoriaTermicaTipoEtiqueta", "Auditoria", "Auditoria térmica · tipo de etiqueta", "auditoriaTermica", "Substitui view/menus/priceAudit/termic/SelectTagTypeActivity", ["conteudo", "vazio", "tipoUnico", "fimAuditoria"], { conteudo: "prontoParaAuditar", vazio: "semTipos", fimAuditoria: "prontoParaAuditar" });

  /* ---------- Leitores da auditoria ---------- */
  const AR = {
    ok: (r) => `<div class="a-ar ok">${ic("check_circle")}<div><b>Preço OK</b>R$ ${r.price}</div></div>`,
    div: (r, termic) => `<div class="a-ar warn">${ic(termic ? "print" : "print")}<div><b>${termic ? "Preço divergente" : "Enviado para impressão"}</b>Preço correto: R$ ${r.okp}<br>Preço atual: R$ ${r.tag}</div></div>`,
    nf: (r) => `<div class="a-ar err">${ic("error")}<div><b>Produto não encontrado</b>Código: ${r.code}</div></div>`,
  };
  function auditReader(ctx, kind, o) {
    const st = ctx.state;
    const a = AUD[kind];
    const card = { cardPrecoOk: AR.ok(READS[0]), cardDivergente: AR.div(READS[1], kind === "termic"), cardNaoEncontrado: AR.nf(READS[4]), dialogImprimirDePor: AR.div(READS[2], true), dialogImprimirFidelidade: AR.div(READS[5], true), dialogImprimirRegular: AR.div(READS[1], true), dialogDivergencia: `<div class="a-ar warn">${ic("warning")}<div><b>Divergência</b>Cartaz com preço antigo</div></div>` }[st] || (st === "conteudo" ? AR.ok(READS[3]) : "");
    const noCam = st === "semPermissao";
    const cam = noCam ? camPermission("o QR Code da etiqueta") : `<div class="scanner a-scan" data-go="${o.self}" style="max-height:300px"><div class="frame"></div>${card ? "" : `<div class="laser"></div>`}${card}
        <div class="tools"><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button></div><div class="hint">Aponte a câmera para o QR Code · toque para simular</div></div>`;
    const counts = kind === "poster" ? [23, 20, 2, 1] : [48, 41, 5, 2];
    const tally = `<div class="a-tally"><span class="status neutral">${counts[0]} lidas</span><span class="status correct">${ic("check", "s18")}${counts[1]} OK</span><span class="status divergent">${ic(kind === "termic" ? "print" : "sync_problem", "s18")}${counts[2]} divergentes</span><span class="status overdue">${ic("help", "s18")}${counts[3]} não encontrados</span></div>`;
    const recent = `${sectionHead("Últimas leituras")}<div class="list">${READS.slice(0, 5).map((r) => listItem({ tile: r.st === "ok" ? "check_circle" : r.st === "div" ? (kind === "termic" ? "print" : "sync_problem") : "help", tone: r.st === "ok" ? "" : r.st === "div" ? "secondary" : "error", t1: r.name, t2: r.st === "ok" ? `R$ ${r.price} · confere` : r.st === "div" ? `Etiqueta R$ ${r.tag} → correto R$ ${r.okp}` : `Código ${r.code}`, t3: r.st === "div" ? (kind === "termic" ? "Etiqueta impressa" : "Vai para o lote de correção") : "" })).join("")}</div>`;
    const msgs = {
      qrInvalido: notice("error", "qr_code_2", "QR Code com dados inválidos", "Este QR não é de uma etiqueta Pricefy. Leia o QR da etiqueta de preço."),
      erroProduto: notice("error", "cloud_alert", "Não foi possível buscar o produto", "Confira a internet e leia o cartaz de novo."),
      erroPdf: notice("error", "picture_as_pdf", "Não foi possível imprimir a etiqueta térmica mesmo após 3 tentativas", "Confira o papel e a conexão da impressora e leia o produto de novo.", btn("text", "", "Ver impressora", 'data-go="impressoras"')),
      impressoraDesconectada: notice("error", "print_disabled", "Impressora desconectada", "A conexão Bluetooth com a impressora térmica foi perdida. As leituras continuam salvas.", btn("filled", "bluetooth", "Conectar", 'data-go="impressoras"')),
      buscandoDescricao: notice("info", "hourglass_top", "Buscando a descrição do produto…", "A etiqueta abre assim que chegar."),
    }[st] || "";
    const body = `<div class="content"><div class="panes"><div class="col">${msgs}${cam}${tally}
        <div class="t-body-s muted">${ic("save", "s18")} Leituras gravadas no aparelho: só são apagadas se você sair da auditoria.</div></div>
      <div class="pane-detail">${recent}</div></div><div class="hide-wide" style="margin-top:16px">${recent}</div></div>
      <div class="bottom-actions">${o.finish}</div>`;
    let overlay = "";
    if (st === "dialogSairAuditoria") overlay = dialog({ icon: "warning", title: "Sair da auditoria?", text: "As leituras realizadas até o momento serão perdidas.", acts: btn("text", "", "Não", `data-go="${o.self}"`) + btn("filled danger", "", "Sim, sair", `data-go="${a.back}" data-toast="Auditoria descartada"`) });
    if (o.overlay) overlay = o.overlay(st) || overlay;
    if (st === "imprimindo") overlay = snack("Etiqueta sendo gerada… PDF pronto e sendo enviado para impressão");
    const c = kind === "termic" && (ctx.printer === "off" || st === "impressoraDesconectada") ? off(ctx) : ctx;
    return scaffold(c, { top: topBar(c, { title: a.title, subtitle: o.sub, back: o.start, printer: kind === "termic" }), body, overlay });
  }

  add({
    id: "leitorAuditoria", group: "Auditoria", title: "Leitor da auditoria de preços",
    states: ["conteudo", "cardPrecoOk", "cardDivergente", "cardNaoEncontrado", "qrInvalido", "dialogSairAuditoria", "semPermissao"],
    cls: "Substitui CameraAuditPortableActivityMLKit + AuditCanvasDrawer (v1 e v2 atual)",
    render: (ctx) => auditReader(ctx, "tag", { self: "leitorAuditoria", start: "auditoria", sub: "Etiqueta de gôndola", finish: btn("filled", "summarize", "Ver relatório", 'data-go="auditoriaResumo"') }),
    notes: [
      "Cartões verde (Preço OK), amarelo (divergente, vai para o lote de correção) e vermelho (não encontrado) continuam desenhados sobre o QR lido, com os mesmos bipes.",
      "Contadores ao vivo e lista das últimas leituras (ao lado em tablet) para o repositor saber onde está sem abrir o relatório.",
      "QR inválido aparece como aviso na tela (com o mesmo intervalo de 5 s do v1), não Toast.",
      "Sair pelo voltar pede confirmação: as leituras serão perdidas (regra do v1). Até lá ficam gravadas no aparelho e sobrevivem ao app fechar.",
      "Sem busca manual, como no v1: o preço auditado vem dentro do QR Code. Sem permissão de câmera, a tela explica e pede a permissão.",
    ],
  });

  add({
    id: "leitorAuditoriaTermica", group: "Auditoria", title: "Leitor da auditoria térmica",
    states: ["conteudo", "dialogImprimirDePor", "dialogImprimirFidelidade", "dialogImprimirRegular", "buscandoDescricao", "imprimindo", "erroPdf", "impressoraDesconectada", "qrInvalido", "dialogSairAuditoria", "semPermissao"],
    cls: "Substitui TermicCameraAuditPortableActivityMLKit + PrinterGenericMLBarcodeReader (v1 e v2 atual)",
    render: (ctx) => auditReader(ctx, "termic", {
      self: "leitorAuditoriaTermica", start: "auditoriaTermica", sub: "Etiqueta 90x38mm (Térmica)",
      finish: btn("filled", "check", "Concluir", 'data-go="etiquetas" data-toast="Auditoria térmica concluída"'),
      overlay: (st) => {
        const v = { dialogImprimirDePor: [READS[2], [["Preço De", "R$ 5,99"], ["Preço Por", "R$ 5,29"]], "De/Por"], dialogImprimirFidelidade: [READS[5], [["Preço regular", "R$ 29,90"], ["Preço fidelidade", "R$ 27,90"]], "Fidelidade"], dialogImprimirRegular: [READS[1], [["Preço regular", "R$ 18,49"]], "Regular"] }[st];
        if (!v) return "";
        const [r, rows, dyn] = v;
        return sheet("Imprimir etiqueta com o preço correto?", `<div class="row" style="align-items:flex-start;gap:16px"><div class="grow col" style="gap:8px"><div class="t-title-s">${r.name}</div><div class="t-body-s muted">Cód. ${r.code} · dinâmica ${dyn}</div>
            <dl class="a-kv">${rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join("")}<dt>Na gôndola</dt><dd style="color:var(--error)">R$ ${r.tag}</dd></dl></div>
            <div style="width:150px" class="hide-compact">${tagArt({ p: { name: r.name, code: r.code, price: rows[rows.length - 1][1].replace("R$ ", ""), from: dyn === "De/Por" ? "5,99" : null }, dyn, thermal: true, size: "90x38mm", from: dyn === "De/Por" ? "5,99" : false })}</div></div>
          <div class="row">${btn("outlined grow", "", "Cancelar", 'data-go="leitorAuditoriaTermica"')}${btn("filled grow", "print", "Imprimir", 'data-go="leitorAuditoriaTermica" data-toast="Pdf pronto e sendo enviado para impressão"')}</div>`);
      },
    }),
    notes: [
      "Divergência abre uma folha inferior com os preços da dinâmica (De/Por, Fidelidade ou Regular, como no v1) e a prévia da etiqueta térmica; Imprimir gera e envia na hora.",
      "O status da impressora fica na ação do topo (verde/vermelho), no lugar da barra \"Verificando impressora\". Desconectou: aviso com Conectar, sem fechar a câmera.",
      "Produto sem descrição: busca antes de abrir a folha. Falha depois de 3 tentativas: aviso na tela.",
      "Concluir encerra e apaga as leituras (regra do v1: a auditoria térmica não gera relatório, as correções já saíram impressas).",
    ],
  });

  add({
    id: "leitorAuditoriaCartaz", group: "Auditoria", title: "Leitor da auditoria de cartazes",
    states: ["conteudo", "dialogDivergencia", "erroProduto", "qrInvalido", "dialogSairAuditoria", "semPermissao"],
    cls: "Substitui PosterAuditMLKit + PosterAuditCanvasDrawer (v1 e v2 atual)",
    render: (ctx) => auditReader(ctx, "poster", {
      self: "leitorAuditoriaCartaz", start: "auditoriaCartazes", sub: "Cartazes da loja",
      finish: btn("filled", "summarize", "Ver relatório", 'data-go="auditoriaCartazResumo"'),
      overlay: (st) => st === "dialogDivergencia" ? dialog({ icon: "sync_problem", title: "Divergência", text: "O produto deste cartaz tem divergência. Será necessário criar um novo cartaz.", body: `<div class="card outlined" style="padding:12px"><div class="t-title-s">ARROZ TIO JOÃO TIPO 1 5KG</div><div class="t-body-s muted">Cód. 102938 · cartaz R$ 26,90 · correto R$ 24,90</div></div>`, acts: btn("text", "", "Cancelar", 'data-go="leitorAuditoriaCartaz"') + btn("filled", "add", "Criar cartaz", 'data-go="cartazDinamica"') }) : "",
    }),
    notes: [
      "Divergência continua bloqueante (o cartaz precisa ser refeito): Criar cartaz abre o editor de cartaz no modo auditoria, que volta para o leitor ao salvar.",
      "Ver relatório leva ao resumo da auditoria de cartazes.",
    ],
  });

  /* ---------- Resumo ---------- */
  function auditReport(ctx, kind) {
    const st = ctx.state;
    const poster = kind === "poster";
    const zero = st === "semLeituras";
    const c = zero ? [0, 0, 0, 0] : poster ? [23, 20, 2, 1] : [48, 41, 5, 2];
    const metric = (v, l, icon, tone) => `<div class="card outlined row" style="gap:12px"><span class="tile sm ${tone}">${ic(icon)}</span><div><div class="a-big">${v}</div><div class="t-body-s muted">${l}</div></div></div>`;
    const self = poster ? "auditoriaCartazResumo" : "auditoriaResumo";
    const reader = poster ? "leitorAuditoriaCartaz" : "leitorAuditoria";
    const back = poster ? "cartazes" : "etiquetas";
    if (st === "nadaParaImprimir") {
      const body = `<div class="content"><div class="a-center"><div class="a-hero ok">${ic("verified")}</div><div class="t-title-l">Auditoria concluída</div><div class="t-body-m muted" style="max-width:420px">Não há nada gerado para impressão nesta auditoria: todos os preços lidos conferem.</div>${btn("filled", "", poster ? "Voltar aos cartazes" : "Voltar às etiquetas", `data-go="${back}"`)}</div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Auditoria concluída", back }), body });
    }
    const divs = READS.filter((r) => r.st === "div").slice(0, poster ? 2 : 3);
    const body = `<div class="content"><div class="panes"><div class="col">
        ${st === "erro" ? notice("error", "error", "Não foi possível completar o processo de auditoria", "As leituras continuam salvas. Tente de novo; se continuar, entre em contato com o administrador.", btn("filled", "refresh", "Tentar de novo", `data-go="${self}"`)) : ""}
        <div class="grid-2">${metric(c[0], "auditados", "qr_code_scanner", "neutral")}${metric(c[1], "corretos", "check_circle", "")}${metric(c[2], "divergentes", "sync_problem", "secondary")}${metric(c[3], "não encontrados", "help", "error")}</div>
        ${zero ? emptyState({ icon: "qr_code_scanner", title: "Nada auditado ainda", text: `Leia o QR Code ${poster ? "dos cartazes" : "das etiquetas"} para montar o relatório.`, action: "Voltar ao leitor", actionIcon: "qr_code_scanner", go: reader, fill: false }) : `
        ${sectionHead("Divergentes", poster ? "Viram cartazes novos para imprimir" : "Viram o lote de impressão das correções")}
        <div class="list">${divs.map((r) => listItem({ tile: "sync_problem", tone: "secondary", t1: r.name, t2: `Gôndola R$ ${r.tag} → correto R$ ${r.okp}`, t3: `${r.dyn} · ${r.fmt}` })).join("")}</div>
        ${sectionHead("Não encontrados")}<div class="list">${listItem({ tile: "help", tone: "error", t1: READS[4].name, t2: `Código ${READS[4].code}` })}</div>`}</div>
      <div class="pane-detail"><div class="card filled col" style="gap:8px"><div class="t-title-m">Ao concluir</div><div class="t-body-s">${poster ? "Os 2 cartazes divergentes vão para o assistente de impressão. Quando todos forem impressos, o relatório é enviado." : "O relatório é enviado e as 5 etiquetas divergentes viram um lote de impressão."}</div></div></div></div></div>
      ${zero ? "" : `<div class="bottom-actions">${btn("outlined", "qr_code_scanner", "Ler mais", `data-go="${reader}"`)}${btn("filled", "task_alt", "Concluir", st === "carregando" ? "disabled" : `data-go="${self}"`)}</div>`}`;
    let overlay = "";
    if (st === "dialogConcluir") overlay = dialog({ icon: "task_alt", title: "Concluir a auditoria?", text: "O relatório será enviado e o lote de impressão das correções será gerado.", acts: btn("text", "", "Cancelar", `data-go="${self}"`) + btn("filled", "", "Concluir", `data-go="${poster ? "assistenteInicio" : "auditoriaImprimir"}"`) });
    if (st === "dialogSairAuditoria") overlay = dialog({ icon: "warning", title: "Sair da auditoria?", text: "O relatório já foi enviado. As leituras realizadas até o momento serão perdidas.", acts: btn("text", "", "Não", `data-go="${self}"`) + btn("filled danger", "", "Sim, sair", `data-go="${back}"`) });
    if (st === "carregando" || st === "assistenteImpressao") overlay = sheet(st === "carregando" ? "Gerando o lote de impressão" : "Abrindo o assistente de impressão", `<div class="progress-linear"></div><div class="t-body-s muted">${st === "carregando" ? "Enviando o relatório e preparando as etiquetas de correção." : "2 cartazes para imprimir. Quando todos forem impressos, o relatório é enviado."}</div>`);
    return scaffold(ctx, { top: topBar(ctx, { title: poster ? "Resumo da auditoria" : "Auditoria de preços", subtitle: `${ctx.store} · hoje`, back: reader }), body, overlay });
  }

  add({
    id: "auditoriaResumo", group: "Auditoria", title: "Auditoria de Preços (resumo)",
    states: ["conteudo", "semLeituras", "dialogConcluir", "carregando", "nadaParaImprimir", "erro", "dialogSairAuditoria"],
    cls: "Substitui PriceAuditReportActivity (v1 e v2 atual)",
    render: (ctx) => auditReport(ctx, "tag"),
    notes: [
      "Contadores auditados/corretos/divergentes/não encontrados em cartões, mais a lista do que vai virar correção.",
      "Sem leituras, o botão Concluir some (regra do v1) e a tela leva de volta ao leitor.",
      "Concluir pede confirmação (gera o lote de impressão). Sem divergentes: tela de concluído no lugar do Toast \"Não há nada gerado para impressão\".",
      "Erro ao enviar aparece na tela com Tentar de novo, em vez do diálogo \"Aviso\".",
    ],
  });
  add({
    id: "auditoriaCartazResumo", group: "Auditoria", title: "Resumo da auditoria (cartazes)",
    states: ["conteudo", "semLeituras", "dialogConcluir", "assistenteImpressao", "nadaParaImprimir", "erro", "dialogSairAuditoria"],
    cls: "Substitui PosterAuditReportActivity (v1 e v2 atual)",
    render: (ctx) => auditReport(ctx, "poster"),
    notes: [
      "Mesmo resumo da auditoria de etiquetas. Com divergentes, Concluir abre o assistente de impressão de cartazes; o relatório só é enviado quando todos forem impressos (regra do v1).",
    ],
  });

  /* ---------- Impressão das correções ---------- */
  add({
    id: "auditoriaImprimir", group: "Auditoria", title: "Imprimir correções da auditoria",
    states: ["conteudo", "comData", "soDownload", "soSalvar", "switchFundo", "resultado", "todosImpressos", "erro"],
    cls: "Substitui PriceAuditPrintListActivity + PriceAuditFormatTagsGroupActivity + PrintAuditActivity (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const mode = st === "soDownload" ? "download" : st === "soSalvar" ? "save" : "print";
      const poster = st === "switchFundo";
      const unit = poster ? ["cartaz", "cartazes"] : ["etiqueta", "etiquetas"];
      if (st === "todosImpressos" || st === "resultado") {
        const body = `<div class="content"><div class="a-center"><div class="a-hero ok">${ic("task_alt")}</div><div class="t-title-l">Correções enviadas para impressão</div>
          <div class="t-body-m muted" style="max-width:420px">5 etiquetas em 2 formatos. A auditoria foi encerrada e as leituras foram apagadas do aparelho.</div>${btn("filled", "", "Voltar às etiquetas", 'data-go="etiquetas"')}</div></div>`;
        return scaffold(ctx, { top: topBar(ctx, { title: "Auditoria concluída", back: "etiquetas", printer: true }), body });
      }
      const divs = READS.filter((r) => r.st === "div");
      const items = `${sectionHead(`${plural(5, unit[0], unit[1])} de correção`, st === "comData" ? "Auditoria de 21/12 · 08:40 às 10:15" : "Ajuste a quantidade")}
        <div class="list">${divs.map((r, i) => `<div class="list-item a-qrow"><span class="tile sm secondary">${ic("sell")}</span><span class="txt"><span class="t1">${r.name}</span><span class="t2">GTIN ${r.code} · ${r.dyn} · R$ ${r.okp}</span><span class="t3">${r.fmt}</span></span><span class="qty"><button class="icon-btn" aria-label="Diminuir">${ic("remove")}</button><b>${i === 0 ? 3 : 1}</b><button class="icon-btn" aria-label="Aumentar">${ic("add")}</button></span></div>`).join("")}</div>`;
      const inner = st === "erro"
        ? notice("error", "error", "Não foi possível carregar as correções", "Ocorreu um erro inesperado. A auditoria continua salva; tente de novo.", btn("filled", "refresh", "Tentar de novo", 'data-go="auditoriaImprimir"'))
        : items + printBody(ctx, { mode, groups: [["Gôndola 100x35mm", 4, "Papel A4 · 24 por folha · 1 página"], ["Pendurar 40x60mm", 1, "Adesivo A4 · 12 por folha · 1 página"]], unit, fundo: poster, groupHint: "Cada formato com seu tipo de papel" });
      const preview = `<div class="card filled col" style="align-items:center;gap:8px"><div class="t-label muted">Prévia · Gôndola 100x35mm</div><div class="col" style="width:min(100%,300px);gap:6px">${divs.slice(0, 2).map((r) => tagArt({ p: { name: r.name, code: r.code, price: r.okp }, dyn: r.dyn, from: false })).join("")}</div></div>`;
      const body = `<div class="content"><div class="panes"><div class="col">${inner}</div><div class="pane-detail">${preview}</div></div></div>${st === "erro" ? "" : printActions({ mode, count: 5, self: "auditoriaImprimir", done: "auditoriaImprimir", toast: "Etiquetas enviadas para impressão com sucesso" })}`;
      return scaffold(ctx, { top: topBar(ctx, { title: poster ? "Imprimir cartazes" : "Imprimir etiquetas", subtitle: `Correções da auditoria${st === "comData" ? " · 21/12" : ""}`, back: "auditoriaResumo", printer: true }), body });
    },
    notes: [
      "Três telas do v1 (lista com quantidade, escolha de formato, configuração de impressão) viram uma, no mesmo padrão de Imprimir cartazes e Imprimir etiquetas.",
      "Quantidade editável por item, formatos agrupados com o tipo de papel, impressora da loja; sem impressora, Baixar PDF (com permissão) ou só Salvar.",
      "\"Imprimir fundo\" aparece só quando a sinalização é cartaz (canSelectedTheme). Título \"Imprimir Etiquetas\" ou \"Imprimir Cartazes\" conforme a sinalização.",
      "Quando tudo foi impresso, a auditoria é apagada do aparelho e a tela mostra o resultado (v1 fechava com Toast).",
    ],
  });
  alias("auditoriaListaImpressao", "Auditoria", "Lista de impressão da auditoria", "auditoriaImprimir", "Substitui PriceAuditPrintListActivity (v1 e v2 atual)", ["conteudo", "comData", "erro"]);
  alias("auditoriaFormato", "Auditoria", "Imprimir (formato da auditoria)", "auditoriaImprimir", "Substitui PriceAuditFormatTagsGroupActivity (v1 e v2 atual)", ["conteudo", "todosImpressos"]);

  /* =====================================================================
   * Histórico de impressão
   * ===================================================================== */
  function historyScreen(ctx, tab) {
    const st = ctx.state;
    const items = tab === "lotes" ? HIST_LOTS : HIST_SINGLE;
    const kindIcon = { etiquetas: "sell", cartazes: "request_quote", comunicados: "campaign" };
    const row = (h) => listItem({
      tile: kindIcon[h.kind], tone: h.kind === "comunicados" ? "neutral" : h.kind === "cartazes" ? "secondary" : "",
      t1: tab === "lotes" ? h.desc : plural(h.qty, h.kind.slice(0, -1), h.kind),
      t2: tab === "lotes" ? `${plural(h.qty, h.kind.slice(0, -1), h.kind)} · ${h.fmt}${h.pages ? ` | ${plural(h.pages, "página", "páginas")}` : ""}` : `${h.fmt} | ${plural(h.pages, "página", "páginas")}`,
      t3: `${h.user} · ${h.when}`,
      trail: h.kind === "comunicados" ? `<button class="icon-btn" aria-label="Baixar PDF" data-go="historicoLotes" data-toast="Download realizado com sucesso">${ic("download")}</button>` : undefined,
      go: h.go,
    });
    const t = tabs([["Lotes", null, "historicoLotes", tab === "lotes"], ["Avulsos", null, "historicoAvulsos", tab === "avulsos"]]);
    const pag = st === "paginacao" ? `<div class="list-item"><span class="spinner" style="width:20px;height:20px;border-width:2px"></span><span class="t-body-s muted">Carregando mais impressões…</span></div>` : "";
    const content = `<div class="content">
        <div class="chips"><button class="chip on">Todos</button><button class="chip">Etiquetas</button><button class="chip">Cartazes</button>${tab === "lotes" ? `<button class="chip">Comunicados</button>` : ""}</div>
        ${sectionHead("Últimos 3 dias", tab === "lotes" ? "Lotes impressos e comunicados recebidos" : "Impressões feitas uma a uma")}
        <div class="list">${items.map(row).join("")}${pag}</div>
        ${st === "carregamentoAoSelecionarAba" ? "" : `<div class="t-body-s muted">Toque num item para imprimir de novo.</div>`}</div>`;
    let body = byState(ctx, content, { loading: "list", offlineCached: true, empty: emptyState({ icon: "print_disabled", title: "Não há impressões", text: "Nada foi impresso nesta loja nos últimos 3 dias." }) });
    if (st === "carregamentoAoSelecionarAba") body = window.UI.skeleton("list");
    const overlay = st === "baixandoComunicado" ? sheet("Baixando comunicado", `<div class="t-body-m">Realizando download do PDF…</div><div class="progress-linear"></div>${btn("text", "", "Cancelar", 'data-go="historicoLotes"')}`) : "";
    return scaffold(ctx, { top: topBar(ctx, { title: "Histórico de impressão", subtitle: ctx.store, back: "mais", printer: true }), body: t + body, overlay });
  }
  add({
    id: "historico", group: "Histórico", title: "Histórico",
    states: ["conteudo", "semSwipe", "carregando", "vazio", "erro", "offline"],
    cls: "Substitui PrintHistoryMainFragment (v2 atual) e PrintHistoricActivity (v1)",
    render: (ctx) => historyScreen({ ...ctx, state: ctx.state === "semSwipe" ? "conteudo" : ctx.state }, "lotes"),
    notes: [
      "Abas Lotes e Avulsos com troca por toque e por deslize (o v1 desligava o deslize: semSwipe deixa de existir).",
      "Filtro por tipo (etiquetas, cartazes, comunicados) e o período \"últimos 3 dias\" dito na tela.",
      "Aberto por Mais › Histórico.",
    ],
  });
  add({
    id: "historicoLotes", group: "Histórico", title: "Histórico · Lotes",
    states: ["conteudo", "vazio", "paginacao", "baixandoComunicado", "carregando", "erro", "offline"],
    cls: "Substitui TabHistoryLotsFragment (v1 e v2 atual)",
    render: (ctx) => historyScreen(ctx, "lotes"),
    notes: [
      "Quantidade no plural por tipo, \"FORMATO | N páginas\" (comunicado só formato), descrição, usuário e data; comunicados depois dos lotes (regra do v1).",
      "Lote de etiquetas abre a impressão do lote (loteEtiquetas) e lote de cartazes abre o lote de cartazes, para reimprimir. Comunicado baixa o PDF com progresso.",
      "Paginação ao rolar até o fim, com indicador no final da lista. Erro na busca deixa de virar \"Não há impressões\": mostra erro com Tentar de novo.",
    ],
  });
  add({
    id: "historicoAvulsos", group: "Histórico", title: "Histórico · Avulsos",
    states: ["conteudo", "carregamentoAoSelecionarAba", "vazio", "paginacao", "erro", "offline"],
    cls: "Substitui TabHistorySingleFragment (v1 e v2 atual)",
    render: (ctx) => historyScreen(ctx, "avulsos"),
    notes: [
      "Carrega ao abrir a aba, agora com esqueleto em vez de mostrar \"Não há impressões\" até a resposta chegar.",
      "Usuário mostrado sem o domínio do e-mail (regra do v1). Toque abre a reimpressão.",
    ],
  });

  /* =====================================================================
   * Assistente de impressão (cartazes, fitas, comunicados, auditoria de cartazes)
   * ===================================================================== */
  add({
    id: "assistenteInicio", group: "Impressão", title: "Qual caminho você quer seguir?",
    states: ["conteudo", "salvando", "sucessoSalvar", "dialogErrosParciais", "dialogErrosTotais", "semConexao"],
    cls: "Substitui PrintAssistActivity + ScreenActivity + StartupScreen (v2 atual) e util/printAssist (v1)",
    render: (ctx) => {
      const st = ctx.state;
      if (st === "semConexao") return scaffold(ctx, { top: topBar(ctx, { title: "Assistente de impressão", back: "back" }), body: errorState({ icon: "link_off", title: "Não foi possível abrir o assistente", text: "Os dados da impressão não chegaram. Volte e tente imprimir de novo." }) });
      const card = (icon, t, d, go, tone, primary) => `<button class="card ${primary ? "filled" : "outlined"} row" style="text-align:left;gap:16px;align-items:center;width:100%" data-go="${go}" ${st === "salvando" ? "disabled" : ""}><span class="tile ${tone}">${ic(icon)}</span><span class="grow"><span class="t-title-m" style="display:block">${t}</span><span class="t-body-s muted">${d}</span></span>${ic("chevron_right")}</button>`;
      const body = `<div class="content"><div class="panes"><div class="col" style="gap:12px">
          <div class="card outlined row" style="padding:12px"><span class="tile sm secondary">${ic("request_quote")}</span><div class="grow"><div class="t-title-s">12 cartazes · 2 formatos</div><div class="t-body-s muted">Tabloide Natal · A4 Vertical e A5 Horizontal</div></div></div>
          ${sectionHead("Qual caminho você quer seguir?")}
          ${card("print", "Imprimir agora", "Abra o resumo e imprima cartazes ou etiquetas na impressora da loja.", "assistenteImprimirGondola", "", true)}
          ${card("cloud_upload", "Salvar no Pricefy Store", "Salve os cartazes no Store para imprimir mais tarde.", "assistenteInicio", "tertiary")}
          ${st === "salvando" ? `<div class="col" style="gap:6px"><div class="t-body-s">Salvando cartazes…</div><div class="progress-linear"></div></div>` : ""}
        </div><div class="pane-detail"><div class="card filled col" style="align-items:center"><div style="width:200px">${window.POSTER_ART({})}</div><div class="t-body-s muted">1º de 12 cartazes</div></div></div></div></div>`;
      let overlay = "";
      if (st === "sucessoSalvar") overlay = snack("Cartazes salvos com sucesso no Pricefy Store", `<button data-go="cartazes">Fechar</button>`);
      if (st === "dialogErrosParciais") overlay = inconsistDialog("assistenteInicio", "cartazes");
      if (st === "dialogErrosTotais") overlay = dialog({ icon: "error", title: "Não foi possível salvar", text: "Foram encontradas inconsistências em todos os cartazes selecionados. Entre em contato com o seu administrador.", acts: btn("text", "", "Ver detalhes", 'data-go="errosCartaz"') + btn("filled", "", "OK", 'data-go="back"') });
      return scaffold(ctx, { top: topBar(ctx, { title: "Assistente de impressão", subtitle: ctx.store, back: "back", printer: true }), body, overlay });
    },
    notes: [
      "Host (PrintAssistActivity), tela genérica (ScreenActivity) e a escolha inicial viram uma tela só: o usuário vê direto as duas opções.",
      "Mostra o que será impresso (quantidade, lote e formatos) antes da escolha; antes era só o título.",
      "Salvar no Store: progresso na própria tela e aviso de sucesso. Inconsistências parciais: Não/Sim + detalhes; totais: OK + detalhes.",
      "Usado por cartazes, fitas, comunicados e pelo resumo da auditoria de cartazes.",
    ],
  });
  alias("assistenteImpressao", "Impressão", "Assistente de impressão (host)", "assistenteInicio", "Substitui PrintAssistActivity (v2 atual)", ["conteudo", "semConexao", "voltar"], { voltar: "conteudo" });
  alias("assistenteTela", "Impressão", "Assistente · tela", "assistenteInicio", "Substitui ScreenActivity do assistente (v2 atual)", ["conteudo", "semScreen"], { semScreen: "semConexao" });

  function gondola(ctx, o = {}) {
    const st = ctx.state;
    const withBg = st === "comFundo";
    const np = st === "semImpressora" || ctx.printer === "off";
    const groups = [
      { fmt: "A4 Vertical", paper: "Oferta Amarela", color: "#FFD400", lots: [["Tabloide Natal", 8, 8]] },
      { fmt: "A5 Horizontal", paper: "-", color: null, lots: [["Tabloide Natal", 4, 2], ["Hortifruti", 2, 1]] },
    ];
    const lotCard = (g, [n, c, p]) => `<div class="card outlined col" style="gap:8px"><div class="row"><span class="tile sm secondary">${ic("request_quote")}</span><div class="grow"><div class="t-title-s">${n}</div>
        <div class="t-body-s muted">${plural(c, "cartaz", "cartazes")} | ${plural(p, "página", "páginas")}</div></div></div>
        <div class="row t-body-s">${ic("palette", "s18")}<span class="grow">Papel: ${g.paper}</span>${g.color ? `<span style="width:18px;height:18px;border-radius:4px;background:${g.color};border:1px solid var(--outline)"></span>` : ""}</div>
        ${withBg ? "" : `<div class="row" style="justify-content:flex-end">${btn("text", "download", "PDF", 'data-go="assistenteImprimirGondola" data-toast="Download realizado com sucesso"')}${np ? "" : btn("tonal", "print", "Imprimir", 'data-go="seletorImpressora"')}</div>`}</div>`;
    const grp = (g) => `${sectionHead(`Saída de impressão · ${g.fmt}`, g.fmt.startsWith("A5") ? "2 por folha A4 · com serrilhado" : "1 por folha", withBg ? `<div class="row">${btn("text", "download", "PDF", 'data-go="assistenteImprimirGondola" data-toast="Download realizado com sucesso"')}${np ? "" : btn("tonal", "print", "Imprimir", 'data-go="seletorImpressora"')}</div>` : "")}
        <div class="grid-auto">${g.lots.map((l) => lotCard(g, l)).join("")}</div>`;
    const msgs = {
      erroPdf: notice("error", "picture_as_pdf", "Ocorreu um erro na geração do PDF", "Tente de novo. Se continuar, imprima pela impressora da loja.", btn("text", "", "Tentar de novo", 'data-go="assistenteImprimirGondola"')),
      semPremissa: notice("error", "error", "Não foi possível carregar a configuração de impressão", "Volte e abra o assistente de novo."),
    }[st] || "";
    const body = `<div class="content">${np ? connectNotice("Sem impressora, dá para baixar o PDF de cada grupo.") : ""}${msgs}
        <div class="t-body-m muted">Organizamos os cartazes por formato para ajudar na impressão.</div>
        ${st === "semOpcaoFundo" ? "" : `<label class="row card outlined" style="padding:12px 16px"><span class="grow"><span class="t-title-s">Imprimir com fundo</span><br><span class="t-body-s muted">${withBg ? "Imprime o grupo inteiro de uma vez" : "Imprime lote por lote, no papel da cor indicada"}</span></span><span class="switch ${withBg ? "on" : ""}"></span></label>`}
        ${groups.map(grp).join("")}</div>
      <div class="bottom-actions">${btn("filled", "check", "Concluir", 'data-go="back"')}</div>`;
    let overlay = o.overlay || "";
    if (st === "gerandoPdf") overlay = pdfSheet(50);
    if (st === "impresso") overlay = snack("Cartazes enviados para impressão com sucesso");
    if (st === "dialogInconsistencias") overlay = inconsistDialog("assistenteImprimirGondola", "cartazes");
    if (st === "dialogSelecaoImpressora") overlay = printerSheet(false);
    const c = np ? off(ctx) : ctx;
    return scaffold(c, { top: topBar(c, { title: "Resumo da impressão", subtitle: "Tabloide Natal · 12 cartazes", back: "assistenteInicio", printer: true }), body: st === "semPremissa" ? `<div class="content">${msgs}</div>` : body, overlay });
  }
  function printerSheet(none) {
    return sheet("Impressora", `<div class="t-body-m muted">Selecione qual será a impressora de saída.</div>
      ${none ? notice("", "print_disabled", "Nenhuma impressora da loja aceita este formato", "Baixe o PDF ou peça ao administrador para cadastrar uma impressora.", btn("filled", "download", "Baixar PDF", 'data-go="assistenteImprimirGondola" data-toast="Download realizado com sucesso"') + btn("text", "", "Conexões", 'data-go="impressoras"'))
        : `<div class="col" role="radiogroup">${[["HP LaserJet · Escritório", "Rede · A4"], ["Epson L3250 · Depósito", "Rede · A4 colorida"]].map(([n, d], i) => `<button class="choice ${i === 0 ? "on" : ""}"><span class="radio"></span><span class="grow"><span class="t-title-s">${n}</span><br><span class="t-body-s muted">${d}</span></span></button>`).join("")}</div>`}
      <div class="row" style="justify-content:flex-end">${btn("text", "", "Cancelar", 'data-go="assistenteImprimirGondola"')}${none ? "" : btn("filled", "print", "Imprimir", 'data-go="assistenteImprimirGondola" data-toast="Cartazes enviados para impressão com sucesso"')}</div>`);
  }
  add({
    id: "assistenteImprimirGondola", group: "Impressão", title: "Imprimir na gôndola",
    states: ["conteudo", "semFundo", "comFundo", "semOpcaoFundo", "semImpressora", "dialogSelecaoImpressora", "gerandoPdf", "erroPdf", "impresso", "dialogInconsistencias", "semPremissa"],
    cls: "Substitui PrintOnShelfScreen (v2 atual) e o resumo do assistente do v1",
    render: (ctx) => gondola({ ...ctx, state: ctx.state === "conteudo" ? "semFundo" : ctx.state }),
    notes: [
      "Grupos por saída de impressão (formato), cada lote com cartazes, páginas e cor do papel, como no v1.",
      "\"Imprimir com fundo\" decide onde ficam as ações: com fundo, no título do grupo; sem fundo, em cada lote. A linha some sem AC-CTZ-OPCAO-IMPRIMIR-TEMA.",
      "Sem impressora: a ação Imprimir some (v2 atual) e o aviso oferece Conectar impressora; o PDF continua disponível.",
      "Escolha da impressora em folha inferior (seletorImpressora). Progresso do PDF por página.",
    ],
  });
  add({
    id: "seletorImpressora", group: "Impressão", title: "Impressora (seletor)",
    states: ["conteudo", "semImpressoras"],
    cls: "Substitui PrinterSelectorDialog (v1 e v2 atual)",
    render: (ctx) => gondola({ ...ctx, state: "semFundo" }, { overlay: printerSheet(ctx.state === "semImpressoras") }),
    notes: [
      "Diálogo vira folha inferior com rádios das impressoras da loja compatíveis com o formato. Também usado por fitas e comunicados.",
      "Sem impressoras: em vez de um diálogo vazio, explica e oferece Baixar PDF ou abrir as conexões.",
    ],
  });
  add({
    id: "errosCartaz", group: "Impressão", title: "Cartazes/Etiquetas com problemas",
    states: ["conteudo", "toastCopiado", "semArgs"],
    cls: "Substitui ShowPosterErrors (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const body = st === "semArgs"
        ? emptyState({ icon: "check_circle", title: "Nenhum problema para mostrar", text: "Os detalhes dos erros não chegaram. Volte e tente imprimir de novo." })
        : `<div class="content">${notice("error", "error", `${ERRORS.length} itens com problema`, "Os outros itens podem ser impressos normalmente. Corrija estes ou envie os detalhes ao administrador.")}
          <div class="list">${ERRORS.map(([n, c, e]) => listItem({ tile: "error", tone: "error", t1: n, t2: e, t3: c })).join("")}</div></div>
          <div class="bottom-actions">${btn("filled", "content_copy", "Copiar detalhes dos erros", 'data-go="errosCartaz" data-toast="Conteúdo copiado com sucesso"')}</div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Etiquetas com problemas", subtitle: "Ver detalhes dos erros", back: "back" }), body, overlay: st === "toastCopiado" ? snack("Conteúdo copiado com sucesso") : "" });
    },
    notes: [
      "Cada erro traduzido (ErrorTranslate) com produto e código, em vez de uma linha de texto bruto. O título vem de quem abriu (\"Cartazes com problemas\" ou \"Etiquetas com problemas\").",
      "Copiar detalhes leva o JSON completo para a área de transferência, como no v1.",
    ],
  });

  /* =====================================================================
   * Entradas: liga as homes (sem editar js/screens.js) aos fluxos deste grupo
   * ===================================================================== */
  function wire(h, text, go) {
    let from = 0;
    for (;;) {
      const i = h.indexOf(text, from);
      if (i < 0) return h;
      const j = h.lastIndexOf('data-go=""', i);
      if (j >= 0 && !h.slice(j, i).includes("</button>")) { h = h.slice(0, j) + `data-go="${go}"` + h.slice(j + 10); from = i + go.length; }
      else from = i + text.length;
    }
  }
  function patch(id, fn) {
    const s = find(id);
    if (!s || s.aWired) return;
    const orig = s.render;
    s.render = (ctx) => fn(orig(ctx), ctx);
    s.aWired = true;
  }
  patch("etiquetas", (h) => {
    h = wire(h, "<div class=\"label\">Avulsas</div>", "etiquetasAvulsas");
    h = wire(h, "<div class=\"label\">Lotes</div>", "etiquetasLotes");
    h = wire(h, "Auditoria de etiquetas</span>", "auditoria");
    h = wire(h, "Criar etiqueta térmica</span>", "termicas");
    h = wire(h, "Auditoria térmica</span>", "auditoriaTermica");
    h = wire(h, "Nova etiqueta", "novaEtiqueta");
    return h;
  });
  patch("mais", (h) => wire(h, "<span class=\"t1\">Histórico</span>", "historico"));
  patch("cartazes", (h) => h.includes('data-go="auditoriaCartazes"') ? h : h.replace(/(<div class="section-head"><div class="h"><div class="h1">Recentes)/,
    `<div class="list">${listItem({ tile: "fact_check", t1: "Auditoria de cartazes", t2: "Confira se o cartaz da gôndola está com o preço certo", go: "auditoriaCartazes" })}</div>$1`));

  label({
    semPermissao: "Sem permissão de câmera", abaUnica: "Só uma aba", semAbas: "Sem abas", soPreco: "Só alterar preço", historico: "Reimpressão pelo histórico",
    nenhuma: "Nenhuma impressa", semTipos: "Nenhum tipo cadastrado", semImpressora: "Sem impressora", semImpressoras: "Sem impressoras",
  });
})();
