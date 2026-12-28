/*
 * v2 atual — desenha todos os estados do inventário nas telas feitas à mão.
 * Ordem: desenho específico da tela → estado já desenhado na mesma tela do v1 (telas herdadas)
 * → leitura do campo "Mostra" do inventário: fecha a tela, abre outra tela, snackbar, toast,
 * carregando, diálogo. Estado só de comportamento (sem mudança visual) mostra a tela como ela fica.
 */
(function () {
  const R = window.REG.v2a, V1 = window.REG.v1, M = window.MOCK, SH = window.V2A_SHELL;
  const ic = (n, s = "") => `<span class="icon" style="${s}">${n}</span>`;
  const byId = (id) => R.find((s) => s.id === id);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- ferramentas ----------
  const draw = (id, ctx, state) => { const s = byId(id); return s ? (s._orig || s.render)({ ...ctx, state: state || (s.implStates || s.states || ["conteudo"])[0] }) : ""; };
  const dom = (html, fn) => { const t = document.createElement("template"); t.innerHTML = html; fn(t.content); return t.innerHTML; };
  const hide = (html, sels) => dom(html, (d) => sels.forEach((q) => d.querySelectorAll(q).forEach((n) => n.remove())));
  const over = (html, ov) => html.replace(/<\/div>\s*$/, `<div class="v2a stO">${ov}</div></div>`);
  const quotes = (t) => [...String(t || "").matchAll(/["“']([^"”']{3,}?)["”']/g)].map((m) => m[1].trim());

  const OV = {
    loading: (txt = "Carregando") => `<div class="scrim"></div><div class="ldA"><span class="spin sm"></span>${esc(txt)}</div>`,
    toast: (txt) => `<div class="toastA">${esc(txt)}</div>`,
    snack: (txt, act) => `<div class="snackA"><span>${esc(txt)}</span>${act ? `<button data-toast="${esc(act)}">${esc(act)}</button>` : ""}</div>`,
    dialog: (title, msg, back, btns) => `<div class="scrim"></div><div class="dlgB" role="dialog"><h3>${esc(title)}</h3>${msg ? `<p>${esc(msg)}</p>` : ""}
      <div class="bt">${(btns || ["OK"]).map((b, i) => `<button data-go="${i === (btns || ["OK"]).length - 1 ? back : back}" data-toast="${esc(b)}">${esc(b)}</button>`).join("")}</div></div>`,
  };
  window.STATE_KIT = { dom, hide, over, OV, quotes, ic, esc };
  const inline = (html, body) => dom(html, (d) => { const b = d.querySelector(".pb, .body"); if (b) b.innerHTML = body; });
  const spinner = `<div class="empty2"><span class="spin"></span></div>`;

  // quem abriu cada tela (destino dos estados que fecham a tela)
  const CALLER = {
    ambiente: "login", buscaCartaz: "cartazesAvulsos", leitorCartaz: "cartazesAvulsos", cartazVisualizar: "cartazesAvulsos", imprimirFormato: "cartazesAvulsos",
    configImpressao: "imprimirFormato", loteCartazes: "cartazesLotes", loteFormato: "loteCartazes", loteImprimir: "loteFormato",
    buscarImpressoras: "etiquetas", impressoras: "etiquetas", novaEtiqueta: "etiquetas", termicas: "etiquetas", loteEtiquetas: "etiquetasLotes",
    eslModo: "esl", leitorEslProduto: "esl", leitorEslDesassociar: "esl", eslBuscaProduto: "eslModo",
  };
  // classe Android → tela do protótipo (para os estados que abrem outra tela)
  const CLS = {};
  R.forEach((s) => [s.cls, s.inv && s.inv.cls].forEach((c) => String(c || "").replace(/\b([A-Z][A-Za-z0-9]+(?:Activity|Fragment|Dialog|MLKit|Kit))\b/g, (m, k) => { if (!CLS[k]) CLS[k] = s.id; })));
  CLS.PosterTabsActivity = "cartazesAvulsos"; CLS.ProductPosterSearchActivity = "buscaCartaz"; CLS.ReadEanPosterActivityMLKit = "leitorCartaz";
  CLS.PendingAssociationActivity = CLS.PendingAssociationActivity || "eslPendencias"; CLS.SplashActivity = "splash"; CLS.LoginActivity = "login";

  // ---------- desenhos específicos ----------
  const tabs = (a, b, on) => `<div class="tabsW"><button class="${on === 0 ? "on" : ""}">${a}</button><button class="${on === 1 ? "on" : ""}">${b}</button></div>`;
  const fieldErr = (html, idx, msg) => dom(html, (d) => { const f = d.querySelectorAll(".tf2")[idx]; if (!f) return; f.classList.add("err"); [...f.querySelectorAll(".icon")].filter((n) => n.textContent === "visibility").forEach((n) => n.remove()); f.insertAdjacentHTML("beforeend", `<span class="icon" style="color:#B3261E">error</span>`); f.insertAdjacentHTML("afterend", `<div class="errA" style="margin:-8px 0 10px 18px">${msg}</div>`); });
  const adfs = (html, loading) => dom(html, (d) => {
    d.querySelectorAll(".tf2, .pill-btn").forEach((n) => n.remove());
    d.querySelector(".login2 p").insertAdjacentHTML("afterend", `<div class="webA">${loading ? `<div class="bar"></div>` : ""}<b>Entrar com a conta corporativa</b><div class="fld">usuario@empresa.com.br</div><div class="fld">••••••••</div><div class="btn">Entrar</div><small>Página do provedor de identidade da empresa (SAML/ADFS)</small></div>`);
  });
  const SPEC = {
    login: {
      modoAdfs: (c) => adfs(SH.loginBody()), saasRedirecionaAdfs: (c) => adfs(SH.loginBody()), adfsCarregando: (c) => adfs(SH.loginBody(), true),
      erroSenha: () => fieldErr(SH.loginBody({ filled: true }), 1, "Senha inválida"),
      erroUsuario: () => fieldErr(SH.loginBody({ filled: true }), 0, "Usuário incorreto"),
      erroUsuarioSenha: () => fieldErr(fieldErr(SH.loginBody({ filled: true }), 0, "Usuário incorreto"), 1, "Senha inválida"),
      dialogSugerirTrocaAmbiente: () => over(SH.loginBody({ filled: true }), OV.dialog("Problemas ao acessar?", "Se não conseguir entrar, confirme se o ambiente está correto. Você pode alterar agora ou continuar.", "login", ["Continuar", "Trocar ambiente"]).replace(/data-go="login" data-toast="Trocar ambiente"/, 'data-go="ambiente"')),
      tecladoAberto: () => over(SH.loginBody(), `<div class="kbA">${"qwertyuiop asdfghjkl zxcvbnm".split(" ").map((r) => `<div>${[...r].map((k) => `<span>${k}</span>`).join("")}</div>`).join("")}</div>`),
    },
    onboarding: { termosNaoAceitos: (c) => draw("onboardingTermos", c, "termosNaoAceitos"), termosAceitos: (c) => draw("onboardingTermos", c, "termosAceitos") },
    onboardingTermos: { conteudo: (c) => draw("onboardingTermos", c, "termosNaoAceitos"), checkboxMarcada: (c) => draw("onboardingTermos", c, "termosAceitos") },
    loja: {
      filtrado: (c) => dom(draw("loja", c), (d) => { d.querySelector(".search1 input").setAttribute("value", "silvio"); d.querySelectorAll(".lst button").forEach((b) => { if (!/SILVIO/.test(b.textContent)) b.remove(); else b.innerHTML = b.textContent.replace("SILVIO", '<mark style="background:#FFEB3B">SILVIO</mark>'); }); }),
      filtroSemResultado: (c) => dom(draw("loja", c), (d) => { d.querySelector(".search1 input").setAttribute("value", "xyz"); d.querySelector(".lst").innerHTML = ""; }),
    },
    cartazes: {
      homeComAuditoria: (c) => draw("cartazes", c, "conteudo"),
      semPermissaoAvulsos: (c) => hide(draw("cartazes", c, "conteudo"), ['.mc[data-go="cartazesAvulsos"]']),
      semPermissaoLotes: (c) => hide(draw("cartazes", c, "conteudo"), ['.mc[data-go="cartazesLotes"]']),
      semPermissaoAuditoria: (c) => draw("cartazes", c, "conteudo"),
      buscaManualPriorizada: (c) => draw("buscaCartaz", c), leituraCodigoBarras: (c) => draw("leitorCartaz", c),
    },
    etiquetas: {
      abrirDiretoImpressas: (c) => SH.tabShell(c, "etiquetas", dom(draw("etiquetasLotes", c), (d) => { const l = d.querySelector(".lotA"); d.replaceChildren(); if (l) d.appendChild(l); }), { tabs: `<div class="tabsW"><button data-go="etiquetasAvulsas">Avulsas</button><button class="on">Lotes</button></div>`, flush: true }),
      semAvulsas: (c) => hide(draw("etiquetas", c), ['.mc[data-go="etiquetasAvulsas"]']),
      semLotes: (c) => hide(draw("etiquetas", c), ['.mc[data-go="etiquetasLotes"]']),
      semAuditoria: (c) => hide(draw("etiquetas", c), ['.lc:has(> [data-go="auditoria"])']),
      semImpressoraPortatil: (c) => hide(draw("etiquetas", c), ['.lc:has(> [data-go="buscarImpressoras"])']),
      semEtiquetaTermica: (c) => hide(draw("etiquetas", c), ['[data-go="termicas"]']),
      semAuditoriaTermica: (c) => hide(draw("etiquetas", c), ['[data-go="auditoriaTermica"]']),
      semCardsTermicos: (c) => hide(draw("etiquetas", c), ['.lc:has(> [data-go="termicas"])', '.lc:has(> [data-go="buscarImpressoras"])', ".sect"]),
    },
    esl: {
      comPendencias: (c) => dom(draw("esl", c), (d) => d.querySelector(".h2").insertAdjacentHTML("afterend", `<div class="pendA">${ic("pending_actions", "color:#B26A00")}<span class="m"><b>3 pendências</b><small>Associar/Desassociar</small></span><button data-go="eslPendencias">Ver</button></div>`)),
      multiAssociacao: (c) => dom(draw("esl", c), (d) => d.querySelector(".cards").insertAdjacentHTML("beforeend", `<button class="mc" data-go="leitorEslMulti" style="display:block"><span class="tile2" style="display:grid">${ic("library_add")}</span><span class="l" style="display:block">Multiassociação</span><span class="d" style="display:block">Associe várias etiquetas a um produto</span></button>`)),
    },
    mais: {
      umItem: (c) => dom(draw("mais", c), (d) => d.querySelectorAll(".lst2 button").forEach((b) => b.dataset.go !== "ajuda" && b.remove())),
      cliqueItem: (c) => draw("historico", c),
    },
    perfil: {
      logoCliente: (c) => dom(draw("perfil", c), (d) => { const a = d.querySelector(".av"); if (a) a.innerHTML = `<span class="logoA">SHELF</span>`; }),
      variasBandeiras: (c) => dom(draw("perfil", c), (d) => { const b = d.querySelectorAll(".box")[1]; if (b) b.insertAdjacentHTML("beforeend", `<button data-go="bandeira">Trocar</button>`); }),
    },
    historico: { abaAvulsos: (c) => SH.tabShell(c, "", `<div class="empty2">${ic("print", "font-size:52px;color:#444")}<div style="font-size:16px;color:#333">Não há impressões</div></div>`, { tabs: `<div class="tabsW"><button>Lotes</button><button class="on">Avulsos</button></div>`, flush: true }) },
    etiquetasAvulsas: {
      excluirItem: (c) => over(hide(draw("etiquetasAvulsas", c, "conteudo"), [".cardA:first-child"]), ""),
      erroPremissa: (c) => over(draw("etiquetasAvulsas", c, "vazio"), OV.toast("Não foi possível carregar a premissa")),
    },
    etiquetasLotes: { semLoja: (c) => over(draw("etiquetasLotes", c, "vazio"), OV.toast(" Nenhuma loja selecionada.")), erroRede: (c) => over(draw("etiquetasLotes", c, "conteudo"), OV.toast(" Erro ao carregar os dados.")) },
    loteEtiquetas: {
      semImpressora: (c) => dom(draw("loteEtiquetas", c), (d) => { const l = [...d.querySelectorAll(".lblA")][1]; if (l) { l.nextElementSibling.remove(); l.remove(); } d.querySelector(".sqBtn").textContent = "DOWNLOAD"; }),
      semConfiguracaoPagina: (c) => dom(draw("loteEtiquetas", c), (d) => { d.querySelectorAll(".lblA, .ddA").forEach((n) => n.remove()); d.querySelector(".pb").insertAdjacentHTML("beforeend", `<div class="noCfg">${ic("error_outline", "font-size:40px;color:#999")}<b>Configuração de página não cadastrada</b><span>Contate o administrador do setor</span><button class="sqBtn soft" data-go="etiquetasAvulsas">Voltar para Etiquetas Avulsas</button></div>`); d.querySelector(".footA .sqBtn").remove(); }),
    },
    novaEtiqueta: { vazio: (c) => inline(draw("novaEtiqueta", c), `<div class="lblB">SELECIONE O TIPO</div><div class="noCfg"><b>Não há nenhum TIPO cadastrado no sistema.</b><span>Verifique com a administração do setor</span></div>`), tipoUnico: (c) => draw("leitorEtiqueta", c) },
    termicas: { vazio: (c) => inline(draw("termicas", c), `<div class="lblB">SELECIONE O TIPO</div><div class="noCfg"><b>Não há nenhum TIPO cadastrado no sistema.</b><span>Verifique com a administração do setor</span></div>`), tipoUnico: (c) => draw("leitorEtiqueta", c), fechar: (c) => draw("etiquetas", c) },
    eslBuscaProduto: {
      digitando: (c) => dom(draw("eslBuscaProduto", c, "vazio"), (d) => { d.querySelector(".srch").setAttribute("value", "arroz"); d.querySelector(".tbA").insertAdjacentHTML("beforeend", `<button data-toast="Campo limpo" aria-label="Limpar">${ic("close")}</button>`); }),
      buscando: (c) => dom(SPEC.eslBuscaProduto.digitando(c), (d) => d.querySelector(".tbA").insertAdjacentHTML("afterend", `<div class="pbarA"></div>`)),
      resultados: (c) => dom(draw("eslBuscaProduto", c, "conteudo"), (d) => { d.querySelector(".srch").setAttribute("value", "arroz"); d.querySelector(".lblC").textContent = "2 Resultados para arroz"; }),
      buscaLimpa: (c) => draw("eslBuscaProduto", c, "vazio"),
    },
    eslHistorico: {
      itemComErros: (c) => dom(draw("eslHistorico", c, "conteudo"), (d) => d.querySelectorAll(".cardA").forEach((n, i) => n.insertAdjacentHTML("beforeend", `<span class="errChip">${i ? "2 erros" : "1 erro"}</span>`))),
      itemSemErros: (c) => hide(draw("eslHistorico", c, "conteudo"), ['.cardA .d[style*="C62828"]']),
    },
    leitorEslProduto: {
      produtoSelecionado: (c) => over(draw("leitorEslProduto", c), `<div class="pnlA"><div class="h">Produto</div><div class="card">${ic("inventory_2")}<span class="m"><b>ARROZ TIO JOÃO TIPO 1 5KG</b><small>7896006716112</small></span><button data-go="leitorEslProduto" aria-label="Limpar">${ic("close")}</button></div>
        <div class="h">Etiqueta</div><div class="card grey">${ic("sell")}<span class="m"><b>Etiqueta</b><small>Escaneie o código da etiqueta</small></span></div><button class="finA" data-go="esl">Finalizar</button></div>`),
    },
    leitorEslDesassociar: {
      comEtiquetas: (c) => dom(draw("leitorEslDesassociar", c), (d) => { const w = d.querySelector(".pnl .warn"); if (w) w.remove(); d.querySelector(".pnl").insertAdjacentHTML("beforeend", `<button class="revA" data-go="eslRevisao">${ic("fact_check")}<span>Revisão — 3 etiquetas</span>${ic("chevron_right")}</button>`); }),
    },
    auditoria: {}, auditoriaTermica: {},
    buscarImpressoras: {
      vazio: (c) => dom(draw("buscarImpressoras", c), (d) => { d.querySelector(".pb").innerHTML = `<div class="noCfg" style="margin-top:80px">${ic("print_disabled", "font-size:48px;color:#999")}<b>Nenhuma impressora encontrada</b><span>Você não criou nenhuma etiqueta até o momento...</span></div>`; }),
    },
    ajuda: { vazio: (c) => SH.tabShell(c, "", "", { flush: true }), htmlApi: (c) => draw("ajuda", c), fallbackDebug: (c) => draw("ajuda", c) },
  };
  // navegação que o inventário descreve sem verbo
  Object.assign(SPEC.login, { dialogAmbiente: (c) => draw("ambiente", c) });
  Object.assign(SPEC.perfil, { dialogTrocarLoja: (c) => draw("loja", c) });
  SPEC.cartazesAvulsos = { excluirCartaz: (c) => hide(draw("cartazesAvulsos", c, "conteudo"), [".lc .r:first-child"]), abrirCartaz: (c) => draw("cartazDinamica", c) };
  SPEC.cartazesLotes = { abrirLote: (c) => draw("loteCartazes", c) };

  // ---------- telas de cartaz herdadas do v1 (mesmo visual nas duas versões) ----------
  const v1 = (id, st, c) => { const s = V1.find((x) => x.id === id); return (s._orig || s.render)({ ...c, state: st }); };
  const busca = (c, o) => dom(v1("buscaCartaz", "conteudo", c), (d) => {
    const i = d.querySelector(".srch1 input"); i.setAttribute("value", o.q);
    if (!o.q) [...d.querySelectorAll(".srch1 .icon")].filter((n) => n.textContent === "close").forEach((n) => n.remove());
    const cnt = d.querySelector(".srch1").nextElementSibling; cnt.textContent = o.count;
    if (!o.list) d.querySelector(".body").innerHTML = "";
    if (o.bar) d.querySelector(".srch1").insertAdjacentHTML("afterend", `<div class="pbarA" style="height:3px"></div>`);
  });
  SPEC.buscaCartaz = {
    digitando: (c) => busca(c, { q: "arroz tio", count: "Pesquisa um produto ou familia" }),
    buscando: (c) => busca(c, { q: "arroz tio", count: "Pesquisa um produto ou familia", bar: true }),
    resultados: (c) => busca(c, { q: "arroz tio", count: "4 Resultados para arroz tio", list: true }),
    campoVazio: (c) => busca(c, { q: "", count: "Pesquisa um produto ou familia" }),
    autoSelecao: (c) => over(busca(c, { q: "7896006716112", count: "1 Resultados para 7896006716112", list: true }), OV.loading()),
    leitorCamera: (c) => draw("leitorCartaz", c),
  };
  SPEC.leitorCartaz = { semBuscaManual: (c) => hide(draw("leitorCartaz", c), ['[aria-label="Buscar"]']) };
  const dyn = (c, fn) => dom(v1("cartazDinamica", "conteudo", c), fn);
  SPEC.cartazDinamica = {
    dinamicaSelecionada: (c) => dyn(c, (d) => { const b = d.querySelector(".dyn1"); b.style.cssText = "border:2px solid #075952;background:#E7F3F1"; b.querySelector("b").style.color = "#075952"; }),
    dinamicaNaoSelecionada: (c) => dyn(c, (d) => d.querySelectorAll(".rd.on").forEach((r) => r.classList.remove("on"))),
    dinamicaSemDadosIntegrados: (c) => dyn(c, (d) => d.querySelectorAll(".dyn1 .kv").forEach((n) => n.remove())),
    semDinamicasTelefonia: (c) => dyn(c, (d) => { const l = [...d.querySelectorAll(".dyn1")].pop(); if (l) l.remove(); }),
  };
  const FIELD = {
    campoTexto: ["Descrição (Texto)", `<input value="ARROZ TIO JOÃO">`],
    campoTextArea: ["Observação (TextArea)", `<textarea rows="3" style="flex:1;border:0;outline:0;font:inherit;resize:none">Válido para o\npacote de 5kg</textarea>`],
    campoNumerico: ["Quantidade (Numérico)", `<input value="3" inputmode="numeric">`],
    campoMonetario: ["Preço Por (Monetário)", `<span style="color:#666;margin-right:6px">R$</span><input value="24,90">`],
    campoData: ["Validade da oferta (Data)", `<input value="22/12/2026">${ic("calendar_month")}`],
    campoLista: ["Unidade (Lista)", `<input value="Pacote" readonly>${ic("arrow_drop_down")}`],
    campoDecimal: ["Peso (Decimal)", `<input value="1,500">`],
    campoPercentual: ["Desconto (Percentual)", `<input value="15,00"><span style="color:#666">%</span>`],
  };
  const campos = (c, fn) => dom(v1("cartazCampos", "conteudo", c), fn);
  const fl = (d, lbl) => [...d.querySelectorAll(".tf")].find((f) => f.querySelector(".lbl").textContent === lbl);
  SPEC.cartazCampos = {
    ...Object.fromEntries(Object.entries(FIELD).map(([k, [lbl, inner]]) => [k, (c) => campos(c, (d) => {
      const box = d.querySelector(".tf").parentElement;
      box.insertAdjacentHTML("afterbegin", `<div class="tf" style="outline:2px solid #0B877D;outline-offset:4px;border-radius:4px"><span class="lbl">${lbl}</span>${inner}</div>`);
    })])),
    campoSomenteLeitura: (c) => campos(c, (d) => { const f = fl(d, "Descrição"); f.style.background = "#EEE"; f.style.color = "#999"; f.querySelector("input").setAttribute("disabled", ""); }),
    campoObrigatorio: (c) => campos(c, (d) => fl(d, "Descrição").insertAdjacentHTML("afterend", `<div style="margin-top:-16px;font-size:12px;color:#777">Campo obrigatório</div>`)),
    erroValidacao: (c) => campos(c, (d) => { const f = fl(d, "Preço Por"); f.style.borderColor = "#D32F2F"; f.querySelector(".lbl").style.color = "#D32F2F"; f.insertAdjacentHTML("afterend", `<div style="margin-top:-16px;font-size:12px;color:#D32F2F">Campo inválido!</div>`); }),
    proximoDesabilitado: (c) => campos(c, (d) => { const f = fl(d, "Preço Por"); f.querySelector("input").setAttribute("value", ""); f.insertAdjacentHTML("afterend", `<div style="margin-top:-16px;font-size:12px;color:#777">Campo obrigatório</div>`); const b = d.querySelector(".btn1"); b.setAttribute("disabled", ""); b.style.opacity = ".4"; }),
  };
  const fmt = (id) => ({
    fundo: (c) => draw("cartazFundo", c),
    formatoTravado: (c) => dom(v1(id, "conteudo", c), (d) => d.querySelectorAll(".opt1").forEach((o, i) => { if (i) o.style.opacity = ".38"; o.style.pointerEvents = "none"; })),
    listaVazia: (c) => hide(v1(id, "conteudo", c), [".white"]),
  });
  SPEC.cartazFormato = fmt("cartazFormato"); SPEC.cartazFundo = { ...fmt("cartazFundo"), fundo: (c) => v1("cartazFundo", "conteudo", c) };
  SPEC.cartazVisualizar = {
    modoAuditoria: (c) => v1("cartazVisualizar", "auditoria", c),
    previewCarregado: (c) => v1("cartazVisualizar", "conteudo", c),
    carregandoPreview: (c) => dom(v1("cartazVisualizar", "conteudo", c), (d) => { const a = d.querySelector(".poster-art"); a.outerHTML = `<div style="aspect-ratio:210/297;display:grid;place-items:center"><span class="spin" style="width:36px;height:36px;border:4px solid #D5ECE9;border-top-color:#0B877D;border-radius:50%;animation:spin 1s linear infinite"></span></div>`; d.querySelectorAll(".qty1 button").forEach((b) => { b.setAttribute("disabled", ""); b.style.opacity = ".4"; }); }),
    salvarDesabilitado: (c) => dom(v1("cartazVisualizar", "conteudo", c), (d) => { const b = d.querySelector(".btn1.outline"); b.setAttribute("disabled", ""); b.style.opacity = ".4"; }),
  };
  SPEC.configImpressao = { comImpressora: (c) => v1("configImpressao", "conteudo", c), semImpressoraComDownload: (c) => v1("configImpressao", "download", c), semImpressoraSemDownload: (c) => v1("configImpressao", "salvar", c) };
  const lote = (c, fn) => dom(v1("loteCartazes", "conteudo", c), fn);
  SPEC.loteCartazes = {
    semSelecao: (c) => v1("loteCartazes", "conteudo", c),
    multiplosLotes: (c) => lote(c, (d) => { d.querySelector(".tb .t").innerHTML = `Lotes selecionados<div style="font-size:12px;opacity:.8">3 lotes</div>`; }),
    selecionados: (c) => lote(c, (d) => { d.querySelector(".tb .t").textContent = "2 Selecionado(s)"; [...d.querySelectorAll(".mason1 > div")].slice(0, 2).forEach((n) => { n.style.position = "relative"; n.style.outline = "3px solid #0B877D"; n.insertAdjacentHTML("beforeend", `<span class="icon" style="position:absolute;top:4px;right:4px;background:#0B877D;color:#fff;border-radius:50%;font-size:18px">check</span>`); }); d.querySelector(".tb").insertAdjacentHTML("beforeend", `<button data-toast="Imprimir selecionados" aria-label="Mais opções"><span class="icon">more_vert</span></button>`); }),
    cartazEmImpressao: (c) => lote(c, (d) => [...d.querySelectorAll(".mason1 > div")].slice(0, 2).forEach((n) => (n.style.opacity = ".4"))),
    filtroSemResultado: (c) => lote(c, (d) => { d.querySelector(".mason1").outerHTML = `<div style="padding:60px 24px;text-align:center;color:#777">Não existem cartazes para o filtro aplicado</div>`; }),
  };
  SPEC.loteFormato = { formatoHorizontal: (c) => v1("loteFormato", "conteudo", c), formatoImpresso: (c) => hide(v1("loteFormato", "conteudo", c), [".row1:first-of-type"]) };
  SPEC.loteImprimir = {
    comImpressora: (c) => v1("loteImprimir", "conteudo", c), downloadSemImpressora: (c) => v1("loteImprimir", "download", c),
    semConfiguracaoPagina: (c) => v1("loteImprimir", "semConfigPagina", c), semImpressoraCadastrada: (c) => v1("loteImprimir", "semImpressora", c),
    semAcao: (c) => dom(v1("loteImprimir", "conteudo", c), (d) => { const l = [...d.querySelectorAll(".lbl1")][1]; l.nextElementSibling.remove(); l.remove(); d.querySelector(".btn1").parentElement.remove(); }),
  };
  SPEC.impressoras = {
    impressoraConectada: (c) => v1("impressoras", "conteudo", c),
    desconectada: (c) => dom(v1("impressoras", "conteudo", c), (d) => { const b = d.querySelector(".pcard .c"); b.textContent = "Conectar"; }),
  };
  SPEC.imprimirFormato = { memoriaPerdida: (c) => draw("splash", c) };

  ["auditoria", "auditoriaTermica"].forEach((id) => Object.assign(SPEC[id], {
    prontoParaAuditar: (c) => draw(id, c, "conteudo"),
    semAuditoria: (c) => dom(draw(id, c, "conteudo"), (d) => { d.querySelector(".audA").innerHTML = `<span class="okc" style="border-color:#999;color:#999">${ic("info_outline")}</span><h2>Não há auditorias no momento</h2>`; d.querySelector(".footA .sqBtn").classList.add("dis"); d.querySelector(".footA .sqBtn").setAttribute("disabled", ""); }),
    auditoriaEmAndamento: (c) => dom(draw(id, c, "conteudo"), (d) => { d.querySelector(".audA").innerHTML = `<span class="okc">${ic("history")}</span><h2>Auditoria em andamento</h2><p>Você pode continuar de onde parou ou começar de novo.</p>`; d.querySelector(".footA").innerHTML = `<button class="sqBtn" data-go="leitorAuditoria">Continuar auditoria</button><button class="sqBtn soft" style="margin-top:8px" data-go="leitorAuditoria">Iniciar nova auditoria</button>`; }),
  }));

  // ---------- estado genérico a partir do inventário ----------
  function generic(s, st, ctx, base, env) {
    const { CALLER, CLS, draw } = env;
    const v = (s.inv.states || []).find((x) => x.id === st) || {};
    const shows = String(v.shows || ""), all = `${v.label || ""} ${shows}`;
    const q = quotes(shows);
    // estados que fecham a tela: volta para quem abriu (com o snackbar devolvido, se houver)
    if (/^\s*(fecha|tela fecha|leitor fecha|scanner fecha|diálogo fecha|salva loja)/i.test(shows) || /^Fechamento/.test(v.label || "")) {
      const to = st === "lojaSelecionada" ? "atividades" : CALLER[s.id];
      if (to) { const h = draw(to, ctx); return /SHOW_SNACK_BAR|snackbar/i.test(shows) ? over(h, OV.snack(q.find((x) => /sucesso|salv/i.test(x)) || "Cartaz salvo com sucesso.")) : h; }
    }
    // abre outra tela
    if (/(\bAbre|\babre|\bRedireciona|\bredireciona|\bvai para|→)/.test(shows) && !/Snackbar|Toast|PopupDialog/.test(shows.split(/[;.]/)[0])) {
      const k = (shows.match(/\b([A-Z][A-Za-z0-9]+(?:Activity|Fragment|Dialog|MLKit|Kit))\b/g) || []).find((x) => CLS[x] && CLS[x] !== s.id);
      if (k) return draw(CLS[k], ctx);
      if (/aba CAMPOS/.test(shows)) return draw("cartazCampos", ctx);
    }
    if (/Snackbar|snackbar/.test(shows)) { const act = (shows.match(/\bcom ([A-Z]{4,})\b/) || [])[1]; return over(base, OV.snack(q[0] || "Concluído.", act)); }
    if (/Toast/.test(shows)) return over(base, OV.toast(q.find((x) => x.length > 8) || (/mensagem/.test(shows) ? "Não foi possível concluir. Tente novamente." : q[0] || "Mensagem")));
    if (/loadingContainer|loading_container|CircularProgressIndicator|progressBar|ProgressBar central/.test(shows) && !/CustomProgressDialog/.test(shows)) return inline(base, spinner);
    if (/CustomProgressDialog|ProgressDialog|progress com|Carregando|Procurando|Gerando PDF/.test(all)) return over(base, OV.loading(q[0] && !/^Carregando$/.test(q[0]) ? q[0] : "Carregando"));
    if (/PopupDialog|AlertDialog|SimpleDialogComp|MaterialAlertDialog|Diálogo do sistema|diálogo/.test(shows)) {
      const sys = /Diálogo do sistema/.test(shows);
      return over(base, OV.dialog(sys ? "Permitir ativar o Bluetooth?" : q.length > 1 ? q[0] : /rro/.test(all) ? "Erro" : "Aviso", sys ? "Um app quer ativar o Bluetooth." : q.length > 1 ? q.slice(1).join(" ") : q[0] || v.label, s.id, sys ? ["Negar", "Permitir"] : ["OK"]));
    }
    return base; // estado de comportamento: a tela fica igual
  }

  /* ---------- v1 (antigo) ---------- */
  const draw1 = (id, ctx, state) => { const s = V1.find((x) => x.id === id); return s ? (s._orig || s.render)({ ...ctx, state: state || (s.implStates || s.states || ["conteudo"])[0] }) : ""; };
  const CLS1 = {};
  V1.forEach((s) => [s.cls, s.inv && s.inv.cls].forEach((c) => String(c || "").replace(/\b([A-Z][A-Za-z0-9]+(?:Activity|Fragment|Dialog|MLKit|Kit))\b/g, (m, k) => { if (!CLS1[k]) CLS1[k] = s.id; })));
  Object.assign(CLS1, { SplashActivity: "splash", LoginActivity: "login", DashboardActivity: "atividades", ProductPosterSearchActivity: "buscaCartaz", ReadEanPosterActivityMLKit: "leitorCartaz" });
  const CALLER1 = { leitorCartaz: "cartazes", buscaCartaz: "cartazes", cartazVisualizar: "cartazes", loteCartazes: "atividades", loteFormato: "loteCartazes", loteImprimir: "loteFormato", ambiente: "login", loja: "atividades", bandeira: "login", buscarImpressoras: "impressoras", impressoraManual: "impressoras", imprimirFormato: "cartazes" };
  const tf1Err = (html, lbl, msg, val) => dom(html, (d) => {
    const f = [...d.querySelectorAll(".tf")].find((n) => (n.querySelector(".lbl") || {}).textContent === lbl || (n.querySelector("input") || {}).placeholder === lbl);
    if (!f) return; f.style.borderColor = "#D32F2F"; f.style.borderWidth = "2px"; const l = f.querySelector(".lbl"); if (l) l.style.color = "#D32F2F";
    if (val !== undefined) f.querySelector("input").setAttribute("value", val);
    f.insertAdjacentHTML("afterend", `<div style="margin-top:-20px;font-size:12px;color:#D32F2F;padding-left:14px">${msg}</div>`);
  });
  const web1 = (loading) => (c) => dom(draw1("login", c), (d) => {
    const box = d.querySelector(".tf").parentElement;
    box.outerHTML = `<div style="margin-top:24px;background:#E5E5E5;border-radius:4px;padding:16px;display:flex;flex-direction:column;gap:10px;font-size:13px;color:#333;position:relative;overflow:hidden">${loading ? `<div style="position:absolute;top:0;left:0;height:3px;width:45%;background:#0B877D"></div>` : ""}
      <b>Entrar com a conta corporativa</b><div style="background:#fff;border:1px solid #BBB;padding:8px;color:#777">usuario@empresa.com.br</div><div style="background:#fff;border:1px solid #BBB;padding:8px;color:#777">••••••••</div><div style="background:#2F5D9E;color:#fff;text-align:center;padding:8px">Entrar</div><small style="color:#888">&lt;host&gt;/Login/SamlLogin — página do provedor de identidade</small></div>`;
  });
  const kb = `<div class="kbA">${"qwertyuiop asdfghjkl zxcvbnm".split(" ").map((r) => `<div>${[...r].map((k) => `<span>${k}</span>`).join("")}</div>`).join("")}</div>`;
  const amb1 = (c, fn) => dom(draw1("ambiente", c), fn);
  const loja1 = (c, fn) => dom(draw1("loja", c), fn);
  const MENU = { menuAtividades: "atividades", menuEtiquetas: "etiquetas", menuConferenciaEtiquetas: "etiquetas", menuEtiquetasTermicas: "termicas", menuAuditoriaPrecos: "auditoria", menuAuditoriaTermica: "auditoriaTermica", menuAuditoriaCartazes: "auditoriaCartazes", menuFacing: "facing", menuCartazesAvulsos: "cartazes", menuFitas: "fitas", menuConsultaProdutos: "consulta", menuComunicados: "comunicados", menuHistoricoImpressao: "historico", menuSolicitacaoRebaixa: "rebaixa", menuAssociarEsl: "eslAssociar", menuEtiquetasEletronicas: "esl", menuAssociarPratos: "pratos", menuCentralAjuda: "faq", menuImpressoraPortatil: "impressoras" };
  const menu1 = (c, from) => { const m = V1.find((x) => x.id === "menu"); return (m._orig || m.render)({ ...c, state: "conteudo", from: V1.some((x) => x.id === from) ? from : "atividades" }); };
  const ativ = (c, fn) => dom(draw1("atividades", c, "conteudo"), fn);
  const onlyGroup = (title) => (c) => ativ(c, (d) => { let keep = false; [...d.querySelector(".body").children].forEach((n) => { if (n.classList.contains("sec")) keep = n.textContent.includes(title); if (!keep) n.remove(); }); });
  const sinal = `<div style="margin:12px;background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.2);padding:14px 16px;display:flex;align-items:center;gap:12px"><span class="icon" style="color:#E65100">event_busy</span><div style="flex:1;font-size:14px;color:#444">Veja sinalizações vencidas e próximas do vencimento.</div><button data-go="vencimentos" style="border:0;background:none;color:#0B877D;font:500 14px Roboto">Ver mais</button></div>`;
  const tagRows = (swipe) => [["ARROZ TIO JOÃO TIPO 1 5KG", "Etiqueta Média · 7896006716112"], ["FEIJÃO CARIOCA KICALDO 1KG", "Etiqueta Pequena · 7896116900029"], ["CAFÉ PILÃO TRADICIONAL 500G", "Etiqueta Média · 7896089011983"]]
    .map(([n, d], i) => `<div style="position:relative;overflow:hidden;border-bottom:1px solid #eee">${swipe && !i ? `<button data-go="etiquetas" data-toast="Etiqueta excluída" aria-label="Excluir" style="position:absolute;right:0;top:0;bottom:0;width:72px;border:0;background:#E53935;color:#fff"><span class="icon">delete</span></button>` : ""}<button class="row1" data-go="etiqueta" style="${swipe && !i ? "transform:translateX(-72px);" : ""}background:#fff;width:100%"><div class="m"><b style="font-weight:500;color:#333">${n}</b><div class="s">${d}</div></div></button></div>`).join("");
  const SPEC1 = {
    login: {
      modoAdfs: web1(false), saasRedirecionaAdfs: web1(false), adfsCarregando: web1(true),
      dialogTokenAdfsInvalido: (c) => over(web1(false)(c), OV.dialog("Oops!", "Token de autenticação inválido, tente novamente por favor.", "login")),
      erroSenha: (c) => tf1Err(draw1("login", c), "Senha", "Senha inválida"),
      erroUsuario: (c) => tf1Err(draw1("login", c), "Nome de usuário", "Usuário incorreto"),
      erroUsuarioSenha: (c) => tf1Err(tf1Err(draw1("login", c), "Nome de usuário", "Usuário incorreto"), "Senha", "Senha inválida"),
      tecladoAberto: (c) => over(hide(draw1("login", c), ['img[alt="pricefy"]']), kb),
      atualizacaoFlexivel: (c) => over(draw1("login", c), `<div class="scrim"></div><div class="dlgB"><h3>Atualização disponível</h3><p>Uma nova versão do Pricefy está disponível no Google Play.</p><div class="bt"><button data-go="login" data-toast="Mais tarde">Mais tarde</button><button data-go="login" data-toast="Baixando atualização">Atualizar</button></div></div>`),
    },
    ambiente: {
      botaoDesabilitado: (c) => amb1(c, (d) => { d.querySelector(".tf input").setAttribute("value", ""); const b = d.querySelector(".btn1"); b.setAttribute("disabled", ""); b.style.opacity = ".4"; }),
      erroCodigoInvalido: (c) => tf1Err(draw1("ambiente", c), "Digite o código identificador", "Código inválido", "LOJATESTE"),
    },
    loja: {
      filtrado: (c) => loja1(c, (d) => { const i = d.querySelector(".search1 input"); if (i) i.setAttribute("value", "silvio"); d.querySelectorAll(".lst button").forEach((b) => { if (!/SILVIO/.test(b.textContent)) b.remove(); else b.innerHTML = b.textContent.replace("SILVIO", '<mark style="background:#FFEB3B">SILVIO</mark>'); }); }),
      filtroSemResultado: (c) => loja1(c, (d) => { const i = d.querySelector(".search1 input"); if (i) i.setAttribute("value", "xyz"); const l = d.querySelector(".lst"); if (l) l.innerHTML = ""; }),
    },
    bandeira: { toastErroLogin: (c) => over(draw1("bandeira", c), OV.toast("Ops:Não foi possível concluir o login")), logado: (c) => draw1("atividades", c, "conteudo") },
    menu: {
      ...Object.fromEntries(Object.entries(MENU).map(([k, to]) => [k, (c) => menu1(c, to)])),
      lojaUnica: (c) => hide(menu1(c, "atividades"), ['.links [data-go="loja"]']),
      nomeLoja: (c) => menu1(c, "atividades"),
      trocarBandeira: (c) => draw1("bandeira", c), dialogSelecionarLoja: (c) => draw1("loja", c), dialogTrocarLoja: (c) => draw1("loja", c),
      toolbarImpressao: (c) => dom(draw1("etiquetas", c), (d) => d.querySelector(".tb").insertAdjacentHTML("beforeend", `<button data-go="etiquetasImprimirFormato" data-toast="Imprimir" aria-label="Imprimir"><span class="icon">print</span></button>`)),
      toolbarFacing: (c) => draw1("facing", c),
      imprimirSemAssistente: (c) => draw1("etiquetasImprimirFormato", c),
      toolbarSemAcoes: (c) => draw1("atividades", c, "conteudo"),
      botoesDinamicos: (c) => draw1("cartazes", c, "conteudo"),
      imprimirAssistente: (c) => over(draw1("etiquetas", c), OV.dialog("Permitir que Pricefy acesse fotos, mídia e arquivos no dispositivo?", "", "etiquetas", ["Negar", "Permitir"])),
      sessaoPerdida: (c) => draw1("splash", c), logout: (c) => draw1("login", c),
    },
    atividades: {
      grupoPositivacoes: onlyGroup("Positivações"), grupoLotesEtiquetas: onlyGroup("Etiquetas"), grupoLotesCartazes: onlyGroup("Cartazes"),
      cardSinalizacoes: (c) => ativ(c, (d) => d.querySelector(".body").insertAdjacentHTML("afterbegin", sinal)),
      soSinalizacoes: (c) => ativ(c, (d) => { d.querySelector(".body").innerHTML = sinal; }),
      carregando: (c) => ativ(c, (d) => { d.querySelector(".body").innerHTML = ""; }),
      erroRede: (c) => over(ativ(c, (d) => { d.querySelector(".body").innerHTML = `<div class="empty1"><span class="icon">assignment_turned_in</span><b>Nenhuma atividade pendente</b></div>`; }), OV.toast(" Nenhuma loja selecionada.")),
      erroInesperado: (c) => over(draw1("atividades", c, "conteudo"), OV.toast("Ocorreu um erro inesperado.")),
      sessaoPerdida: (c) => draw1("splash", c),
    },
    etiquetas: {
      vazio: (c) => draw1("etiquetas", c),
      modoConferencia: (c) => dom(draw1("etiquetas", c), (d) => { d.querySelector(".body").innerHTML = tagRows(false); }),
      swipeExcluir: (c) => dom(draw1("etiquetas", c), (d) => { d.querySelector(".body").innerHTML = tagRows(true); }),
      erroPremissa: (c) => over(dom(draw1("etiquetas", c), (d) => { d.querySelector(".body").innerHTML = `<div class="empty1"><span class="icon">assignment_turned_in</span><b>Nenhuma atividade pendente</b></div>`; }), OV.toast("Não foi possível carregar a premissa")),
    },
    cartazes: {
      excluirCartaz: (c) => hide(draw1("cartazes", c, "conteudo"), [".row1:first-of-type"]),
      imprimirSemAssistente: (c) => draw1("imprimirFormato", c),
    },
    imprimirFormato: { memoriaPerdida: (c) => draw1("splash", c) },
    loteCartazes: {
      dialogFiltro: (c) => over(draw1("loteCartazes", c, "conteudo"), `<div class="scrim"></div><div class="dlgB" role="dialog"><h3>Departamentos</h3>${["Mercearia", "Bebidas", "Hortifruti", "Açougue", "Padaria"].map((n, i) => `<label style="display:flex;gap:12px;align-items:center;padding:8px 0;font-size:15px"><input type="checkbox" ${i < 2 ? "checked" : ""}>${n}</label>`).join("")}<div class="bt"><button data-go="loteCartazes" data-toast="Filtro limpo">Limpar</button><button data-go="loteCartazes" data-toast="Filtro aplicado">Aplicar</button></div></div>`),
    },
    buscarImpressoras: {
      vazio: (c) => over(dom(draw1("buscarImpressoras", c), (d) => { d.querySelector(".body").innerHTML = `<div class="empty1"><span class="icon">print_disabled</span><b>Nenhuma impressora encontrada</b><div>Você não criou nenhuma etiqueta até o momento...</div></div>`; }), OV.dialog("Nenhuma impressora encontrada", "Verifique se o bluetooth da impressora portátil está ligada e tente novamente", "buscarImpressoras")),
    },
    impressoraManual: {
      erroApelido: (c) => tf1Err(draw1("impressoraManual", c), "Apelido", "Insira um apelido"),
      erroMac: (c) => tf1Err(dom(draw1("impressoraManual", c), (d) => d.querySelector(".tf input").setAttribute("value", "ZQ520 balcão")), "Mac address", "Insira um mac address válido", "AC:3F:A4"),
    },
  };
  const ENV2 = { CALLER, CLS, draw }, ENV1 = { CALLER: CALLER1, CLS: CLS1, draw: draw1 };

  const SHARED = ["buscaCartaz", "leitorCartaz", "cartazDinamica", "cartazCampos", "cartazFormato", "cartazFundo", "cartazVisualizar", "configImpressao", "loteCartazes", "loteFormato", "loteImprimir", "impressoras"];
  [...R, ...V1].forEach((s) => {
    if (!s.inv || !s.implStates || s.fromXml || s.stub) return;
    const miss = (s.states || []).filter((x) => !s.implStates.includes(x));
    if (!miss.length) return;
    const orig = s.render; s._orig = orig;
    const v1 = R.includes(s) ? V1.find((x) => x.id === s.id) : null;
    const impl = [...s.implStates];
    s.render = (ctx) => {
      const st = ctx.state;
      if (!st || impl.includes(st)) return orig(ctx);
      const isV1 = !R.includes(s), own = isV1 && !SHARED.includes(s.id);
      const f = own ? SPEC1[s.id] && SPEC1[s.id][st] : (SPEC[s.id] && SPEC[s.id][st]) || (isV1 && SPEC1[s.id] && SPEC1[s.id][st]);
      if (f) return f(ctx);
      if (v1 && /herdad/.test(s.cls || "") && (v1.states || []).includes(st) && (v1._orig || (v1.implStates || []).includes(st))) return v1.render(ctx);
      return generic(s, st, ctx, orig({ ...ctx, state: impl[0] }), isV1 ? ENV1 : ENV2);
    };
    s.implStates = [...s.states];
  });

  // Última passada: todo botão ou link sem ação ganha o comportamento que tem no app
  // (aba muda o estado da tela, filtro abre Filtros, o resto mostra a mensagem do app).
  const TABS = [[/^(aba 1|avulsos)$/i, /avuls|aba1/i], [/^(aba 2|lotes)$/i, /lote|aba2/i], [/^pendentes$/i, /pendent/i], [/^conclu/i, /conclu/i]];
  const MSG = [[/^conectar$/i, "Conectando à impressora…"], [/^conectado$/i, "Impressora já conectada"], [/^[+]$/, "Quantidade aumentada"], [/^[−-]$/, "Quantidade diminuída"],
    [/^download$/i, "PDF salvo em Downloads"], [/flashlight|lanterna/i, "Lanterna ligada"]];
  const wire = (html, s, ver) => {
    if (typeof html !== "string" || !/<(button|a)\b/.test(html)) return html;
    const t = document.createElement("template"); t.innerHTML = html; let changed = false;
    t.content.querySelectorAll("button, a").forEach((b) => {
      if (b.disabled || b.closest("[data-go],[data-toast],[data-state],[data-select]") || b.querySelector("[data-go],[data-toast]") || b.hasAttribute("data-print-btn")) return;
      const label = (b.textContent || b.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim(), bare = label.replace(/^[a-z_]+ /, "");
      changed = true;
      if (/filtro/i.test(label) && window.REG[ver].some((x) => x.id === "filtros")) return b.setAttribute("data-go", "filtros");
      const tab = TABS.find(([re]) => re.test(bare));
      const st = tab && (s.states || []).find((x) => tab[1].test(x));
      if (st) return b.setAttribute("data-state", st);
      const m = MSG.find(([re]) => re.test(bare) || re.test(label));
      b.setAttribute("data-toast", m ? m[1] : tab ? "Aba " + bare + " aberta" : bare || "Feito");
    });
    return changed ? t.innerHTML : html;
  };
  // Capturas reais do v1 (emulador, build hml 3.3.0) para comparar lado a lado
  const R1 = "assets/v1/real/";
  const REFS1 = { login: {}, ambiente: {}, atividades: {}, menu: {}, etiquetas: {}, termicas: {}, auditoria: {}, auditoriaTermica: {}, facing: {},
    cartazes: { vazio: "cartazesVazio" }, historico: {}, rebaixa: { vazio: "rebaixaVazio" }, faq: {}, impressoras: {}, loteEtiquetas: {}, leitorEtiqueta: {},
    novaEtiqueta: { vazio: "novaEtiquetaVazio" }, buscarImpressoras: { vazio: "buscarImpressorasVazio" },
    // build mockada (Shelf/mocked/v1, dados fictícios): telas que o login de teste não alcança
    loja: {}, bandeira: {}, vencimentos: {}, esl: {}, consulta: {}, consultaDetalhe: {}, comunicados: {}, comunicadoDetalhe: {},
    assistenteInicio: {}, assistenteTela: {}, assistenteComunicados: {}, assistenteImprimirGondola: {}, seletorImpressora: {},
    buscaCartaz: {}, leitorCartaz: {}, cartazDinamica: {}, cartazFormato: {}, cartazFundo: {}, cartazCampos: {}, cartazVisualizar: {},
    fitas: {}, fitaNova: {}, fitaConfig: {}, facingConfig: {}, leitorFacing: {}, historicoAvulsos: {}, historicoLotes: {},
    rebaixaBusca: {}, rebaixaProduto: {}, rebaixaFormulario: {}, rebaixaFotos: {}, rebaixaFoto: {}, rebaixaDetalhe: {},
    pratos: {}, pratosPrincipal: {}, pratoBusca: {}, pratosErros: {},
    auditoriaCartazResumo: {}, auditoriaResumo: {}, auditoriaTermicaTipoEtiqueta: {}, auditoriaTipoEtiqueta: {}, buscaProduto: {}, camera: {}, cameraConfirmacao: {}, dialogCriarEtiqueta: {}, eslPendencias: {}, eslPendenciasPagina: {}, etiqueta: {}, etiquetaCampos: {}, etiquetaDinamica: {}, etiquetaFormato: {}, filtros: {}, fitaVisualizar: {}, leitorAuditoria: {}, leitorAuditoriaCartaz: {}, leitorAuditoriaTermica: { impressoraDesconectada: "leitorAuditoriaTermica" }, leitorEslReassociar: {}, loteCartazes: {}, positivacao: {}, positivacaoGrade: {} };
  // terceira leva (impressora e leitura de código fictícias na build mockada)
  Object.assign(REFS1, { assistenteImpressao: {}, auditoriaCartazes: {}, auditoriaFormato: {}, auditoriaImprimir: {}, auditoriaListaImpressao: {},
    eslAssociacaoDigitada: {}, eslBuscaProduto: {}, eslDashboard: {}, eslExplorador: {}, eslHistorico: {}, eslModo: {}, facingConfirmacao: {},
    fitaSucesso: {}, impressoraManual: {}, leitorRebaixa: {}, leitorTermico: {}, loteFormato: {}, loteImprimir: {},
    buscarImpressoras: { vazio: "buscarImpressorasVazio" }, impressoras: { impressoraConectada: "impressorasImpressoraConectada" },
    auditoriaResumo: { dialogConcluir: "auditoriaResumoDialogConcluir" }, eslRevisao: { dialogConfirmar: "eslRevisaoDialogConfirmar" },
    etiquetaTermica: { carregando: "etiquetaTermicaCarregando" }, fitaVisualizar: { dialogSelecaoImpressora: "fitaVisualizarDialogSelecaoImpressora" },
    leitorAuditoria: { cardPrecoOk: "leitorAuditoriaCardPrecoOk", cardDivergente: "leitorAuditoriaCardDivergente", cardNaoEncontrado: "leitorAuditoriaCardNaoEncontrado" },
    leitorAuditoriaCartaz: { cardPrecoOk: "leitorAuditoriaCartazCardPrecoOk", dialogDivergencia: "leitorAuditoriaCartazDialogDivergencia" },
    leitorAuditoriaTermica: { impressoraDesconectada: "leitorAuditoriaTermicaDesconectada", cardPrecoOk: "leitorAuditoriaTermicaCardPrecoOk",
      dialogImprimirRegular: "leitorAuditoriaTermicaDialogImprimirRegular", imprimindo: "leitorAuditoriaTermicaImprimindo" },
    leitorEslDesassociar: { comEtiquetas: "leitorEslDesassociarComEtiquetas" },
    leitorEslProduto: { produtoSelecionado: "leitorEslProdutoProdutoSelecionado", enviadoFila: "leitorEslProdutoEnviadoFila" } });
  // quarta leva (famílias e multiassociação do ESL, modos de erro do mock, PDF local e impressão sem assistente)
  Object.assign(REFS1, { splash: {}, imprimirFormato: {}, loteEtiquetasConfirmacao: {}, erroRede: {}, eslProdutoOuFamilia: {}, eslEscolherFamilia: {},
    eslProdutosFamilia: {}, eslAssociacaoFamiliaDigitada: {}, eslMultiRevisao: {}, leitorEslReassociarFamilia: {},
    configImpressao: { sucessoImpressao: "configImpressaoSucessoImpressao" }, etiquetasImprimir: { sucessoImpressao: "etiquetasImprimirSucessoImpressao" },
    leitorEslFamilia: { familiaSelecionada: "leitorEslFamiliaFamiliaSelecionada", enviadoFila: "leitorEslFamiliaEnviadoFila" },
    eslBuscaFamilia: { resultados: "eslBuscaFamiliaResultados" },
    leitorEslMulti: { etiquetaLida: "leitorEslMultiEtiquetaLida", comProdutos: "leitorEslMultiComProdutos" },
    esl: { multiAssociacao: "eslMultiAssociacao" }, atividades: { erroInesperado: "atividadesErroInesperado" },
    auditoria: { erroRede: "auditoriaErroRede" }, auditoriaTermica: { erroRede: "auditoriaTermicaErroRede" },
    auditoriaCartazes: { erroRede: "auditoriaCartazesErroRede" },
    etiquetaTermica: { carregando: "etiquetaTermicaCarregando", sucesso: "etiquetaTermicaSucesso" },
    assistenteImprimirGondola: { impresso: "assistenteImprimirGondolaImpresso" } });
  // quinta leva (formatos de etiqueta, inconsistências, positivação, edição em lote)
  Object.assign(REFS1, { etiquetasImprimirFormato: {}, errosCartaz: {}, positivacaoImagem: {}, cartazEditor: {},
    loteEditar: {}, loteEditarFormato: {}, loteEditarFundo: {} });
  Object.assign(REFS1.etiquetasImprimir = REFS1.etiquetasImprimir || {}, { dialogInconsistencias: "etiquetasImprimirDialogInconsistencias" });
  // aba ERROS da associação de ESL antiga (sem MN-APP-NOVO-ASSOCIA-ESL, histórico fictício)
  Object.assign(REFS1, { eslAssociarErros: { vazio: "eslAssociarErrosVazio" } });
  const ESL1 = V1.find((x) => x.id === "eslAssociar"); if (ESL1) ESL1.ref = R1 + "eslAssociar.jpg";
  // a captura de "Associar etiqueta eletrônica" mostra a aba PRINCIPAL aberta
  const ESLP1 = V1.find((x) => x.id === "eslAssociarPrincipal"); if (ESLP1) ESLP1.ref = R1 + "eslAssociar.jpg";
  Object.entries(REFS1).forEach(([id, st]) => {
    const s = V1.find((x) => x.id === id); if (!s) return;
    s.ref = R1 + id + ".jpg";
    const r = {}; Object.entries(st).forEach(([k, f]) => (r[k] = R1 + f + ".jpg")); s.refs = { ...(s.refs || {}), ...r };
  });
  // Capturas reais do v2 atual na build mockada (Shelf/mocked/v2, dados fictícios); só preenche onde não há captura real
  const R2 = "assets/v2-atual/real/";
  const REFS2 = { loja: {}, bandeira: {}, atividadeLote: {}, atividadeComunicado: {}, atividadeRemocao: {},
    cartazesAvulsos: { vazio: "cartazesAvulsosVazio" }, cartazesLotes: { vazio: "cartazesLotesVazio" }, loteCartazes: {}, fitas: {}, filtros: {},
    cartazDinamica: {}, cartazFormato: {}, cartazFundo: {}, cartazCampos: {}, cartazVisualizar: {},
    assistenteInicio: {}, assistenteTela: {}, assistenteImprimirGondola: {}, seletorImpressora: {},
    leitorEtiqueta: {}, buscaEtiqueta: {}, dialogCriarEtiqueta: {}, leitorEslProduto: {},
    buscarImpressoras: { verificandoBluetooth: "buscarImpressorasVerificandoBluetooth" },
    assistenteComunicados: {}, auditoriaCartazResumo: {}, auditoriaCartazes: {}, auditoriaResumo: {}, auditoriaTermicaTipoEtiqueta: {}, auditoriaTipoEtiqueta: {}, buscaProduto: {}, comunicadoDetalhe: {}, comunicados: {}, consulta: {}, consultaDetalhe: {}, eslPendencias: {}, eslPendenciasPagina: {}, facingConfig: {}, fitaConfig: {}, fitaNova: {}, fitaVisualizar: {}, historicoAvulsos: {}, leitorAuditoria: {}, leitorAuditoriaCartaz: {}, leitorAuditoriaTermica: { impressoraDesconectada: "leitorAuditoriaTermica" }, leitorEslReassociar: {}, leitorFacing: {}, leitorTermico: {}, pratoBusca: {}, pratos: {}, pratosErros: {}, pratosPrincipal: {}, rebaixaBusca: {}, rebaixaDetalhe: {}, rebaixaFormulario: {}, rebaixaFoto: {}, rebaixaFotos: {}, rebaixaProduto: {} };
  // terceira leva (impressora e leitura de código fictícias na build mockada)
  Object.assign(REFS2, { assistenteImpressao: {}, auditoriaFormato: {}, auditoriaImprimir: {}, auditoriaListaImpressao: {},
    eslAssociacaoDigitada: {}, eslExplorador: {}, eslHistorico: {}, eslModo: {}, facingConfirmacao: {}, fitaSucesso: {},
    impressoraManual: {}, leitorRebaixa: {}, loteFormato: {}, loteImprimir: {},
    impressoras: { impressoraConectada: "impressorasImpressoraConectada" }, auditoriaResumo: { dialogConcluir: "auditoriaResumoDialogConcluir" },
    eslBuscaProduto: { resultados: "eslBuscaProdutoResultados" }, eslRevisao: { dialogConfirmar: "eslRevisaoDialogConfirmar" },
    etiquetaTermica: { menuAberto: "etiquetaTermicaMenuAberto" }, fitaVisualizar: { dialogSelecaoImpressora: "fitaVisualizarDialogSelecaoImpressora" },
    leitorAuditoria: { cardPrecoOk: "leitorAuditoriaCardPrecoOk", cardDivergente: "leitorAuditoriaCardDivergente", cardNaoEncontrado: "leitorAuditoriaCardNaoEncontrado" },
    leitorAuditoriaTermica: { impressoraDesconectada: "leitorAuditoriaTermica", cardPrecoOk: "leitorAuditoriaTermicaCardPrecoOk",
      dialogImprimirRegular: "leitorAuditoriaTermicaDialogImprimirRegular", imprimindo: "leitorAuditoriaTermicaImprimindo" },
    leitorEslDesassociar: { comEtiquetas: "leitorEslDesassociarComEtiquetas" } });
  // quarta leva (famílias e multiassociação do ESL, modos de erro do mock, PDF local e impressão sem assistente)
  Object.assign(REFS2, { erroRede: {}, etiquetaFormato: {}, etiquetaCampos: {}, loteEtiquetasConfirmacao: {}, eslProdutoOuFamilia: {},
    eslEscolherFamilia: {}, eslProdutosFamilia: {}, eslAssociacaoFamiliaDigitada: {}, eslMultiRevisao: {}, leitorEslReassociarFamilia: {},
    atividadesLista: { erro: "atividadesListaErro" }, etiquetaDinamica: { dialogConfirmarDinamica: "etiquetaDinamicaDialogConfirmarDinamica" },
    etiquetasImprimir: { sucessoImpressao: "etiquetasImprimirSucessoImpressao" },
    etiquetaTermica: { menuAberto: "etiquetaTermicaMenuAberto", sucesso: "etiquetaTermicaSucesso" },
    leitorEslFamilia: { familiaSelecionada: "leitorEslFamiliaFamiliaSelecionada", enviadoFila: "leitorEslFamiliaEnviadoFila" },
    eslBuscaFamilia: { resultados: "eslBuscaFamiliaResultados" },
    leitorEslMulti: { etiquetaLida: "leitorEslMultiEtiquetaLida", comProdutos: "leitorEslMultiComProdutos" },
    esl: { multiAssociacao: "eslMultiAssociacao" } });
  // quinta leva (busca de cartaz, impressão sem assistente, inconsistências, atividade concluída, edição em lote)
  Object.assign(REFS2, { splash: {}, onboardingPasso1: {}, imprimirFormato: {}, etiquetasImprimirFormato: {}, errosCartaz: {}, atividadeConcluida: {},
    cartazEditor: {}, loteEditar: {}, loteEditarFormato: {}, loteEditarFundo: {},
    buscaCartaz: { resultados: "buscaCartazResultados" },
    configImpressao: { sucessoImpressao: "configImpressaoSucessoImpressao", dialogInconsistenciasVarias: "configImpressaoDialogInconsistenciasVarias" } });
  Object.assign(REFS2.etiquetasImprimir, { dialogInconsistencias: "etiquetasImprimirDialogInconsistencias" });
  Object.entries(REFS2).forEach(([id, st]) => {
    const s = R.find((x) => x.id === id); if (!s) return;
    if (!s.ref || !s.ref.startsWith(R2)) s.ref = R2 + id + ".jpg";
    const r = {}; Object.entries(st).forEach(([k, f]) => (r[k] = R2 + f + ".jpg")); s.refs = { ...r, ...(s.refs || {}) };
  });

  [["v2a", R], ["v1", V1]].forEach(([ver, list]) => list.forEach((s) => {
    if (s.fromXml || s.stub || s._wired) return;
    const r = s.render; s._wired = true;
    s.render = (ctx) => wire(r(ctx), s, ver);
  }));
})();
