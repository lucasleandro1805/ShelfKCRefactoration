/*
 * v2 novo: todo botão ou link sem ação ganha uma ação declarada no próprio HTML
 * (data-go = abre tela, data-state = muda o estado da tela, data-toast = mensagem do app).
 * Segue as mesmas regras de js/interactions.js (INTERACT), que continua cuidando do efeito visual
 * (marcar, alternar, somar quantidade); o data-toast é a mensagem quando não há efeito melhor.
 */
(function () {
  const L = window.REG && window.REG.novo;
  if (!L || typeof document === "undefined") return;
  const ids = new Set(L.map((s) => s.id));
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const ICON_WORDS = /\b(add|remove|check|close|refresh|search|print|download|expand_more|expand_less|chevron_left|chevron_right|chevron_down|arrow_back|arrow_forward|check_box|check_box_outline_blank|indeterminate_check_box|radio_button_checked|radio_button_unchecked|toggle_on|toggle_off|keyboard_return|keyboard|flashlight_on|flashlight_off|cameraswitch|zoom_in|flash_auto|flash_on|flash_off|photo|open_in_new|filter_list|receipt|more_vert|edit|delete|tune|sort|link_off|link|undo)\b/g;
  const labelOf = (el) => {
    if (el.getAttribute("aria-label")) return el.getAttribute("aria-label");
    const c = el.cloneNode(true);
    c.querySelectorAll(".icon, .material-symbols-rounded, .gx-img, .count, .badge").forEach((n) => n.remove());
    return (c.textContent || "").replace(ICON_WORDS, " ").replace(/\s+/g, " ").trim();
  };
  const iconOf = (el) => {
    const i = el.querySelector(".icon, .material-symbols-rounded, .gx-img");
    const t = (el.textContent || "").trim();
    return i ? i.textContent.trim() : /^[a-z_]+$/.test(t) ? t : "";
  };
  const stateLabel = (id) => (window.STATE_LABELS && window.STATE_LABELS[id]) || "";
  function stateFor(s, text) {
    const t = norm(text).replace(/\d+/g, "").trim();
    if (!t) return null;
    const inv = (s.inv && s.inv.states) || [];
    const words = t.split(" ").filter((w) => w.length > 2);
    let best = null, score = 0;
    for (const id of s.states || []) {
      const lab = norm(stateLabel(id) + " " + ((inv.find((x) => x.id === id) || {}).label || "") + " " + id.replace(/([A-Z])/g, " $1"));
      const sc = words.filter((w) => lab.includes(w)).length;
      if (sc > score) { best = id; score = sc; }
    }
    return score ? best : null;
  }
  const TAB = ".tab, .tabs > button, .tabs1 > *, .tabs2 > *, .tabs3 > *, .gx-tabs > button, .segmented > button, [role=tab]";
  const PICK = ".chip, .choice, .opt1, .tile-choice, .rd, .gx-chip, .c-day, .today, .cal button, .days button, [data-pick], .c-pick, .d-node, .list-item, .gx-ctl, .sw1, .tg, .switch, label.row, .mason1 > *, .thumb";
  const ICONS = {
    flashlight_on: "Lanterna ligada", flashlight_off: "Lanterna desligada", cameraswitch: "Câmera trocada", zoom_in: "Zoom 2x",
    flash_auto: "Flash: automático", flash_on: "Flash ligado", flash_off: "Flash desligado", photo: "Foto tirada", photo_camera: "Foto tirada",
    keyboard: "Digite o código", keyboard_return: "Código enviado", barcode_scanner: "Câmera aberta para ler o código", chevron_left: "Mês anterior", chevron_right: "Próximo mês",
    more_vert: "Mais opções", edit: "Editar", delete: "Removido", tune: "Ajustes", sort: "Ordenar", search: "Buscando…", open_in_new: "Abre no navegador", filter_list: "Filtros",
    add: "Quantidade aumentada", remove: "Quantidade diminuída", close: "Fechado", arrow_back: "Voltar", expand_more: "Mostrar mais", expand_less: "Mostrar menos",
  };
  // [texto, decisão(tela, estado atual, rótulo)] → { go, state, toast }
  const has = (s, st) => (s.states || ["conteudo"]).includes(st);
  const back = (s, st) => (st !== "conteudo" && has(s, "conteudo") ? { state: "conteudo" } : { go: "back" });
  const RULES = [
    [/^(diminuir|aumentar)/, (s, st, t) => ({ toast: /^aumentar/.test(t) ? "Quantidade aumentada" : "Quantidade diminuída" })],
    [/^digitar codigo|^digitar o codigo|^digite o codigo/, (s) => { const x = (s.states || []).find((id) => /digit|manual|teclado/i.test(id)); return x ? { state: x } : { toast: "Teclado aberto para digitar o código" }; }],
    [/^tirar (outra )?foto|^fotografar|^capturar/, (s, st) => { const o = ["comFotos", "limiteFotos", "fotoCapturada", "confirmar"]; const x = o.slice(o.indexOf(st) + 1).find((id) => has(s, id)); return x ? { state: x, toast: "Foto tirada" } : { toast: "Foto tirada" }; }],
    [/^remover( foto.*| da lista| item)?$|^excluir$|^apagar$/, () => ({ toast: "Removido" })],
    [/ver relatorio em pdf|relatorio em pdf|^ver relatorio$/, (s, st) => { const x = (s.states || []).find((id) => /pdf|baix/i.test(id)); return x && x !== st ? { state: x, toast: "Baixando o PDF…" } : { toast: "Baixando o PDF…" }; }],
    [/^confirmar codigo/, () => ({ toast: "Código lido: etiqueta adicionada à lista" })],
    [/^conectado$/, () => ({ toast: "Esta impressora já está conectada" })],
    [/^adicionar$/, () => (ids.has("impressoras") ? { go: "impressoras", toast: "Impressora adicionada" } : { toast: "Adicionado" })],
    [/^(tentar( de novo| novamente)?|recarregar|atualizar)$|^refresh$/, (s, st) => (st !== "conteudo" && has(s, "conteudo") ? { state: "conteudo", toast: "Carregado de novo" } : { toast: "Atualizado agora" })],
    [/^permitir|^conceder|^abrir configuracoes/, (s, st) => (st !== "conteudo" && has(s, "conteudo") ? { state: "conteudo", toast: "Permissão concedida" } : { toast: "Abre as configurações do Android" })],
    [/^(cancelar|voltar|fechar|ok|entendi|agora nao|nao)$|^close$/, back],
    [/^ler outro|^ler outra|^nova leitura|^continuar lendo/, (s, st) => (st !== "conteudo" && has(s, "conteudo") ? { state: "conteudo", toast: "Pronto para ler" } : { toast: "Pronto para ler" })],
    [/^marcar todas|^selecionar todas|^marcar todos/, () => ({ toast: "Todas marcadas" })],
    [/^desmarcar todas|^desmarcar todos|^limpar/, () => ({ toast: "Seleção limpa" })],
    [/esqueci minha senha/, () => ({ toast: "Abre a recuperação de senha do Pricefy no navegador" })],
    [/^detalhes$|^ver detalhes|^ocultar detalhes|^ver diagnostico/, () => ({ toast: "Mostra o código e a mensagem técnica do erro" })],
    [/^trocar$|^trocar impressora|^escolher impressora/, () => (ids.has("impressoras") ? { go: "impressoras" } : { toast: "Escolha a impressora" })],
    [/^conectar$|^conectar impressora/, () => ({ toast: "Conectando à impressora…" })],
    [/^desconectar/, () => ({ toast: "Impressora desconectada" })],
    [/^buscar$/, () => ({ toast: "Procurando impressoras por perto…" })],
    [/imprimir teste/, () => ({ toast: "Página de teste enviada" })],
    [/ativar bluetooth/, () => ({ toast: "Bluetooth ligado" })],
    [/adicionar por endereco/, () => (ids.has("impressoraManual") ? { go: "impressoraManual" } : { toast: "Adicionar impressora por endereço" })],
    [/^pdf$|download|^baixar/, () => ({ toast: "PDF baixado em Downloads" })],
    [/^imprimir/, () => ({ toast: "Enviado para a impressora" })],
    [/^desfazer/, () => ({ toast: "Alterações desfeitas" })],
    [/ver produtos da familia/, () => (ids.has("eslProdutosFamilia") ? { go: "eslProdutosFamilia" } : { toast: "Produtos da família" })],
    [/selecionar familia/, (s) => (has(s, "familiaSelecionada") ? { state: "familiaSelecionada", toast: "Família selecionada" } : has(s, "lerEtiqueta") ? { state: "lerEtiqueta", toast: "Família selecionada" } : { toast: "Família selecionada" })],
    [/^filtros?$/, () => (ids.has("filtros") ? { go: "filtros" } : { toast: "Filtros" })],
    [/^ver$/, () => ({ toast: "Abre a foto em tela cheia" })],
    [/^abrir o portal/, () => ({ toast: "Abre o Portal do Cliente no navegador" })],
    [/^(salvar|confirmar|enviar|associar|aplicar)/, (s, st, t, label) => { const x = ["enviando", "salvando", "sucesso", "enviado", "salvo"].find((id) => has(s, id) && id !== st); return x ? { state: x } : { toast: label + ": feito" }; }],
  ];
  function decide(s, st, el) {
    const label = labelOf(el), t = norm(label), icon = iconOf(el);
    if (el.matches(TAB) || (el.parentElement && /tabs/.test(el.parentElement.className))) {
      const x = stateFor(s, label);
      return x && x !== st ? { state: x } : { toast: "Aba " + (label || "aberta") + (x ? "" : " aberta") };
    }
    if (/^(add|remove)$/.test(icon) && !t) return { toast: ICONS[icon] };
    if (/^[+−-]$/.test((el.textContent || "").trim())) return { toast: el.textContent.trim() === "+" ? "Quantidade aumentada" : "Quantidade diminuída" };
    for (const [re, fn] of RULES) if (re.test(t) || (!t && re.test(icon))) return fn(s, st, t, label);
    if (el.matches(PICK) || /check_box|radio_button|toggle_/.test(el.textContent || "")) return { toast: (label ? label.slice(0, 40) + ": " : "") + "selecionado" };
    if (ICONS[icon] && !t) return { toast: ICONS[icon] };
    return { toast: label ? label.slice(0, 50) + ": feito" : "Feito" };
  }
  function wire(html, s, st) {
    if (typeof html !== "string" || !/<(button|a)\b/.test(html)) return html;
    const tpl = document.createElement("template"); tpl.innerHTML = html; let changed = false;
    tpl.content.querySelectorAll("button, a").forEach((b) => {
      if (b.disabled || b.closest("[data-go],[data-toast],[data-state],[data-select]") || b.querySelector("[data-go],[data-toast]") || b.hasAttribute("data-print-btn")) return;
      const d = decide(s, st, b);
      if (d.go) b.setAttribute("data-go", d.go);
      if (d.state) b.setAttribute("data-state", d.state);
      if (d.toast) b.setAttribute("data-toast", d.toast);
      changed = true;
    });
    return changed ? tpl.innerHTML : html;
  }
  L.forEach((s) => {
    if (s.stub || s._wired) return;
    const r = s.render; s._wired = true;
    s.render = (ctx) => wire(r(ctx), s, (ctx && ctx.state) || "conteudo");
  });
})();
