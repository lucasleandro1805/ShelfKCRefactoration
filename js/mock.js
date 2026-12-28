/*
 * Dados de exemplo (fakes) usados pelas três versões do protótipo: v1, v2 atual e v2 novo.
 * Mesmos dados nas três para comparar a mesma situação lado a lado.
 */
window.MOCK = {
  user: { name: "Maria Souza", email: "maria.souza@exemplo.com.br", initials: "MS" },
  flag: "Shelf",
  environment: { code: "DEMO", name: "Pricefy-Hml" },
  version: { v1: "3.3.0", v2a: "3.3.1", novo: "4.0.0" },
  stores: [
    { code: "01", name: "Loja 01", address: "Av. Paulista, 1000 · São Paulo" },
    { code: "02", name: "Doutor Silvio de Campos", address: "R. Dr. Silvio de Campos, 210 · Sorocaba" },
    { code: "07", name: "Centro", address: "R. XV de Novembro, 55 · Curitiba" },
    { code: "12", name: "Shopping Norte", address: "Av. Otaviano Alves de Lima, 4400" },
    { code: "18", name: "Atacado Leste", address: "Rod. Pres. Dutra, km 210" },
  ],
  currentStore: { code: "02", name: "Doutor Silvio de Campos" },
  pendingTagLots: [
    { name: "Etiquetas - Alteração Preços - 04-04-2024 17:34:31 - Etiqueta - 90x38mm (Térmica)", count: 3, date: "04 de Apr" },
    { name: "Etiquetas - Alteração Preços - 20-02-2024 16:44:36 - Etiqueta - 90x38mm (Térmica)", count: 3, date: "20 de Feb" },
  ],
  pendingPosterLots: [
    { name: "Cartazes - Ofertas de fim de semana - 13-12-2024 09:10:02 - A4", count: 38, date: "13 de Dec" },
    { name: "Cartazes - Tabloide Natal - 10-12-2024 14:22:51 - A5", count: 12, date: "10 de Dec" },
    { name: "Cartazes - Hortifruti - 09-12-2024 07:45:10 - A6", count: 9, date: "09 de Dec" },
  ],
  pendingPositivations: [{ name: "Positivação - Ponta de gôndola Coca-Cola", count: 1, date: "16 de Dec" }],
  activities: [
    { title: "Rebaixa de preço", desc: "12 produtos · Corredor 4", when: "Hoje, 18h", status: "warn", statusLabel: "Atrasa em 2h", icon: "trending_down", tone: "secondary" },
    { title: "Lote de cartazes \"Ofertas de fim de semana\"", desc: "38 cartazes para imprimir", when: "Amanhã", status: "info", statusLabel: "Lote", icon: "request_quote", tone: "tertiary" },
    { title: "Comunicado: troca de gôndola", desc: "Leia e confirme", when: "Sex., 20/12", status: "neutral", statusLabel: "Comunicado", icon: "campaign", tone: "" },
  ],
  looseTags: [],
  looseTagsCount: 0,
  tagLotsCount: 2,
  loosePostersCount: 3,
  // Cartazes avulsos salvos (item_poster_separate_print: produto, fundo, formato, tempo)
  loosePosters: [
    { product: "ARROZ TIO JOÃO TIPO 1 5KG", theme: "Oferta Amarela", format: "A4V", time: "10 min", dyn: "De/Por", price: "24,90", from: "29,90" },
    { product: "CERVEJA HEINEKEN LATA 350ML", theme: "Neutro", format: "A5H", time: "2 horas", dyn: "Leve 3 Pague 2", price: "4,99" },
    { product: "BANANA PRATA KG", theme: "Hortifruti", format: "A6V", time: "ontem", dyn: "Regular", price: "6,98" },
  ],
  // Produto lido no leitor / encontrado na busca
  product: { code: "102938", gtin: "7896006716112", name: "ARROZ TIO JOÃO TIPO 1 5KG", unit: "UN", price: "24,90", from: "29,90" },
  searchResults: [
    { code: "102938", gtin: "7896006716112", name: "ARROZ TIO JOÃO TIPO 1 5KG", price: "24,90" },
    { code: "102939", gtin: "7896006716129", name: "ARROZ TIO JOÃO TIPO 1 1KG", price: "6,49" },
    { code: "104410", gtin: "7896006744412", name: "ARROZ TIO JOÃO INTEGRAL 1KG", price: "8,29" },
    { code: "220011", gtin: "7891234000116", name: "ARROZ CAMIL TIPO 1 5KG", price: "22,90" },
  ],
  // Dinâmicas comerciais pré-formatadas do produto (item_poster_dinamica)
  dynamics: [
    { name: "DE/POR", rows: [["Preço De", "R$ 29,90"], ["Preço Por", "R$ 24,90"]] },
    { name: "REGULAR", rows: [["Preço", "R$ 24,90"]] },
    { name: "LEVE X PAGUE Y", rows: [["Leve", "3"], ["Pague", "2"], ["Preço", "R$ 24,90"]] },
    { name: "CLUBE", rows: [["Preço", "R$ 24,90"], ["Preço clube", "R$ 22,90"]] },
  ],
  // Campos do cartaz (posterFields: texto, monetário, data, lista)
  posterFields: [
    { kind: "text", label: "Descrição", value: "ARROZ TIO JOÃO" },
    { kind: "text", label: "Complemento", value: "Tipo 1 · pacote 5kg" },
    { kind: "money", label: "Preço De", value: "29,90" },
    { kind: "money", label: "Preço Por", value: "24,90" },
    { kind: "list", label: "Condição de pagamento", value: "À vista" , options: ["À vista", "3x sem juros", "Cartão da loja"] },
    { kind: "date", label: "Validade da oferta", value: "22/12/2026" },
  ],
  formats: [
    { id: "A4V", name: "A4 Vertical", size: "210 x 297mm" },
    { id: "A4H", name: "A4 Horizontal", size: "297 x 210mm" },
    { id: "A5V", name: "A5 Vertical", size: "148 x 210mm" },
    { id: "A6V", name: "A6 Vertical", size: "105 x 148mm" },
    { id: "A8", name: "A8 (80 x 210mm)", size: "80 x 210mm" },
  ],
  themes: [
    { id: "neutro", name: "Neutro", bg: "#FFFFFF", fg: "#222", acc: "#0B877D" },
    { id: "amarela", name: "Oferta Amarela", bg: "#FFD400", fg: "#B00010", acc: "#B00010" },
    { id: "natal", name: "Natal", bg: "#B3141E", fg: "#FFFFFF", acc: "#FFD400" },
    { id: "horti", name: "Hortifruti", bg: "#E9F6D6", fg: "#2E6B12", acc: "#E65100" },
  ],
  paperTypes: ["Papel A4 comum", "Papel couchê A4", "Etiqueta térmica 90x38mm"],
  posterLotsCount: 3,
  recentPosters: [
    { title: "Arroz Tio João 5kg", desc: "Oferta · A4 · R$ 24,90", when: "Hoje, 10:42" },
    { title: "Ofertas de fim de semana", desc: "Lote · 38 cartazes", when: "Ontem" },
    { title: "Cerveja Heineken 350ml", desc: "Leve 3 pague 2 · A5", when: "16/12" },
  ],
  esl: { associated: "1.284", pending: 7, errors: 2 },
  printerList: {
    paired: [{ name: "ZQ520", mac: "AC:3F:A4:11:9C:02", wifi: false }],
    previous: [{ name: "ZQ310", mac: "AC:3F:A4:0B:77:10", wifi: false }, { name: "Honeywell RP4", mac: "00:11:22:33:FF:EE", wifi: true }],
    nearby: [{ name: "Zebra ZQ620", kind: "Zebra · sinal forte" }, { name: "Honeywell RP4", kind: "Rede · 192.168.0.42" }],
  },
};

/* Desenho de um cartaz impresso (igual nas três versões, é o que sai da impressora). */
window.POSTER_ART = function (o = {}) {
  const M = window.MOCK, t = M.themes.find((x) => x.id === (o.theme || "amarela")) || M.themes[1];
  const p = o.product || M.product;
  const [r, c] = (o.price || p.price).split(",");
  return `<div class="poster-art" style="--pb:${t.bg};--pf:${t.fg};--pa:${t.acc};${o.w ? `width:${o.w}px` : ""}">
    <div class="pa-top">${o.tag || "OFERTA"}</div>
    <div class="pa-name">${o.name || p.name}</div>
    ${o.from !== false && (o.from || p.from) ? `<div class="pa-from">De R$ ${o.from || p.from} por</div>` : ""}
    <div class="pa-price"><small>R$</small>${r}<sup>,${c}</sup></div>
    <div class="pa-foot">${o.foot || "À vista · válido até 22/12/2026"}</div>
  </div>`;
};
