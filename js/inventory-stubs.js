/*
 * Liga o inventário (js/inventory.js, levantado do código) ao protótipo:
 *  - toda tela do inventário que ainda não foi reproduzida entra na versão dela como tela navegável "a reproduzir",
 *    com classe, layout, de onde se chega e as variações em tempo de execução (viram estados do seletor);
 *  - telas já reproduzidas ganham as variações do inventário no painel lateral;
 *  - no v2 novo, cada tela do v1/v2 atual sem equivalente aparece como "a desenhar", dizendo o que ela substitui.
 * Carregar depois de todos os screens-*.js.
 */
(function () {
  const INV = window.INVENTORY;
  if (!INV) return;
  const ic = (n, s = "") => `<span class="icon" style="${s}">${n}</span>`;
  const L = window.STATE_LABELS;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const statesOf = (e) => (e.states && e.states.length ? e.states : [{ id: "conteudo", label: "Conteúdo" }]);
  const stateIds = (e) => statesOf(e).map((s) => s.id);

  function variantsHtml(e, current) {
    const st = statesOf(e);
    if (st.length < 2) return "";
    return `<ul class="inv-var">${st.map((s) => `<li class="${s.id === current ? "on" : ""}"><b>${esc(s.label || s.id)}</b>${s.when ? `<span>Quando: ${esc(s.when)}</span>` : ""}${s.shows ? `<span>Mostra: ${esc(s.shows)}</span>` : ""}${s.hides ? `<span>Esconde: ${esc(s.hides)}</span>` : ""}</li>`).join("")}</ul>`;
  }

  function card(e, ctx, ver) {
    const cur = statesOf(e).find((s) => s.id === ctx.state) || statesOf(e)[0];
    return `<div class="inv-card">
      <div class="inv-h">${ic("construction", "color:#F19718")}Tela ${ver === "novo" ? "a desenhar no v2 novo" : "ainda não reproduzida"}</div>
      <div class="inv-t">${esc(e.title)}</div>
      ${e.cls ? `<code>${esc(e.cls)}</code>` : ""}
      ${e.layout ? `<div class="inv-k">Layout</div><code>${esc(e.layout)}</code>` : ""}
      ${e.from && e.from.length ? `<div class="inv-k">Abre a partir de</div><div class="inv-from">${e.from.map((f) => `<button data-go="${esc(f)}">${esc(f)}</button>`).join("")}</div>` : ""}
      ${e.reachable === false ? `<div class="inv-warn">${ic("block")}Nenhum caminho do app abre esta tela (código morto ou inalcançável).</div>` : ""}
      ${statesOf(e).length > 1 ? `<div class="inv-k">Estado atual: ${esc(cur.label || cur.id)}</div>${variantsHtml(e, cur.id)}` : ""}
      ${e.replaces ? `<div class="inv-k">Substitui</div><div>${esc(e.replaces)}</div>` : ""}
    </div>`;
  }

  // Telas desenhadas a partir do XML real (js/gen-layouts.js, gerado por tools/gen_layouts.py)
  const GEN = window.GEN || { v1: {}, v2a: {} };
  const TAB_IDS = ["atividades", "cartazes", "etiquetas", "esl", "menu"];
  function genScreen(ver, e, g0, ctx) {
    let g = g0;
    const hasBar = /gx-toolbar|gx-appbar/.test(g.html);
    let top = "", bottom = "";
    if (ver === "v1" && e.kind === "fragment" && !hasBar) {
      top = `<div class="tb"><button data-go="menu" aria-label="Menu">${ic("menu")}</button><div class="t">${esc(e.title)}</div></div>`;
    }
    if (ver === "v2a" && e.kind === "fragment" && !hasBar && (e.from || []).some((f) => TAB_IDS.includes(f)) && window.V2A_SHELL) {
      top = window.V2A_SHELL.header(ctx);
      bottom = window.V2A_SHELL.bnav((e.from || []).find((f) => TAB_IDS.includes(f)) || "");
    }
    // título da toolbar vem do código (setTitle) quando o XML não tem: usa o título do inventário
    const html0 = g.html.replace(/(<div class="gx-toolbar"[^>]*>(?:<button class="gx-ib" data-go="back">.*?<\/button>)?)(?!<span class=gx-tt>)/, `$1<span class=gx-tt>${esc(e.title)}</span>`);
    g = Object.assign({}, g, { html: html0 });
    const body = `<div class="gx-root">${g.html}</div>`;
    const wrap = e.kind === "dialog" ? `<div class="gx-dialog-scrim"><div class="gx-dialog">${g.html}</div></div>` : e.kind === "sheet" ? `<div class="gx-dialog-scrim bottom"><div class="gx-sheet">${g.html}</div></div>` : body;
    return `<div class="gx gx-${ver}${ver === "v1" ? " v1" : " v2a"}">${top}${wrap}${bottom}</div>`;
  }
  // Componentes genéricos sem layout próprio (diálogos do sistema e popups do módulo de componentes)
  const GENERIC = {
    carregando: () => `<div class="gx-dialog-scrim"><div class="gx-dialog" style="flex-direction:row;align-items:center;gap:20px;padding:24px"><div class="gx-spin"></div><div class="gx-tx" style="font-size:16px">Carregando</div></div></div>`,
    dialogSimples: () => `<div class="gx-dialog-scrim"><div class="gx-dialog"><div class="gx-tx" style="font:500 20px Roboto;margin-bottom:12px">Aviso</div><div class="gx-tx" style="color:#555">Mensagem do aplicativo para o usuário.</div><div class="gx-row" style="justify-content:flex-end;margin-top:20px;gap:8px"><button class="gx-btn text" data-go="back">Cancelar</button><button class="gx-btn text" data-go="back">OK</button></div></div></div>`,
    popup: () => `<div class="gx-dialog-scrim"><div class="gx-dialog" style="align-items:center;text-align:center"><span class="icon" style="font-size:56px;color:#D43D4C">error</span><div class="gx-tx" style="font:700 20px Roboto;margin:8px 0">Oops!</div><div class="gx-tx" style="color:#555">Não foi possível concluir a operação. Tente novamente.</div><button class="gx-btn filled" style="margin-top:20px;align-self:stretch;background:#0B877D" data-go="back">Entendi</button></div></div>`,
    problemasAcesso: () => `<div class="gx-dialog-scrim"><div class="gx-dialog" style="align-items:center;text-align:center"><span class="icon" style="font-size:56px;color:#EF8943">help</span><div class="gx-tx" style="font:700 20px Roboto;margin:8px 0">Problemas de acesso?</div><div class="gx-tx" style="color:#555">Verifique o ambiente, o usuário e a senha. Se continuar, fale com o administrador.</div><button class="gx-btn filled" style="margin-top:20px;align-self:stretch;background:#0B877D" data-go="back">Entendi</button></div></div>`,
    testeNovaUi: () => `<div class="gx-root" style="padding:24px;gap:12px"><div class="gx-tx" style="font:500 18px Roboto">Tela de teste de componentes</div><div class="gx-tx" style="color:#666">Usada só por desenvolvedores (example_components); nenhum caminho do app abre esta tela.</div><button class="gx-btn filled" style="background:#0B877D">Botão</button><button class="gx-btn outlined">Botão contornado</button><div class="gx-input"><input placeholder="Campo de texto"></div></div>`,
  };

  const shells = {
    v1: (e, ctx) => GEN.v1[e.id] ? genScreen("v1", e, GEN.v1[e.id], ctx) : GENERIC[e.id] ? `<div class="gx v1">${GENERIC[e.id]()}</div>` : `<div class="v1"><div class="tb"><button data-go="back">${ic("arrow_back")}</button><div class="t">${esc(e.title)}</div></div><div class="body">${card(e, ctx, "v1")}</div></div>`,
    v2a: (e, ctx) =>
      GEN.v2a[e.id] ? genScreen("v2a", e, GEN.v2a[e.id], ctx) : GENERIC[e.id] ? `<div class="gx v2a">${GENERIC[e.id]()}</div>` : e.origin === "herdado"
        ? shells.v1(e, ctx)
        : `<div class="v2a"><div class="hdr back"><button data-go="back">${ic("arrow_back", "font-size:24px")}</button><span class="t">${esc(e.title)}</span></div><div class="body">${card(e, ctx, "v2a")}</div></div>`,
    novo: (e, ctx) =>
      window.UI.scaffold(ctx, { top: window.UI.topBar(ctx, { title: e.title, subtitle: ctx.store }), body: `<div class="content">${card(e, ctx, "novo")}</div>` }),
  };

  // Registra labels de estado vindos do inventário
  ["v1", "v2a"].forEach((v) => (INV[v] || []).forEach((e) => statesOf(e).forEach((s) => { if (!L[s.id] && s.label) L[s.id] = s.label; })));

  function merge(ver, list) {
    const reg = window.REG[ver];
    list.forEach((e) => {
      const have = reg.find((x) => x.id === e.id);
      if (have && have.stub) {
        // tela que só tinha o aviso genérico: passa a usar a ficha do inventário
        const gen = GEN[ver] && GEN[ver][e.id];
        Object.assign(have, { title: e.title || have.title, group: have.group, cls: e.cls || have.cls, states: stateIds(e), implStates: ["conteudo"], inv: e, gen, fromXml: !!gen || !!GENERIC[e.id], stub: !gen && !GENERIC[e.id], render: (ctx) => shells[ver](e, ctx) });
        return;
      }
      if (have) {
        have.implStates = have.states || ["conteudo"];
        if (statesOf(e).length > 1) have.states = [...new Set([...have.implStates, ...stateIds(e)])];
        // tela já reproduzida: soma as variações do código ao painel (e ao seletor, se ainda não houver)
        have.inv = e;
        return;
      }
      const gen = GEN[ver] && GEN[ver][e.id];
      reg.push({ id: e.id, group: e.group || "Outros", title: e.title, states: stateIds(e), implStates: ["conteudo"], cls: e.cls, inv: e, gen, fromXml: !!gen || !!GENERIC[e.id], stub: !gen && !GENERIC[e.id], render: (ctx) => shells[ver](e, ctx) });
    });
  }
  merge("v1", INV.v1 || []);
  merge("v2a", INV.v2a || []);

  // v2 novo: tudo que existe no v1 ou no v2 atual e ainda não tem tela nova vira "a desenhar"
  const seen = new Set(window.REG.novo.map((x) => x.id));
  const EQUIV_NOVO = { leitorCartaz: 1, cartazFundo: 1, imprimirFormato: 1, configImpressao: 1, loteFormato: 1, menu: 1, bandeira: 1, buscarImpressoras: 1, impressoraManual: 1 };
  [...(INV.v2a || []), ...(INV.v1 || [])].forEach((e) => {
    if (seen.has(e.id) || EQUIV_NOVO[e.id] || e.reachable === false) return;
    seen.add(e.id);
    const ne = { ...e, replaces: `${e.title} — ${e.cls || ""}` };
    window.REG.novo.push({ id: e.id, group: e.group || "Outros", title: e.title, states: ["conteudo", "carregando", "vazio", "erro", "offline"], cls: "A desenhar · substitui " + (e.cls || e.title), inv: e, stub: true, render: (ctx) => shells.novo(ne, ctx) });
  });

  // Ordena por grupo para a lista lateral ficar organizada (Acesso e Início primeiro)
  const ORDER = ["Acesso", "Início", "Cartazes", "Cartazes (herdadas do v1)", "Etiquetas", "Etiquetas térmicas", "Auditoria", "Etiquetas eletrônicas", "Pratos", "Facing", "Fitas", "Rebaixa", "Consulta de produto", "Comunicados", "Histórico", "Positivação", "Impressão", "Ajuda", "Configurações", "Menu lateral", "Mais", "Padrões", "Outros"];
  const rank = (g) => { const i = ORDER.indexOf(g); return i < 0 ? 50 : i; };
  ["v1", "v2a", "novo"].forEach((v) => {
    const r = window.REG[v];
    const pos = new Map(r.map((x, i) => [x, i]));
    r.sort((a, b) => rank(a.group) - rank(b.group) || pos.get(a) - pos.get(b));
  });

  window.INV_VARIANTS = variantsHtml;
})();
