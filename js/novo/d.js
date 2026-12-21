/*
 * v2 novo — grupo d: Facing, Fitas, Rebaixa e o que faltava de Cartazes (abas, editor de 5 abas, editar em lote, filtros).
 * Substitui FacingFragment, ReadEanFacingMLKit, FacingConfigActivity, FacingConfirmationActivity,
 * FitasHomeFragment, FitasMainActivity, FitasConfigFragment, FitaPreviewFragment, FitasSuccessActivity,
 * RequestDemoteFragment, SearchProductDemoteActivity, ReadEanProductDemoteMLKit, DemoteActivity, DemoteImagesSelectedActivity,
 * DemoteFormActivity, PreviewImageActivity, DetailDemoteActivity, PosterTabsActivity, PosterMainActivity,
 * EditPosterBatch*Activity e FilterActivity.
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, listItem, emptyState, errorState, offlineState, skeleton } = window.UI;
  const M = window.MOCK;
  const S = window.REG.novo;
  const add = (s) => S.push(s);
  const R = (id) => S.find((s) => s.id === id && !s.stub);
  const as = (ctx, state) => ({ ...ctx, state });
  const norm = (ctx, map) => (map[ctx.state] ? as(ctx, map[ctx.state]) : ctx);
  /** Tela juntada em outra: mostra a tela de destino, traduzindo os estados do inventário. */
  const alias = (id, group, title, target, cls, map, note) => add({
    id, group, title, cls, alias: target, states: Object.keys(map || {}).length ? Object.keys(map) : ["conteudo"],
    render: (ctx) => R(target).render(map && map[ctx.state] ? as(ctx, map[ctx.state]) : ctx),
    notes: [`Juntada em ${target}.`].concat(note || []),
  });

  if (typeof document !== "undefined" && document.head && typeof document.getElementById === "function" && !document.getElementById("d-style")) {
    document.head.insertAdjacentHTML("beforeend", `<style id="d-style">
      .d-split { display: grid; grid-template-columns: 1fr; gap: var(--sp-4); align-items: start; }
      @container app (min-width: 840px) { .d-split { grid-template-columns: minmax(300px, 380px) 1fr; } .d-split > .d-side { position: sticky; top: 0; } }
      .d-photo { position: relative; aspect-ratio: 3 / 4; border-radius: var(--r-m); overflow: hidden; display: grid; place-items: center; color: rgba(255,255,255,.9); border: 0; padding: 0; width: 100%; }
      .d-photo .icon { font-size: 36px; }
      .d-photo .d-x { position: absolute; top: 0; right: 0; width: 48px; height: 48px; display: grid; place-items: center; border: 0; background: transparent; color: #fff; }
      .d-photo .d-x .icon { font-size: 20px; background: rgba(0,0,0,.55); border-radius: 50%; padding: 4px; }
      .d-photo .d-cap { position: absolute; left: 8px; bottom: 6px; font: var(--label-m); color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.6); }
      .d-photos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--sp-3); }
      @container app (min-width: 600px) { .d-photos { grid-template-columns: repeat(auto-fill, minmax(160px, 200px)); } }
      .d-strip { display: flex; gap: var(--sp-2); overflow-x: auto; scrollbar-width: none; }
      .d-strip .d-photo { width: 88px; flex: none; }
      .d-add { aspect-ratio: 3 / 4; border: 2px dashed var(--outline); border-radius: var(--r-m); background: var(--surface-container-low); color: var(--primary); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font: var(--label-l); width: 100%; }
      .d-add[disabled] { color: var(--on-surface-variant); opacity: .6; }
      .d-viewer { position: absolute; inset: 0; background: #000; color: #fff; display: flex; flex-direction: column; z-index: 4; }
      .d-viewer .d-vbar { display: flex; align-items: center; gap: var(--sp-2); padding: var(--sp-2); min-height: 56px; }
      .d-viewer .d-vbar .icon-btn { color: #fff; }
      .d-viewer .d-vimg { flex: 1; display: grid; place-items: center; padding: var(--sp-3); min-height: 0; }
      .d-viewer .d-vimg .d-photo { width: auto; height: 100%; max-height: 100%; max-width: 100%; border-radius: 0; }
      .d-viewer .d-vfoot { display: flex; gap: var(--sp-3); justify-content: center; padding: var(--sp-3) var(--sp-4) var(--sp-5); }
      .d-viewer .btn.outlined { color: #fff; border-color: rgba(255,255,255,.5); }
      .d-ribbon { display: flex; align-items: center; gap: 10px; min-height: 48px; aspect-ratio: 12 / 1; width: 100%; border-radius: 4px; padding: 0 12px; box-shadow: 0 1px 3px rgba(0,0,0,.2); overflow: hidden; font-family: var(--font); }
      .d-ribbon .d-rtag { font: 800 11px/1 var(--font); padding: 4px 6px; border-radius: 3px; letter-spacing: .04em; flex: none; }
      .d-ribbon .d-rtxt { flex: 1; min-width: 0; font: 800 clamp(11px, 2.4cqw, 18px)/1.1 var(--font); text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .d-ribbon .d-rprice { font: 900 clamp(14px, 3cqw, 24px)/1 var(--font); flex: none; }
      .d-ribbon .d-rprice small { font-size: .55em; vertical-align: top; margin-right: 2px; }
      .d-row { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4); min-height: 72px; border-bottom: 1px solid var(--outline-variant); }
      .d-row:last-child { border-bottom: 0; }
      .d-row .qty .icon-btn[disabled] { opacity: .38; }
      .d-row.changed { background: var(--accent-container); color: var(--on-accent-container); }
      .d-kv { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--sp-3) var(--sp-4); }
      .d-kv small { display: block; font: var(--label-m); color: var(--on-surface-variant); margin-bottom: 2px; }
      .d-kv span { font: var(--body-l); }
      .d-tree { display: flex; flex-direction: column; }
      .d-tree .d-node { display: flex; align-items: center; gap: var(--sp-2); min-height: 48px; padding-right: var(--sp-2); border: 0; background: transparent; width: 100%; text-align: left; color: var(--on-surface); font: var(--body-l); }
      .d-tree .d-node .icon.cb { color: var(--on-surface-variant); }
      .d-tree .d-node .icon.cb.on { color: var(--primary); }
      .d-tree .d-node.root { font: var(--title-s); }
      .d-tree .d-node mark { background: var(--tertiary-container); color: var(--on-tertiary-container); border-radius: 3px; }
      .d-cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
      .d-cal span { font: var(--label-m); color: var(--on-surface-variant); padding: 6px 0; }
      .d-cal button { height: 40px; border: 0; border-radius: 50%; background: transparent; font: var(--body-m); color: var(--on-surface); }
      .d-cal button.on { background: var(--primary); color: var(--on-primary); }
      .d-cal button.today { border: 1px solid var(--primary); color: var(--primary); }
      .d-cal button[disabled] { color: var(--outline); }
      .d-ok { background: var(--success-container) !important; color: var(--on-success-container) !important; }
      .d-steps { display: flex; flex-direction: column; gap: var(--sp-3); }
    </style>`);
  }

  const L = window.STATE_LABELS;
  Object.entries({
    campoVazio: "Busca vazia", semDinamica: "Sem dinâmica de fita", invalido: "Campos inválidos", erroModelo: "Erro no modelo",
    erroImpressora: "Erro na impressora", erroPreparar: "Erro ao preparar", erroSalvar: "Erro ao salvar", limiteFotos: "Duas fotos (limite)",
    valido: "Formulário válido", seletorData: "Escolhendo data", erroEnvio: "Erro ao enviar", aprovado: "Aprovada", reprovado: "Reprovada",
    semComentario: "Sem comentário", salvo: "Salvo", sucesso: "Concluído", alterado: "Alteração pendente", limites: "Limites 0 e 99",
    semParametroMotor: "Sem parâmetro do motor", salvando: "Salvando", fundo: "Aba Fundo", selecionado: "Formato escolhido",
    fundoSelecionado: "Fundo escolhido", erroFormato: "Formato inexistente", erroFundo: "Fundo inexistente", nenhumFiltro: "Nenhum filtro",
    buscaFiltro: "Buscando na árvore", semAbas: "Sem permissão de cartaz", mensagemCustomizada: "Texto do botão personalizado",
    precoNaoEncontrado: "Preço atual indisponível", fotoRemota: "Foto do servidor", estadosDeCampo: "Estados de campo",
    formatoUnico: "Só um formato", temaUnico: "Só um tema", comFotos: "Com fotos", imprimindo: "Imprimindo", enviando: "Enviando",
    teclado: "Teclado aberto", semGtin: "Produto sem GTIN", edicaoCartazExistente: "Editando cartaz salvo", carregandoCampos: "Carregando campos",
    modoAuditoria: "Aberta pela auditoria", memoriaPerdida: "App reaberto (rascunho)", dialogErroModelo: "Erro na geração",
  }).forEach(([k, v]) => { L[k] = L[k] || v; });

  /* ---------- Peças compartilhadas ---------- */
  const fld = (o) => `<div class="field ${o.error ? "error" : ""}" ${o.disabled ? `style="opacity:.6"` : ""}><div class="box" ${o.area ? `style="height:auto;min-height:96px;align-items:flex-start;padding-top:12px"` : ""}>${o.prefix ? `<span class="muted">${o.prefix}</span>` : ""}${o.area ? `<textarea rows="3" style="flex:1;border:0;outline:0;background:transparent;font:var(--body-l);color:var(--on-surface);resize:none" placeholder="${o.placeholder || ""}">${o.value || ""}</textarea>` : `<input value="${o.value || ""}" placeholder="${o.placeholder || ""}" inputmode="${o.mode || "text"}" ${o.disabled ? "disabled" : ""}>`}${o.icon ? ic(o.icon) : ""}</div><label class="floating">${o.label}</label>${o.error || o.support ? `<div class="support">${o.error || o.support}</div>` : ""}</div>`;
  const notice = (tone, icon, t1, t2, act) => `<div class="notice ${tone}">${ic(icon)}<div class="txt"><div class="t1">${t1}</div>${t2 ? `<div class="t2">${t2}</div>` : ""}${act ? `<div class="act">${act}</div>` : ""}</div></div>`;
  const snackbar = (txt, act) => `<div class="snackbar" role="status"><span class="grow">${txt}</span>${act ? `<button>${act}</button>` : ""}</div>`;
  const dialog = (inner) => `<div class="overlay center"><div class="dialog" role="dialog">${inner}</div></div>`;
  const onMain = (html, extra) => html.replace(/<\/main>(?![\s\S]*<\/main>)/, `${extra}</main>`);
  const success = (o) => `<div class="state fill"><div class="art d-ok">${ic(o.icon || "check_circle")}</div><div class="h">${o.title}</div><div class="p">${o.text}</div><div class="acts">${o.acts}</div></div>`;
  const PHOTO_BG = ["linear-gradient(160deg,#7b5e45,#d9b98f 55%,#5a4632)", "linear-gradient(200deg,#2f5d50,#9fc9a9 60%,#1f3b33)", "linear-gradient(170deg,#6d6f8c,#c8c9de 55%,#44465e)"];
  const photo = (i, o = {}) => `<${o.go ? "button" : "div"} class="d-photo" style="background:${PHOTO_BG[i % 3]}" ${o.go ? `data-go="${o.go}" aria-label="Ver foto ${i + 1} em tela cheia"` : ""}>${ic(o.broken ? "broken_image" : "photo_camera")}${o.cap ? `<span class="d-cap">${o.cap}</span>` : ""}${o.remove ? `<span class="d-x" role="button" aria-label="Remover foto ${i + 1}" data-toast="Foto removida">${ic("close")}</span>` : ""}</${o.go ? "button" : "div"}>`;
  const scanner = (ctx, go, hint) => ctx.state === "semPermissao"
    ? notice("", "no_photography", "Permita o uso da câmera", "Para ler o código de barras. Você também pode digitar o código ou o nome abaixo.", `<button class="btn filled">Permitir</button>`)
    : `<div class="scanner" data-go="${go}" style="cursor:pointer;max-height:220px;width:100%"><div class="frame"></div><div class="laser"></div>
        <div class="tools"><button class="icon-btn" aria-label="Zoom 1x" style="font:var(--label-l)">1x</button><button class="icon-btn" aria-label="Trocar câmera">${ic("cameraswitch")}</button><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button></div>
        <div class="hint">${hint || "Aponte para o código de barras · toque para simular"}</div></div>`;
  const prodCard = (p, o = {}) => `<div class="card outlined row" style="padding:12px"><span class="tile sm neutral">${ic("inventory_2")}</span><div class="grow"><div class="t-title-s">${p.name}</div><div class="t-body-s muted">Cód. ${p.code} · ${p.gtin ? `GTIN ${p.gtin}` : "Sem GTIN"}</div></div>${o.change ? `<button class="btn text" data-go="${o.change}">Trocar</button>` : ""}</div>`;
  const stepper = (steps, cur) => { const idx = steps.findIndex(([id]) => id === cur); return `<ol class="stepper">${steps.map(([id, t], i) => `<li class="${i < idx ? "done" : i === idx ? "on" : ""}"><button data-go="${id}"><span class="n">${i < idx ? ic("check", "s18") : i + 1}</span><span class="t">${t}</span></button></li>`).join("")}</ol>`; };
  const DRAFT = "Rascunho salvo a cada etapa: se o app fechar ou o processo morrer, o fluxo volta na mesma etapa com o que já foi preenchido.";

  /* =====================================================================
   * FACING — frentes por formato de cada produto na loja
   * ===================================================================== */
  const FP = { name: "CAFÉ PILÃO TRADICIONAL 500G", code: "40213", gtin: "7896089011983" };
  const FACING_ROWS = [
    { label: "Etiqueta de gôndola", code: "ETQ-GON", q: 3, was: 3 },
    { label: "Etiqueta de pendurar", code: "ETQ-PEN", q: 0, was: 0 },
    { label: "Faixa de gôndola", code: "FITA-1000", q: 2, was: 2 },
    { label: "Cartaz A6 Vertical", code: "A6V", q: 1, was: 1 },
    { label: "Cartaz A4 Vertical", code: "A4V", q: 0, was: 0 },
    { label: "Wobbler", code: "WOB", q: 0, was: 0 },
  ];

  add({
    id: "facing", group: "Facing", title: "Facing",
    states: ["conteudo", "buscando", "toastCampoVazio", "toastErro", "produtoEncontrado", "semPermissao", "offline", "salvo"],
    cls: "Substitui FacingFragment (v2 atual) e ReadEanFacingMLKit (leitor do v1)",
    render: (c0) => {
      const ctx = norm(c0, { toastCampoVazio: "campoVazio", toastErro: "erro", leitorCodigo: "conteudo", zoomSelecionado: "conteudo", buscaManual: "conteudo" });
      if (ctx.state === "produtoEncontrado") return R("facingConfig").render(as(ctx, "conteudo"));
      const st = ctx.state;
      const q = st === "campoVazio" ? "" : st === "erro" ? "7890000000000" : st === "salvo" ? "" : "7896089011983";
      const search = `<div class="field ${st === "campoVazio" || st === "erro" ? "error" : ""}"><div class="search" style="${st === "campoVazio" || st === "erro" ? "outline:2px solid var(--error)" : ""}">${ic("search")}<input value="${q}" placeholder="Código interno ou GTIN" inputmode="numeric">${st === "buscando" ? `<span class="spinner" style="width:20px;height:20px;border-width:3px;margin-right:12px"></span>` : `<button class="icon-btn" data-go="facingConfig" aria-label="Buscar">${ic("arrow_forward")}</button>`}</div>
        ${st === "campoVazio" ? `<div class="support" style="color:var(--error)">Digite o código ou o GTIN antes de buscar.</div>` : st === "erro" ? `<div class="support" style="color:var(--error)">Produto não encontrado nesta loja. Confira o código e tente de novo.</div>` : st === "buscando" ? `<div class="support">Buscando produto…</div>` : ""}</div>`;
      const body = `<div class="content"><div class="panes"><div class="col">
          ${scanner(ctx, "facingConfig")}
          ${search}
          ${st === "salvo" ? notice("ok", "check_circle", "Facing salvo", `${FP.name} · 3 formatos atualizados. Leia o próximo produto.`) : ""}</div>
        <div class="pane-detail"><div class="card filled col"><div class="t-title-m">Como funciona</div>
          <div class="row"><span class="tile sm">${ic("barcode_scanner")}</span><div class="t-body-s">Leia o código do produto na gôndola ou digite o código.</div></div>
          <div class="row"><span class="tile sm">${ic("view_week")}</span><div class="t-body-s">Ajuste quantas frentes de cada formato o produto tem nesta loja.</div></div>
          <div class="row"><span class="tile sm">${ic("save")}</span><div class="t-body-s">Salve e já leia o próximo.</div></div></div></div></div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Facing", subtitle: ctx.store, back: "mais" }),
        body: st === "offline" ? offlineState({ text: "O facing é consultado e salvo direto no servidor. Assim que a conexão voltar, a leitura funciona de novo." }) : body,
        cached: false,
        overlay: st === "salvo" ? snackbar("Alteração salva") : "",
      });
    },
    notes: ["Leitor e busca na mesma tela (no v1 eram FacingFragment + ReadEanFacingMLKit, com o botão CONCLUIR que só fechava o leitor).", "Busca vazia e produto não encontrado aparecem no campo, não em toast.", "A busca por texto numérico continua sendo por código/GTIN, como no v1.", "Depois de salvar, volta para cá pronto para o próximo produto (substitui FacingConfirmationActivity e o botão LER OUTRO CÓDIGO)."],
  });
  alias("leitorFacing", "Facing", "Leitor de código (facing)", "facing", "Substitui ReadEanFacingMLKit", { conteudo: "conteudo", zoomSelecionado: "conteudo", buscaManual: "conteudo", buscando: "buscando", produtoEncontrado: "produtoEncontrado", toastErro: "erro", semPermissao: "semPermissao" }, "O leitor virou o bloco de câmera da tela de facing, com busca por código logo abaixo.");
  alias("facingConfirmacao", "Facing", "Alteração salva (facing)", "facing", "Substitui FacingConfirmationActivity", { conteudo: "salvo" }, "A tela de confirmação vira aviso + snackbar na própria tela de leitura: um toque a menos por produto.");

  add({
    id: "facingConfig", group: "Facing", title: "Configurar facing",
    states: ["conteudo", "carregando", "semParametroMotor", "limiteMinimo", "limiteMaximo", "salvarHabilitado", "tecladoAberto", "salvando", "toastErro", "salvo", "offline"],
    cls: "Substitui FacingConfigActivity (item_facing_cfg)",
    render: (c0) => {
      const ctx = norm(c0, { listaCarregada: "conteudo", filtradoPorParametroMotor: "conteudo", limiteMinimo: "limites", limiteMaximo: "limites", salvarHabilitado: "alterado", toastErro: "erro", tecladoAberto: "alterado" });
      if (ctx.state === "salvo") return R("facing").render(as(ctx, "salvo"));
      const st = ctx.state;
      const changed = ["alterado", "salvando", "erro"].includes(st);
      let rows = FACING_ROWS.map((r) => ({ ...r }));
      if (changed) { rows[0].q = 4; rows[3].q = 2; rows[4].q = 1; }
      if (st === "limites") { rows[0].q = 99; }
      if (st !== "semParametroMotor") rows = rows.filter((r) => r.code !== "WOB");
      const pending = rows.filter((r) => r.q !== r.was).length;
      const row = (r) => `<div class="d-row ${r.q !== r.was ? "changed" : ""}"><div class="grow"><div class="t-title-s">${r.label}</div><div class="t-body-s muted">${r.code}${r.q !== r.was ? ` · antes ${r.was}` : ""}</div></div>
        <span class="qty"><button class="icon-btn" aria-label="Diminuir" ${r.q <= 0 ? "disabled" : ""}>${ic("remove")}</button><b>${r.q}</b><button class="icon-btn" aria-label="Aumentar" ${r.q >= 99 ? "disabled" : ""}>${ic("add")}</button></span></div>`;
      const side = `<div class="col d-side">${prodCard(FP, { change: "facing" })}
          <div class="row t-body-s muted">${ic("storefront", "s18")}Loja ${ctx.store}</div>
          ${st === "semParametroMotor" ? notice("info", "info", "Mostrando todos os formatos do produto", "O parâmetro CONFIGURACAOMOTORINTEGRACAO não está configurado (ou é inválido) para esta loja.")
            : notice("info", "filter_alt", "Só formatos configurados no motor", "A lista segue os departamentos, grupos e modelos do parâmetro de integração.")}
          ${st === "erro" ? notice("error", "error", "Não foi possível salvar", "O servidor não respondeu. Suas alterações continuam aqui; tente de novo.") : ""}</div>`;
      const body = `<div class="content"><div class="d-split">${side}
          <div class="col">${sectionHead("Frentes por formato", "De 0 a 99 em cada formato")}<div class="card outlined" style="padding:0">${rows.map(row).join("")}</div></div></div></div>
        <div class="bottom-actions">${pending ? `<span class="hint hide-compact" style="align-self:center">${pending} alteração(ões)</span><button class="btn outlined">Desfazer</button>` : ""}
          <button class="btn filled" ${pending && st !== "salvando" ? `data-go="facingConfirmacao"` : "disabled"}>${st === "salvando" ? `<span class="spinner" style="width:18px;height:18px;border-width:2px"></span>Salvando` : `${ic("save")}Salvar`}</button></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Configurar facing", subtitle: FP.name, back: "facing" }),
        body: byState(st === "erro" ? as(ctx, "conteudo") : ctx, body, { loading: "list" }), cached: false,
      });
    },
    notes: ["Mesmas regras do v1: quantidade de 0 a 99 (botões − e + desabilitam nos limites), Salvar só habilita quando alguma quantidade muda, lista filtrada pelo parâmetro CONFIGURACAOMOTORINTEGRACAO quando ele existe.", "Formatos alterados ficam destacados com o valor anterior, e há Desfazer.", "Erro ao salvar aparece na tela e mantém as alterações (no v1 era toast).", "Lista e produto lado a lado em tablet; o rodapé da loja deixa de sumir com o teclado porque vira linha fixa no topo."],
  });

  /* =====================================================================
   * FITAS — fitas de gôndola (dinâmica do tipo FITA)
   * ===================================================================== */
  const FITA_THEMES = [{ id: "amarela", name: "Amarela", bg: "#FFD400", fg: "#B00010", tag: "#B00010", tagFg: "#fff" }, { id: "vermelha", name: "Vermelha", bg: "#C8102E", fg: "#fff", tag: "#FFD400", tagFg: "#B00010" }, { id: "verde", name: "Hortifruti", bg: "#E9F6D6", fg: "#2E6B12", tag: "#E65100", tagFg: "#fff" }];
  const FITA_FORMATS = [{ name: "Fita 1000 x 30mm", size: "Gôndola 1 m" }, { name: "Fita 1250 x 30mm", size: "Gôndola 1,25 m" }];
  const FITA_FIELDS = [
    { kind: "text", label: "Mensagem", value: "Leve 3 pague 2 em toda a linha" },
    { kind: "money", label: "Preço", value: "9,90" },
    { kind: "list", label: "Destaque", value: "OFERTA", options: ["OFERTA", "NOVIDADE", "SÓ HOJE"] },
    { kind: "date", label: "Válida até", value: "28/12/2026" },
  ];
  const FITA_PRINTERS = [["Zebra ZT230 · Depósito", "Rede · 192.168.0.51 · pronta"], ["Honeywell PM43 · Mercearia", "Rede · 192.168.0.52 · pronta"]];
  const ribbon = (o = {}) => { const t = FITA_THEMES.find((x) => x.id === (o.theme || "amarela")); return `<div class="d-ribbon" style="background:${t.bg};color:${t.fg}"><span class="d-rtag" style="background:${t.tag};color:${t.tagFg}">${o.tag || "OFERTA"}</span><span class="d-rtxt">${o.text || FITA_FIELDS[0].value}</span><span class="d-rprice"><small>R$</small>${o.price || "9,90"}</span></div>`; };
  const FSTEPS = [["fitaConfig", "Configurar"], ["fitaVisualizar", "Revisar e imprimir"]];

  add({
    id: "fitas", group: "Fitas", title: "Fitas",
    states: ["conteudo", "carregandoDinamicas", "erroDinamicas", "semDinamicaFita", "novaFita", "offline"],
    cls: "Substitui FitasHomeFragment (v2 atual) e a home de fitas do v1",
    render: (c0) => {
      const ctx = norm(c0, { carregandoDinamicas: "carregando", erroDinamicas: "erro", semDinamicaFita: "semDinamica" });
      if (ctx.state === "novaFita") return R("fitaConfig").render(as(ctx, "conteudo"));
      const body = `<div class="content pad-fab"><div class="panes"><div class="col">
          <div class="card filled col"><div class="t-title-l">Fitas personalizadas</div><div class="t-body-m muted">Crie fitas de gôndola com mensagem, preço, formato e tema da sua loja e imprima na hora.</div>
            <div style="container-type:inline-size">${ribbon({})}</div>
            <button class="btn filled" data-go="fitaConfig" style="align-self:flex-start">${ic("add")}Nova fita</button></div>
          ${sectionHead("Modelo disponível", "Dinâmica do tipo fita da premissa")}
          ${listItem({ tile: "straighten", tone: "tertiary", t1: "FITA OFERTA", t2: `${FITA_FIELDS.length} campos · ${FITA_FORMATS.length} formatos · ${FITA_THEMES.length} temas`, go: "fitaConfig" })}</div>
        <div class="pane-detail"><div class="card outlined col"><div class="t-title-m">Como funciona</div>
          <div class="row"><span class="tile sm">${ic("edit_note")}</span><div class="t-body-s">Preencha os campos e escolha formato e tema.</div></div>
          <div class="row"><span class="tile sm">${ic("print")}</span><div class="t-body-s">Revise a prévia e escolha a impressora do formato.</div></div></div></div></div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Fitas", subtitle: ctx.store, back: "mais", printer: true }),
        fab: ctx.state === "conteudo" || ctx.state === "offline" ? { label: "Nova fita", icon: "add", go: "fitaConfig" } : null,
        body: ctx.state === "semDinamica" ? emptyState({ icon: "straighten", title: "Nenhuma dinâmica do tipo fita", text: "Esta loja ainda não tem um modelo de fita cadastrado. Peça ao administrador para cadastrar uma dinâmica do tipo FITA na premissa." })
          : byState(ctx, body, { loading: "cards", offlineCached: true, error: { icon: "cloud_alert", title: "Não foi possível baixar as dinâmicas", text: "Sem elas não dá para montar a fita. Confira a conexão e tente de novo." } }),
      });
    },
    notes: ["Sem dinâmica do tipo FITA, a tela explica o motivo em vez de um toast; falha no download vira estado de erro com Tentar de novo.", "O modelo disponível aparece na tela (antes só se descobria ao tocar no +)."],
  });

  add({
    id: "fitaConfig", group: "Fitas", title: "Fita · 1 Configurar",
    states: ["conteudo", "carregandoCampos", "formatoUnico", "temaUnico", "proximoDesabilitado", "estadosDeCampo", "tecladoAberto", "dialogErroModelo", "semDinamicaFita", "sucesso", "offline"],
    cls: "Substitui FitasMainActivity (abas) + FitasConfigFragment (aba CONFIGURAR)",
    render: (c0) => {
      const ctx = norm(c0, { carregandoCampos: "carregando", proximoDesabilitado: "invalido", tecladoAberto: "teclado", dialogErroModelo: "erroModelo", semDinamicaFita: "semDinamica" });
      if (ctx.state === "sucesso") return R("fitaSucesso").render(as(ctx, "conteudo"));
      if (ctx.state === "semDinamica") return R("fitas").render(as(ctx, "semDinamica"));
      const st = ctx.state, bad = st === "invalido", locked = st === "estadosDeCampo";
      const f = (x) => {
        if (x.kind === "list") return `<div class="col" style="gap:6px"><div class="t-label muted">${x.label}</div><div class="chips">${x.options.map((o) => `<button class="chip ${o === x.value ? "on" : ""}" ${locked ? "disabled" : ""}>${o}</button>`).join("")}</div></div>`;
        if (bad && x.label === "Preço") return fld({ label: "Preço *", prefix: "R$", value: "", mode: "decimal", error: "Campo obrigatório" });
        if (bad && x.label === "Válida até") return fld({ label: "Válida até", value: "31/02/2026", icon: "calendar_month", error: "Campo inválido! Use uma data válida." });
        if (locked && x.label === "Mensagem") return fld({ label: "Mensagem", value: x.value, disabled: true, icon: "lock", support: "Definido pela central (sem permissão para alterar campos da dinâmica)" });
        if (locked && x.label === "Preço") return fld({ label: "Preço *", prefix: "R$", value: "", mode: "decimal", support: "Campo obrigatório · pode preencher porque está vazio" });
        return fld({ label: x.label + (x.label === "Preço" ? " *" : ""), value: x.value, prefix: x.kind === "money" ? "R$" : "", mode: x.kind === "money" ? "decimal" : "text", icon: x.kind === "date" ? "calendar_month" : "" });
      };
      const fmt = st === "formatoUnico"
        ? `<div class="row card outlined" style="padding:12px 16px">${ic("straighten")}<div class="grow"><div class="t-title-s">${FITA_FORMATS[0].name}</div><div class="t-body-s muted">Único formato disponível · aplicado automaticamente</div></div></div>`
        : `<div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${FITA_FORMATS.map((x, i) => `<button class="choice ${i === 0 && !bad ? "on" : ""}"><span class="radio"></span><span class="grow"><span class="t-title-s">${x.name}</span><span class="t-body-s muted" style="display:block">${x.size}</span></span></button>`).join("")}</div>`;
      const thm = st === "temaUnico"
        ? `<div class="row card outlined" style="padding:12px 16px"><span class="tile sm" style="background:${FITA_THEMES[0].bg}"></span><div class="grow"><div class="t-title-s">${FITA_THEMES[0].name}</div><div class="t-body-s muted">Único tema disponível · aplicado automaticamente</div></div></div>`
        : `<div class="grid-auto fmt" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">${FITA_THEMES.map((t, i) => `<button class="choice tile-choice ${i === 0 ? "on" : ""}"><span class="paper" style="aspect-ratio:6/1;width:72px;background:${t.bg};border-color:${t.tag}"></span><span class="t-title-s">${t.name}</span></button>`).join("")}</div>`;
      const preview = `<div class="card filled col" style="gap:8px"><div class="t-label muted">Prévia ao vivo</div><div style="container-type:inline-size">${ribbon(bad ? { price: "—" } : {})}</div><div class="t-body-s muted">${FITA_FORMATS[0].name} · tema Amarela</div></div>`;
      const form = `${st === "erroModelo" ? notice("error", "error", "Erro na geração da fita", "O modelo desta dinâmica não pôde ser montado (formato padrão não encontrado). Avise o administrador; os campos preenchidos ficam salvos.", `<button class="btn tonal">Tentar de novo</button>`) : ""}
        ${bad ? notice("error", "error", "Corrija 2 campos para continuar", "") : ""}
        <div class="hide-wide">${preview}</div>
        ${sectionHead("Campos", "Dinâmica FITA OFERTA · * obrigatório")}<div class="col" style="gap:16px">${FITA_FIELDS.map(f).join("")}</div>
        ${st === "formatoUnico" ? sectionHead("Formato") : sectionHead("Escolha o formato")}${fmt}
        ${st === "temaUnico" ? sectionHead("Tema") : sectionHead("Escolha o tema")}${thm}`;
      const body = `${st === "teclado" ? "" : stepper(FSTEPS, "fitaConfig")}<div class="content"><div class="panes"><div class="col">${form}</div><div class="pane-detail">${preview}</div></div></div>
        <div class="bottom-actions"><button class="btn filled" ${bad || st === "erroModelo" ? "disabled" : `data-go="fitaVisualizar"`}>Continuar</button></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Nova fita", subtitle: "Etapa 1 de 2 · Configurar", back: "fitas", printer: true }),
        body: st === "carregando" ? `${stepper(FSTEPS, "fitaConfig")}<div class="progress-linear"></div>${skeleton("cards")}` : byState(ctx, body, { offlineCached: true }),
      });
    },
    notes: ["Campos inflados pela dinâmica FITA com os mesmos tipos e regras dos cartazes (Texto, Monetário, Data, Lista, Decimal, Percentual, Condição de pagamento; permissões AC-CTZ-ETQ-ALTERAR-CAMPOS-DINAMICA[-VAZIOS], somente leitura, obrigatório, \"Campo inválido!\").", "Com um só formato ou um só tema, o grupo de escolha some e o item é aplicado sozinho, como no v1 — mas a tela mostra o que foi aplicado.", "Continuar desabilitado enquanto houver campo inválido ou faltar formato/tema; o motivo aparece no próprio campo.", "Prévia ao vivo ao lado em tablet e no topo do formulário no celular (no v1 só na aba VISUALIZAR).", "Erro de geração do modelo aparece como aviso na tela, não como diálogo \"Oops!\".", DRAFT],
  });
  alias("fitaNova", "Fitas", "Nova fita", "fitaConfig", "Substitui FitasMainActivity (abas CONFIGURAR/VISUALIZAR)", { conteudo: "conteudo", tecladoAberto: "teclado", carregandoCampos: "carregando", semDinamicaFita: "semDinamica", dialogErroModelo: "erroModelo", sucesso: "sucesso" }, "As abas viram etapas (Configurar → Revisar e imprimir).");
  alias("fitaDinamica", "Fitas", "Fita · Dinâmica", "fitaConfig", "Substitui ProductDescriptionFragment de fitas (@Deprecated, nunca instanciado)", { conteudo: "conteudo" }, "Tela morta no v1: a fita usa a única dinâmica do tipo FITA, mostrada no cabeçalho dos campos.");

  add({
    id: "fitaVisualizar", group: "Fitas", title: "Fita · 2 Revisar e imprimir",
    states: ["conteudo", "carregandoPreview", "imprimirDesabilitado", "imprimindo", "dialogErroImpressora", "erroPrepararFita", "dialogErroSalvar", "sucesso", "semImpressora", "offline"],
    cls: "Substitui FitaPreviewFragment (aba VISUALIZAR, WebView) e PrinterSelectorDialog",
    render: (c0) => {
      const ctx = norm(c0, { carregandoPreview: "carregando", imprimirDesabilitado: "invalido", dialogSelecaoImpressora: "conteudo", dialogErroImpressora: "erroImpressora", erroPrepararFita: "erroPreparar", dialogErroSalvar: "erroSalvar" });
      if (ctx.state === "sucesso") return R("fitaSucesso").render(as(ctx, "conteudo"));
      const st = ctx.state, noP = st === "semImpressora", off = st === "offline";
      const canPrint = !noP && !off && st !== "invalido" && st !== "imprimindo";
      const prev = st === "carregando"
        ? `<div class="card filled col" style="align-items:center;gap:12px;padding:32px"><span class="spinner"></span><div class="t-body-s muted">Gerando a prévia da fita…</div></div>`
        : `<div class="card filled col" style="gap:8px"><div class="t-label muted">Prévia</div><div style="container-type:inline-size">${ribbon({})}</div><div class="t-body-s muted">${FITA_FORMATS[0].name} · tema Amarela</div></div>`;
      const err = {
        invalido: notice("error", "error", "Há campos para corrigir", "Volte para Configurar: o campo Preço é obrigatório.", `<button class="btn tonal" data-go="fitaConfig">Corrigir campos</button>`),
        erroImpressora: notice("error", "print_disabled", "Impressora sem papel ou etiquetas", "Coloque papel na Zebra ZT230 · Depósito e toque em Imprimir de novo, ou escolha outra impressora.", `<button class="btn tonal">Tentar de novo</button>`),
        erroPreparar: notice("error", "error", "Erro ao preparar a fita", "Revise os dados e tente de novo. Se continuar, a central pode estar fora do ar.", `<button class="btn tonal">Tentar de novo</button>`),
        erroSalvar: notice("error", "error", "Erro ao salvar a fita", "A fita não foi registrada no servidor, então ainda não foi impressa. Tente de novo.", `<button class="btn tonal">Tentar de novo</button>`),
        offline: notice("info", "cloud_off", "Precisa de internet para imprimir", "A fita é gerada no servidor antes de ir para a impressora. Seus campos ficam salvos."),
      }[st] || "";
      const printers = noP
        ? notice("", "print_disabled", "Nenhuma impressora cadastrada para este formato", "As fitas saem por impressoras de rede ligadas ao formato. Conecte uma ou peça ao administrador.", `<button class="btn filled" data-go="impressoras">Conectar impressora</button>`)
        : `<div class="col" role="radiogroup">${FITA_PRINTERS.map(([n, d], i) => `<button class="choice ${i === 0 ? "on" : ""}"><span class="radio"></span><span class="grow"><span class="t-title-s">${n}</span><span class="t-body-s muted" style="display:block">${i === 0 && st === "erroImpressora" ? "Sem papel ou etiquetas" : d}</span></span></button>`).join("")}</div>`;
      const body = `${stepper(FSTEPS, "fitaVisualizar")}${st === "imprimindo" ? `<div class="progress-linear"></div>` : ""}<div class="content"><div class="panes"><div class="col">
          <div class="hide-wide">${prev}</div>${err}
          ${sectionHead("Resumo")}<div class="card outlined"><div class="d-kv">${FITA_FIELDS.map((x) => `<div><small>${x.label}</small><span>${x.kind === "money" ? "R$ " : ""}${st === "invalido" && x.kind === "money" ? "—" : x.value}</span></div>`).join("")}</div></div>
          ${sectionHead("Impressora de saída", "Impressoras do formato")}${printers}
          ${st === "imprimindo" ? `<div class="t-body-s muted row">${ic("sync", "s18")}Conferindo a impressora, gerando a fita e enviando…</div>` : ""}</div>
        <div class="pane-detail">${prev}</div></div></div>
        <div class="bottom-actions"><button class="btn outlined" data-go="fitaConfig">Voltar</button>
          ${noP ? `<button class="btn filled" data-go="impressoras">${ic("print_disabled")}Conectar impressora</button>` : `<button class="btn filled" ${canPrint ? `data-go="fitaSucesso"` : "disabled"}>${st === "imprimindo" ? `<span class="spinner" style="width:18px;height:18px;border-width:2px"></span>Imprimindo` : `${ic("print")}Imprimir`}</button>`}</div>`;
      return scaffold({ ...ctx, printer: noP ? "off" : ctx.printer }, {
        top: topBar({ ...ctx, printer: noP ? "off" : ctx.printer }, { title: "Nova fita", subtitle: "Etapa 2 de 2 · Revisar e imprimir", back: "fitaConfig", printer: true }),
        body,
      });
    },
    notes: ["A escolha da impressora sai do diálogo e fica na tela, já marcada com a última usada; Imprimir envia direto.", "Erros da impressora (não encontrada na rede, sem papel ou etiquetas, ribbon não encontrado, impressão pausada, cabeçote levantado, não pronta) aparecem no aviso da tela com Tentar de novo, e o status aparece no item da impressora.", "Imprimir continua desabilitado com campo inválido ou sem impressora; sem impressora, o botão vira Conectar impressora.", "Quantidade segue fora, como no v1 (bloco oculto no layout)."],
  });

  add({
    id: "fitaSucesso", group: "Fitas", title: "Fita enviada para impressão",
    states: ["conteudo", "mensagemCustomizada"], cls: "Substitui FitasSuccessActivity",
    render: (c0) => {
      const ctx = norm(c0, { voltar: "conteudo" });
      const custom = ctx.state === "mensagemCustomizada";
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Nova fita", subtitle: "Concluído", back: "fitas", printer: true }),
        body: success({ icon: "print", title: "Fita enviada para impressão", text: `1 fita · ${FITA_FORMATS[0].name} · Zebra ZT230 · Depósito`, acts: `<button class="btn tonal" data-go="fitaConfig">${ic("add")}Nova fita</button><button class="btn filled" data-go="${custom ? "atividades" : "fitas"}">${custom ? "Voltar para a atividade" : "Finalizar"}</button>` }),
      });
    },
    notes: ["\"Nova fita\" repete o fluxo com os mesmos formato e tema; \"Finalizar\" volta para Fitas (o voltar do sistema faz o mesmo, como no v1).", "Quando quem abriu o fluxo manda um texto próprio (extra_success_message), ele substitui o rótulo do botão principal."],
  });

  /* =====================================================================
   * REBAIXA — solicitação de rebaixa de preço com fotos
   * ===================================================================== */
  const RP = { name: "IOGURTE NATURAL NESTLÉ 170G", code: "118204", gtin: "7891000065440", price: "4,99" };
  const REBAIXAS = [
    { name: "IOGURTE NATURAL NESTLÉ 170G", gtin: "7891000065440", code: "118204", date: "19/12/2026", st: "pend" },
    { name: "PÃO DE FORMA PULLMAN 480G", gtin: "7896002300810", code: "77310", date: "18/12/2026", st: "pend" },
    { name: "QUEIJO MUSSARELA TIROLEZ KG", gtin: "2000123000004", code: "50921", date: "Aprovada 17/12/2026", st: "apr" },
    { name: "SUCO DEL VALLE UVA 1L", gtin: "7894900530018", code: "63387", date: "Aprovada 15/12/2026", st: "apr" },
    { name: "PRESUNTO SADIA FATIADO 200G", gtin: "7893000394117", code: "41102", date: "Reprovada 14/12/2026", st: "rep" },
  ];
  const RST = { pend: ["info", "schedule", "Pendente"], apr: ["ok", "check_circle", "Aprovada"], rep: ["err", "cancel", "Reprovada"] };
  const RGROUPS = [["pend", "Pendentes de aprovação"], ["apr", "Aprovadas"], ["rep", "Reprovadas"]];
  const RSTEPS = [["rebaixaBusca", "Produto"], ["rebaixaFotos", "Fotos"], ["rebaixaFormulario", "Dados"]];
  const status = (k) => { const [c, i, t] = RST[k]; return `<span class="status ${c}">${ic(i, "s18")}${t}</span>`; };

  function detail(ctx, kind) {
    const apr = kind === "aprovado", rep = kind === "reprovado", noc = kind === "semComentario";
    const p = apr ? REBAIXAS[2] : rep ? REBAIXAS[4] : REBAIXAS[0];
    const k = apr ? "apr" : rep ? "rep" : "pend";
    return `<div class="col">
      <div class="card outlined col"><div class="row" style="align-items:flex-start"><div class="grow"><div class="t-title-m">${p.name}</div><div class="t-body-s muted">Cód. ${p.code} · GTIN ${p.gtin}</div></div>${status(k)}</div></div>
      ${k === "pend" && !noc ? notice("info", "hourglass_top", "Aguardando avaliação", "Enviada em 19/12/2026 às 10:42 por Lucas Leandro. Você recebe o resultado aqui.") : ""}
      ${apr ? `<div class="card filled"><div class="d-kv"><div><small>Preço aprovado</small><span class="price">R$ 29,90</span></div><div><small>Vigência</small><span>17/12/2026 – 20/12/2026</span></div></div></div>` : ""}
      ${apr || rep || noc ? `${sectionHead("Comentário do avaliador")}<div class="card outlined t-body-m ${noc ? "muted" : ""}">${noc ? "Nenhum comentário" : apr ? "Aprovado para giro rápido no fim de semana." : "Estoque acabará antes do vencimento."}</div>` : ""}
      ${sectionHead("Solicitação")}
      <div class="card outlined"><div class="d-kv"><div><small>Motivo</small><span>${rep ? "Vencimento próximo" : "Lote vence em 5 dias, giro baixo"}</span></div><div><small>Validade do produto</small><span>24/12/2026</span></div><div><small>Itens em estoque</small><span>${rep ? 12 : 36}</span></div><div><small>Preço atual</small><span>R$ ${apr ? "39,90" : RP.price}</span></div></div></div>
      ${sectionHead("Fotos", "Toque para ver em tela cheia")}<div class="d-strip">${photo(0, { go: "rebaixaFoto" })}${photo(1, { go: "rebaixaFoto" })}</div></div>`;
  }

  add({
    id: "rebaixas", group: "Rebaixa", title: "Rebaixas",
    states: ["conteudo", "carregando", "vazio", "erroRede", "detalhe", "novaSolicitacao", "sucesso", "offline"],
    cls: "Substitui RequestDemoteFragment (v1 menu e v2 atual)",
    render: (c0) => {
      const ctx = norm(c0, { erroRede: "erro" });
      if (ctx.state === "detalhe") return R("rebaixaDetalhe").render(as(ctx, "conteudo"));
      if (ctx.state === "novaSolicitacao") return R("rebaixaBusca").render(as(ctx, "conteudo"));
      const list = RGROUPS.map(([k, t]) => { const it = REBAIXAS.filter((r) => r.st === k); return it.length ? `${sectionHead(t, `${it.length} ${it.length > 1 ? "solicitações" : "solicitação"}`)}<div class="list">${it.map((r, i) => listItem({ tile: "trending_down", tone: k === "rep" ? "error" : k === "apr" ? "secondary" : "tertiary", t1: r.name, t2: `GTIN ${r.gtin}`, t3: k === "pend" ? `Solicitada ${r.date}` : r.date, trail: status(k), go: "rebaixaDetalhe", selected: k === "pend" && i === 0 })).join("")}</div>` : ""; }).join("");
      const body = `<div class="content pad-fab">
        <div class="chips"><button class="chip on">Todas 5</button><button class="chip">Pendentes 2</button><button class="chip">Aprovadas 2</button><button class="chip">Reprovadas 1</button></div>
        <div class="panes"><div class="col">${list}</div><div class="pane-detail">${detail(ctx, "conteudo")}</div></div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Rebaixas", subtitle: ctx.store, back: "mais" }),
        fab: { label: "Nova solicitação", icon: "add", go: "rebaixaBusca", needsNet: true },
        body: byState(ctx, body, { loading: "list", offlineCached: true, empty: emptyState({ icon: "trending_down", title: "Nenhuma solicitação", text: "Encontrou produto perto do vencimento ou parado no estoque? Peça a rebaixa com fotos para o aprovador.", action: "Nova solicitação", go: "rebaixaBusca" }), error: { title: "Não foi possível carregar as solicitações", text: "Confira a conexão e tente de novo. Nada foi perdido." } }),
        overlay: ctx.state === "sucesso" ? snackbar("Solicitação enviada para aprovação", "Ver") : "",
      });
    },
    notes: ["Grupos por status (Pendentes de aprovação, Aprovadas, Reprovadas) só aparecem quando têm itens, como no v1, e ganham filtros em chips.", "Erro de rede vira estado de erro com Tentar de novo (no v1 aparecia \"Nenhuma atividade pendente\" e o carregando podia ficar preso).", "Lista e detalhe lado a lado em tablet.", "Sem internet: mostra a lista salva e desabilita Nova solicitação (o envio precisa do servidor)."],
  });
  alias("rebaixa", "Rebaixa", "Solicitação de Rebaixa", "rebaixas", "Substitui RequestDemoteFragment (entrada pelo menu do v1)", { conteudo: "conteudo", carregando: "carregando", vazio: "vazio", erroRede: "erro", detalhe: "detalhe", novaSolicitacao: "novaSolicitacao" }, "v1 e v2 atual tinham a mesma lista em duas entradas.");

  add({
    id: "rebaixaBusca", group: "Rebaixa", title: "Rebaixa · 1 Produto",
    states: ["conteudo", "buscando", "produtoEncontrado", "semResultado", "toastErro", "semPermissao", "offline"],
    cls: "Substitui SearchProductDemoteActivity e ReadEanProductDemoteMLKit",
    render: (c0) => {
      const ctx = norm(c0, { semResultado: "vazio", toastErro: "erro", leitorEan: "conteudo", zoomSelecionado: "conteudo", buscaManual: "conteudo" });
      if (ctx.state === "produtoEncontrado") return R("rebaixaFotos").render(as(ctx, "conteudo"));
      const st = ctx.state;
      const results = st === "buscando" ? `<div class="progress-linear"></div><div class="t-body-s muted">Buscando "iogurte natural"…</div>`
        : st === "vazio" ? emptyState({ icon: "search_off", title: "Nenhum produto encontrado", text: "Confira o código ou tente parte da descrição, por exemplo \"iogurte 170g\".", fill: false })
        : st === "erro" ? notice("error", "error", "Não foi possível buscar", "O servidor não respondeu. Tente de novo em instantes.", `<button class="btn tonal">Tentar de novo</button>`)
        : `<div class="t-body-s muted">3 resultados para "iogurte natural"</div><div class="list">${[[RP.name, RP.code, RP.gtin], ["IOGURTE NATURAL NESTLÉ 1,1KG", "118205", "7891000065457"], ["IOGURTE NATURAL BATAVO 170G", "90233", "7891097102035"]].map(([n, c, g]) => listItem({ tile: "inventory_2", tone: "neutral", t1: n, t2: `Cód. ${c} · GTIN ${g}`, go: "rebaixaFotos" })).join("")}</div>`;
      const body = `${stepper(RSTEPS, "rebaixaBusca")}<div class="content"><div class="panes"><div class="col">
          ${scanner(ctx, "rebaixaFotos")}
          <div class="search">${ic("search")}<input value="${st === "vazio" ? "7890000000000" : "iogurte natural"}" placeholder="Código, GTIN ou descrição">${ic("close")}</div>
          ${results}</div>
        <div class="pane-detail"><div class="card filled col"><div class="t-title-m">Pedir rebaixa</div>
          <div class="row"><span class="tile sm">${ic("barcode_scanner")}</span><div class="t-body-s">Leia o código ou busque o produto.</div></div>
          <div class="row"><span class="tile sm">${ic("photo_camera")}</span><div class="t-body-s">Tire 1 ou 2 fotos que mostrem a situação do produto.</div></div>
          <div class="row"><span class="tile sm">${ic("event")}</span><div class="t-body-s">Informe estoque e validade e envie para aprovação.</div></div></div></div></div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Nova solicitação", subtitle: "Etapa 1 de 3 · Produto", back: "rebaixas" }), body: st === "offline" ? offlineState({ text: "A busca de produto da rebaixa consulta o servidor. Assim que a conexão voltar, você continua daqui." }) : body, cached: false });
    },
    notes: ["Leitor e busca na mesma tela (SearchProductDemoteActivity + ReadEanProductDemoteMLKit).", "Texto numérico busca por código/GTIN; texto livre busca pela descrição, como no v1.", "Com vários resultados, a pessoa escolhe o produto (no v1 abria sempre o 1º da lista sem avisar); código exato lido pela câmera segue direto para as fotos.", "Nenhum resultado agora mostra mensagem (no v1 o toast estava comentado e nada acontecia)."],
  });
  alias("leitorRebaixa", "Rebaixa", "Leitor de código (rebaixa)", "rebaixaBusca", "Substitui ReadEanProductDemoteMLKit", { conteudo: "conteudo", zoomSelecionado: "conteudo", buscaManual: "conteudo", buscando: "buscando", produtoEncontrado: "produtoEncontrado", semResultado: "vazio", toastErro: "erro", semPermissao: "semPermissao" });

  add({
    id: "rebaixaFotos", group: "Rebaixa", title: "Rebaixa · 2 Fotos",
    states: ["conteudo", "comFotos", "limiteFotos", "fotoRemovida", "semPermissao", "offline"],
    cls: "Substitui DemoteActivity (confirmação do produto) e DemoteImagesSelectedActivity",
    render: (c0) => {
      const ctx = norm(c0, { fotoRemovida: "comFotos" });
      const st = ctx.state, n = st === "comFotos" ? 1 : st === "limiteFotos" ? 2 : 0;
      const grid = n ? `<div class="d-photos">${Array.from({ length: n }, (_, i) => photo(i, { go: "rebaixaFoto", remove: true, cap: `Foto ${i + 1}` })).join("")}
          ${n < 2 ? `<button class="d-add" data-toast="Câmera aberta">${ic("add_a_photo")}Tirar outra foto</button>` : ""}</div>` : "";
      const intro = !n ? `<div class="card filled col" style="align-items:center;text-align:center;gap:8px;padding:24px"><span class="tile">${ic("photo_camera")}</span><div class="t-title-m">Envie uma foto comprovando a situação do produto</div><div class="t-body-m muted">Verifique se o produto e a validade estão visíveis na foto. Até 2 fotos.</div></div>` : "";
      const body = `${stepper(RSTEPS, "rebaixaFotos")}<div class="content">${prodCard(RP, { change: "rebaixaBusca" })}
          ${sectionHead("Fotos do produto", `${n} de 2 · pelo menos 1`)}
          ${st === "semPermissao" ? notice("", "no_photography", "Permita o uso da câmera", "As fotos da rebaixa são tiradas na hora, pela câmera do aparelho.", `<button class="btn filled">Permitir</button>`) : ""}
          ${intro}${grid}
          ${n === 2 ? `<div class="t-body-s muted row">${ic("info", "s18")}Limite de 2 fotos. Remova uma para tirar outra.</div>` : ""}</div>
        <div class="bottom-actions">${n < 2 && !n ? `<button class="btn tonal" ${st === "semPermissao" ? "disabled" : `data-toast="Câmera aberta"`}>${ic("photo_camera")}Tirar foto</button>` : ""}<button class="btn filled" ${n ? `data-go="rebaixaFormulario"` : "disabled"}>Continuar</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Nova solicitação", subtitle: "Etapa 2 de 3 · Fotos", back: "rebaixaBusca" }), body });
    },
    notes: ["A confirmação do produto (DemoteActivity: código, GTIN, descrição e OK) vira o cartão do topo com Trocar: some uma tela inteira.", "Mesmas regras do v1: até 2 fotos (Tirar foto desabilita na 2ª), Continuar só com pelo menos 1, remover reabilita a câmera e, sem fotos, as instruções voltam.", "Só câmera, como no v1 (a foto comprova a situação na hora); não há galeria.", "Permissão de câmera pedida no contexto, com aviso na tela se negada.", "Toque na foto abre em tela cheia.", DRAFT],
  });
  alias("rebaixaProduto", "Rebaixa", "Solicitação de Rebaixa · produto", "rebaixaFotos", "Substitui DemoteActivity", { conteudo: "conteudo" }, "Os dados do produto (código, GTIN, descrição) ficam no cartão do topo da etapa de fotos.");

  add({
    id: "rebaixaFormulario", group: "Rebaixa", title: "Rebaixa · 3 Dados",
    states: ["conteudo", "precoNaoEncontrado", "formularioValido", "invalido", "seletorData", "enviando", "dialogErroSolicitacao", "dialogSucesso", "offline"],
    cls: "Substitui DemoteFormActivity",
    render: (c0) => {
      const ctx = norm(c0, { precoEncontrado: "conteudo", formularioValido: "valido", dialogErroSolicitacao: "erroEnvio" });
      if (ctx.state === "dialogSucesso") return R("rebaixas").render(as(ctx, "sucesso"));
      const st = ctx.state, filled = ["valido", "enviando", "erroEnvio", "offline", "precoNaoEncontrado"].includes(st);
      const ok = filled && st !== "offline";
      const body = `${stepper(RSTEPS, "rebaixaFormulario")}<div class="content"><div class="panes"><div class="col">${prodCard(RP)}
          ${st === "erroEnvio" ? notice("error", "error", "Não foi possível enviar", "Já existe uma solicitação pendente para este produto nesta loja.", `<button class="btn tonal" data-go="rebaixas">Ver solicitações</button>`) : ""}
          ${st === "offline" ? notice("info", "cloud_off", "Precisa de internet para enviar", "Os dados e as fotos ficam salvos aqui até a conexão voltar.") : ""}
          ${sectionHead("Fotos", "2 fotos · toque para ver")}<div class="d-strip">${photo(0, { go: "rebaixaFoto" })}${photo(1, { go: "rebaixaFoto" })}<button class="d-add" style="width:88px" data-go="rebaixaFotos">${ic("edit")}Alterar</button></div>
          ${sectionHead("Dados da solicitação")}
          <div class="col" style="gap:16px">
            ${fld({ label: "Quantidade em estoque *", value: st === "invalido" ? "0" : filled ? "36" : "36", mode: "numeric", error: st === "invalido" ? "Informe uma quantidade maior que zero." : "", support: "Itens deste produto na loja" })}
            ${fld({ label: "Validade do produto *", value: st === "invalido" || st === "conteudo" ? "" : "24/12/2026", placeholder: "dd/mm/aaaa", icon: "calendar_month", error: st === "invalido" ? "Informe a data de validade." : "" })}
            ${st === "precoNaoEncontrado" ? fld({ label: "Preço atual do produto *", prefix: "R$", value: "4,99", mode: "decimal", support: "Não encontramos o preço atual desta loja; informe o da etiqueta." })
              : `<div class="row card filled" style="padding:12px 16px">${ic("sell")}<div class="grow"><div class="t-body-s muted">Preço atual na loja</div><div class="t-title-s">R$ ${RP.price}</div></div></div>`}
            ${fld({ label: "Observação (opcional)", area: true, value: filled ? "Lote vence em 5 dias, giro baixo." : "", placeholder: "Escreva um comentário sobre a solicitação" })}</div></div>
        <div class="pane-detail"><div class="card filled col"><div class="t-title-m">O que o aprovador vê</div><div class="t-body-s muted">Produto, fotos, estoque, validade, preço atual e sua observação. Ele aprova com preço e vigência, ou reprova com comentário.</div></div></div></div></div>
        <div class="bottom-actions"><button class="btn outlined" data-go="rebaixaFotos">Voltar</button><button class="btn filled" ${ok && st !== "enviando" ? `data-go="rebaixas" data-toast="Solicitação enviada"` : "disabled"}>${st === "enviando" ? `<span class="spinner" style="width:18px;height:18px;border-width:2px"></span>Enviando fotos 1 de 2` : `${ic("send")}Enviar solicitação`}</button></div>`;
      const cal = st === "seletorData" ? dialog(`<div class="t-label muted">Validade do produto</div><div class="t-headline">qui., 24 de dez.</div>
          <div class="row" style="justify-content:space-between"><span class="t-title-s">dezembro de 2026</span><span><button class="icon-btn" aria-label="Mês anterior">${ic("chevron_left")}</button><button class="icon-btn" aria-label="Próximo mês">${ic("chevron_right")}</button></span></div>
          <div class="d-cal">${["D", "S", "T", "Q", "Q", "S", "S"].map((d) => `<span>${d}</span>`).join("")}<span></span><span></span>${Array.from({ length: 31 }, (_, i) => `<button class="${i + 1 === 24 ? "on" : i + 1 === 21 ? "today" : ""}">${i + 1}</button>`).join("")}</div>
          <div class="acts"><button class="btn text">Cancelar</button><button class="btn text">OK</button></div>`) : "";
      return scaffold(ctx, { top: topBar(ctx, { title: "Nova solicitação", subtitle: "Etapa 3 de 3 · Dados", back: "rebaixaFotos" }), body, overlay: cal });
    },
    notes: ["Mesmas validações do v1: Enviar só com quantidade maior que zero e validade preenchida; observação opcional.", "Preço atual: quando o servidor devolve o preço (código 000) ele aparece só para leitura; quando não devolve, vira campo obrigatório com máscara de dinheiro (no v1 o campo só aparecia nesse caso).", "Erros no próprio campo e erro do servidor como aviso na tela (no v1, AlertDialog \"Aviso\").", "Envio mostra o progresso das fotos; ao terminar, volta para Rebaixas com snackbar (substitui o diálogo \"Solicitação criada com sucesso\").", DRAFT],
  });

  add({
    id: "rebaixaFoto", group: "Rebaixa", title: "Foto em tela cheia",
    states: ["conteudo", "fotoRemota", "erro"], cls: "Substitui PreviewImageActivity",
    render: (ctx) => {
      const st = ctx.state, remote = st !== "conteudo";
      const view = `<div class="d-viewer"><div class="d-vbar"><button class="icon-btn" data-go="back" aria-label="Fechar">${ic("close")}</button><span class="grow t-title-m">Foto 1 de 2</span>${remote ? "" : `<button class="icon-btn" data-go="back" data-toast="Foto removida" aria-label="Remover foto">${ic("delete")}</button>`}</div>
        <div class="d-vimg">${st === "erro" ? `<div class="col" style="align-items:center;color:#ccc">${ic("broken_image")}<div class="t-body-m">Não foi possível carregar a foto</div><button class="btn outlined">${ic("refresh")}Tentar de novo</button></div>` : `<div style="height:100%;aspect-ratio:3/4;max-width:100%">${photo(0, {})}</div>`}</div>
        <div class="d-vfoot"><span class="t-body-s" style="color:#bbb">${remote ? "Enviada com a solicitação · pinça para zoom" : "Pinça para zoom · deslize para a próxima"}</span></div></div>`;
      return scaffold(ctx, { top: "", body: view, cached: false });
    },
    notes: ["Fundo preto em tela cheia, com zoom por pinça e deslize entre as fotos (no v1, uma foto por vez sem zoom).", "Foto local (ainda não enviada) pode ser removida daqui; foto do servidor só é vista.", "Falha ao baixar mostra aviso com Tentar de novo (no v1, imagem \"no_image\")."],
  });

  add({
    id: "rebaixaDetalhe", group: "Rebaixa", title: "Detalhe da solicitação",
    states: ["conteudo", "carregando", "aprovado", "aprovadoStatus4", "reprovado", "semComentario", "comComentario", "previewFoto", "offline"],
    cls: "Substitui DetailDemoteActivity",
    render: (c0) => {
      const ctx = norm(c0, { aprovadoStatus4: "aprovado", comComentario: "aprovado" });
      if (ctx.state === "previewFoto") return R("rebaixaFoto").render(as(ctx, "fotoRemota"));
      const kind = ["aprovado", "reprovado", "semComentario"].includes(ctx.state) ? ctx.state : "conteudo";
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Detalhe da solicitação", subtitle: ctx.store, back: "rebaixas" }),
        body: byState(ctx, `<div class="content">${detail(ctx, kind)}</div>`, { loading: "cards", offlineCached: true }),
      });
    },
    notes: ["Status em chip com cor e ícone (não só cor).", "Aprovada mostra preço aprovado e vigência também no status 4 (no v1 só o status 2 mostrava).", "Comentário do avaliador sempre que existir (no v1 ficava oculto quando aprovada, e a reprovada mostrava um texto fixo do layout).", "Preço sugerido segue fora, como no v1 (oculto no layout).", "Fotos abrem em tela cheia."],
  });

  /* =====================================================================
   * CARTAZES — telas restantes
   * ===================================================================== */
  add({
    id: "cartazesAbas", group: "Cartazes", title: "Cartazes (abas Avulsos/Lotes)",
    states: ["conteudo", "semAbas", "imprimirComAssistente", "imprimirSemAssistente"],
    cls: "Substitui PosterTabsActivity + PosterTabsComponentFragment",
    render: (c0) => {
      const ctx = norm(c0, { botaoImprimir: "conteudo", acaoImprimir: "conteudo" });
      if (ctx.state === "imprimirComAssistente" || ctx.state === "imprimirSemAssistente") return R("loteImprimir").render(as(ctx, "conteudo"));
      if (ctx.state === "semAbas") return scaffold(ctx, { top: topBar(ctx, { title: "Cartazes", subtitle: ctx.store, back: "cartazes" }), body: emptyState({ icon: "lock", title: "Sem acesso a cartazes", text: "Seu usuário não tem permissão para cartazes avulsos nem lotes nesta loja. Peça acesso ao administrador.", action: "Trocar de loja", actionIcon: "storefront", go: "loja" }) });
      return R("cartazesAvulsos").render(ctx);
    },
    notes: ["As abas Avulsos/Lotes viram os dois cartões da home de Cartazes, que levam a cartazesAvulsos e cartazesLotes.", "O ícone de imprimir da aba Avulsos vira o botão Imprimir todos; com ou sem o assistente (AC-APP-PERMITE-ASSISTENTE-IMPRESSAO) cai na tela única Imprimir cartazes.", "Sem nenhuma aba permitida, explica o motivo em vez de tela em branco."],
  });

  add({
    id: "cartazEditor", group: "Cartazes", title: "Editor de cartaz (5 abas)",
    states: ["conteudo", "semGtin", "edicaoCartazExistente", "carregandoCampos", "dialogErroModelo", "modoAuditoria", "tecladoAberto", "memoriaPerdida"],
    cls: "Substitui PosterMainActivity (DINÂMICA, CAMPOS, FORMATO, FUNDO, VISUALIZAR)",
    render: (ctx) => {
      const c = (st) => as(ctx, st);
      const dyn = () => R("cartazDinamica").render(c("conteudo"));
      const campos = () => R("cartazCampos").render(c("conteudo"));
      const intoCol = (html, extra) => html.replace(`<div class="panes"><div class="col">`, `<div class="panes"><div class="col">${extra}`);
      switch (ctx.state) {
        case "semGtin": return dyn().replace(`GTIN ${M.product.gtin}`, "Sem GTIN");
        case "edicaoCartazExistente": return campos().replace(`<div class="title">Novo cartaz</div>`, `<div class="title">Editar cartaz</div>`).replace("Continuar", "Salvar alterações");
        case "carregandoCampos": return intoCol(campos().replace("</ol>", `</ol><div class="progress-linear"></div>`), `<div class="t-body-s muted row">${ic("sync", "s18")}Carregando campos da dinâmica…</div>`);
        case "dialogErroModelo": return intoCol(dyn(), notice("error", "error", "Erro na geração do cartaz", "O formato padrão desta dinâmica (FORMATOPADRAOPARADINAMICA) não foi encontrado. Escolha outra dinâmica ou avise o administrador."));
        case "modoAuditoria": return R("cartazVisualizar").render(c("auditoria"));
        case "tecladoAberto": return campos().replace(/<ol class="stepper">[\s\S]*?<\/ol>/, "");
        case "memoriaPerdida": return onMain(campos(), snackbar("Rascunho recuperado: você estava na etapa Campos", "OK"));
        default: return dyn();
      }
    },
    notes: ["As 5 abas viram 4 etapas (cartazDinamica → cartazCampos → cartazFormato → cartazVisualizar); esta ficha mostra as variações da PosterMainActivity sobre elas.", "Produto sem GTIN mostra \"Sem GTIN\" no cartão do produto.", "Editando um cartaz salvo, o título vira \"Editar cartaz\" e o botão salva no mesmo cartaz.", "Erro de geração do modelo vira aviso na etapa, não diálogo \"Oops!\".", "Com o teclado aberto só o stepper some; a barra de topo e o produto ficam.", "Se o processo morrer, o app volta no rascunho em vez de reiniciar na Splash (SingletonFailChecker)."],
  });

  // Editar em lote: formato ou fundo (folha sobre o lote)
  add({
    id: "loteEditar", group: "Cartazes", title: "Editar em lote",
    states: ["conteudo", "selecionado", "salvando", "erroFormato", "fundo", "fundoSelecionado", "erroFundo", "retornoSucesso"],
    cls: "Substitui EditPosterBatchChooseActivity, EditPosterBatchFormatActivity e EditPosterBatchBackgroundActivity",
    render: (c0) => {
      const ctx = norm(c0, { retornoSucesso: "sucesso" });
      const base = R("loteCartazes").render(as(ctx, "conteudo"));
      const st = ctx.state;
      if (st === "sucesso") return onMain(base, snackbar("Edição em lote salva com sucesso"));
      const bg = st.startsWith("fundo") || st === "erroFundo";
      const sel = ["selecionado", "salvando", "erroFormato", "fundoSelecionado", "erroFundo"].includes(st);
      const items = bg
        ? M.themes.map((t, i) => `<button class="choice tile-choice ${sel && i === 1 ? "on" : ""}"><span class="paper" style="background:${t.bg};border-color:${t.acc}"></span><span class="t-title-s">${t.name}</span></button>`).join("")
        : M.formats.map((x, i) => `<button class="choice tile-choice ${sel && i === 2 ? "on" : ""}"><span class="paper" style="aspect-ratio:${x.id.endsWith("H") ? "297/210" : x.id === "A8" ? "80/210" : "210/297"}"></span><span class="t-title-s">${x.name}</span><span class="t-body-s muted">${x.size}</span></button>`).join("");
      const err = st === "erroFormato" ? notice("error", "error", "Esse formato não existe para alguns modelos", "12 dos 38 cartazes usam modelos sem A5 Vertical. Escolha outro formato.") : st === "erroFundo" ? notice("error", "error", "Esse fundo não existe para alguns modelos", "8 dos 38 cartazes usam modelos sem o fundo Oferta Amarela. Escolha outro fundo.") : "";
      const sheet = `<div class="overlay"><div class="sheet" role="dialog" aria-label="Editar em lote"><div class="handle"></div><div class="sheet-title">Editar 38 cartazes</div><div class="sheet-body">
          <div class="segmented" role="tablist" style="align-self:flex-start"><button class="${bg ? "" : "on"}" data-go="loteEditarFormato">${ic("aspect_ratio", "s18")}Formato</button><button class="${bg ? "on" : ""}" data-go="loteEditarFundo">${ic("palette", "s18")}Fundo</button></div>
          <div class="t-body-s muted">${bg ? "Escolha o fundo para todos os cartazes do lote." : "Escolha o formato para todos os cartazes do lote."}</div>${err}
          <div class="grid-auto fmt" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">${items}</div>
          <div class="row" style="justify-content:flex-end"><button class="btn text" data-go="loteCartazes">Cancelar</button><button class="btn filled" ${sel && st !== "salvando" && !err ? `data-go="loteCartazes" data-toast="Edição em lote salva com sucesso"` : "disabled"}>${st === "salvando" ? `<span class="spinner" style="width:18px;height:18px;border-width:2px"></span>Salvando` : "Salvar"}</button></div></div></div></div>`;
      return onMain(base, sheet);
    },
    notes: ["As 3 telas do v1 (escolher o que editar → formato | fundo) viram uma folha inferior com Formato e Fundo lado a lado, aberta pelo botão Editar em lote do lote.", "Salvar só habilita com um item escolhido, como no v1.", "\"Esse formato/fundo não existe para alguns modelos selecionados\" aparece na folha, dizendo quantos cartazes são afetados, em vez de diálogo \"Desculpe\".", "Ao salvar, volta ao lote com snackbar \"Edição em lote salva com sucesso\"."],
  });
  alias("loteEditarFormato", "Cartazes", "Editar em lote · formato", "loteEditar", "Substitui EditPosterBatchFormatActivity", { conteudo: "conteudo", itemSelecionado: "selecionado", salvarHabilitado: "selecionado", salvando: "salvando", dialogErro: "erroFormato" });
  alias("loteEditarFundo", "Cartazes", "Editar em lote · fundo", "loteEditar", "Substitui EditPosterBatchBackgroundActivity", { conteudo: "fundo", itemSelecionado: "fundoSelecionado", salvarHabilitado: "fundoSelecionado", salvando: "salvando", dialogErro: "erroFundo" });

  add({
    id: "filtros", group: "Cartazes", title: "Filtros do lote",
    states: ["conteudo", "nenhumFiltro", "buscaFiltro", "carregando", "semConexao"],
    cls: "Substitui FilterActivity (árvore com checkbox tri-estado)",
    render: (c0) => {
      const ctx = norm(c0, { semConexao: "offline", filtrosSelecionados: "conteudo", itemSemCheckbox: "conteudo" });
      const st = ctx.state, none = st === "nenhumFiltro", q = st === "buscaFiltro";
      const cb = (v) => v === null ? `<span style="width:24px;flex:none"></span>` : ic(v === 1 ? "check_box" : v === 0.5 ? "indeterminate_check_box" : "check_box_outline_blank", `cb ${v ? "on" : ""}`);
      const node = (lvl, label, v, open, kids) => `<button class="d-node ${lvl === 0 ? "root" : ""}" style="padding-left:${8 + lvl * 24}px">${kids ? ic(open ? "expand_more" : "chevron_right") : `<span style="width:24px;flex:none"></span>`}${cb(v)}<span class="grow">${label}</span></button>`;
      const T = q
        ? [node(0, "Departamento", null, true, 1), node(1, "Mercearia", 0.5, true, 1), node(2, "<mark>Grão</mark>s e cereais", 0, false, 0), node(1, "Hortifruti", 0, true, 1), node(2, "Legumes e <mark>grão</mark>s", 0, false, 0)]
        : [node(0, "Formato", null, true, 1), node(1, "A4 Vertical", none ? 0 : 1, false, 0), node(1, "A5 Horizontal", 0, false, 0), node(1, "A8 (80 x 210mm)", 0, false, 0),
           node(0, "Departamento", null, true, 1), node(1, "Mercearia", none ? 0 : 0.5, true, 1), node(2, "Grãos e cereais", none ? 0 : 1, false, 0), node(2, "Matinais", 0, false, 0), node(1, "Bebidas", none ? 0 : 1, false, 1), node(1, "Hortifruti", 0, false, 1)];
      const n = none ? 0 : 3;
      const body = `<div class="content" style="padding-bottom:0"><div class="search">${ic("search")}<input value="${q ? "grão" : ""}" placeholder="Buscar">${q ? ic("close") : ""}</div>
          <div class="row" style="justify-content:space-between"><span class="t-body-m ${n ? "" : "muted"}">${n ? `${n} filtros selecionados` : "Nenhum filtro selecionado"}</span><button class="btn text" ${n ? "" : "disabled"}>Limpar</button></div></div>
        <div class="d-tree" role="tree">${T.join("")}</div>
        <div class="bottom-actions"><button class="btn filled" data-go="loteCartazes" data-toast="${n ? `${n} filtros aplicados` : "Filtros removidos"}">Aplicar${n ? ` (${n})` : ""}</button></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Filtros", subtitle: "Ofertas de fim de semana", back: "loteCartazes" }),
        body: st === "offline" ? offlineState({ text: "Os filtros do lote vêm do servidor. Sem conexão a tela não fecha mais sozinha: espere a conexão voltar ou volte ao lote." }) : byState(ctx, body, { loading: "list" }),
        cached: false,
      });
    },
    notes: ["Mesma árvore do v1: checkbox de três estados (pai fica parcial quando só parte dos filhos está marcada), seta só em quem tem filhos, grupos sem checkbox (Formato, Departamento).", "Contador \"N filtros selecionados\" e Limpar só habilitado com algum filtro; Aplicar mostra quantos.", "Busca destaca o trecho encontrado e abre os pais.", "Sem conexão explica o motivo (no v1 a tela fechava sem aviso)."],
  });

  /* ---------- Pontos de entrada ---------- */
  // Mais: liga Rebaixas, Facing e Fitas
  const mais = S.find((s) => s.id === "mais");
  if (mais) {
    const orig = mais.render;
    const LINKS = { Rebaixas: "rebaixas", Facing: "facing", Fitas: "fitas" };
    mais.render = (ctx) => orig(ctx).split(`<button class="list-item`).map((chunk) => {
      const k = Object.keys(LINKS).find((t) => chunk.includes(`<span class="t1">${t}</span>`));
      return k ? chunk.replace(`data-go=""`, `data-go="${LINKS[k]}"`) : chunk;
    }).join(`<button class="list-item`);
  }
  // Lote de cartazes: Filtros e Editar em lote acima da grade
  const lote = S.find((s) => s.id === "loteCartazes" && !s.stub);
  if (lote) {
    const orig = lote.render;
    lote.render = (ctx) => orig(ctx).replace(`<div class="grid-auto thumbs">`, `<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn outlined" data-go="filtros">${ic("filter_list")}Filtros</button><button class="btn outlined" data-go="loteEditar">${ic("edit")}Editar em lote</button></div><div class="grid-auto thumbs">`);
  }
})();
