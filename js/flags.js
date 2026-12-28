/*
 * Parâmetros e features que mudam telas (catálogo + motor).
 *
 * - ITEMS: cada feature (MN-APP-*, AC-APP-*) e cada parâmetro da loja/cliente, com tipo, padrão,
 *   descrição e origem no código (arquivo:linha) no v1 e no v2.
 * - SCREENS[ver][tela]: os efeitos de cada item naquela tela. Um efeito é aplicado quando o valor
 *   atual bate com `when` e pode:
 *     hide  — esconder um card, aba, botão ou item (por texto, seletor ou data-id);
 *     go    — mudar o destino de um botão;
 *     toast — trocar a ação de um botão por uma mensagem (mudança de comportamento);
 *     state — trocar o estado da tela (só quando a variação é de fato um estado);
 *     text  — trocar o texto de um elemento (ex.: "Etiquetas" vira "Conferência de etiquetas");
 *     attr  — mudar atributos (ex.: campos somente leitura, opções desabilitadas);
 *     tag   — marcar um elemento com um selo (comportamento que não aparece de outro jeito).
 * - Os valores vêm da URL (#flags=CODIGO:valor,...) e valem em todas as telas, como a configuração
 *   da loja. O app.html coloca o mapa completo (padrão + alterações) em ctx.flags; os renderizadores
 *   podem ler ctx.flags direto, e depois do desenho o motor aplica os efeitos do catálogo.
 *
 * O catálogo propriamente dito fica em js/flags-catalogo.js.
 */
