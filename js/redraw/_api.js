/*
 * Registro das telas redesenhadas à mão que substituem as telas geradas do XML.
 * Cada arquivo em js/redraw/ chama REDRAW.add(versões, definição). Carregado antes de
 * inventory.js: o inventário soma os estados do app real a cada tela registrada aqui, e o que
 * a tela não desenhar fica com o motor de estados (js/v2a-states.js).
 */
(function () {
  window.REDRAW = {
    add(vers, def) {
      (Array.isArray(vers) ? vers : [vers]).forEach((v) => {
        const reg = window.REG[v];
        const i = reg.findIndex((s) => s.id === def.id);
        const copy = { ...def, states: def.states ? [...def.states] : undefined };
        if (i >= 0) reg.splice(i, 1, copy); else reg.push(copy);
      });
    },
  };
})();
