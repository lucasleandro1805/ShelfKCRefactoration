/*
 * Grupo Auditoria — telas redesenhadas à mão a partir dos layouts XML e do código do v1 e do v2 atual.
 * Carga (fragment_price_audit.xml), seleção do tipo (activity_new_tag.xml), câmeras MLKit
 * (ml_kit_generic_center.xml + AuditCanvasDrawer/TermicAuditCanvasDrawer/PosterAuditCanvasDrawer),
 * resumo (activity_price_audit_report.xml), lista/formatos/configuração de impressão e bottom sheet.
 */
(function () {
  const M = window.MOCK;
  const { shell, ic } = window.V1_SHELL;
  const V2 = () => window.V2A_SHELL;
  const K = () => window.STATE_KIT;
  const toast = (html, t) => K().over(html, K().OV.toast(t));
  // desenha outra tela registrada (sem passar pelo motor de estados)
  const scr = (v, id, ctx, state) => { const s = window.REG[v].find((x) => x.id === id); return s ? (s._orig || s.render)({ ...ctx, state: state || "conteudo" }) : ""; };

  // tela inicial para onde o app volta ao encerrar a auditoria (DashboardActivity / MenuActivity com fragType=1)
  const home = (v, ctx) => K().dom(scr(v, "atividades", ctx), (d) => d.querySelectorAll("button:not([data-go]):not([data-toast])").forEach((b) => { b.dataset.toast = b.textContent.trim() || "Aba"; }));
  const STORE = M.currentStore.name;
  const foot = `<div class="aud-foot">Você está acessando: ${STORE}</div>`;
  const PROD = { n: M.product.name, g: M.product.gtin, p: "24,90", ok: "22,90" };
  const AUDIT_DATE = "21/12/2026 10:42:15";

  // QR Code determinístico (21×21) para as etiquetas da câmera
  const qr = (seed = 7) => {
    let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const fin = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    const inF = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    let r = "";
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (!inF(x, y) && rnd() < 0.5) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    return `<svg class="qr" viewBox="-1 -1 23 23" xmlns="http://www.w3.org/2000/svg"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#111">${fin(0, 0)}${fin(14, 0)}${fin(0, 14)}${r}</g></svg>`;
  };

  /* ---------------- diálogos ---------------- */
  const scrim = `<div class="aud-scrim"></div>`;
  // ChoiceDialog (choice_dialog.xml): ícone opcional, título vermelho, texto e dois botões
  const choice = (o) => `${scrim}<div class="aud-cd" role="dialog">${o.icon ? `<div class="al">${ic("warning")}</div>` : ""}${o.t1 ? `<h4>${o.t1}</h4>` : ""}<p>${o.t2}</p>
    <div class="bt"><button class="l" data-go="${o.lGo}">${o.l}</button><button class="r ${o.green ? "gr" : ""}" data-go="${o.rGo}"${o.rToast ? ` data-toast="${o.rToast}"` : ""}>${o.r}</button></div></div>`;
  const sairDlg = (stay, leave, icon = true) => choice({ icon, t1: "Sair da auditoria", t2: "As leituras realizadas até o momento serão perdidas", l: "NÃO", r: "SIM", lGo: stay, rGo: leave });
  const concluirDlg = (stay, next, toastTxt) => choice({ t2: "Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?", l: "CANCELAR", r: "CONCLUIR", green: true, lGo: stay, rGo: next, rToast: toastTxt });
  const progress = (t = "Carregando") => `${scrim}<div class="aud-prog" role="dialog"><span class="rg"></span>${t}</div>`;
  // AlertDialog do CustomDialog (TermicCameraAuditPortableActivityMLKit) e MaterialAlertDialog (PosterAuditMLKit)
  const printDlg = (lines, self) => `${scrim}<div class="aud-ad" role="dialog"><h3 class="ye">Imprimir etiqueta</h3><p>Deseja gerar uma etiqueta com o preço correto?</p>
    <div class="inf">${lines.map((l) => `<span>${l}</span>`).join("")}</div>
    <div class="bt"><button data-go="${self}">Cancelar</button><button data-go="${self}" data-toast="Etiqueta sendo gerada">Imprimir</button></div></div>`;
  const simpleDlg = (self) => `${scrim}<div class="aud-ad" role="dialog"><h3>Aviso</h3><p>Não foi possível completar o processo de auditoria, entre em contato com o administrador.</p><div class="bt"><button data-go="${self}">Ok</button></div></div>`;

  /* ---------------- carga da auditoria (fragment_price_audit.xml) ---------------- */
  // o: { self, start, v2 (cores do XML do v2: ícone textColor e botões primary_300) }
  const loadBody = (st, o) => {
    if (st === "auditoriaEmAndamento") {
      return `<div class="aud-wrap"><div class="aud-cont"><div class="m">${ic("warning")}<h3>Auditoria em andamento</h3>
        <p>Existe uma auditoria em andamento. Você pode retomar de onde parou ou iniciar uma nova.\n\nCaso opte por começar novamente, todas as informações da auditoria interrompida serão descartadas.</p></div>
        <button class="aud-btn ${o.v2 ? "dk" : "v1t"}" style="text-transform:none;letter-spacing:.5px" data-go="${o.start}">Continuar auditoria</button>
        <button class="lk ${o.v2 ? "dk" : ""}" data-go="${o.self}" data-toast="Carga reiniciada: a auditoria interrompida foi descartada">Iniciar nova auditoria</button></div></div>`;
    }
    const ready = ["prontoParaAuditar", "carregandoDinamicas", "erroDinamicas", "iniciar"].includes(st);
    const none = st === "semAuditoria";
    const ofertas = st === "erroRede";
    const center = none
      ? `<div class="aud-h">Não há auditorias no momento</div>`
      : `${ready ? ic("check_circle", "") .replace('class="icon"', `class="icon aud-ok ${o.v2 ? "dark" : ""}"`) : ""}
        <div class="aud-h">Iniciar auditoria</div>
        <div class="aud-p">${ready ? "Auditoria pronta para começar" : "Aguarde enquanto carregamos os produtos no seu dispositivo"}</div>
        ${ready ? "" : `<div class="aud-bar" style="--p:${ofertas ? "25%" : "62%"}"></div><div class="aud-p sm">${ofertas ? "Realizando carga de ofertas" : "Realizando carga de preços"}</div>`}
        <div class="aud-p sm">${ready ? "100%" : ofertas ? "25%" : "62%"}</div>`;
    const btn = ready
      ? `<button class="aud-btn ${o.v2 ? "dk" : ""}" data-go="${o.start}">INICIAR AUDITORIA</button>`
      : `<button class="aud-btn dis" data-toast="Aguarde o fim da carga da auditoria">INICIAR AUDITORIA</button>`;
    return `<div class="aud-wrap"><div class="aud-load"><div class="ctr">${center}</div><div class="sp"></div>${btn}</div></div>`;
  };
  // estados comuns às telas de carga; devolve o HTML final
  const loadScreen = (ctx, o, frame) => {
    const st = ctx.state || "conteudo";
    const body = (s) => frame(loadBody(s, o));
    switch (st) {
      case "erroRede": return toast(body("erroRede"), "Ocorreu um erro inesperado.");
      case "auditoriaFinalizada": return home(o.ver, ctx);
      case "origem": return o.origin ? o.origin(ctx) : body("conteudo");
      case "carregandoDinamicas": return body("prontoParaAuditar").replace(/<\/div>\s*$/, `${progress()}</div>`);
      case "erroDinamicas": return toast(body("prontoParaAuditar"), o.v2 ? "Nao foi possivel baixar as dinamicas" : "Não foi possível baixar as dinamicas");
      case "iniciar": return scr(o.ver, "leitorAuditoriaCartaz", ctx);
      case "obsSemRetorno": return body("prontoParaAuditar");
      default: return body(st);
    }
  };
  const LOAD_STATES = ["conteudo", "prontoParaAuditar", "semAuditoria", "auditoriaEmAndamento", "erroRede", "auditoriaFinalizada"];
  const POSTER_STATES = ["carregandoDinamicas", "erroDinamicas", "iniciar"];

  // v1: telas de topo do menu lateral (DashboardActivity + fragment)
  const v1Menu = (id, title, cls, start, extra = []) => REDRAW.add("v1", {
    id, group: "Menu lateral", title, cls, ref: "assets/v2-atual/real/" + (id === "auditoriaTermica" ? "auditoriaTermica" : "auditoria") + ".jpg",
    states: [...LOAD_STATES, ...extra, "origem"],
    notes: ["Título da toolbar do Dashboard vem de getTopbarTitle() do fragment.", "Botão desabilitado (round_shape_medium_gray) até a carga de preços e ofertas terminar."],
    render: (ctx) => loadScreen(ctx, {
      ver: "v1", self: id, start, home: "atividades",
      origin: (c) => scr("v1", "menu", { ...c, from: id }),
    }, (b) => shell(title, b)),
  });
  v1Menu("auditoria", "Auditoria de Preços", "view/menus/priceAudit/fragments/CommonAuditFragment", "auditoriaTipoEtiqueta");
  v1Menu("auditoriaTermica", "Auditoria de Preços Térmica", "view/menus/priceAudit/fragments/TermicAuditFragment", "auditoriaTermicaTipoEtiqueta");
  v1Menu("auditoriaCartazes", "Auditoria de Cartazes", "view/menus/priceAudit/fragments/PosterAuditFragment", "leitorAuditoriaCartaz", POSTER_STATES);

  // v2 atual: fragments legados (ainda no código, hospedados pela MenuActivity) — XML do v2 (cores primary_300)
  const v2Legacy = (id, title, cls, start, extra = []) => REDRAW.add("v2a", {
    id, group: "Auditoria", title: `Fragment legado ${cls.split("/").pop()}`, cls,
    states: [...LOAD_STATES, ...extra],
    notes: ["Fragment do v1 que continua no código do v2; o menu usa as Activities novas (CommonAuditActivity, TermicAuditActivity, PosterAuditActivity)."],
    render: (ctx) => loadScreen(ctx, { ver: "v2a", self: id, start, home: "atividades", v2: true }, (b) => shell(title, b, { back: true })),
  });
  v2Legacy("auditoriaLegado", "Auditoria de Preços", "view/menus/priceAudit/fragments/CommonAuditFragment", "auditoriaTipoEtiqueta");
  v2Legacy("auditoriaTermicaLegado", "Auditoria de Preços Térmica", "view/menus/priceAudit/fragments/TermicAuditFragment", "auditoriaTermicaTipoEtiqueta");
  v2Legacy("auditoriaCartazesLegado", "Auditoria de Cartazes", "view/menus/priceAudit/fragments/PosterAuditFragment", "leitorAuditoriaCartaz", POSTER_STATES);

  // v2 atual: PosterAuditActivity — mesmo visual de CommonAuditActivity/TermicAuditActivity (js/screens-v2a.js)
  REDRAW.add("v2a", {
    id: "auditoriaCartazes", group: "Auditoria", title: "Auditoria de cartazes", cls: "v2/pricefy/ui/features/audit/PosterAuditActivity",
    states: ["conteudo", "prontoParaAuditar", "semAuditoria", "auditoriaEmAndamento", "erroRede", "obsSemRetorno", ...POSTER_STATES, "origem"],
    notes: ["Activity própria com a top bar do BaseActivity (colorPrimary) e o layout fragment_price_audit.", "Aberta pelo módulo Cartazes (PosterHomeComponentFragment)."],
    render: (ctx) => {
      const { page, tb } = V2();
      const st = ctx.state || "conteudo";
      const top = tb("Auditoria de Cartazes", { tone: "teal" });
      const frame = (s) => {
        if (s === "auditoriaEmAndamento") {
          return page(top, `<div class="aud-cont2">${ic("warning")}<h3>Auditoria em andamento</h3><p>Existe uma auditoria em andamento. Você pode retomar de onde parou ou iniciar uma nova.\n\nCaso opte por começar novamente, todas as informações da auditoria interrompida serão descartadas.</p></div>`,
            { foot: `<div class="footA"><button class="sqBtn" style="background:#03605A" data-go="leitorAuditoriaCartaz">Continuar auditoria</button><button class="aud-lk" data-go="auditoriaCartazes" data-toast="Carga reiniciada: a auditoria interrompida foi descartada">Iniciar nova auditoria</button></div>` });
        }
        const ready = s === "prontoParaAuditar", none = s === "semAuditoria", of = s === "erroRede";
        const body = none
          ? `<div class="audA" style="padding-top:150px"><h2>Não há auditorias no momento</h2></div>`
          : `<div class="audA">${ready ? `<span class="okc">${ic("check")}</span>` : ""}<h2>Iniciar auditoria</h2>
            <p>${ready ? "Auditoria pronta para começar" : "Aguarde enquanto carregamos os produtos no seu dispositivo"}</p>
            ${ready ? "" : `<div class="aud-bar2" style="--p:${of ? "25%" : "62%"}"></div><p>${of ? "Realizando carga de ofertas" : "Realizando carga de preços"}</p>`}
            <p>${ready ? "100%" : of ? "25%" : "62%"}</p></div>`;
        return page(top, body, { foot: `<div class="footA"><button class="sqBtn ${ready ? "soft" : "dis"}" ${ready ? `data-go="leitorAuditoriaCartaz"` : `data-toast="Aguarde o fim da carga da auditoria" style="background:#9E9E9E"`}>INICIAR AUDITORIA</button></div>` });
      };
      switch (st) {
        case "erroRede": return toast(frame("erroRede"), "Ocorreu um erro inesperado.");
        case "obsSemRetorno": return frame("prontoParaAuditar");
        case "carregandoDinamicas": return K().over(frame("prontoParaAuditar"), K().OV.loading("Carregando"));
        case "erroDinamicas": return toast(frame("prontoParaAuditar"), "Nao foi possivel baixar as dinamicas");
        case "iniciar": return scr("v2a", "leitorAuditoriaCartaz", ctx);
        case "origem": return scr("v2a", "cartazes", ctx);
        default: return frame(st);
      }
    },
  });

  // v2 atual: ChooseAuditTypeFragment (@Deprecated, inalcançável)
  REDRAW.add("v2a", {
    id: "auditoriaEscolha", group: "Auditoria", title: "Escolha o tipo de auditoria", cls: "v2/pricefy/ui/features/audit/ChooseAuditTypeFragment",
    notes: ["@Deprecated(\"Old\"): a única instância (MenuFragmentsRepository) está comentada; tela inalcançável no app."],
    render: () => {
      const { page, tb } = V2();
      const card = (t, i, go) => `<button class="aud-ttc" data-go="${go}"><span class="ti">${ic(i)}</span><span class="m">${t}</span>${ic("arrow_forward_ios")}</button>`;
      return page(tb("Auditoria", { tone: "mint" }), `<div class="aud-esc"><h2>Auditoria</h2><p>Selecione o tipo da auditoria</p>
        ${card("Cartaz", "request_quote", "auditoriaCartazes")}${card("Preço", "price_check", "auditoria")}${card("Preço térmica", "print", "auditoriaTermica")}</div>`);
    },
  });

  /* ---------------- seleção do tipo de etiqueta (SelectTagTypeActivity) ---------------- */
  const TYPES = ["Pequena", "Media", "Grande"];
  const tipoV1 = (id, title, cam) => REDRAW.add("v1", {
    id, group: "Auditoria", title, cls: `view/menus/priceAudit/${cam === "leitorAuditoria" ? "tagReader" : "termic"}/SelectTagTypeActivity`,
    states: ["conteudo", "vazio", "tipoUnico", "fimAuditoria"],
    notes: ["Toolbar layout_toolbar_tag com o título padrão \"Nova Etiqueta\".", "Estado vazio: no app os textos e o botão são brancos sobre o fundo branco do layout (ficam invisíveis); aqui aparecem em cinza para leitura."],
    render: (ctx) => {
      const st = ctx.state || "conteudo";
      if (st === "tipoUnico") return scr("v1", cam, ctx);
      if (st === "fimAuditoria") return home("v1", ctx);
      const body = st === "vazio"
        ? `<div class="emp"><div class="img">${ic("label_off")}</div><b>Não há nenhum TIPO cadastrado no sistema.</b>
            <div class="bt">Verifique com a administração do setor<button data-go="atividades">IR PARA ATIVIDADES</button></div></div>`
        : `<div class="lst"><div class="lb">SELECIONE O TIPO</div>${TYPES.map((t) => `<button class="it" data-go="${cam}" data-toast="Tipo: ${t}">${t}</button>`).join("")}</div>`;
      return shell("Nova Etiqueta", `<div class="aud-tipo">${body}${foot}</div>`, { back: true });
    },
  });
  tipoV1("auditoriaTipoEtiqueta", "Auditoria · tipo de etiqueta", "leitorAuditoria");
  tipoV1("auditoriaTermicaTipoEtiqueta", "Auditoria térmica · tipo de etiqueta", "leitorAuditoriaTermica");

  const tipoV2 = (id, title, cam, origin) => REDRAW.add("v2a", {
    id, group: "Auditoria", title, cls: `view/menus/priceAudit/${cam === "leitorAuditoria" ? "tagReader" : "termic"}/SelectTagTypeActivity`,
    states: ["conteudo", "vazio", "tipoUnico", "fimAuditoria", "origem"],
    notes: ["Top bar do BaseActivity (primary_container_light) com o título \"SELECIONE O TIPO\"; itens em DefaultCardView com seta (new_tag_item.xml do v2).", "Estado vazio: no app os textos são brancos sobre fundo branco (invisíveis); aqui aparecem em cinza. O v2 não tem o botão \"IR PARA ATIVIDADES\"."],
    render: (ctx) => {
      const { page, tb } = V2();
      const st = ctx.state || "conteudo";
      if (st === "tipoUnico") return scr("v2a", cam, ctx);
      if (st === "fimAuditoria") return home("v2a", ctx);
      if (st === "origem") return scr("v2a", origin, ctx, "prontoParaAuditar");
      const body = st === "vazio"
        ? `<div class="lblB">SELECIONE O TIPO</div><div class="aud-emp2"><div class="img">${ic("label_off")}</div><b>Não há nenhum TIPO cadastrado no sistema.</b><span>Verifique com a administração do setor</span></div>`
        : `<div class="lblB">SELECIONE O TIPO</div>${TYPES.map((t) => `<button class="aud-card" data-go="${cam}" data-toast="Tipo: ${t}"><span class="m">${t}</span>${ic("arrow_forward_ios")}</button>`).join("")}`;
      return page(tb("SELECIONE O TIPO", { tone: "mint" }), body, { cls: "padA" });
    },
  });
  tipoV2("auditoriaTipoEtiqueta", "Auditoria · tipo de etiqueta", "leitorAuditoria", "auditoria");
  tipoV2("auditoriaTermicaTipoEtiqueta", "Auditoria térmica · tipo de etiqueta", "leitorAuditoriaTermica", "auditoriaTermica");

  /* ---------------- câmeras MLKit ---------------- */
  const tag = () => `<div class="aud-tag"><div class="info"><div class="n">${PROD.n}</div><div class="g">${PROD.g}</div><div class="pr"><small>R$</small>${PROD.p}</div></div>${qr(11)}</div>`;
  const posterTag = () => `<div class="aud-tag poster"><span class="tp">OFERTA</span><div class="n">${PROD.n}</div><div class="pr"><small>R$</small>${PROD.p}</div>${qr(5)}</div>`;
  const CARD = {
    ok: (p = PROD.p) => `<div class="aud-qc g">${ic("check")}<div class="m"><b>Preço OK</b><span>R$ ${p}</span></div></div>`,
    div: () => `<div class="aud-qc y">${ic("print")}<div class="m"><b>Enviado para impressão</b><span><b style="font-size:12px">Preço correto: R$ ${PROD.ok}</b></span><span>Preço atual: R$ ${PROD.p}</span></div></div>`,
    nf: () => `<div class="aud-qc r">${ic("label_off")}<div class="m"><b>Produto não encontrado</b><span><b style="font-size:12px">Código: ${PROD.g}</b></span></div></div>`,
  };
  // o: { self, fin, finGo, finToast, printer: [texto, cor], poster, card, overlay, scanToast }
  const camera = (o) => `<div class="v1"><div class="aud-cam">
    ${o.printer ? `<div class="aud-ptb" style="--c:${o.printer[1]}"><span class="dot"></span>${o.printer[0]}</div>` : ""}
    <div class="scn" data-toast="${o.scanToast || "QR Code lido"}"><div class="shelf"></div>${o.poster ? posterTag() : tag()}${o.card ? (o.poster ? o.card.replace('class="aud-qc', 'class="aud-qc pst') : o.card) : ""}
      <div class="top"><button aria-label="Voltar" data-toast="Sair da auditoria? As leituras realizadas até o momento serão perdidas">${ic("arrow_back")}</button><button aria-label="Lanterna" data-toast="Lanterna ligada">${ic("flashlight_on")}</button><button aria-label="Trocar câmera" data-toast="Câmera trocada">${ic("cameraswitch")}</button></div>
      <div class="hint">Aponte a câmera para o QR Code</div>
      <div class="zoom"><button data-toast="Zoom 1x">1x</button><button class="on" data-toast="Zoom 2x">2</button><button data-toast="Zoom 3x">3</button></div>
      <button class="fin ${o.finOff ? "off" : ""}" ${o.finGo ? `data-go="${o.finGo}"` : ""}${o.finToast ? ` data-toast="${o.finToast}"` : ""}>${o.fin}</button>
    </div></div>${o.overlay || ""}</div>`;

  const leitor = (v) => {
    REDRAW.add(v, {
      id: "leitorAuditoria", group: "Auditoria", title: "Leitor da auditoria de preços", cls: "view/menus/priceAudit/tagReader/CameraAuditPortableActivityMLKit",
      states: ["conteudo", "cardPrecoOk", "cardDivergente", "cardNaoEncontrado", "qrInvalido", "dialogSairAuditoria", "verRelatorio"],
      notes: ["GenericMLBarcodeReader lendo só QR Code; toolbar e botão de busca ocultos.", "Os cards são desenhados no canvas sobre cada QR Code lido (AuditCanvasDrawer): verde, amarelo ou vermelho."],
      render: (ctx) => {
        const st = ctx.state || "conteudo";
        if (st === "verRelatorio") return scr(v, "auditoriaResumo", ctx);
        const base = (card, overlay) => camera({ fin: "VER RELATÓRIO", finGo: "auditoriaResumo", card, overlay });
        if (st === "cardPrecoOk") return base(CARD.ok());
        if (st === "cardDivergente") return base(CARD.div());
        if (st === "cardNaoEncontrado") return base(CARD.nf());
        if (st === "qrInvalido") return toast(base(), "QRcode com dados inválidos");
        if (st === "dialogSairAuditoria") return base("", sairDlg("leitorAuditoria", "back"));
        return base();
      },
    });

    REDRAW.add(v, {
      id: "leitorAuditoriaTermica", group: "Auditoria", title: "Leitor da auditoria térmica", cls: "view/menus/priceAudit/termic/TermicCameraAuditPortableActivityMLKit",
      states: ["conteudo", "verificandoImpressora", "cardPrecoOk", "cardDivergente", "cardNaoEncontrado", "dialogImprimirDePor", "dialogImprimirFidelidade", "dialogImprimirRegular", "buscandoDescricao", "imprimindo", "erroPdf", "impressoraDesconectada", "dialogSairAuditoria", "qrInvalido"],
      notes: ["PrinterGenericMLBarcodeReader: barra superior #494949 com o status da impressora Zebra (laranja → verde / vermelho).", "O botão inferior mantém o texto padrão \"CONCLUIR\": apaga as leituras e encerra a auditoria.", "Divergência abre o diálogo \"Imprimir etiqueta\" conforme a dinâmica (DE-POR, FIDELIDADE ou REGULAR)."],
      render: (ctx) => {
        const st = ctx.state || "conteudo";
        const OK = ["Impressora conectada", "#1AAA42"];
        const base = (o = {}) => camera({ fin: "CONCLUIR", finGo: "atividades", finToast: "Auditoria concluída", printer: OK, ...o });
        const self = "leitorAuditoriaTermica";
        switch (st) {
          case "verificandoImpressora": return base({ printer: ["Verificando impressora", "#FF9900"], overlay: progress(), finOff: true });
          case "cardPrecoOk": return base({ card: CARD.ok() });
          case "cardDivergente": return base({ card: CARD.div() });
          case "cardNaoEncontrado": return base({ card: CARD.nf() });
          case "dialogImprimirDePor": return base({ card: CARD.div(), overlay: printDlg([PROD.n, "Preco De: R$ 29,90", "Preco Por: R$ 22,90"], self) });
          case "dialogImprimirFidelidade": return base({ card: CARD.div(), overlay: printDlg([PROD.n, "Preco Regular: R$ 24,90", "Preco Fidelidade: R$ 22,90"], self) });
          case "dialogImprimirRegular": return base({ card: CARD.div(), overlay: printDlg([PROD.n, "Preco Regular: R$ 22,90"], self) });
          case "buscandoDescricao": return base({ card: CARD.div(), overlay: progress() });
          case "imprimindo": return toast(base({ card: CARD.div(), overlay: progress() }), "Pdf pronto e sendo enviado para impressão");
          case "erroPdf": return toast(base({ card: CARD.div() }), "Não foi possível imprimir a etiqueta térmica mesmo após 3 tentativas.");
          case "impressoraDesconectada": return base({ printer: ["Impressora desconectada", "#F04D51"], overlay: `${scrim}<div class="aud-pop" role="dialog"><div class="al">${ic("warning")}</div><h3>Impressora desconectada</h3><p>A conexão bluetooth com a impressora térmica foi perdida!</p><button data-go="back" data-toast="Câmera fechada">Conectar</button></div>` });
          case "dialogSairAuditoria": return base({ overlay: sairDlg(self, "back") });
          case "qrInvalido": return toast(base(), "QRcode com dados inválidos");
          default: return base();
        }
      },
    });

    REDRAW.add(v, {
      id: "leitorAuditoriaCartaz", group: "Auditoria", title: "Leitor da auditoria de cartazes", cls: "view/menus/priceAudit/poster/PosterAuditMLKit",
      states: ["conteudo", "cardPrecoOk", "dialogDivergencia", "erroProduto", "dialogSairAuditoria", "qrInvalido"],
      notes: ["Cards do PosterAuditCanvasDrawer sobre o QR Code do cartaz; divergência pede para criar um cartaz novo (PosterMainActivity com isAudit=true)."],
      render: (ctx) => {
        const st = ctx.state || "conteudo";
        const self = "leitorAuditoriaCartaz";
        const base = (card, overlay) => camera({ poster: true, fin: "VER RELATÓRIO", finGo: "auditoriaCartazResumo", card, overlay });
        switch (st) {
          case "cardPrecoOk": return base(CARD.ok());
          case "dialogDivergencia": return base("", `${scrim}<div class="aud-ad m3" role="dialog"><h3>Divergência</h3><p>Produto deste cartaz possui divergência, será necessário criar um novo.\n\n${PROD.g}</p>
            <div class="bt"><button data-go="${self}">Cancelar</button><button data-go="cartazDinamica" data-toast="Criando cartaz da auditoria">Criar cartaz</button></div></div>`);
          case "erroProduto": return toast(base(), "Produto não encontrado.");
          case "dialogSairAuditoria": return base("", sairDlg(self, "back"));
          case "qrInvalido": return toast(base(), "QRcode com dados inválidos");
          default: return base();
        }
      },
    });
  };
  ["v1", "v2a"].forEach(leitor);

  /* ---------------- resumo da auditoria ---------------- */
  const report = (v, title, ctx, o) => {
    const st = ctx.state || "conteudo";
    const z = st === "semLeituras";
    const n = z ? [0, 0, 0, 0] : [24, 18, 4, 2];
    const bk = (icon, color, t, s, last) => `<div class="bk ${last ? "last" : ""}">${ic(icon, `color:${color}`)}<div><b>${t}</b><small>${s}</small></div></div>`;
    const html = (overlay = "") => `<div class="v1"><div class="tb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">${title}</div></div>
      <div class="aud-rep">${bk("money", "#494949", `${n[0]} auditados`, "Total auditado")}${bk("check_circle", "#0B877D", `${n[1]} corretos`, "Estão corretos.")}
      ${bk("warning", "#FF9036", `${n[2]} divergentes`, "Enviadas para a listagem de impressão")}${bk("error", "#F04D51", `${n[3]} não encontrados`, "Produtos não encontrados na base", true)}
      ${z ? "" : `<button class="fin" data-toast="Tem certeza que deseja concluir a auditoria e gerar o lote de impressão?">CONCLUIR AUDITORIA</button>`}</div>${foot}${overlay}</div>`;
    switch (st) {
      case "dialogConcluir": return html(concluirDlg(o.self, o.next, o.nextToast));
      case "nadaParaImprimir": return toast(home(v, ctx), "Não há nada gerado para impressão nesta auditoria");
      case "carregando": return html(progress());
      case "assistenteImpressao": return html(progress());
      case "erro": return html(simpleDlg(o.self));
      case "dialogSairAuditoria": return html(sairDlg(o.self, "atividades", false));
      default: return html();
    }
  };
  const reports = (v) => {
    REDRAW.add(v, {
      id: "auditoriaResumo", group: "Auditoria", title: "Auditoria de Preços (resumo)", cls: "view/menus/priceAudit/PriceAuditReportActivity",
      states: ["conteudo", "semLeituras", "dialogConcluir", "nadaParaImprimir", "carregando", "erro", "dialogSairAuditoria"],
      notes: ["Contadores montados em código (total_audit_tag, correct_prices, generated_tags, products_not_found).", "Sem leituras, o botão CONCLUIR AUDITORIA some."],
      render: (ctx) => report(v, "Auditoria de Preços", ctx, { self: "auditoriaResumo", next: "auditoriaListaImpressao" }),
    });
    REDRAW.add(v, {
      id: "auditoriaCartazResumo", group: "Auditoria", title: "Resumo da auditoria (cartazes)", cls: "view/menus/priceAudit/poster/PosterAuditReportActivity",
      states: ["conteudo", "semLeituras", "dialogConcluir", "nadaParaImprimir", "assistenteImpressao", "erro", "dialogSairAuditoria"],
      notes: ["Com divergências, CONCLUIR abre o assistente de impressão de cartazes (GenericPosterPrintAssist); ao voltar com tudo impresso envia o relatório e volta ao início."],
      render: (ctx) => report(v, "Resumo da auditoria", ctx, { self: "auditoriaCartazResumo", next: "atividades", nextToast: "Assistente de impressão de cartazes" }),
    });

    /* lista de impressão (PriceAuditPrintListActivity) */
    const ITEMS = [
      [PROD.n, PROD.g, "DE-POR", 1], ["FEIJÃO CARIOCA KICALDO 1KG", "7896116900029", "REGULAR", 1],
      ["CAFÉ PILÃO TRADICIONAL 500G", "7896089011983", "FIDELIDADE", 2], ["ÓLEO DE SOJA SOYA 900ML", "7891107101621", "REGULAR", 1],
    ];
    REDRAW.add(v, {
      id: "auditoriaListaImpressao", group: "Auditoria", title: "Lista de impressão da auditoria", cls: "view/menus/priceAudit/PriceAuditPrintListActivity",
      states: ["conteudo", "comData", "erro"],
      notes: ["Toolbar layout_toolbar_audit_list: data da auditoria (só quando há itens preparados) e \"<n> etiquetas\"; ícone de impressora abre os formatos."],
      render: (ctx) => {
        const st = ctx.state || "conteudo";
        const date = st === "erro" ? "" : `Auditoria ${AUDIT_DATE}`;
        const html = `<div class="v1"><div class="aud-ltb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="m">${date ? `<div class="d">${date}</div>` : ""}<div class="q">${ITEMS.length} etiquetas</div></div><button data-go="auditoriaFormato" aria-label="Imprimir">${ic("print")}</button></div>
          <div class="aud-lst">${ITEMS.map(([n, g, d, q]) => `<div class="aud-it"><div class="m"><div class="n">${n}</div><div class="c">${g}</div><span class="dy">${d}</span></div>
            <div class="qt"><button aria-label="Diminuir" data-toast="Quantidade: ${Math.max(q - 1, 1)}">${ic("indeterminate_check_box")}</button><b>${q}</b><button aria-label="Aumentar" data-toast="Quantidade: ${q + 1}">${ic("add_box")}</button></div></div>`).join("")}</div>${foot}</div>`;
        return st === "erro" ? toast(html, "Ocorreu um erro inesperado.") : html;
      },
    });

    /* formatos (PriceAuditFormatTagsGroupActivity) */
    REDRAW.add(v, {
      id: "auditoriaFormato", group: "Auditoria", title: "Imprimir (formato da auditoria)", cls: "view/menus/priceAudit/PriceAuditFormatTagsGroupActivity",
      states: ["conteudo", "todosImpressos"],
      render: (ctx) => {
        if (ctx.state === "todosImpressos") return toast(scr(v, "auditoriaListaImpressao", ctx), "Etiquetas enviadas para impressão com sucesso");
        return `<div class="v1"><div class="tb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">Imprimir</div></div>
          <div class="aud-fmtp"><h2>Selecione o formato que deseja enviar para impressão:</h2>
          ${[["A4V", "3 Etiquetas"], ["90x38mm (Térmica)", "2 Etiquetas"]].map(([f, q]) => `<button class="aud-fmt" data-go="auditoriaImprimir"><b>${f}</b><small>${q}</small></button>`).join("")}</div>${foot}</div>`;
      },
    });

    /* configuração de impressão (PrintAuditActivity) */
    REDRAW.add(v, {
      id: "auditoriaImprimir", group: "Auditoria", title: "Configuração de impressão (auditoria)", cls: "view/menus/priceAudit/PrintAuditActivity",
      states: ["conteudo", "comImpressora", "soDownload", "soSalvar", "switchFundo", "resultado", "erro"],
      notes: ["setupButtons(): com impressora → IMPRESSORAS DISPONÍVEIS + IMPRIMIR; sem impressora e com permissão → DOWNLOAD; senão SALVAR.", "\"Imprimir Fundo?\" só aparece para cartazes (canSelectedTheme)."],
      render: (ctx) => {
        const st = ctx.state || "conteudo";
        const poster = st === "switchFundo";
        const printer = ["conteudo", "comImpressora", "switchFundo", "resultado", "erro"].includes(st);
        const sp = (v, cls = "") => `<div class="sp ${cls}" data-toast="${v}">${v}${ic("arrow_drop_down", "color:#666")}</div>`;
        const btn = printer ? `<button class="go" data-go="auditoriaFormato" data-toast="Etiquetas enviadas para impressão com sucesso">IMPRIMIR</button>`
          : st === "soDownload" ? `<button class="go" data-go="auditoriaFormato" data-toast="Download iniciado">DOWNLOAD</button>`
            : `<button class="go" data-go="auditoriaFormato" data-toast="Etiquetas salvas com sucesso">SALVAR</button>`;
        const html = `<div class="v1"><div class="tb"><button data-go="back" aria-label="Voltar">${ic("arrow_back")}</button><div class="t">${poster ? "Imprimir Cartazes" : "Imprimir Etiquetas"}</div></div>
          <div class="aud-prt"><div class="lb">TIPO DE PAPEL</div>${sp(poster ? "A4 Vertical" : "A4V")}
          ${printer ? `<div class="lb">IMPRESSORAS DISPONÍVEIS</div>${sp("HP LaserJet · Escritório", "ac")}` : ""}
          ${poster ? `<div class="sw">Imprimir Fundo?<span class="tg" data-toast="Imprimir fundo ligado"></span></div>` : ""}${btn}</div>${foot}</div>`;
        if (st === "resultado") return toast(html, "Etiquetas enviadas para impressão com sucesso");
        if (st === "erro") return toast(html, "Serviço indisponível, tente novamente mais tarde.");
        return html;
      },
    });
  };
  ["v1", "v2a"].forEach(reports);

  /* ---------------- bottom sheet de impressora (código comentado, tela morta) ---------------- */
  const sheet = (v, base) => REDRAW.add(v, {
    id: "opcoesImpressora", group: "Auditoria", title: "Você irá utilizar qual impressora?", cls: "view/menus/priceAudit/OptionsPrinterBottomSheet",
    notes: ["Só é instanciado em código comentado de BaseAuditFragment (showOptionsPrinter): não aparece no app."],
    render: (ctx) => scr(v, base, ctx, "prontoParaAuditar").replace(/<\/div>\s*$/, `${scrim}<div class="aud-sheet" role="dialog"><h3>Você irá utilizar qual impressora?</h3>${ic("print", "").replace('class="icon"', 'class="icon pi"')}
      <div class="row"><button data-go="${base === "auditoria" ? "auditoriaTermicaTipoEtiqueta" : "auditoriaTermicaTipoEtiqueta"}">${ic("phone_android")}Impressora portátil</button><button data-go="auditoriaTipoEtiqueta">${ic("print")}Impressora comum</button></div>
      <button data-go="${base}">${ic("close")}Cancelar</button></div></div>`),
  });
  sheet("v1", "auditoria");
  sheet("v2a", "auditoriaLegado");
})();