(function () {
  const ITEMS = {};
  const SCREENS = { v1: {}, v2a: {}, novo: {} };

  // Registra um item do catálogo.
  function item(code, def) {
    ITEMS[code] = Object.assign({ code, kind: "feature", type: "bool", default: true }, def);
  }
  // Liga efeitos de um item às telas de uma versão. ids: string ou lista.
  // code pode ser uma lista: o efeito depende de vários itens (when recebe todos os valores) e aparece no
  // editor em cada um deles, mas é aplicado uma vez só.
  function on(ver, ids, code, effects) {
    const codes = Array.isArray(code) ? code : [code];
    (Array.isArray(ids) ? ids : [ids]).forEach((id) => {
      const l = (SCREENS[ver][id] = SCREENS[ver][id] || []);
      (Array.isArray(effects) ? effects : [effects]).forEach((e) => l.push(Object.assign({ code: codes[0], codes }, e)));
    });
  }

  // ---------- valores ----------
  const enc = (v) => (v === true ? "1" : v === false ? "0" : String(v));
  function cast(def, raw) {
    if (def.type === "bool") return raw === "1" || raw === "true";
    if (def.type === "number") return Number(raw);
    return raw;
  }
  // "A:0,B:valor" -> { A: false, B: "valor" } (só os itens conhecidos)
  function parse(str) {
    const out = {};
    String(str || "").split(",").filter(Boolean).forEach((p) => {
      const i = p.indexOf(":"); if (i < 0) return;
      const code = decodeURIComponent(p.slice(0, i)), def = ITEMS[code];
      if (def) out[code] = cast(def, decodeURIComponent(p.slice(i + 1)));
    });
    return out;
  }
  function stringify(over) {
    return Object.entries(over).filter(([c, v]) => ITEMS[c] && v !== ITEMS[c].default)
      .map(([c, v]) => `${encodeURIComponent(c)}:${encodeURIComponent(enc(v))}`).join(",");
  }
  function values(over) {
    const v = {};
    Object.values(ITEMS).forEach((d) => (v[d.code] = d.default));
    return Object.assign(v, over || {});
  }

  // ---------- consulta ----------
  const effectsOf = (ver, id) => SCREENS[ver] && SCREENS[ver][id] || [];
  function codesFor(ver, id) {
    return [...new Set(effectsOf(ver, id).flatMap((e) => e.codes || [e.code]))].filter((c) => ITEMS[c]);
  }
  // when: valor que liga o efeito (padrão: false, ou seja, "sem a feature"), ou função (valor, todos os valores)
  const matches = (e, val, all) => (typeof e.when === "function" ? !!e.when(val, all || {}) : (e.when === undefined ? val === false : val === e.when));

  // Estado que a configuração impõe (aplicado só quando a tela está no estado padrão).
  function stateFor(ver, id, flags, cur, first) {
    if (cur !== first) return null;
    const e = effectsOf(ver, id).find((x) => x.state && matches(x, flags[x.code], flags));
    return e ? e.state : null;
  }

  // ---------- aplicação no DOM ----------
  const CLICK = "button, a, [data-go], [data-state], [data-toast], .card, .list-item, li, .tab, .chip, .gx-box, .tile-card, .menu-item, tr";
  const norm = (t) => String(t || "").replace(/\s+/g, " ").trim().toLowerCase();
  function targets(root, spec) {
    if (!spec) return [];
    if (Array.isArray(spec)) return spec.flatMap((x) => targets(root, x));
    if (typeof spec === "object" && spec.sel) {
      let l = [];
      try { l = [...root.querySelectorAll(spec.sel)]; } catch (e) { l = []; }
      return spec.filter ? l.filter((el) => norm(el.textContent).includes(norm(spec.filter))) : l;
    }
    if (typeof spec === "object" && spec.id) return [...root.querySelectorAll(`[data-id="${spec.id}"]`)];
    const want = norm(typeof spec === "object" ? spec.text : spec);
    const exact = typeof spec === "object" && spec.exact;
    const found = new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = norm(n.nodeValue);
      if (!t || (exact ? t !== want : !t.includes(want))) continue;
      const host = n.parentElement && (n.parentElement.closest(typeof spec === "object" && spec.up ? spec.up : CLICK) || n.parentElement);
      if (host && root.contains(host) && host !== root) found.add(host);
    }
    // fica com os mais externos (um card inteiro, não o texto e o card)
    return [...found].filter((el) => ![...found].some((o) => o !== el && o.contains(el)));
  }
  function apply(root, ver, id, flags) {
    const hits = [];
    effectsOf(ver, id).forEach((e) => {
      if (!ITEMS[e.code] || !matches(e, flags[e.code], flags)) return;
      if (e.hide) targets(root, e.hide).forEach((el) => { el.style.display = "none"; el.dataset.flagHidden = e.code; hits.push(e.code); });
      if (e.go) targets(root, e.go.on).forEach((el) => { el.setAttribute("data-go", e.go.to); el.removeAttribute("data-state"); el.dataset.flag = e.code; hits.push(e.code); });
      if (e.toast) targets(root, e.toast.on).forEach((el) => { el.removeAttribute("data-go"); el.removeAttribute("data-state"); el.setAttribute("data-toast", e.toast.msg); el.dataset.flag = e.code; hits.push(e.code); });
      if (e.attr) targets(root, e.attr.on).forEach((el) => { Object.entries(e.attr.set).forEach(([k, val]) => el.setAttribute(k, val)); el.dataset.flag = e.code; hits.push(e.code); });
      if (e.text) targets(root, e.text.on).forEach((el) => {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), want = norm(e.text.from || (typeof e.text.on === "object" ? e.text.on.text : e.text.on));
        for (let n = w.nextNode(); n; n = w.nextNode()) if (norm(n.nodeValue).includes(want)) { n.nodeValue = e.text.to; break; }
        el.dataset.flag = e.code; hits.push(e.code);
      });
      if (e.tag) targets(root, e.tag.on).forEach((el) => {
        const b = document.createElement("span");
        b.className = "flag-tag"; b.textContent = e.tag.label; b.title = `${e.code}: ${e.tag.label}`;
        el.appendChild(b); hits.push(e.code);
      });
    });
    return hits;
  }

  window.FLAGS = { ITEMS, SCREENS, item, on, parse, stringify, values, codesFor, effectsOf, stateFor, apply, targets };
})();
