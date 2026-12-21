/*
 * Camada de interação do protótipo: dá a cada elemento clicável sem destino (data-go) o comportamento que ele tem no app.
 *  - abas: marcam a aba e, se a tela tiver um estado com o nome da aba, mostram esse estado;
 *  - chips, opções, cartões de escolha, dias do calendário: seleção única no grupo;
 *  - caixas de seleção, itens marcáveis e interruptores: ligam e desligam; "Marcar/Desmarcar todas" agem no grupo;
 *  - + e −: mudam a quantidade ao lado (mínimo 0);
 *  - "Tentar de novo", "Permitir", "Cancelar", "Ler outro"…: mudam o estado da tela como o app faz;
 *  - o resto (lanterna, zoom, trocar câmera, Detalhes…): mensagem curta com o que o app faz.
 */
(function () {
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const post = (m) => { window.dispatchEvent(new CustomEvent("proto", { detail: m })); return parent !== window ? parent.postMessage(m, "*") : null; };
  const toast = (text) => post({ type: "toast", text });
  const go = (screen) => post({ type: "go", screen });
  const setState = (state) => post({ type: "state", state });
  const ICON_WORDS = /\b(add|remove|check|close|refresh|search|print|download|expand_more|expand_less|chevron_left|chevron_right|chevron_down|arrow_back|arrow_forward|check_box|check_box_outline_blank|indeterminate_check_box|radio_button_checked|radio_button_unchecked|toggle_on|toggle_off|keyboard_return|keyboard|flashlight_on|flashlight_off|cameraswitch|zoom_in|flash_auto|flash_on|flash_off|photo|open_in_new|filter_list|receipt|more_vert|edit|delete|tune|sort|link_off|link|undo)\b/g;
  const labelOf = (el) => {
    if (el.getAttribute("aria-label")) return el.getAttribute("aria-label");
    const c = el.cloneNode(true);
    c.querySelectorAll(".icon, .material-symbols-rounded, .gx-img, .count, .badge").forEach((n) => n.remove());
    return (c.textContent || "").replace(ICON_WORDS, " ").replace(/\s+/g, " ").trim();
  };
  const iconOf = (el) => {
    const i = el.querySelector(".icon, .material-symbols-rounded, .gx-img");
    return i ? i.textContent.trim() : (el.textContent || "").trim().match(/^[a-z_]+$/) ? el.textContent.trim() : "";
  };
  const hasState = (cur, id) => cur && cur.screen && (cur.screen.states || ["conteudo"]).includes(id);
  const stateLabel = (id) => (window.STATE_LABELS && window.STATE_LABELS[id]) || "";

  // Estado da tela cujo id ou nome bate com um texto (ex.: aba "Concluídas" → estado "concluidas"/"Concluídas").
  function stateFor(cur, text) {
    const t = norm(text).replace(/\d+/g, "").trim();
    if (!t || !cur || !cur.screen) return null;
    const states = cur.screen.states || [];
    const inv = (cur.screen.inv && cur.screen.inv.states) || [];
    const words = t.split(" ").filter((w) => w.length > 2);
    let best = null, score = 0;
    for (const id of states) {
      const lab = norm(stateLabel(id) + " " + ((inv.find((x) => x.id === id) || {}).label || "") + " " + id.replace(/([A-Z])/g, " $1"));
      const sc = words.filter((w) => lab.includes(w)).length;
      if (sc > score) { best = id; score = sc; }
    }
    return score ? best : null;
  }

  const TAB = ".tab, .tabs > button, .tabs1 > *, .tabs2 > *, .tabs3 > *, .gx-tabs > button, .segmented > button, [role=tab]";
  const PICK_SINGLE = ".chip, .choice, .opt1, .tile-choice, .rd, .gx-chip, .c-day, .today, .cal button, .days button, [data-pick]";
  const PICK_MULTI = ".c-pick, .d-node, .list-item, .gx-ctl, .sw1, .tg, .switch, label.row, .mason1 > *, .thumb";

  function swapIcons(el, on) {
    el.querySelectorAll(".icon").forEach((i) => {
      const t = i.textContent.trim();
      const pairs = { check_box: "check_box_outline_blank", radio_button_checked: "radio_button_unchecked", toggle_on: "toggle_off" };
      for (const [a, b] of Object.entries(pairs)) {
        if (t === a && !on) i.textContent = b;
        else if (t === b && on) i.textContent = a;
        else if (t === "indeterminate_check_box") i.textContent = on ? "check_box" : "check_box_outline_blank";
      }
    });
  }
  const isOn = (el) => el.classList.contains("on") || el.classList.contains("selected") || el.getAttribute("aria-pressed") === "true" || el.getAttribute("aria-checked") === "true" || !!el.querySelector(".icon")?.textContent.trim().match(/^(check_box|radio_button_checked|toggle_on)$/);
  function setOn(el, on) {
    el.classList.toggle("on", on);
    if (el.classList.contains("list-item") || el.classList.contains("choice") || el.classList.contains("c-pick")) el.classList.toggle("selected", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
    const inp = el.querySelector("input[type=checkbox], input[type=radio]");
    if (inp) inp.checked = on;
    const sw = el.querySelector(".switch, .gx-ctl, .sw1");
    if (sw && sw !== el) sw.classList.toggle("on", on);
    swapIcons(el, on);
  }
  const siblingsLike = (el) => {
    const p = el.parentElement;
    if (!p) return [el];
    const cls = [...el.classList][0];
    return [...p.children].filter((c) => (cls ? c.classList.contains(cls) : c.tagName === el.tagName));
  };

  // Quantidade: acha o número mais próximo e soma/subtrai.
  function step(el, delta) {
    let box = el.parentElement;
    for (let k = 0; k < 3 && box; k++, box = box.parentElement) {
      const nums = [...box.querySelectorAll("input, span, div, b, strong, output")].filter((n) => n !== el && !n.contains(el) && n.children.length === 0 && /^\s*\d+\s*$/.test(n.value !== undefined && n.tagName === "INPUT" ? n.value : n.textContent));
      if (nums.length) {
        const n = nums[0];
        const get = () => parseInt(n.tagName === "INPUT" ? n.value : n.textContent, 10) || 0;
        const v = Math.max(0, Math.min(99, get() + delta));
        if (n.tagName === "INPUT") n.value = v; else n.textContent = v;
        return true;
      }
    }
    return false;
  }

  // Ações nomeadas: texto ou ícone → o que o app faz.
  const findState = (cur, re) => ((cur && cur.screen && cur.screen.states) || []).find((id) => re.test(id) || re.test(norm(stateLabel(id))));
  const focusField = (el) => {
    const box = el.closest(".field, .gx-til, .til, .box, .c-field, .a-field, .b-field, .d-field, label") || el.parentElement;
    const inp = (el.control) || (box && box.querySelector("input, textarea, select")) || (el.nextElementSibling && el.nextElementSibling.querySelector && (el.nextElementSibling.matches("input,textarea,select") ? el.nextElementSibling : el.nextElementSibling.querySelector("input, textarea, select")));
    if (!inp) return false;
    document.querySelectorAll(".focused").forEach((n) => n.classList.remove("focused"));
    (box || inp).classList.add("focused");
    inp.focus();
    return true;
  };
  const ACTIONS = [
    [/^(diminuir|aumentar)/, (cur, el) => { step(el, /^aumentar/.test(norm(labelOf(el))) ? 1 : -1); return ""; }],
    [/^digitar codigo|^digitar o codigo|^digite o codigo/, (cur) => { const i = document.querySelector("#root input:not([type=checkbox]):not([type=radio])"); if (i) { i.focus(); i.closest(".field, .search, .box")?.classList.add("focused"); return ""; } const st = findState(cur, /digit|manual|teclado/i); if (st) return setState(st), ""; return "Teclado aberto para digitar o código"; }],
    [/^tirar (outra )?foto|^fotografar|^capturar/, (cur) => { const order = ["comFotos", "limiteFotos", "fotoCapturada", "confirmar"]; const i = order.indexOf(cur && cur.ctx.state); for (const st of order.slice(i + 1)) if (hasState(cur, st)) return setState(st), "Foto tirada"; return "Foto tirada"; }],
    [/^remover( foto.*| da lista| item)?$|^excluir$|^apagar$/, (cur, el) => { const it = el.closest(".thumb, .list-item, li, .card, .c-card, .d-thumb, .d-photo, .a-row, .b-row, .chip"); if (it && it !== el) { it.remove(); return "Removido"; } return "Removido"; }],
    [/ver relatorio em pdf|relatorio em pdf|^ver relatorio/, (cur) => { const st = findState(cur, /pdf|baix/i); if (st && st !== cur.ctx.state) return setState(st), "Baixando o PDF…"; return "Baixando o PDF…"; }],
    [/^conectado$/, () => "Esta impressora já está conectada"],
    [/^adicionar$/, () => (go("impressoras"), "Impressora adicionada")],
    [/^(tentar( de novo| novamente)?|recarregar|atualizar)$|^refresh$/, (cur) => (hasState(cur, "conteudo") && cur.ctx.state !== "conteudo" ? (setState("conteudo"), "Carregado de novo") : "Atualizado agora")],
    [/^permitir|^conceder|^abrir configuracoes/, (cur) => (hasState(cur, "conteudo") ? (setState("conteudo"), "Permissão concedida") : "Abre as configurações do Android")],
    [/^(cancelar|voltar|fechar|ok|entendi|agora nao|nao)$|^close$/, (cur) => (cur && cur.ctx.state !== "conteudo" && hasState(cur, "conteudo") ? (setState("conteudo"), "") : (go("back"), ""))],
    [/^ler outro|^ler outra|^nova leitura|^continuar lendo/, (cur) => (hasState(cur, "conteudo") ? (setState("conteudo"), "Pronto para ler") : "Pronto para ler")],
    [/^marcar todas|^selecionar todas|^marcar todos/, () => { document.querySelectorAll(PICK_MULTI).forEach((n) => setOn(n, true)); return "Todas marcadas"; }],
    [/^desmarcar todas|^desmarcar todos|^limpar/, () => { document.querySelectorAll(PICK_MULTI + ", " + PICK_SINGLE).forEach((n) => setOn(n, false)); document.querySelectorAll("input:not([type=checkbox]):not([type=radio])").forEach((i) => (i.value = "")); return "Seleção limpa"; }],
    [/esqueci minha senha/, () => "Abre a recuperação de senha do Pricefy no navegador"],
    [/^detalhes$|^ver detalhes|^ocultar detalhes|^ver diagnostico|^ver relatorio/, (cur, el) => { const d = el.closest(".card, .notice, .state, .list-item, section, .c-card, .d-card, .b-card")?.querySelector("details, .details, [hidden]"); if (d) { d.hidden = !d.hidden; if (d.tagName === "DETAILS") d.open = !d.open; return ""; } return "Mostra o código e a mensagem técnica do erro"; }],
    [/^trocar$|^trocar impressora|^escolher impressora/, () => (go("impressoras"), "")],
    [/^conectar$|^conectar impressora/, () => "Conectando à impressora…"],
    [/^desconectar/, () => "Impressora desconectada"],
    [/^buscar$/, () => "Procurando impressoras por perto…"],
    [/imprimir teste/, () => "Página de teste enviada"],
    [/ativar bluetooth/, () => "Bluetooth ligado"],
    [/adicionar por endereco/, () => (go("impressoraManual"), "")],
    [/^pdf$|download|^baixar/, () => "PDF baixado em Downloads"],
    [/^imprimir/, () => "Enviado para a impressora"],
    [/^desfazer/, () => "Alterações desfeitas"],
    [/ver produtos da familia/, () => (go("eslProdutosFamilia"), "")],
    [/selecionar familia/, (cur) => (hasState(cur, "familiaSelecionada") ? (setState("familiaSelecionada"), "Família selecionada") : (hasState(cur, "lerEtiqueta") ? (setState("lerEtiqueta"), "Família selecionada") : "Família selecionada"))],
    [/^filtros?$/, () => (go("filtros"), "")],
    [/^ver$/, () => "Abre a foto em tela cheia"],
    [/^abrir o portal/, () => "Abre o Portal do Cliente no navegador"],
    [/^(salvar|confirmar|enviar|associar|aplicar)/, (cur, el) => { const t = norm(labelOf(el)); for (const s of ["enviando", "salvando", "sucesso", "enviado", "salvo"]) if (hasState(cur, s) && cur.ctx.state !== s) return setState(s), ""; return labelOf(el) + ": feito"; }],
  ];
  const ICONS = {
    flashlight_on: "Lanterna ligada", flashlight_off: "Lanterna desligada", cameraswitch: "Câmera trocada", zoom_in: "Zoom 2x", "1x": "Zoom 2x", "2x": "Zoom 3x", "3x": "Zoom 1x",
    flash_auto: "Flash: automático", flash_on: "Flash ligado", flash_off: "Flash desligado", photo: "Foto tirada", photo_camera: "Foto tirada",
    keyboard: "Digite o código", keyboard_return: "Código enviado", barcode_scanner: "Câmera aberta para ler o código", chevron_left: "Mês anterior", chevron_right: "Próximo mês",
    more_vert: "Mais opções", edit: "Editar", delete: "Removido", tune: "Ajustes", sort: "Ordenar", search: "Buscando…", open_in_new: "Abre no navegador", filter_list: "Filtros",
  };

  window.INTERACT = function (e, cur) {
    if (e.target.closest("input, textarea, select, details > summary")) return;
    const el = e.target.closest("button, a, label, [role=button], [role=tab], .chip, .tab, .choice, .c-pick, .d-node, .list-item, .gx-ctl, .gx-item, .gx-comp, .gx-link, .row1, .mc, .r, .card");
    if (!el || el.disabled || el.closest("[aria-disabled=true]")) return;
    if (el.tagName === "A") e.preventDefault();
    if (el.tagName === "LABEL" && el.querySelector("input:not([type=checkbox]):not([type=radio])")) return; // campo de texto: só foca
    const text = labelOf(el);
    const t = norm(text);
    const icon = iconOf(el);
    // rótulo de campo: põe o cursor no campo (como tocar no TextInputLayout)
    if ((el.tagName === "LABEL" && !el.querySelector("input[type=checkbox], input[type=radio], .switch, .mk") && !el.matches(".gx-ctl, .sw1, .tg, .opt1, .rd, label.row")) || el.matches(".floating")) {
      if (focusField(el)) return;
    }

    // abas
    if (el.matches(TAB) || (el.parentElement && /tabs/.test(el.parentElement.className))) {
      siblingsLike(el).forEach((s) => s.classList.toggle("on", s === el));
      siblingsLike(el).forEach((s) => s.setAttribute("aria-selected", s === el ? "true" : "false"));
      const st = stateFor(cur, text);
      if (st && st !== cur.ctx.state) setState(st);
      return;
    }
    // + / −
    if (/^(add|remove)$/.test(icon) && !t) return void (step(el, icon === "add" ? 1 : -1) || toast(icon === "add" ? "Quantidade +1" : "Quantidade −1"));
    if (/^[+−-]$/.test((el.textContent || "").trim())) return void step(el, el.textContent.trim() === "+" ? 1 : -1);
    // ações com nome
    for (const [re, fn] of ACTIONS) {
      if (re.test(t) || (!t && re.test(icon))) {
        const msg = fn(cur, el);
        if (msg) toast(msg);
        return;
      }
    }
    // seleção única (chips, opções, dias)
    if (el.matches(PICK_SINGLE) || /^\d{1,2}$/.test((el.textContent || "").trim())) {
      siblingsLike(el).forEach((s) => setOn(s, s === el));
      const st = el.classList.contains("chip") ? stateFor(cur, text) : null;
      if (st && st !== cur.ctx.state && /^(filtro|so|aba)/i.test(st)) setState(st);
      return;
    }
    // marcar / desmarcar
    if (el.matches(PICK_MULTI) || el.querySelector(".switch, input[type=checkbox], .mk") || /check_box|radio_button|toggle_/.test(el.textContent)) {
      const radio = /radio_button/.test(el.textContent) || el.classList.contains("radio") || el.querySelector("input[type=radio]");
      if (radio) siblingsLike(el).forEach((s) => setOn(s, s === el));
      else setOn(el, !isOn(el));
      return;
    }
    // ícones conhecidos
    if (ICONS[icon] && !t) return void toast(ICONS[icon]);
    if (ICONS[(el.textContent || "").trim()]) return void toast(ICONS[el.textContent.trim()]);
    // cartões e linhas de lista sem destino: seleção
    if (/relatorio em pdf/.test(t)) return void toast(ACTIONS.find(([re]) => re.test("ver relatorio em pdf"))[1](cur, el));
    if (el.matches(".gx-item, .gx-comp, .row1, .mc, .r, .card")) return void toast(text ? text.slice(0, 40) + " · selecionado" : "Selecionado");
    // qualquer outro botão
    if (text || icon) toast((text || ICONS[icon] || icon).slice(0, 50) + ": feito");
  };
})();
