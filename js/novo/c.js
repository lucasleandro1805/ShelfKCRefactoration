/*
 * v2 novo — grupo c: Acesso (onboarding, termos, problemas ao acessar), Início (atividades, detalhes, remoção,
 * concluída, vencimentos), Comunicados, Consulta de produto, Ajuda, Positivação (com câmera e confirmação) e
 * Outros (padrões do design system: leitor, sem conexão, diálogos, pop-up, carregando).
 */
(function () {
  const { ic, topBar, scaffold, byState, sectionHead, listItem, emptyState, errorState } = window.UI;
  const M = window.MOCK;
  const S = window.REG.novo;
  const add = (s) => S.push(s);
  const byId = (id) => S.find((s) => s.id === id);
  const alias = (id, group, title, target, cls, note) =>
    add({ id, group, title, cls, alias: target, get states() { return byId(target).states; }, render: (ctx) => byId(target).render(ctx), notes: [`Juntada em ${target}. ${note || ""}`.trim()] });
  const art = (o) => window.POSTER_ART(o);
  const L = window.STATE_LABELS;
  Object.assign(L, {
    somenteTermos: "Só termos", termosNaoAceitos: "Termos não aceitos", termosAceitos: "Termos aceitos", jaConcluido: "Onboarding já concluído", checkboxMarcada: "Aceite marcado",
    vazioPendentes: "Sem pendentes", vazioConcluidas: "Sem concluídas", concluidas: "Aba Concluídas", emAndamento: "Iniciada", concluida: "Concluída", loteEtiqueta: "Lote de etiqueta",
    semLotes: "Sem lotes", semLoja: "Loja indisponível", carregandoComunicados: "Comunicado carregando", naoEncontrado: "Não encontrado", etiqueta: "Remoção de etiqueta",
    itemMarcado: "Itens marcados", todosMarcados: "Todos marcados", comLembrete: "Com lembrete", semModelo: "Sem dados da atividade",
    abaHoje: "Aba Hoje", abaAmanha: "Aba Amanhã", cardDesabilitado: "Tipo sem itens", semPermissaoEtiqueta: "Sem permissão de etiqueta", semPermissaoCartaz: "Sem permissão de cartaz",
    semPermissaoComunicado: "Sem permissão de comunicados", erroCarregamento: "Erro em um tipo", baixandoRelatorio: "Baixando PDF", erroPdf: "Erro ao salvar PDF",
    consultando: "Consultando produto", comImagem: "Com foto do produto", semPrecoPromocao: "Sem preço/promoção", gtinsAdicionais: "GTINs adicionais", erroProduto: "Produto sem informações",
    semPermissaoLocalizar: "Sem permissão Localizar", localizando: "Localizando etiqueta", localizarSucesso: "LED piscando", localizarErro: "Erro ao localizar",
    semImpressoraFormato: "Sem impressora para o formato", removidoAposAcao: "Removido após baixar", vigenciaIndeterminada: "Vigência indeterminada", somenteDownload: "Somente download",
    somenteImprimir: "Somente imprimir", baixando: "Baixando PDF", selecionarImpressora: "Escolher impressora", impressoSucesso: "Impresso",
    positivados: "Aba Positivados", recarregando: "Atualizando após positivar", semPermissaoPositivar: "Sem permissão de positivar", semPermissaoCamera: "Sem permissão de câmera",
    semMiniatura: "Miniatura indisponível", semDepartamento: "Sem departamento", semPermissaoPositivarNovamente: "Sem permissão de positivar de novo", enviando: "Enviando foto",
    fotoAtualizada: "Foto atualizada", carregandoMiniatura: "Carregando miniatura", modeloPaisagem: "Modelo em paisagem", orientacaoPaisagemDispositivo: "Aparelho deitado",
    falhaCamera: "Falha ao abrir a câmera", htmlApi: "HTML da API", fallbackDebug: "Página de debug (hml)", nomeExcecao: "Com detalhe técnico",
    tentarNovamenteLogado: "Tentar de novo (sessão ok)", tentarNovamenteSemSessao: "Tentar de novo (sem sessão)", areaInflada: "Painel do leitor", erroProcessador: "Erro ao iniciar leitor",
    botoesOcultos: "Botões ocultos", textoInferior: "Texto inferior", toolbarVisivel: "Barra de título", snackbar: "Mensagem", impressoraConectada: "Impressora conectada",
    impressoraDesconectada: "Impressora desconectada", semIcone: "Sem ícone", semTitulo1: "Sem título", semTitulo2: "Sem texto", botaoUnico: "Um botão",
    escolhaUnica: "Escolha única", escolhaMultipla: "Escolha múltipla", infoProduto: "Bloco do produto", comCancelar: "Com cancelar",
    popupAviso: "Aviso", popupConfirmacao: "Confirmação", popupDetalhes: "Detalhes", inline: "Carregamento na tela", botao: "Carregamento no botão",
  });

  document.head.insertAdjacentHTML("beforeend", `<style id="c-style">
.c-bar{height:8px;border-radius:4px;background:var(--surface-container-high);overflow:hidden}
.c-bar>span{display:block;height:100%;background:var(--primary);border-radius:4px}
.c-bar.ok>span{background:var(--success)}
.c-check{width:24px;height:24px;border-radius:6px;border:2px solid var(--on-surface-variant);display:grid;place-items:center;flex:none;color:var(--on-primary)}
.c-check.on{background:var(--primary);border-color:var(--primary)}
.c-day{font:var(--label-l);color:var(--on-surface-variant);padding:var(--sp-2) var(--sp-1) 0}
.c-onb{display:flex;flex-direction:column;gap:var(--sp-5);padding:var(--sp-5);flex:1 0 auto}
.c-art{width:min(70%,260px);aspect-ratio:1;align-self:center;border-radius:var(--r-xl);background:var(--primary-container);color:var(--on-primary-container);display:grid;place-items:center;flex:none}
.c-art .icon{font-size:96px}
.c-dots{display:flex;gap:8px;justify-content:center;align-items:center}.c-dots i{width:8px;height:8px;border-radius:4px;background:var(--outline-variant)}.c-dots i.on{width:24px;background:var(--primary)}
.c-terms{max-height:300px;overflow:auto;white-space:pre-line;font:var(--body-m);padding:var(--sp-4)}
.c-agree{display:flex;gap:var(--sp-3);align-items:flex-start;min-height:48px;padding:var(--sp-2) 0;text-align:left;background:none;border:0;font:var(--body-m);color:inherit}
@container app (min-width:600px){.c-onb.split{flex-direction:row;align-items:center;padding:var(--sp-6) 48px}.c-onb.split>.c-art{width:38%}.c-onb.split>.col{flex:1}}
.c-kv{display:grid;grid-template-columns:minmax(96px,auto) 1fr;gap:6px 16px;margin:0;font:var(--body-m)}.c-kv dt{color:var(--on-surface-variant)}.c-kv dd{margin:0}
.c-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:var(--sp-2);counter-reset:s}
.c-steps li{display:flex;gap:var(--sp-3);align-items:center;font:var(--body-m);counter-increment:s}
.c-steps li::before{content:counter(s);width:28px;height:28px;border-radius:50%;background:var(--secondary-container);color:var(--on-secondary-container);display:grid;place-items:center;font:var(--label-l);flex:none}
.c-dept{font:var(--title-s);padding:var(--sp-3) var(--sp-1) var(--sp-1)}
.c-pick{display:flex;gap:var(--sp-3);align-items:center;width:100%;min-height:64px;padding:var(--sp-2) var(--sp-4);border:1px solid var(--outline-variant);border-radius:var(--r-l);background:var(--surface);text-align:left;font:inherit;color:inherit}
.c-pick.done{background:var(--surface-container);color:var(--on-surface-variant)}.c-pick.done .t1{text-decoration:line-through}
.c-masonry{columns:2;column-gap:var(--sp-3)}.c-masonry>*{break-inside:avoid;margin:0 0 var(--sp-3);width:100%;display:block}
@container app (min-width:600px){.c-masonry{columns:3}}@container app (min-width:900px){.c-masonry{columns:4}}
.c-pcard{border:1px solid var(--outline-variant);border-radius:var(--r-l);overflow:hidden;background:var(--surface);text-align:left;padding:0;font:inherit;color:inherit;position:relative}
.c-pcard .c-img{padding:var(--sp-3);background:var(--surface-container);display:grid;place-items:center;min-height:120px}
.c-pcard .c-b{padding:var(--sp-3);display:flex;flex-direction:column;gap:6px}
.c-pcard .c-lock{position:absolute;top:8px;right:8px}
.c-tags{display:flex;flex-wrap:wrap;gap:4px}.c-tags .status{font-size:11px}
.c-photo{position:relative;aspect-ratio:3/4;border-radius:var(--r-l);overflow:hidden;background:repeating-linear-gradient(180deg,#5d4b39 0 8px,#ece5d9 8px 25%);display:grid;place-items:center}
.c-photo>div{width:46%}
.c-photo .c-ov{position:absolute;inset:0;background:rgba(0,0,0,.5);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font:var(--title-s)}
.c-noimg{width:100%;aspect-ratio:210/297;border-radius:4px;background:var(--surface-container-high);color:var(--on-surface-variant);display:grid;place-items:center}
.c-cam{position:relative;flex:1 0 auto;min-height:100%;background:radial-gradient(circle at 50% 40%,#3b4644,#101615);color:#fff;overflow:hidden}
.c-cam .c-guide{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);height:62%;aspect-ratio:210/297;border:2px dashed rgba(255,255,255,.85);border-radius:8px}
.c-cam .c-guide.land{height:auto;width:82%;aspect-ratio:297/210}
.c-cam .c-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:8px;padding:8px;background:linear-gradient(rgba(0,0,0,.55),transparent)}
.c-cam .c-top .icon-btn,.c-cam .c-ctl .icon-btn{color:#fff}
.c-cam .c-mini{position:absolute;left:12px;top:64px;width:72px;background:rgba(0,0,0,.4);border-radius:8px;padding:6px;font:var(--label-s);text-align:center}
.c-cam .c-ctl{position:absolute;left:0;right:0;bottom:0;padding:16px 24px 24px;display:flex;align-items:center;justify-content:space-between;background:rgba(0,0,0,.5)}
.c-cam.land .c-ctl{left:auto;top:0;width:112px;flex-direction:column;padding:24px 16px}
.c-cam.land .c-guide{left:calc(50% - 56px)}.c-cam.land .c-top,.c-cam.land .c-msg{right:112px}
.c-cam .c-msg{position:absolute;left:16px;right:16px;bottom:128px;text-align:center;font:var(--body-m)}
.c-shutter{width:72px;height:72px;border-radius:50%;border:4px solid #fff;background:rgba(255,255,255,.3)}
.c-scan{position:relative;flex:1 0 auto;min-height:100%;background:radial-gradient(circle at 50% 40%,#3b4644,#101615);color:#fff;overflow:hidden;display:flex;flex-direction:column}
.c-scan .frame{position:absolute;left:12%;right:12%;top:30%;height:22%;border-radius:12px;box-shadow:0 0 0 2000px rgba(0,0,0,.45);outline:3px solid #fff}
.c-scan .laser{position:absolute;left:15%;right:15%;top:41%;height:2px;background:var(--brand-orange);box-shadow:0 0 12px var(--brand-orange)}
.c-scan .c-top{position:relative;z-index:1;display:flex;align-items:center;gap:4px;padding:8px}
.c-scan .c-top .icon-btn{color:#fff;background:rgba(0,0,0,.35)}
.c-scan .c-panel{position:relative;z-index:1;margin-top:auto;background:var(--surface);color:var(--on-surface);border-radius:var(--r-xl) var(--r-xl) 0 0;padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-3)}
.c-scan .c-hint{position:relative;z-index:1;text-align:center;font:var(--body-m);padding:8px 16px}
.c-scan .c-chip{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:6px 12px;background:rgba(0,0,0,.55);font:var(--label-l)}
.c-html{font:var(--body-m);line-height:1.55}.c-html h3{font:var(--title-m);margin:var(--sp-4) 0 var(--sp-2)}.c-html ol{padding-left:20px;margin:0}
.c-video{aspect-ratio:16/9;border-radius:var(--r-m);background:#1c2422;color:#fff;display:grid;place-items:center}
.c-debug{background:var(--error);color:var(--on-error, #fff);padding:var(--sp-3) var(--sp-4);font:var(--label-l)}
.c-sample{opacity:.9}
.c-radio{width:20px;height:20px;border-radius:50%;border:2px solid var(--on-surface-variant);flex:none;position:relative}
.c-radio.on{border-color:var(--primary)}.c-radio.on::after{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--primary)}
.c-tabs-scroll{overflow-x:auto;scrollbar-width:none}
.c-vcard{display:flex;flex-direction:column;gap:var(--sp-2);text-align:left;font:inherit;color:inherit}
.c-vcard[disabled]{opacity:.5}
</style>`);

  /* ---------- helpers ---------- */
  const bar = (v, t, ok) => `<div class="c-bar ${ok ? "ok" : ""}" role="progressbar" aria-valuenow="${v}" aria-valuemax="${t}"><span style="width:${t ? Math.round((v / t) * 100) : 0}%"></span></div>`;
  const check = (on) => `<span class="c-check ${on ? "on" : ""}">${on ? ic("check", "s18") : ""}</span>`;
  const snack = (t, a) => `<div class="snackbar" role="status"><span class="grow">${t}</span>${a ? `<button>${a}</button>` : ""}</div>`;
  const notice = (tone, icon, t1, t2, act) => `<div class="notice ${tone}">${ic(icon)}<div class="txt"><div class="t1">${t1}</div>${t2 ? `<div class="t2">${t2}</div>` : ""}${act ? `<div class="act">${act}</div>` : ""}</div></div>`;
  const kv = (rows) => `<dl class="c-kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
  const statusOf = (v, t) => (v >= t && t > 0 ? ["ok", "Concluída"] : v > 0 ? ["info", "Iniciada"] : ["neutral", "Pendente"]);
  const dialog = (o) => `<div class="overlay center"><div class="dialog" role="dialog" aria-label="${o.h || "Diálogo"}">
      ${o.icon ? `<span class="icon hero" style="${o.iconColor ? `color:${o.iconColor}` : ""}">${o.icon}</span>` : ""}
      ${o.h ? `<div class="h">${o.h}</div>` : ""}${o.p ? `<div class="p">${o.p}</div>` : ""}${o.body || ""}
      <div class="acts">${o.acts}</div></div></div>`;
  const sheet = (title, body) => `<div class="overlay"><div class="sheet" role="dialog" aria-label="${title}"><div class="handle"></div><div class="sheet-title">${title}</div><div class="sheet-body">${body}</div></div></div>`;
  const STORE_OFF = notice("error", "storefront", "Nenhuma loja selecionada", "Escolha a loja para ver e começar as atividades.", `<button class="btn filled" data-go="loja">Escolher loja</button>`);

  /* ===================== Acesso ===================== */
  const ONB = [
    ["onboardingPasso1", "photo_camera", "Tire uma foto e atualize preços", "Fotografe a gôndola e identifique rapidamente o que precisa ser ajustado."],
    ["onboardingPasso2", "print", "Imprima cartazes em segundos", "Gere e imprima etiquetas e ofertas direto do celular."],
    ["onboardingPasso3", "point_of_sale", "Garanta preços corretos no PDV", "Confira divergências e mantenha sua loja sempre alinhada."],
  ];
  const TERMS = "1. Uso do aplicativo\nO aplicativo é destinado ao uso profissional pelas equipes de loja dos clientes {MARCA}, para consultar produtos, imprimir etiquetas e cartazes, auditar preços e realizar as demais atividades disponíveis no menu. O acesso é pessoal e depende das permissões definidas pela sua empresa.\n\n2. Dados de uso coletados\nPara melhorar o aplicativo, medir a adoção dos recursos e corrigir falhas, coletamos dados de uso enquanto você usa o aplicativo: telas e recursos acessados, leituras de código de barras, consultas, impressões, auditorias, erros, modelo e versão do aparelho e localização aproximada pelo endereço de rede.\n\n3. Identificação\nOs dados são associados ao seu usuário, ao ambiente, ao cliente e à loja. Senhas, tokens de acesso e o conteúdo das requisições não são coletados.\n\n4. Finalidade e compartilhamento\nUsados só para operação, suporte, segurança e melhoria do produto. Não são vendidos nem usados para publicidade.\n\n5. Seus direitos\nVocê pode pedir informações, correção ou exclusão dos seus dados ao administrador da sua empresa ou ao suporte Pricefy, nos termos da LGPD (Lei nº 13.709/2018).\n\n6. Alterações\nQuando estes termos mudarem, pediremos um novo aceite.";
  function onbShell(ctx, inner, o = {}) {
    return `<div class="app no-nav"><main class="main">
      <div class="row" style="justify-content:space-between;padding:8px 8px 0 16px;min-height:56px">${UI.brandLogo(ctx)}
        ${o.skip ? `<button class="btn text" data-go="onboardingTermos">Pular</button>` : ""}</div>
      ${inner}
      <div class="bottom-actions" style="align-items:center">${o.dots != null ? `<div class="c-dots grow" aria-label="Página ${o.dots + 1} de 4">${[0, 1, 2, 3].map((i) => `<i class="${i === o.dots ? "on" : ""}"></i>`).join("")}</div>` : ""}${o.action}</div>
    </main></div>`;
  }
  function onbPage(ctx, i) {
    const [, icon, h, p] = ONB[i];
    const next = i < 2 ? ONB[i + 1][0] : "onboardingTermos";
    return onbShell(ctx, `<div class="c-onb split"><div class="c-art">${ic(icon)}</div><div class="col" style="gap:12px"><div class="t-headline">${h}</div><div class="muted" style="font:var(--body-l)">${p}</div></div></div>`,
      { dots: i, skip: true, action: `<button class="btn filled" style="flex:none" data-go="${next}">Avançar${ic("arrow_forward")}</button>` });
  }
  function termsPage(ctx, accepted, only) {
    const inner = `<div class="c-onb" style="max-width:720px;width:100%;margin:0 auto">
      <div class="col" style="gap:4px"><div class="t-headline">Termos e condições de uso</div><div class="muted">Leia e aceite para continuar usando o aplicativo.</div></div>
      <div class="card outlined c-terms" tabindex="0">${TERMS.replace("{MARCA}", ctx.brandName)}</div>
      <button class="c-agree" role="checkbox" aria-checked="${accepted}" data-go="onboardingTermos">${check(accepted)}<span>Li e concordo com os termos e condições de uso, incluindo a coleta de dados de uso descrita acima.</span></button>
      ${accepted ? "" : `<div class="t-body-s muted">Marque o aceite para continuar.</div>`}</div>`;
    return onbShell(ctx, inner, { dots: only ? null : 3, action: `<button class="btn filled" style="${only ? "" : "flex:none"}" ${accepted ? `data-go="${only ? "atividades" : "login"}"` : "disabled"}>${only ? "Aceitar e continuar" : "Aceitar e entrar"}</button>` });
  }

  add({
    id: "onboarding", group: "Acesso", title: "Onboarding", states: ["conteudo", "somenteTermos", "termosNaoAceitos", "termosAceitos", "jaConcluido"],
    cls: "Substitui OnboardingActivity (v2 atual, ViewPager de 4 páginas)",
    render: (ctx) => {
      switch (ctx.state) {
        case "somenteTermos": return termsPage(ctx, false, true);
        case "termosNaoAceitos": return termsPage(ctx, false);
        case "termosAceitos": return termsPage(ctx, true);
        case "jaConcluido": return byId("login").render({ ...ctx, state: "conteudo" }).replace(`<div class="col" style="gap:16px">`, `<div class="col" style="gap:16px">${notice("info", "check_circle", "Apresentação já vista", "Quem já concluiu o onboarding vai direto para o login, sem passar pelas páginas de novo.")}`);
        default: return onbPage(ctx, 0);
      }
    },
    notes: [
      "Mesmas 4 páginas (3 apresentações + termos), com \"Pular\" que leva direto aos termos: o aceite continua obrigatório.",
      "Modo \"só termos\" (aceite de telemetria pendente vindo da abertura): mostra só os termos, sem indicador de páginas, e segue para onde o app ia.",
      "Botão final desabilitado até marcar o aceite, como no v2 atual, mas com texto explicando o porquê (no v2 atual só ficava apagado).",
      "Em tablet a ilustração fica ao lado do texto.",
    ],
  });
  ONB.forEach(([id, , h], i) => {
    if (i === 0) return alias(id, "Acesso", h, "onboarding", "Substitui OnboardingStep1Fragment", "É a primeira página do onboarding.");
    add({ id, group: "Acesso", title: `Onboarding · ${h}`, states: ["conteudo"], cls: `Substitui OnboardingStep${i + 1}Fragment`, render: (ctx) => onbPage(ctx, i), notes: ["Página do onboarding: deslizar ou \"Avançar\"."] });
  });
  add({
    id: "onboardingTermos", group: "Acesso", title: "Termos e condições de uso", states: ["conteudo", "checkboxMarcada", "somenteTermos"],
    cls: "Substitui OnboardingTermsFragment",
    render: (ctx) => termsPage(ctx, ctx.state === "checkboxMarcada", ctx.state === "somenteTermos"),
    notes: ["Texto completo rolável e aceite com área de toque de 48dp na linha inteira (no v2 atual só a caixinha).", "Aceitar grava o consentimento de telemetria; sem aceite não há como seguir."],
  });

  add({
    id: "problemasAcesso", group: "Acesso", title: "Problemas ao acessar?", states: ["conteudo"],
    cls: "Substitui o diálogo \"Problemas ao acessar?\" da LoginActivity (v2 atual)",
    render: (ctx) => byId("login").render({ ...ctx, state: "erro" }).replace("</main>", dialog({
      icon: "dns", h: "Problemas ao acessar?",
      p: "Se não conseguir entrar, confirme se o ambiente está correto. Você pode alterar agora ou continuar tentando.",
      body: `<div class="card filled row" style="padding:12px">${ic("dns")}<div class="grow"><div class="t-label">Ambiente atual</div><div class="t-body-s muted">demo</div></div></div>`,
      acts: `<button class="btn text" data-go="login">Continuar</button><button class="btn tonal" data-go="ambiente">Trocar ambiente</button>`,
    }) + "</main>"),
    notes: ["Aparece depois de 5 tentativas de login sem sucesso (o contador zera ao trocar de ambiente ou ao mostrar o aviso).", "Mostra qual ambiente está em uso, que é justamente o que o usuário precisa conferir.", "Não fecha tocando fora, como no v2 atual."],
  });

  /* ===================== Início · Atividades ===================== */
  const ACTS = {
    pend: [
      ["21/12", [["lote", "Cartazes - 09:10", "21/12 · 09:10", 0, 38, "atividadeLote"], ["comunicado", "Comunicado - Troca de gôndola", "21/12 · 08:00", 0, 1, "atividadeComunicado"]]],
      ["20/12", [["remocao", "Remover - 18:02", "20/12 · 18:02", 5, 12, "atividadeRemocao"], ["etiqueta", "Etiquetas - 16:44", "20/12 · 16:44", 1, 3, "atividadeLote"]]],
    ],
    done: [["19/12", [["lote", "Cartazes - 08:30", "19/12 · 08:30", 38, 38, "atividadeLote"], ["remocao", "Remover - 07:15", "19/12 · 07:15", 9, 9, "atividadeRemocao"]]]],
  };
  const ACT_ICON = { lote: ["print", "tertiary"], etiqueta: ["sell", "tertiary"], comunicado: ["campaign", ""], remocao: ["delete_sweep", "error"] };
  const actCard = ([type, t, when, v, tot, go]) => {
    const [cls, lab] = statusOf(v, tot);
    return `<button class="card outlined col" style="gap:8px;text-align:left;font:inherit;color:inherit;width:100%" data-go="${go}">
      <div class="row"><span class="tile sm ${ACT_ICON[type][1]}">${ic(ACT_ICON[type][0])}</span><div class="grow"><div class="t-title-s">${t}</div><div class="t-body-s muted row" style="gap:4px">${ic("schedule", "s18")}${when}</div></div><span class="status ${cls}">${lab}</span></div>
      <div class="row t-body-s"><span class="grow muted">Progresso</span><b>${v}/${tot}</b></div>${bar(v, tot, v >= tot)}</button>`;
  };
  add({
    id: "atividadesLista", group: "Início", title: "Atividades · todas", states: ["conteudo", "concluidas", "carregando", "vazioPendentes", "vazioConcluidas", "erro", "semLoja", "offline"],
    cls: "Substitui UserActivitiesListFragment (v2 atual) e as listas de pendências do Dashboard (v1)",
    render: (ctx) => {
      const done = ["concluidas", "vazioConcluidas"].includes(ctx.state);
      // As abas filtram a lista: Pendentes (estado conteudo) e Concluídas (estado concluidas)
      const tabs = `<div class="tabs" role="tablist"><button class="tab ${done ? "" : "on"}" role="tab" aria-selected="${!done}" data-state="conteudo">Pendentes <span class="count">4</span></button><button class="tab ${done ? "on" : ""}" role="tab" aria-selected="${done}" data-state="concluidas">Concluídas <span class="count">2</span></button></div>`;
      const days = done ? ACTS.done : ACTS.pend;
      const body = `<div class="content"><div class="t-body-s muted">Últimos 5 dias · ${ctx.store}</div>
        ${days.map(([d, items]) => `<div class="c-day">${d}</div><div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${items.map(actCard).join("")}</div>`).join("")}</div>`;
      const st = ctx.state;
      const inner = st === "vazioPendentes" ? emptyState({ icon: "task_alt", title: "Nenhuma atividade pendente", text: "Você está em dia. Quando a central enviar uma nova atividade para esta loja, ela aparece aqui." })
        : st === "vazioConcluidas" ? emptyState({ icon: "history", title: "Nenhuma atividade concluída", text: "As atividades que você terminar nos últimos 5 dias aparecem aqui." })
        : st === "semLoja" ? `<div class="content">${STORE_OFF}</div>`
        : st === "concluidas" ? body
        : byState(ctx, body, { loading: "list", offlineCached: true, error: { title: "Não foi possível carregar as atividades", text: "Confira a conexão e tente de novo. Nada do que você já fez foi perdido." } });
      return scaffold(ctx, { top: topBar(ctx, { title: "Atividades", subtitle: ctx.store, back: "atividades", actions: [{ icon: "refresh", label: "Atualizar" }] }), body: tabs + inner });
    },
    notes: [
      "Agrupada por dia (dd/MM) e ordenada do mais recente, com tipo, horário, status e barra de progresso, como no v2 atual.",
      "Status corrigido: \"Pendente\", \"Iniciada\" e \"Concluída\" com cor (no v2 atual o status vinha em minúsculas e o verde nunca aparecia).",
      "Erro de carga agora tem estado próprio com \"Tentar de novo\" (no v2 atual caía no vazio \"Nenhuma atividade\" sem explicar).",
      "Sem loja selecionada mostra o motivo e o atalho para escolher a loja.",
      "Ao voltar de um detalhe que mudou o progresso, a lista recarrega sozinha.",
    ],
  });

  const DESC = {
    cartaz: "Esta atividade consiste em imprimir as sinalizações listadas, retirar as antigas e aplicar as novas na gôndola.",
    comunicado: "Esta atividade consiste em imprimir os comunicados listados e aplicá-los na loja.",
  };
  const STEPS_LOTE = ["Verifique se a impressora está abastecida", "Confirme a impressão de todos os cartazes", "Remova os cartazes antigos", "Aplique os novos cartazes com os preços corretos"];
  const STEPS_COM = ["Verifique se a impressora está abastecida", "Confirme a impressão de todos os comunicados", "Remova comunicados antigos, se necessário", "Aplique os novos comunicados"];
  function detailHead(o) {
    const [cls, lab] = statusOf(o.v, o.t);
    return `<div class="card filled col" style="gap:12px">
      <div class="row"><span class="tile">${ic(o.icon)}</span><div class="grow"><div class="t-title-m">${o.title}</div><div class="t-body-s muted">${o.when}</div></div><span class="status ${cls}">${lab}</span></div>
      <div class="row t-body-s"><span class="grow muted">Progresso</span><b>${o.v}/${o.t} ${o.unit}</b></div>${bar(o.v, o.t, o.v >= o.t)}
      <div class="t-body-s">${o.desc}</div></div>`;
  }
  const infoDone = (when) => `${sectionHead("Informações")}<div class="card outlined">${kv([["Situação", `<span class="status ok">${ic("check_circle", "s18")}Concluída</span>`], ["Concluída em", when]])}</div>`;

  add({
    id: "atividadeLote", group: "Início", title: "Atividade · lote para imprimir", states: ["conteudo", "emAndamento", "concluida", "loteEtiqueta", "semLotes", "semLoja", "offline"],
    cls: "Substitui PrintLotDetailsActivity (v2 atual)",
    render: (ctx) => {
      const st = ctx.state, tag = st === "loteEtiqueta";
      const v = st === "emAndamento" ? 18 : st === "concluida" ? 38 : 0, t = tag ? 3 : st === "semLotes" ? 0 : 38;
      const unit = tag ? "etiquetas" : "cartazes";
      const lots = st === "semLotes" ? [] : tag
        ? [["Alteração Preços · 90x38mm (Térmica)", "Recebido em 20/12", 3, false], ["Alteração Preços · 90x38mm (Térmica)", "Recebido em 18/12 · já impresso", 3, true]]
        : [["Ofertas de fim de semana · A4", "Recebido em 21/12 · baixado 21/12 09:12", 30, false], ["Hortifruti · A6", "Recebido em 21/12 · baixado 21/12 09:12", 8, false]];
      const noPrinter = ctx.printer === "off";
      const lotList = `${sectionHead("Lotes", `${t} ${unit} no total`)}
        ${lots.length ? `<div class="list">${lots.map(([n, d, q, printed]) => listItem({ tile: tag ? "sell" : "request_quote", tone: "tertiary", t1: n, t2: `${q} ${unit}`, t3: d,
          trail: tag ? (printed || noPrinter ? `<button class="btn outlined" data-toast="PDF baixado">${ic("download")}Baixar</button>` : `<button class="btn tonal" data-go="loteEtiquetas">${ic("print")}Imprimir</button>`) : "" })).join("")}</div>`
          : notice("", "inventory_2", "Nenhum lote nesta atividade", "A central ainda não enviou os lotes. Quando chegarem, eles aparecem aqui.")}`;
      const steps = st === "concluida" ? infoDone("21/12/2026 às 11:40") : `${sectionHead("Passo a passo")}<ol class="c-steps">${STEPS_LOTE.map((s) => `<li>${tag ? s.replace("cartazes", "etiquetas") : s}</li>`).join("")}</ol>`;
      const body = `<div class="content"><div class="panes"><div class="col">
          ${st === "semLoja" ? STORE_OFF : ""}
          ${detailHead({ icon: tag ? "sell" : "print", title: tag ? "Etiquetas - 16:44" : "Cartazes - 09:10", when: tag ? "20/12/2026 · 16:44" : "21/12/2026 · 09:10", v, t, unit, desc: DESC.cartaz.replace("sinalizações", unit) })}
          ${lotList}<div class="hide-wide col">${steps}</div></div>
        <div class="pane-detail col">${steps}</div></div></div>`;
      const btn = tag || st === "concluida" ? "" : `<div class="bottom-actions">${st === "semLotes" || st === "semLoja" ? `<button class="btn filled" disabled>Iniciar</button>`
        : `<button class="btn filled" data-go="loteCartazes">${ic("play_arrow")}${v > 0 ? "Continuar" : "Iniciar"}</button>`}</div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Detalhes da atividade", subtitle: ctx.store, back: "atividadesLista", printer: true }), body: byState(ctx, body, { offlineCached: true }) + btn });
    },
    notes: [
      "Mesma estrutura do v2 atual: progresso, lotes, passo a passo e Iniciar/Continuar; o passo a passo vai para o lado em tablet.",
      "Lote de etiqueta: cada lote tem a própria ação — \"Baixar\" se já foi impresso ou se a loja não tem impressora para o formato, senão \"Imprimir\" (abre o lote de etiquetas). Some o botão principal, como no v2 atual.",
      "Avisos que eram toast (\"Loja atual indisponível\", \"Nenhum lote disponível\") viram mensagem na tela com o botão Iniciar desabilitado.",
      "Concluída: mostra a data real de conclusão (no v2 atual a seção Informações tinha texto fixo do layout).",
      "Ao terminar o fluxo do lote, abre \"Atividade concluída\" com o lembrete de retirar os cartazes da impressora.",
    ],
  });

  add({
    id: "atividadeComunicado", group: "Início", title: "Atividade · comunicado", states: ["conteudo", "emAndamento", "carregandoComunicados", "naoEncontrado", "concluida", "semLoja", "erro"],
    cls: "Substitui CommunicationDetailsActivity (v2 atual)",
    render: (ctx) => {
      const st = ctx.state, v = st === "concluida" ? 1 : 0;
      const msg = st === "naoEncontrado" ? notice("error", "search_off", "Comunicado não encontrado", "Ele pode ter saído da vigência ou já foi impresso por outra pessoa. Atualize as atividades.", `<button class="btn text" data-go="atividadesLista">Voltar às atividades</button>`)
        : st === "semLoja" ? STORE_OFF
        : st === "erro" ? notice("error", "cloud_alert", "Não foi possível carregar o comunicado", "Confira a conexão e tente de novo.", `<button class="btn text">Tentar de novo</button>`)
        : st === "carregandoComunicados" ? `<div class="col" style="gap:6px"><div class="t-body-s muted">Carregando comunicados…</div><div class="progress-linear"></div></div>` : "";
      const body = `<div class="content"><div class="panes"><div class="col">${msg}
          ${detailHead({ icon: "campaign", title: "Comunicado - Troca de gôndola", when: "21/12/2026 · 08:00", v: st === "emAndamento" ? 0 : v, t: 1, unit: "comunicado", desc: DESC.comunicado })}
          ${st === "emAndamento" ? notice("info", "hourglass_top", "Iniciada", "Você abriu este comunicado e ainda não baixou nem imprimiu.") : ""}
          <div class="hide-wide col">${st === "concluida" ? infoDone("21/12/2026 às 08:22") : `${sectionHead("Passo a passo")}<ol class="c-steps">${STEPS_COM.map((s) => `<li>${s}</li>`).join("")}</ol>`}</div></div>
        <div class="pane-detail col">${st === "concluida" ? infoDone("21/12/2026 às 08:22") : `${sectionHead("Passo a passo")}<ol class="c-steps">${STEPS_COM.map((s) => `<li>${s}</li>`).join("")}</ol>`}</div></div></div>`;
      const off = ["carregandoComunicados", "naoEncontrado", "semLoja", "erro", "concluida"].includes(st);
      return scaffold(ctx, { top: topBar(ctx, { title: "Detalhes da atividade", subtitle: ctx.store, back: "atividadesLista", printer: true }),
        body: body + `<div class="bottom-actions"><button class="btn filled" ${off ? "disabled" : `data-go="comunicadoDetalhe"`}>${ic("open_in_new")}${st === "emAndamento" ? "Continuar" : "Abrir comunicado"}</button></div>` });
    },
    notes: [
      "Sem a seção de lotes (como no v2 atual); o botão abre o detalhe do comunicado e, ao baixar ou imprimir, vai para \"Atividade concluída\".",
      "Os toasts \"Carregando comunicados\", \"Comunicado não encontrado\", \"Loja atual indisponível\" e o erro da API viram mensagens na tela.",
    ],
  });

  const REM = [
    ["Mercearia", 0, [["ARROZ TIO JOÃO TIPO 1 5KG", "102938", "7896006716112", true], ["FEIJÃO CARIOCA KICALDO 1KG", "103311", "7896006744417", true]]],
    ["Bebidas", 0, []],
    ["Cervejas", 1, [["CERVEJA HEINEKEN LATA 350ML", "220410", "7896045504831", false], ["CERVEJA BRAHMA DUPLO MALTE 350ML", "220455", "7891149103102", false]]],
    ["Refrigerantes", 1, [["REFRIGERANTE COCA-COLA 2L", "230001", "7894900011517", true]]],
    ["Hortifruti", 0, [["BANANA PRATA KG", "500120", "2000000500120", false]]],
  ];
  add({
    id: "atividadeRemocao", group: "Início", title: "Atividade · remover sinalizações", states: ["conteudo", "carregando", "etiqueta", "itemMarcado", "todosMarcados", "vazio", "erro", "offline"],
    cls: "Substitui RemovalDetailsActivity (v2 atual)",
    render: (ctx) => {
      const st = ctx.state, unit = st === "etiqueta" ? "etiquetas" : "cartazes";
      const mark = (on) => (st === "todosMarcados" ? true : st === "conteudo" || st === "etiqueta" || st === "offline" ? false : on);
      const items = REM.flatMap(([, , p]) => p), total = st === "vazio" ? 0 : items.length;
      const done = st === "vazio" ? 0 : items.filter(([, , , on]) => mark(on)).length, left = total - done;
      const summary = `<div class="card filled col" style="gap:8px"><div class="row"><div class="grow"><div class="t-label muted">Total</div><div class="t-headline">${total}</div></div>
        <div style="text-align:right"><div class="t-title-s">${total === 0 ? "Nenhum item restante" : left === 0 ? `Todas as ${unit} foram marcadas` : `${left === 1 ? "Falta" : "Faltam"} ${left} ${left === 1 ? unit.slice(0, -1) : unit}`}</div><div class="t-body-s muted">${done} de ${total} retiradas</div></div></div>${bar(done, total, total && !left)}</div>`;
      const list = REM.map(([dep, lvl, prods]) => `<div class="c-dept" style="padding-left:${4 + lvl * 16}px">${dep}</div>${prods.map(([n, code, ean, on]) => `<button class="c-pick ${mark(on) ? "done" : ""}" role="checkbox" aria-checked="${mark(on)}" style="margin-left:${lvl * 16}px;width:calc(100% - ${lvl * 16}px)">${check(mark(on))}<span class="txt grow" style="display:flex;flex-direction:column"><span class="t1 t-title-s">${n}</span><span class="t-body-s muted">Cód. ${code} · EAN ${ean}</span></span></button>`).join("")}`).join("");
      const body = `<div class="content"><div class="panes"><div class="col">
          ${notice("info", "info", "Instruções", `Retire todas as ${unit} que vão trocar de preço. Marque cada item conforme retirar; o progresso fica salvo.`)}
          ${summary}<div class="hide-wide col" style="gap:8px">${total ? list : emptyState({ icon: "inventory_2", title: "Nada para retirar", text: "Esta atividade não tem itens para os departamentos da loja.", fill: false })}</div></div>
        <div class="pane-detail col" style="gap:8px">${total ? list : ""}</div></div></div>`;
      const all = st === "todosMarcados";
      const actions = `<div class="bottom-actions">${all ? `<button class="btn filled" data-go="atividadeConcluida" data-toast="Remoção concluída">${ic("check")}Finalizar</button>`
        : `<button class="btn tonal" data-go="atividadesLista" data-toast="Progresso salvo" ${st === "carregando" ? "disabled" : ""}>${ic("save")}Salvar progresso</button>`}</div>`;
      const inner = st === "erro" ? `<div class="content">${notice("error", "cloud_alert", "Não foi possível carregar os lotes", "Confira a conexão e tente de novo. As marcações já salvas não se perdem.", `<button class="btn text">Tentar de novo</button>`)}</div>`
        : byState(ctx, body, { loading: "list", offlineCached: true });
      return scaffold(ctx, { top: topBar(ctx, { title: "Remover sinalizações", subtitle: st === "etiqueta" ? "Etiquetas - 18:02" : "Remover - 18:02", back: "atividadesLista" }), body: inner + (st === "erro" ? "" : actions) });
    },
    notes: [
      "Lista agrupada por departamento, com recuo por subdepartamento; cada produto é uma linha inteira tocável (48dp+) com caixa de marcação.",
      "Contador \"Falta 1 / Faltam N cartazes|etiquetas\" e barra de progresso, como no v2 atual.",
      "\"Salvar progresso\" grava as marcações parciais e volta à lista; com tudo marcado vira \"Finalizar\", que informa a remoção e abre \"Atividade concluída\" (sem lembrete).",
      "Erros que eram toast (\"Loja atual indisponível\", \"Não foi possível carregar os lotes\", \"Não foi possível concluir a remoção\") aparecem na tela.",
      "Em tablet a lista de produtos vai para o painel ao lado do resumo.",
    ],
  });

  add({
    id: "atividadeConcluida", group: "Início", title: "Atividade concluída!", states: ["conteudo", "comLembrete", "semModelo"],
    cls: "Substitui UserActivityCompletedActivity (v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const rows = st === "semModelo" ? [["Tipo", "Impressão"], ["Sinalização", "Cartaz"], ["Horário", "—"]] : st === "comLembrete" ? [["Tipo", "Impressão"], ["Sinalização", "Cartaz"], ["Horário", "21/12/2026 às 11:40"]] : [["Tipo", "Remover"], ["Sinalização", "Cartaz"], ["Horário", "21/12/2026 às 18:30"]];
      const body = `<div class="content" style="max-width:560px;margin:0 auto;width:100%;justify-content:center">
        <div class="col" style="align-items:center;text-align:center;gap:12px;padding:24px 0"><span class="tile" style="width:88px;height:88px;border-radius:44px;background:var(--success-container);color:var(--success)">${ic("task_alt")}</span>
          <div class="t-headline">Atividade concluída!</div><div class="muted">O progresso já foi enviado para a central.</div></div>
        <div class="card outlined">${kv(rows)}</div>
        ${st === "comLembrete" ? notice("info", "notifications", "Lembrete", "Não esqueça de retirar os cartazes da impressora.") : ""}</div>
        <div class="bottom-actions"><button class="btn filled" data-go="atividadesLista">Ir para atividades</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Concluída", back: "atividadesLista" }), body });
    },
    notes: ["Tipo (Impressão, Comunicado, Remover), Sinalização (Cartaz, Etiqueta, Comunicado) e Horário, como no v2 atual.", "O lembrete só aparece ao terminar um lote de impressão.", "Sem os dados da atividade, usa o padrão do v2 atual (Impressão · Cartaz · —)."],
  });

  /* ---------- Vencimentos (volta do v1, decisão D15) ---------- */
  const VENC = { ontem: [3, 1, 12], hoje: [8, 2, 0], amanha: [5, 0, 4] };
  add({
    id: "vencimentos", group: "Início", title: "Vencimentos", states: ["conteudo", "carregando", "abaHoje", "abaAmanha", "cardDesabilitado", "semPermissaoEtiqueta", "semPermissaoCartaz", "semPermissaoComunicado", "erroCarregamento", "baixandoRelatorio", "erroPdf", "offline"],
    cls: "Substitui SignsActivity (v1; voltava inalcançável no v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const tab = st === "abaHoje" ? "hoje" : st === "abaAmanha" || st === "cardDesabilitado" ? "amanha" : "ontem";
      const n = [...VENC[tab]];
      if (st === "erroCarregamento") n[1] = null;
      const sum = (k) => VENC[k].reduce((a, b) => a + b, 0);
      const tabs = `<div class="tabs" role="tablist">${[["ontem", "Ontem"], ["hoje", "Hoje"], ["amanha", "Amanhã"]].map(([k, l]) => `<button class="tab ${k === tab ? "on" : ""}" role="tab">${l} <span class="count">${sum(k)}</span></button>`).join("")}</div>`;
      const types = [["cartazes", "Cartazes", "request_quote", "semPermissaoCartaz"], ["comunicados", "Comunicados", "campaign", "semPermissaoComunicado"], ["etiquetas", "Etiquetas", "sell", "semPermissaoEtiqueta"]];
      const cards = types.map(([k, l, icon, perm], i) => {
        if (st === perm) return "";
        const q = n[i];
        if (q === null) return `<div class="card outlined col">${notice("error", "error", `Não foi possível contar os ${k}`, "Os outros tipos estão certos.", `<button class="btn text">Tentar de novo</button>`)}</div>`;
        const dl = st === "baixandoRelatorio" && i === 0;
        return `<button class="card outlined c-vcard" ${q === 0 ? "disabled" : `data-toast="Abrindo o PDF de ${k}"`}>
          <div class="row"><span class="tile ${i === 1 ? "" : "tertiary"}">${ic(icon)}</span><div class="grow"><div class="t-headline">${q}</div><div class="t-title-s">${q === 1 ? l.slice(0, -1).toLowerCase() : l.toLowerCase()}</div></div></div>
          ${dl ? `<div class="t-body-s">Baixando relatório…</div><div class="progress-linear"></div>` : q === 0 ? `<div class="t-body-s muted">Nada vence ${tab === "amanha" ? "amanhã" : tab === "hoje" ? "hoje" : "de ontem"}</div>` : `<div class="row t-label" style="color:var(--primary)">${ic("picture_as_pdf", "s18")}Ver relatório em PDF</div>`}</button>`;
      }).join("");
      const body = `<div class="content"><div class="panes"><div class="col">
          <div class="t-body-s muted">Sinalizações com vigência que termina no dia escolhido. Toque num tipo para abrir o relatório em PDF.</div>
          ${st === "erroPdf" ? notice("error", "picture_as_pdf", "Erro ao salvar o PDF", "Confira o espaço no aparelho e tente de novo.", `<button class="btn text">Tentar de novo</button>`) : ""}
          <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${cards}</div>
          ${st.startsWith("semPermissao") ? `<div class="t-body-s muted">${ic("lock", "s18")} Tipos sem permissão para o seu usuário não aparecem.</div>` : ""}</div>
        <div class="pane-detail"><div class="card filled col"><div class="t-title-m">Para que serve</div><div class="t-body-s">Use os relatórios para retirar da loja as sinalizações vencidas (Ontem), as que vencem hoje e preparar as de amanhã.</div></div></div></div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Vencimentos", subtitle: ctx.store, back: "atividades" }), body: tabs + byState(ctx, body, { loading: "cards" }) });
    },
    notes: [
      "Volta no v2 novo com o mesmo ponto de entrada e as mesmas regras do v1 (decisão D15): abas Ontem/Hoje/Amanhã com a soma dos 3 tipos, um card por tipo e PDF do dia escolhido.",
      "Tipo com zero itens fica desabilitado; tipos sem permissão (cartaz, etiqueta avulsa, comunicado) não aparecem.",
      "Erro ao contar um tipo agora é dito no card (no v1 virava zero sem aviso).",
      "Download com progresso no próprio card, em vez do diálogo \"Carregando\"; \"Erro ao salvar o PDF\" vira mensagem na tela. O PDF abre no visualizador do aparelho.",
      "Precisa de internet: sem conexão mostra o estado sem internet.",
    ],
  });

  /* ===================== Comunicados ===================== */
  const COMS = [
    ["Troca de gôndola · corredor 4", "A4", "Marketing Central", "20/12/2026 às 14:10", "21/12/2026 - 27/12/2026", true],
    ["Horário de fim de ano", "A3", "RH Regional", "18/12/2026 às 09:02", "", false],
    ["Campanha Natal Premiado", "A4", "Marketing Central", "15/12/2026 às 17:45", "15/12/2026 - 31/12/2026", true],
  ];
  add({
    id: "comunicados", group: "Comunicados", title: "Comunicados", states: ["conteudo", "carregando", "vazio", "erro", "offline", "semImpressoraFormato", "removidoAposAcao"],
    cls: "Substitui CommunicationFragment (v1 e v2 atual) e CommunicationPrintScreen (assistente de impressão)",
    render: (ctx) => {
      const st = ctx.state, items = st === "removidoAposAcao" ? COMS.slice(1) : COMS;
      const row = ([n, f, , , vig, hasPrinter], i) => {
        const canPrint = hasPrinter && !(st === "semImpressoraFormato" && i === 0) && ctx.printer !== "off";
        return `<div class="list-item ${i === 0 ? "current" : ""}" data-item><span class="tile sm">${ic("campaign")}</span>
          <button class="txt" data-go="comunicadoDetalhe" style="border:0;background:none;text-align:left;font:inherit;color:inherit;padding:0"><span class="t1">${n}</span><span class="t2">${f} · ${vig ? `vigente até ${vig.split(" - ")[1]}` : "vigência indeterminada"}</span>${canPrint ? "" : `<span class="t3">Sem impressora para ${f} nesta loja · só download</span>`}</button>
          <span class="trail"><button class="icon-btn" aria-label="Baixar PDF" data-toast="Download realizado com sucesso">${ic("download")}</button>
          <button class="icon-btn" aria-label="Imprimir" ${canPrint ? `data-go="comunicadoDetalhe"` : "disabled style=\"opacity:.38\""}>${ic("print")}</button></span></div>`;
      };
      const body = `<div class="content"><div class="panes"><div class="col">
          <div class="t-body-s muted">${items.length} comunicados vigentes ainda não impressos</div>
          <div class="list" data-select data-unit="comunicado|comunicados">${items.map(row).join("")}</div>
          ${st === "semImpressoraFormato" ? notice("", "print_disabled", "Sem impressora para o formato A4", "Baixe o PDF para imprimir em outro lugar ou peça ao administrador para cadastrar uma impressora A4.", `<button class="btn text" data-go="impressoras">Ver impressoras</button>`) : ""}</div>
        <div class="pane-detail">${detailCard(ctx, COMS[st === "removidoAposAcao" ? 1 : 0], "conteudo", true)}</div></div></div>`;
      return scaffold(ctx, {
        top: topBar(ctx, { title: "Comunicados", subtitle: ctx.store, back: "mais", printer: true }),
        body: byState(ctx, body, { loading: "list", offlineCached: true, error: { title: "Não foi possível carregar os comunicados", text: "Confira a conexão e tente de novo." }, empty: emptyState({ icon: "campaign", title: "Nenhum comunicado disponível", text: "A loja não recebeu nenhum comunicado para imprimir até o momento." }) })
          + (["conteudo", "semImpressoraFormato", "removidoAposAcao"].includes(st) ? `<div class="bottom-actions"><button class="btn filled" ${ctx.printer === "off" ? `data-go="impressoras"` : `data-go="comunicadoDetalhe" data-print-btn`}>${ic("print")}${ctx.printer === "off" ? "Conectar impressora" : `Imprimir todos (${items.length})`}</button></div>` : "")
          + (st === "removidoAposAcao" ? snack("Download realizado com sucesso. O comunicado saiu da lista.") : ""),
      });
    },
    notes: [
      "A lista e o \"Assistente de impressão\" viram uma tela só: cada comunicado já tem Baixar e Imprimir na linha, e \"Imprimir todos\" fica fixo embaixo.",
      "Sem impressora cadastrada para o formato do comunicado: o botão de imprimir fica desabilitado e a linha diz \"só download\" (no assistente ficava só cinza, sem explicação).",
      "Depois de baixar ou imprimir, o comunicado sai da lista com aviso, e a lista recarrega ao voltar do detalhe.",
      "Erro de carga agora aparece (no v1/v2 atual o toast nunca era mostrado). Sem internet mostra a lista salva.",
      "Em tablet o detalhe do comunicado selecionado fica ao lado.",
    ],
  });
  alias("assistenteComunicados", "Comunicados", "Assistente · comunicados", "comunicados", "Substitui CommunicationPrintScreen", "Download e impressão por linha na própria lista.");

  function detailCard(ctx, c, st, compact) {
    const [n, f, by, created, vig] = c;
    const thumb = `<div style="width:${compact ? 160 : 200}px;align-self:center"><div class="poster-art" style="--pb:#fff;--pf:#222;--pa:#0B877D"><div class="pa-top">COMUNICADO</div><div class="pa-name">${n}</div><div class="pa-foot">${f}</div></div></div>`;
    return `<div class="card outlined col">${thumb}<div class="t-title-m">${n}</div>${kv([["Formato", f], ["Criado por", by], ["Criação", created], ["Vigência", st === "vigenciaIndeterminada" || !vig ? "Vigência indeterminada" : vig]])}</div>`;
  }
  add({
    id: "comunicadoDetalhe", group: "Comunicados", title: "Detalhe do comunicado", states: ["conteudo", "vigenciaIndeterminada", "somenteDownload", "somenteImprimir", "baixando", "selecionarImpressora", "impressoSucesso", "erro", "offline"],
    cls: "Substitui CommunicationDetailActivity (v1 e v2 atual) e PrinterSelectorDialog",
    render: (ctx) => {
      const st = ctx.state, noP = st === "somenteDownload" || ctx.printer === "off";
      const dl = `<button class="btn ${st === "somenteDownload" ? "filled" : "outlined"}" ${st === "baixando" ? "disabled" : `data-go="comunicados" data-toast="Download realizado com sucesso"`}>${ic("download")}${st === "baixando" ? "Baixando…" : "Baixar PDF"}</button>`;
      const pr = noP ? (st === "somenteDownload" ? "" : `<button class="btn filled" data-go="impressoras">${ic("print_disabled")}Conectar impressora</button>`) : `<button class="btn filled" data-go="comunicadoDetalhe">${ic("print")}Imprimir</button>`;
      const body = `<div class="content" style="max-width:720px;margin:0 auto;width:100%">
        ${st === "erro" ? notice("error", "cloud_alert", "Não foi possível concluir", "O servidor não respondeu. Tente de novo em instantes.", `<button class="btn text">Tentar de novo</button>`) : ""}
        ${st === "baixando" ? `<div class="col" style="gap:6px"><div class="t-body-s">Realizando download do PDF…</div><div class="progress-linear"></div></div>` : ""}
        ${detailCard(ctx, COMS[0], st)}
        ${st === "somenteDownload" ? notice("", "print_disabled", "Sem impressora para o formato A4 nesta loja", "Baixe o PDF para imprimir em outro lugar.", `<button class="btn text" data-go="impressoras">Ver impressoras</button>`) : ""}</div>
        <div class="bottom-actions">${st === "somenteImprimir" ? "" : dl}${pr}</div>`;
      const overlay = st === "selecionarImpressora" ? sheet("Imprimir em", `<div class="muted">Selecione qual será a impressora de saída.</div>
          <div class="list">${[["HP LaserJet · Escritório", "Rede · A4"], ["Epson L3250 · Gerência", "Rede · A4"]].map(([a, b], i) => `<button class="list-item ${i === 0 ? "selected" : ""}"><span class="c-radio ${i === 0 ? "on" : ""}"></span><span class="txt"><span class="t1">${a}</span><span class="t2">${b}</span></span></button>`).join("")}</div>
          <div class="row" style="justify-content:flex-end;padding-bottom:16px"><button class="btn text" data-go="comunicadoDetalhe">Cancelar</button><button class="btn filled" data-go="comunicados" data-toast="O comunicado foi impresso com sucesso!">Imprimir</button></div>`)
        : st === "impressoSucesso" ? snack("O comunicado Troca de gôndola · corredor 4 foi impresso com sucesso!") : "";
      return scaffold(ctx, { top: topBar(ctx, { title: "Comunicado", subtitle: COMS[0][0], back: "comunicados", printer: true }), body: byState(ctx, body, { offlineCached: true }), overlay });
    },
    notes: [
      "Miniatura, formato, criado por, criação e vigência (ou \"Vigência indeterminada\" quando falta uma das datas), como no v1.",
      "Botões conforme a origem e as impressoras da loja: só \"Baixar PDF\" quando não há impressora para o formato ou veio do download do assistente; só \"Imprimir\" quando veio da impressão.",
      "A escolha de impressora vira folha inferior com a primeira já marcada (no lugar do MaterialAlertDialog com RadioButtons criados em código).",
      "Ao baixar ou imprimir, volta à lista com a mensagem de sucesso e marca a atividade de comunicado como concluída.",
    ],
  });

  /* ===================== Consulta de produto ===================== */
  const RECENT = [["ARROZ TIO JOÃO TIPO 1 5KG", "7896006716112", "Hoje, 10:42"], ["CERVEJA HEINEKEN LATA 350ML", "7896045504831", "Hoje, 09:15"], ["REFRIGERANTE COCA-COLA 2L", "7894900011517", "Ontem"]];
  add({
    id: "consulta", group: "Consulta de produto", title: "Consulta de produto", states: ["conteudo", "vazio", "consultando", "naoEncontrado", "semPermissao", "offline"],
    cls: "Substitui ProductConsultationListFragment (v1 e v2 atual) + leitor GenericMLBarcodeReader",
    render: (ctx) => {
      const st = ctx.state;
      const cam = st === "semPermissao"
        ? notice("", "no_photography", "Permita o uso da câmera", "Para ler o código de barras. Você também pode digitar o código ou o nome abaixo.", `<button class="btn filled">Permitir</button>`)
        : `<div class="scanner" data-go="consultaDetalhe" style="cursor:pointer;max-height:220px;width:100%"><div class="frame"></div><div class="laser"></div><div class="tools"><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button></div><div class="hint">Aponte para o código de barras · toque para simular</div></div>`;
      const field = `<div class="field ${st === "naoEncontrado" ? "error" : ""}"><div class="box">${ic("search")}<input value="${st === "naoEncontrado" ? "7890000000000" : ""}" placeholder="GTIN, código ou nome" aria-label="Buscar produto">${st === "consultando" ? `<span class="spinner" style="width:20px;height:20px;border-width:3px"></span>` : ic("arrow_forward")}</div>
        ${st === "naoEncontrado" ? `<div class="support">${ic("error", "s18")} Produto não encontrado. Confira o código ou busque pelo nome.</div>` : ""}</div>`;
      const recent = st === "vazio" ? emptyState({ icon: "manage_search", title: "Consulta de produtos", text: "Leia o código de barras com a câmera ou digite o código para ver preço, promoções e GTINs do produto.", fill: false })
        : `${sectionHead("Últimas buscas", "As mais recentes primeiro", `<button class="btn text">Limpar</button>`)}<div class="list">${RECENT.map(([n, g, w], i) => `<div class="list-item ${i === 0 ? "selected" : ""}"><span class="tile sm neutral">${ic("inventory_2")}</span><button class="txt" data-go="consultaDetalhe" style="border:0;background:none;text-align:left;font:inherit;color:inherit;padding:0"><span class="t1">${n}</span><span class="t2">GTIN ${g}</span><span class="t3">${w}</span></button><span class="trail"><button class="icon-btn" aria-label="Remover da lista">${ic("close")}</button></span></div>`).join("")}</div>`;
      const body = `<div class="content"><div class="panes"><div class="col">
          ${st === "offline" ? notice("", "wifi_off", "A consulta precisa de internet", "Você pode ver as últimas buscas, mas consultar preço e promoções só com conexão.") : cam}
          ${field}${recent}</div>
        <div class="pane-detail"><div class="card filled col"><div class="t-title-m">${RECENT[0][0]}</div><div class="t-body-s muted">GTIN ${RECENT[0][1]}</div>
          <div class="row"><span class="price">R$ 24,90</span><span class="price old">R$ 29,90</span></div><span class="status offer" style="align-self:flex-start">Oferta vigente até 22/12/2026</span>
          <button class="btn tonal" data-go="consultaDetalhe">Ver detalhes</button></div></div></div></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Consulta de produto", subtitle: ctx.store, back: "mais" }), body });
    },
    notes: [
      "Câmera, campo de busca e últimas buscas na mesma tela: some o botão \"Buscar\" que abria o leitor em outra tela.",
      "\"Produto não encontrado\" aparece no próprio campo, não em pop-up; enquanto consulta, o carregamento fica no campo.",
      "Histórico local com remover item (X), mais recentes primeiro, como no v1. Em tablet o último produto aparece ao lado.",
    ],
  });

  const HIST = [
    ["ok", "Vigente", "15/12/2026 - 22/12/2026", "Enviado: 14/12/2026 às 18:20", "DE/POR | 7896006716112", [["Preço De", "R$ 29,90"], ["Preço Por", "R$ 24,90"]]],
    ["info", "Agendado", "23/12/2026", "Enviado: 20/12/2026 às 10:05", "REGULAR | 7896006716112", [["Preço", "R$ 27,90"]]],
    ["neutral", "Encerrado", "01/12/2026 - 14/12/2026", "Enviado: 30/11/2026 às 16:42", "CLUBE | 7896006716112", [["Preço", "R$ 28,90"], ["Preço clube", "R$ 26,90"]]],
  ];
  add({
    id: "consultaDetalhe", group: "Consulta de produto", title: "Detalhes do produto", states: ["conteudo", "carregando", "comImagem", "gtinsAdicionais", "semPrecoPromocao", "erroProduto", "semPermissaoLocalizar", "localizando", "localizarSucesso", "localizarErro", "offline"],
    cls: "Substitui ProductDetailsActivity (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state, P = M.product;
      const img = st === "comImagem" ? `<div style="width:96px;flex:none">${art({ tag: "FOTO", foot: "imagem do produto" })}</div>` : `<span class="tile" style="width:96px;height:96px;flex:none">${ic("image")}</span>`;
      const locate = st === "semPermissaoLocalizar" ? "" : `<button class="btn tonal" ${st === "localizando" || st === "offline" ? "disabled" : `data-go="consultaDetalhe"`}>${st === "localizando" ? `<span class="spinner" style="width:18px;height:18px;border-width:2px"></span>Acendendo LED…` : `${ic("lightbulb")}Localizar na gôndola`}</button>`;
      const head = `<div class="card outlined col"><div class="row" style="align-items:flex-start">${img}<div class="grow col" style="gap:4px"><div class="t-title-m">${P.name}</div><div class="t-body-s muted">Cód. ${P.code} | GTIN ${P.gtin}</div>
        <div class="t-body-s">GTINs: ${P.gtin}${st === "gtinsAdicionais" ? ", 7896006716129, 17896006716119" : ""}</div></div></div>${locate}
        ${st === "localizarErro" ? notice("error", "error", "Não foi possível localizar", "Este produto não tem etiqueta eletrônica associada nesta loja.") : ""}
        ${st === "offline" ? `<div class="t-body-s muted">${ic("wifi_off", "s18")} Localizar precisa de internet.</div>` : ""}</div>`;
      const cards = st === "semPrecoPromocao" ? emptyState({ icon: "search_off", title: "Preço ou promoção não encontrado", text: "Este item não possui preço e/ou promoção.", fill: false })
        : HIST.map(([c, l, per, sent, dyn, vals]) => `<div class="card outlined col" style="gap:8px"><div class="row"><span class="status ${c}">${l}</span><span class="grow t-body-s muted" style="text-align:right">${per}</span></div>
          <div class="t-body-s muted">${sent}</div><div class="t-label">${dyn}</div>${kv(vals)}</div>`).join("");
      const body = `<div class="content"><div class="panes"><div class="col">${head}</div><div class="col">${sectionHead("Preços e promoções", "Vigentes, agendados e encerrados")}${cards}</div></div></div>`;
      const overlay = st === "localizarSucesso" ? dialog({ icon: "lightbulb", h: "Identificação", p: "O LED da etiqueta associada a este item está piscando neste momento (por 30 segundos).", acts: `<button class="btn filled" data-go="consultaDetalhe">Entendi</button>` }) : "";
      const inner = st === "erroProduto" ? errorState({ icon: "inventory_2", title: "Produto sem informações", text: "Não encontramos preço nem histórico para este produto. Volte e tente outro código." })
        : byState(ctx, body, { loading: "cards", offlineCached: true });
      return scaffold(ctx, { top: topBar(ctx, { title: "Detalhes do produto", back: "consulta" }), body: inner, overlay });
    },
    notes: [
      "Mesmos dados do v1: foto (ou ícone), nome, código | GTIN, lista de GTINs e um card por item do histórico com status da vigência, período, data de envio, dinâmica | GTIN e os valores (moeda formatada).",
      "\"Localizar na gôndola\" (pisca o LED azul da etiqueta eletrônica por 30 s) só aparece com a permissão MN-APP-NOVO-ASSOCIA-ESL; o carregamento fica no botão.",
      "Erro ao localizar e falta de conexão aparecem no card, sem pop-up; o sucesso mantém o aviso que não fecha tocando fora.",
      "\"Produto sem informações\" vira tela de erro com voltar, no lugar de um toast e a tela fechando sozinha. Sem código de barras a tela não abre (regra do v1 mantida, não há como chegar aqui sem código).",
      "Em tablet, dados do produto à esquerda e histórico à direita.",
    ],
  });

  /* ===================== Ajuda ===================== */
  add({
    id: "ajuda", group: "Ajuda", title: "Central de ajuda", states: ["conteudo", "carregando", "htmlApi", "fallbackDebug", "vazio", "offline"],
    cls: "Substitui FAQHomeFragment (v1 e v2 atual, WebView com o parâmetro HTMLMODALAJUDA)",
    render: (ctx) => {
      const st = ctx.state;
      const html = `<div class="card outlined c-html">
        <h3 style="margin-top:0">Portal do Cliente</h3><p>Abra chamados, acompanhe solicitações e consulte manuais da sua loja.</p>
        <ol><li>Acesse o portal pelo link abaixo.</li><li>Entre com o mesmo e-mail do aplicativo.</li><li>Escolha \"Novo chamado\" e descreva o problema.</li></ol>
        <h3>Vídeo: imprimindo cartazes</h3><div class="c-video">${ic("play_circle")}</div>
        <p><a href="#" class="row" style="gap:4px;color:var(--primary)">Abrir o Portal do Cliente${ic("open_in_new", "s18")}</a></p></div>`;
      const body = `${st === "fallbackDebug" ? `<div class="c-debug">${ic("bug_report", "s18")} Página de testes: só aparece em builds de homologação/depuração quando o servidor não devolve a ajuda.</div>` : ""}
        <div class="content" style="max-width:840px;margin:0 auto;width:100%">${st === "htmlApi" ? `<div class="t-body-s muted">Conteúdo carregado agora do servidor.</div>` : ""}${html}</div>`;
      const inner = st === "vazio" ? emptyState({ icon: "help", title: "Ajuda indisponível no momento", text: "Não conseguimos carregar o conteúdo de ajuda. Tente de novo mais tarde ou fale com o administrador da loja.", action: "Tentar de novo", actionIcon: "refresh" })
        : st === "carregando" ? `<div class="content"><div class="sk line" style="width:50%"></div><div class="sk card"></div><div class="sk line"></div><div class="sk line" style="width:70%"></div></div>`
        : st === "offline" ? body : body;
      return scaffold(ctx, { top: topBar(ctx, { title: "Central de ajuda", back: "mais" }), body: inner });
    },
    notes: [
      "O conteúdo continua vindo do parâmetro HTMLMODALAJUDA (ou da API quando o parâmetro está vazio), agora com a tipografia do app; links abrem fora do app, como no v1.",
      "Sem conteúdo em produção mostra um estado vazio com \"Tentar de novo\" (no v1 ficava uma tela em branco).",
      "A página de testes só existe em builds de homologação/depuração, com a faixa de aviso.",
      "Sem internet mostra o último conteúdo salvo com a faixa no topo.",
    ],
  });
  alias("faq", "Ajuda", "Central de ajuda (v1)", "ajuda", "Substitui FAQHomeFragment do v1", "Mesma tela da Ajuda do v2 atual.");

  /* ===================== Positivação (volta do v1, decisão D15) ===================== */
  const POS = [
    ["COCA-COLA 2L", "Ponta de gôndola A", "Bebidas", "Leve 3 Pague 2", "A4", "amarela", "5,49", "P"],
    ["CERVEJA HEINEKEN 350ML", "Ilha central", "Cervejas", "De/Por", "A5", "neutro", "4,99", "L"],
    ["BANANA PRATA KG", null, "Hortifruti", "Regular", "A6", "horti", "6,98", "P"],
    ["ARROZ TIO JOÃO 5KG", "Corredor 4 · prateleira 2", "", "De/Por", "A4", "amarela", "24,90", "P"],
    ["PANETONE BAUDUCCO 500G", "Entrada da loja", "Mercearia", "Natal", "A3", "natal", "19,90", "L"],
  ];
  const posCard = (p, i, o) => {
    const [n, sec, dep, dyn, fmt, theme, price] = p;
    const noDep = o.st === "semDepartamento" ? true : !dep;
    const img = o.done ? `<div class="c-photo" style="width:100%;aspect-ratio:${i % 2 ? "4/3" : "3/4"}"><div>${art({ name: n, price, from: false, theme, tag: dyn.toUpperCase() })}</div></div>`
      : o.st === "semMiniatura" && i < 2 ? `<div class="c-noimg" style="width:60%">${ic("hide_image")}</div>`
      : `<div style="width:${i % 2 ? 80 : 60}%">${art({ name: n, price, from: false, theme, tag: dyn.toUpperCase() })}</div>`;
    const lock = o.locked ? `<span class="c-lock status neutral">${ic("lock", "s18")}</span>` : "";
    return `<button class="c-pcard" ${o.locked ? `aria-disabled="true"` : `data-go="${o.done ? "positivacaoImagem" : o.st === "semPermissaoCamera" ? "positivacao" : "camera"}"`}>${lock}<div class="c-img">${img}</div><div class="c-b">
      <div class="t-title-s">${n}</div>${sec && o.st !== "semDescricaoSecundaria" ? `<div class="t-body-s muted">${sec}</div>` : ""}
      <div class="c-tags">${noDep ? "" : `<span class="status neutral">${dep}</span>`}<span class="status ${noDep ? "warn" : "info"}">${dyn}</span><span class="status ${noDep ? "ok" : "neutral"}">${fmt}</span></div></div></button>`;
  };
  add({
    id: "positivacao", group: "Positivação", title: "Positivação", states: ["conteudo", "positivados", "carregando", "recarregando", "semMiniatura", "semDepartamento", "vazio", "semPermissaoPositivar", "semPermissaoCamera", "erro", "offline"],
    cls: "Substitui PositivationActivity + PositivationMasonryFragment (v1; inalcançáveis no v2 atual)",
    render: (ctx) => {
      const st = ctx.state, done = st === "positivados";
      const tabs = `<div class="tabs"><button class="tab ${done ? "" : "on"}">Pendentes <span class="count">${st === "recarregando" ? 3 : 4}</span></button><button class="tab ${done ? "on" : ""}">Positivados <span class="count">${st === "recarregando" ? 2 : 1}</span></button></div>`;
      const list = done ? POS.slice(0, 1) : POS.slice(1);
      const body = `<div class="content">
        ${st === "recarregando" ? `<div class="progress-linear"></div>` : ""}
        ${st === "semPermissaoPositivar" ? notice("", "lock", "Você pode ver, mas não positivar", "Seu usuário não tem a permissão de positivar. Peça ao administrador da loja.") : ""}
        ${st === "semPermissaoCamera" ? notice("", "no_photography", "Permita o uso da câmera", "Você deve autorizar o uso da câmera para fazer positivações.", `<button class="btn filled">Permitir</button>`) : ""}
        <div class="t-body-s muted">${done ? "Toque numa foto para ver ou trocar." : "Toque num cartaz para fotografar como ele ficou na loja."}</div>
        <div class="c-masonry">${list.map((p, i) => posCard(p, i, { st, done, locked: !done && st === "semPermissaoPositivar" })).join("")}</div></div>`;
      const inner = st === "vazio" ? emptyState({ icon: "photo_camera", title: "Nada para positivar", text: "Todos os cartazes deste lote já foram fotografados. Veja a aba Positivados." })
        : st === "erro" ? errorState({ title: "Não foi possível carregar a positivação", text: "Confira a conexão e tente de novo." })
        : st === "carregando" ? `<div class="content"><div class="c-masonry">${[160, 220, 180, 240].map((h) => `<div class="sk" style="height:${h}px;border-radius:16px"></div>`).join("")}</div></div>`
        : byState(ctx, body, { offlineCached: true });
      return scaffold(ctx, { top: topBar(ctx, { title: "Ponta de gôndola Coca-Cola", subtitle: "Positivação · recebida em 16/12/2026", back: "atividades" }), body: tabs + inner });
    },
    notes: [
      "Volta no v2 novo com o mesmo ponto de entrada e as mesmas regras do v1 (decisão D15): lote de positivação nas Atividades, abas \"Pendentes (n)\" e \"Positivados (n)\", grade de 2 colunas (3–4 em tablet).",
      "Card com miniatura do cartaz (pendente) ou a foto (positivado), descrição principal e secundária (some se vazia), departamento, dinâmica e formato.",
      "Pendente sem a permissão de positivar: o card mostra cadeado e o motivo (no v1 o toque simplesmente não fazia nada).",
      "Miniaturas carregam no próprio card, sem diálogo \"Carregando\" a cada item; sem miniatura mostra o ícone de imagem indisponível.",
      "Câmera negada vira aviso com \"Permitir\", no lugar do toast. Depois de positivar, a grade e os contadores atualizam com uma barra discreta.",
    ],
  });
  alias("positivacaoGrade", "Positivação", "Positivação · grade de fotos", "positivacao", "Substitui PositivationMasonryFragment", "A grade é o conteúdo das abas da Positivação.");

  add({
    id: "positivacaoImagem", group: "Positivação", title: "Positivação · foto", states: ["conteudo", "semPermissaoPositivarNovamente", "semPermissaoCamera", "enviando", "fotoAtualizada", "erro", "offline"],
    cls: "Substitui PositivationImageActivity (v1)",
    render: (ctx) => {
      const st = ctx.state, p = POS[0];
      const photo = `<div class="c-photo" style="width:min(100%,420px);align-self:center"><div>${art({ name: p[0], price: p[6], from: false, theme: p[5], tag: p[3].toUpperCase() })}</div>
        ${st === "enviando" ? `<div class="c-ov"><span class="spinner"></span>Enviando nova foto…</div>` : ""}</div>`;
      const body = `<div class="content"><div class="panes"><div class="col">${photo}</div><div class="col">
        <div class="card outlined col" style="gap:6px"><div class="t-title-m">${p[0]}</div><div class="t-body-s muted">${p[1]}</div>${kv([["Departamento", p[2]], ["Dinâmica", p[3]], ["Formato", p[4]], ["Positivado em", "16/12/2026 às 15:32"]])}</div>
        ${st === "semPermissaoCamera" ? notice("", "no_photography", "Permita o uso da câmera", "Você deve autorizar o uso da câmera para fazer positivações.", `<button class="btn filled">Permitir</button>`) : ""}
        ${st === "erro" ? notice("error", "cloud_alert", "A foto não foi enviada", "O servidor recusou o envio. Tente de novo; a foto anterior continua valendo.", `<button class="btn text">Tentar de novo</button>`) : ""}
        ${st === "semPermissaoPositivarNovamente" ? `<div class="t-body-s muted">${ic("lock", "s18")} Seu usuário não pode trocar a foto de uma positivação.</div>` : ""}</div></div></div>`;
      const act = st === "semPermissaoPositivarNovamente" ? "" : `<div class="bottom-actions"><button class="btn tonal" ${st === "enviando" || st === "offline" ? "disabled" : `data-go="camera"`}>${ic("photo_camera")}Trocar foto</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Foto da positivação", subtitle: p[0], back: "positivacao" }), body: byState(ctx, body, { offlineCached: true }) + act + (st === "fotoAtualizada" ? snack("Foto atualizada") : "") });
    },
    notes: ["\"Trocar foto\" só com a permissão de positivar novamente (AC-POSITIVAR-NOVAMENTE).", "Envio com progresso sobre a foto (sem diálogo) e erro na tela, no lugar do toast longo."],
  });

  add({
    id: "camera", group: "Positivação", title: "Câmera da positivação", states: ["conteudo", "carregandoMiniatura", "semMiniatura", "modeloPaisagem", "orientacaoPaisagemDispositivo", "semPermissaoCamera", "falhaCamera"],
    cls: "Substitui CameraActivity (v1, com layout-land)",
    render: (ctx) => {
      const st = ctx.state, p = POS[0], land = st === "orientacaoPaisagemDispositivo";
      if (st === "semPermissaoCamera")
        return scaffold(ctx, { top: topBar(ctx, { title: "Fotografar cartaz", back: "positivacao" }), body: `<div class="state empty fill"><div class="art">${ic("no_photography")}</div><div class="h">Permita o uso da câmera</div><div class="p">Você deve autorizar o uso da câmera para fazer positivações.</div><div class="acts"><button class="btn filled">Permitir</button><button class="btn text">Abrir configurações</button></div></div>` });
      const mini = st === "carregandoMiniatura" ? `<div class="sk" style="aspect-ratio:210/297;opacity:.5"></div>` : st === "semMiniatura" ? `<div class="c-noimg">${ic("hide_image")}</div>` : art({ name: p[0], price: p[6], from: false, theme: p[5], tag: "OFERTA" });
      return `<div class="app no-nav"><main class="main"><div class="c-cam ${land ? "land" : ""}">
        <div class="c-guide ${st === "modeloPaisagem" ? "land" : ""}"></div>
        <div class="c-top"><button class="icon-btn" data-go="positivacao" aria-label="Voltar">${ic("arrow_back")}</button><div class="grow"><div class="t-title-s">Fotografar cartaz</div><div class="t-body-s" style="opacity:.8">Formato ${p[4]} · ${st === "modeloPaisagem" ? "paisagem" : "retrato"}</div></div><button class="icon-btn" aria-label="Flash">${ic("flash_auto")}</button></div>
        <div class="c-mini">${mini}<div style="margin-top:4px">Modelo</div></div>
        ${st === "falhaCamera" ? `<div class="c-msg">${notice("error", "error", "Não foi possível abrir a câmera", "Feche outros apps que usam a câmera e tente de novo.", `<button class="btn text">Tentar de novo</button>`)}</div>` : `<div class="c-msg">Enquadre o cartaz dentro da moldura</div>`}
        <div class="c-ctl"><button class="icon-btn" aria-label="Galeria" style="visibility:hidden">${ic("photo")}</button><button class="c-shutter" aria-label="Tirar foto" data-go="cameraConfirmacao"></button><button class="icon-btn" aria-label="Trocar câmera">${ic("cameraswitch")}</button></div>
      </div></main></div>`;
    },
    notes: [
      "Moldura de enquadramento conforme a orientação do modelo (retrato ou paisagem), nome do formato e miniatura do cartaz como referência, como no v1.",
      "Aparelho deitado: controles vão para a lateral (equivale ao layout-land).",
      "Sem miniatura mostra o ícone de imagem indisponível (no v1 a linha seguinte acessava a imagem nula — possível travamento).",
      "Sem permissão explica e pede de novo (no v1 a prévia ficava preta); falha da câmera vira mensagem com \"Tentar de novo\" (no v1 era o toast \"Configuration change\").",
    ],
  });

  add({
    id: "cameraConfirmacao", group: "Positivação", title: "Confirmar foto", states: ["conteudo", "enviando", "erro"],
    cls: "Substitui ConfirmationActivity (v1)",
    render: (ctx) => {
      const st = ctx.state, p = POS[0];
      const body = `<div class="content"><div class="t-body-s muted">Confira se a foto mostra o cartaz inteiro e legível, igual ao modelo.</div>
        <div class="grid-2" style="align-items:start"><div class="col" style="gap:6px"><div class="t-label">Sua foto</div><div class="c-photo"><div>${art({ name: p[0], price: p[6], from: false, theme: p[5], tag: "OFERTA" })}</div>${st === "enviando" ? `<div class="c-ov"><span class="spinner"></span>Enviando…</div>` : ""}</div></div>
          <div class="col" style="gap:6px"><div class="t-label">Modelo · ${p[4]}</div><div class="card filled" style="padding:16px">${art({ name: p[0], price: p[6], from: false, theme: p[5], tag: "OFERTA" })}</div></div></div>
        ${st === "erro" ? notice("error", "cloud_alert", "A foto não foi enviada", "Confira a conexão e tente de novo. A foto continua aqui.", `<button class="btn text">Tentar de novo</button>`) : ""}</div>
        <div class="bottom-actions"><button class="btn outlined" data-go="camera" ${st === "enviando" ? "disabled" : ""}>${ic("replay")}Tirar outra</button><button class="btn filled" ${st === "enviando" ? "disabled" : `data-go="positivacao" data-toast="Positivação enviada"`}>${ic("check")}Enviar foto</button></div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Confirmar foto", subtitle: p[0], back: "camera" }), body });
    },
    notes: ["Foto e modelo lado a lado com o nome do formato, como no v1; \"Tirar outra\" e \"Enviar foto\" no lugar de ícones de voltar/confirmar.", "Ao enviar, volta para a Positivação, que atualiza as abas e os contadores."],
  });

  /* ===================== Outros · padrões do design system ===================== */
  const sample = (ctx, title) => scaffold({ ...ctx, state: "conteudo" }, { top: topBar(ctx, { title: title || "Etiqueta avulsa", subtitle: ctx.store, back: "mais", printer: true }),
    body: `<div class="content c-sample">${listItem({ tile: "inventory_2", tone: "neutral", t1: M.product.name, t2: `Cód. ${M.product.code} · GTIN ${M.product.gtin}`, trail: "R$ 24,90", accent: true })}<div class="sk card"></div><div class="sk row"></div></div>` });
  const over = (ctx, html, title) => sample(ctx, title).replace(/<\/main>/, `${html}</main>`);
  const PATTERN = "Padrão do design system: usado por várias telas, registrado aqui para mostrar como fica.";

  add({
    id: "erroRede", group: "Outros", title: "Padrão · sem conexão (tela cheia)", states: ["conteudo", "nomeExcecao", "tentarNovamenteLogado", "tentarNovamenteSemSessao"],
    cls: "Substitui NetworkErrorScreen (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state, go = st === "tentarNovamenteSemSessao" ? "login" : "atividades";
      const body = `<div class="state offline fill" role="status"><div class="art">${ic("wifi_off")}<span class="sub">${ic("close", "s20")}</span></div>
        <div class="h">Sem conexão com a internet</div><div class="p">Não conseguimos falar com o servidor. Confira o Wi-Fi ou os dados móveis e tente de novo.</div>
        ${st === "nomeExcecao" ? `<details class="card outlined" open style="text-align:left;max-width:320px"><summary class="t-label">Detalhes técnicos</summary><div class="t-body-s muted" style="margin-top:6px">UnknownHostException · Versão 4.0.0</div></details>` : ""}
        <div class="acts"><button class="btn filled" data-go="${go}">${ic("refresh")}Tentar de novo</button></div>
        ${st === "tentarNovamenteLogado" ? `<div class="t-body-s muted">Com a sessão válida, volta para Atividades.</div>` : st === "tentarNovamenteSemSessao" ? `<div class="t-body-s muted">A sessão foi perdida: volta para o login, uma vez só.</div>` : `<div class="auto"><span class="spinner" style="width:14px;height:14px;border-width:2px"></span>Tentando reconectar…</div>`}</div>`;
      return scaffold(ctx, { top: topBar(ctx, { title: "Sem conexão", back: "atividades" }), body });
    },
    notes: [
      PATTERN,
      "No v2 novo a tela cheia só aparece quando a tela não tem nenhum dado salvo; com dados, fica a faixa \"Sem internet\" no topo e o resto funciona.",
      "O nome da exceção sai do texto principal e fica em \"Detalhes técnicos\", útil para o suporte.",
      "\"Tentar de novo\" volta para Atividades com sessão válida, ou para o login sem sessão. Token expirado leva ao login com um único logout (sem empilhar várias telas de login).",
    ],
  });

  add({
    id: "scanner", group: "Outros", title: "Padrão · leitor de código (tela cheia)", states: ["conteudo", "areaInflada", "semPermissaoCamera", "erroProcessador", "botoesOcultos", "textoInferior", "toolbarVisivel", "snackbar", "impressoraConectada", "impressoraDesconectada"],
    cls: "Substitui MLKitScannerActivity + GenericMLBarcodeReader / PrinterGenericMLBarcodeReader (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      if (st === "semPermissaoCamera")
        return scaffold(ctx, { top: topBar(ctx, { title: "Ler código", back: "back" }), body: `<div class="content"><div class="state empty"><div class="art">${ic("no_photography")}</div><div class="h">Permita o uso da câmera</div><div class="p">Sem a câmera, digite o código ou busque pelo nome.</div><div class="acts"><button class="btn filled">Permitir</button><button class="btn text">Abrir configurações</button></div></div>
          <div class="field"><div class="box">${ic("keyboard")}<input placeholder="Digite o código de barras"></div></div></div>` });
      const tools = st === "botoesOcultos" ? "" : `<button class="icon-btn" aria-label="Digitar código">${ic("keyboard")}</button><button class="icon-btn" aria-label="Lanterna">${ic("flashlight_on")}</button><button class="icon-btn" aria-label="Trocar câmera">${ic("cameraswitch")}</button>`;
      const title = st === "toolbarVisivel" ? `<div class="grow t-title-s">Auditoria de etiquetas</div>` : `<span class="grow"></span>`;
      const printer = st === "impressoraConectada" ? `<span class="c-chip">${ic("print", "s18")}<span style="color:#7fe3a0">●</span>Impressora conectada</span>`
        : st === "impressoraDesconectada" ? `<span class="c-chip">${ic("print_disabled", "s18")}<span style="color:#ff8a8d">●</span>Impressora desconectada</span>` : "";
      const panel = st === "areaInflada"
        ? `<div class="c-panel"><div class="t-label muted">Último lido</div>${listItem({ tile: "inventory_2", tone: "neutral", t1: M.product.name, t2: `GTIN ${M.product.gtin}`, trail: "R$ 24,90", accent: true })}<button class="btn filled block">Ver relatório (3)</button></div>`
        : st === "textoInferior" ? `<div class="c-panel"><div class="t-body-m" style="text-align:center">Aponte a câmera para o QR Code da etiqueta eletrônica</div><button class="btn tonal block">Ver relatório</button></div>`
        : st === "erroProcessador" ? `<div class="c-panel">${notice("error", "error", "O leitor não iniciou", "Feche e abra a tela de novo. Enquanto isso, digite o código.", `<button class="btn text">Tentar de novo</button>`)}<div class="field"><div class="box">${ic("keyboard")}<input placeholder="Digite o código de barras"></div></div></div>`
        : st === "impressoraDesconectada" ? `<div class="c-panel">${notice("error", "bluetooth_disabled", "Impressora desconectada", "A conexão Bluetooth com a impressora térmica foi perdida. Reconecte para continuar.", `<button class="btn filled" data-go="impressoras">Conectar</button>`)}</div>`
        : `<div class="c-hint">Aponte para o código de barras</div>`;
      return `<div class="app no-nav"><main class="main"><div class="c-scan"><div class="frame"></div><div class="laser"></div>
        <div class="c-top"><button class="icon-btn" data-go="back" aria-label="Voltar">${ic("arrow_back")}</button>${title}${tools}</div>
        ${printer ? `<div style="position:relative;z-index:1;padding:0 12px">${printer}</div>` : ""}${panel}
        ${st === "snackbar" ? snack("Código lido: 7896006716112") : ""}</div></main></div>`;
    },
    notes: [
      PATTERN,
      "Um só componente de leitor com áreas opcionais (barra de título, painel inferior, botões de digitar, lanterna e trocar câmera); cada leitor liga o que precisa, como fazia o inflate de áreas do v1.",
      "Sem permissão de câmera: explica e oferece digitar o código (no v1 era o diálogo \"POC RA\" com texto genérico).",
      "Erro ao iniciar o leitor vira mensagem com alternativa de digitar (no v1 era um toast técnico em inglês).",
      "Leitores que imprimem mostram o estado da impressora; desconectada com conexão obrigatória pede para reconectar.",
      "Nas telas do v2 novo, o leitor fica embutido no topo da tela (como em Novo cartaz e Consulta); a tela cheia fica para leituras em sequência.",
    ],
  });

  add({
    id: "dialogEscolha", group: "Outros", title: "Padrão · diálogo de escolha", states: ["conteudo", "semIcone", "semTitulo1", "semTitulo2", "botaoUnico"],
    cls: "Substitui ChoiceDialog (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      return over(ctx, dialog({ icon: st === "semIcone" ? "" : "help", h: st === "semTitulo1" ? "" : "Imprimir a etiqueta agora?", p: st === "semTitulo2" ? "" : "A etiqueta foi salva. Você pode imprimir agora ou deixar para depois na lista de avulsas.",
        acts: `${st === "botaoUnico" ? "" : `<button class="btn text" data-go="back">Depois</button>`}<button class="btn filled" data-go="back">Imprimir</button>` }));
    },
    notes: [PATTERN, "Diálogo M3: ícone, título e texto opcionais; ação principal à direita, secundária em texto. Sem botões verdes/vermelhos soltos: ação destrutiva usa a cor de erro.", "Quando a decisão é parte do fluxo, o v2 novo prefere botões na própria tela em vez de diálogo."],
  });

  add({
    id: "dialogLista", group: "Outros", title: "Padrão · escolha em lista", states: ["conteudo", "escolhaUnica", "escolhaMultipla", "infoProduto"],
    cls: "Substitui CustomDialog (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      const opts = ["Etiqueta 90x38mm (Térmica)", "Etiqueta 60x40mm", "Etiqueta gôndola 100x30mm"];
      const body = st === "escolhaUnica" ? `<div class="list">${opts.map((o, i) => `<button class="list-item ${i === 0 ? "selected" : ""}"><span class="c-radio ${i === 0 ? "on" : ""}"></span><span class="txt"><span class="t1">${o}</span></span></button>`).join("")}</div>`
        : st === "escolhaMultipla" ? `<div class="list">${opts.map((o, i) => `<button class="list-item">${check(i === 0)}<span class="txt"><span class="t1">${o}</span></span></button>`).join("")}</div>`
        : st === "infoProduto" ? `<div class="card filled col" style="gap:4px"><div class="t-title-s">${M.product.name}</div><div class="t-body-s">Preço gôndola: R$ 26,90</div><div class="t-body-s">Preço sistema: R$ 24,90</div></div><div class="muted">O preço da gôndola está diferente. Imprimir a etiqueta corrigida?</div>`
        : `<div class="muted">Existem 3 etiquetas não impressas nesta auditoria. Deseja sair mesmo assim?</div>`;
      return over(ctx, sheet(st === "escolhaUnica" ? "Escolha o formato" : st === "escolhaMultipla" ? "Formatos para imprimir" : st === "infoProduto" ? "Preço divergente" : "Sair da auditoria?",
        `${body}<div class="row" style="justify-content:flex-end;padding-bottom:16px"><button class="btn text" data-go="back">Cancelar</button><button class="btn filled" data-go="back">${st === "infoProduto" ? "Imprimir" : "Confirmar"}</button></div>`), "Auditoria");
    },
    notes: [PATTERN, "Listas de escolha (única ou múltipla) e o bloco do produto viram folha inferior M3, com área de toque na linha inteira.", "Botões amarelos fixos de 153×60dp dão lugar aos botões padrão (cancelar em texto, confirmar preenchido)."],
  });

  add({
    id: "dialogSimples", group: "Outros", title: "Padrão · alerta simples", states: ["conteudo", "comCancelar"],
    cls: "Substitui SimpleDialogComp (v1 e v2 atual)",
    render: (ctx) => over(ctx, dialog({ h: "Produto inativo", p: "Este produto está inativo no cadastro e não pode gerar cartaz. Escolha outro produto.", acts: `${ctx.state === "comCancelar" ? `<button class="btn text" data-go="back">Cancelar</button>` : ""}<button class="btn filled" data-go="back">OK</button>` }), "Novo cartaz"),
    notes: [PATTERN, "Usado só quando o aviso bloqueia o fluxo. Erros de campo vão para o próprio campo e confirmações curtas viram snackbar."],
  });

  add({
    id: "popup", group: "Outros", title: "Padrão · pop-up (erro, aviso, confirmação, detalhes)", states: ["conteudo", "popupAviso", "popupConfirmacao", "popupDetalhes"],
    cls: "Substitui PopupDialog (priceComponents) — temas Oops!/Aviso/Confirmação/Detalhes",
    render: (ctx) => {
      const v = {
        conteudo: { icon: "error", iconColor: "var(--error)", h: "Algo deu errado", p: "O servidor não respondeu. Seus dados estão salvos; tente de novo em instantes.", acts: `<button class="btn text" data-go="back">Fechar</button><button class="btn filled" data-go="back">Tentar de novo</button>` },
        popupAviso: { icon: "warning", iconColor: "var(--brand-orange)", h: "Aviso", p: "Produto não encontrado. Confira o código ou busque pelo nome.", acts: `<button class="btn filled" data-go="back">OK</button>` },
        popupConfirmacao: { icon: "check_circle", iconColor: "var(--success)", h: "Tudo certo", p: "As 12 etiquetas foram enviadas para a impressora.", acts: `<button class="btn filled" data-go="back">Concluir</button>` },
        popupDetalhes: { icon: "info", h: "Detalhes", body: `<div class="card filled">${kv([["Produto", M.product.name], ["GTIN", M.product.gtin], ["Preço", "R$ 24,90"]])}</div>`, acts: `<button class="btn filled" data-go="back">Fechar</button>` },
      }[ctx.state] || {};
      return over(ctx, dialog(v));
    },
    notes: [PATTERN, "Os quatro temas do PopupDialog viram um diálogo M3 com ícone e cor por tipo: erro (\"Oops!\" vira \"Algo deu errado\" com ação de tentar de novo), aviso, confirmação e detalhes.", "Antes de usar um pop-up, o v2 novo prefere: erro no campo, mensagem na tela (notice) ou snackbar."],
  });

  add({
    id: "carregando", group: "Outros", title: "Padrão · carregando", states: ["conteudo", "inline", "botao"],
    cls: "Substitui CustomProgressDialog (v1 e v2 atual)",
    render: (ctx) => {
      const st = ctx.state;
      if (st === "inline") return scaffold(ctx, { top: topBar(ctx, { title: "Comunicados", subtitle: ctx.store, back: "mais" }), body: window.UI.skeleton("list") });
      if (st === "botao") return byId("login").render({ ...ctx, state: "carregando" });
      return over(ctx, `<div class="overlay center"><div class="dialog" role="alertdialog" aria-busy="true" style="flex-direction:row;align-items:center;max-width:320px"><span class="spinner"></span><div class="grow"><div class="t-title-s">Enviando para a impressora…</div><div class="t-body-s muted">Não feche o aplicativo.</div></div></div></div>`);
    },
    notes: [
      PATTERN,
      "O diálogo \"Carregando\" que bloqueava quase toda tela some: listas usam esqueleto (estado \"Carregamento na tela\"), ações usam carregamento no próprio botão.",
      "O modal bloqueante fica só para operações que não podem ser interrompidas (enviar impressão, finalizar), sempre dizendo o que está acontecendo.",
    ],
  });

  /* ---------- Pontos de entrada nas telas já existentes ---------- */
  const wrap = (id, fn) => { const s = byId(id); if (!s) return; const orig = s.render; s.render = (ctx) => fn(orig(ctx), ctx); };
  // Abertura → onboarding (primeiro acesso)
  wrap("splash", (h) => h.replace(`<main class="main"`, `<main class="main" data-go="onboarding" style="cursor:pointer"`));
  // Login → "Problemas ao acessar?" (após 5 falhas)
  wrap("login", (h, ctx) => ctx.state === "erro" ? h.replace(`Esqueci minha senha</button>`, `Esqueci minha senha</button><button class="btn text" style="align-self:center" data-go="problemasAcesso">Ainda não consegue entrar?</button>`) : h);
  // Atividades → lista completa, detalhes, vencimentos e positivação (mesmo ponto de entrada do v1)
  wrap("atividades", (h) => h
    .replace(/data-go=""((?:(?!data-go=)[\s\S])*?Lote de cartazes)/, `data-go="atividadeLote"$1`)
    .replace(/data-go=""((?:(?!data-go=)[\s\S])*?Comunicado: troca)/, `data-go="atividadeComunicado"$1`)
    .replace(`<div class="section-head"><div class="h"><div class="h1">Para fazer</div><div class="h2">Ordenadas por prazo</div></div></div>`,
      `${sectionHead("Atalhos")}<div class="grid-2">
        <button class="card" data-go="vencimentos"><div class="tile secondary">${ic("event_busy")}</div><div class="t-title-m" style="margin-top:12px">Vencimentos</div><div class="t-body-s muted">Sinalizações que vencem ontem, hoje e amanhã</div></button>
        <button class="card" data-go="positivacao"><div class="tile tertiary">${ic("photo_camera")}</div><div class="t-title-m" style="margin-top:12px">Positivação</div><div class="t-body-s muted">1 lote pendente · fotos da execução</div></button></div>
      ${sectionHead("Para fazer", "Ordenadas por prazo", `<button class="btn text" data-go="atividadesLista">Ver todas</button>`)}`));
  // Mais → consulta, comunicados, ajuda, positivação
  const MAIS = { thumb_up: "positivacao", search: "consulta", campaign: "comunicados", help: "ajuda" };
  wrap("mais", (h) => h.replace(/data-go=""(>\s*<span class="tile sm neutral"><span class="icon [^"]*" aria-hidden="true">)(thumb_up|search|campaign|help)</g, (m, a, icon) => `data-go="${MAIS[icon]}"${a}${icon}<`));
})();
