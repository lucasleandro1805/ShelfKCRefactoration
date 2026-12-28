# Protótipo navegável do Shelf V2 — regras

## Toda mudança vai para o GitHub
- Toda mudança no protótipo termina com **commit e push** para `origin/main` (`lucasleandro1805/ShelfKCRefactoration`), sem precisar pedir.
- O GitHub Pages publica a partir de `main` / raiz: o que não foi enviado não aparece no link.
- Um commit por entrega, com mensagem em português dizendo o que mudou.

## Como roda
- Site estático: HTML, CSS e JS sem build, caminhos relativos. Funciona no GitHub Pages e local.
- Local: `python3 tools/serve.py 8765` (servidor sem cache) e abrir `http://localhost:8765/`.
- `index.html` é a moldura (versão, estado, aparelho, tema, marca); `app.html` desenha a tela dentro do iframe.

## Organização
- `js/mock.js`: dados fictícios compartilhados. `js/ui.js`: componentes do v2 novo. `js/interactions.js`: comportamento de cliques, abas, seleção múltipla e tema.
- `js/screens-v1.js`, `js/screens-v2a.js`: telas desenhadas à mão do v1 e do v2 atual.
- `js/gen-layouts.js`: **gerado** por `python3 tools/gen_layouts.py` a partir dos layouts XML do v1 e do v2. Não editar à mão; rode o gerador de novo.
- `js/inventory.js`: inventário de telas e estados do app real. `js/inventory-stubs.js` junta o inventário ao registro de telas.
- `js/screens.js`, `js/screens-novo-cartazes.js`, `js/novo/*.js`: telas do v2 novo.
- `js/flags.js` (motor) e `js/flags-catalogo.js` (catálogo): parâmetros e features que mudam telas, com origem arquivo:linha no v1 e no v2. O painel "Parâmetros e features" da moldura edita os valores (`flags=` na URL). Item novo ou tela nova afetada: registrar no catálogo, rodar `tools/check.sh` (campos `flags*` zerados) e `tools/flags-doc.sh` (gera `docs/parametros-e-features.md`).

## Padrões do v2 novo
- Voltar segue o histórico; as abas da barra inferior são destinos raiz.
- Listas de itens imprimíveis: `data-select` na lista, `data-item` nos itens, `data-print-btn` no botão de imprimir (toque abre, toque longo seleciona).
- FAB só em telas de lista cuja ação principal é criar algo (Rebaixas, Fitas, Cartazes avulsos, Etiquetas avulsas). Telas de menu (Cartazes, Etiquetas, ESL) não têm FAB. Ação que depende do conteúdo (Imprimir, Confirmar, Enviar) vai na barra inferior fixa. O FAB fica preso à tela, encolhe ao rolar e some na seleção múltipla.
- Todo elemento clicável faz alguma coisa (tela, estado, mudança visível ou mensagem). Sem destino definido, use `data-toast`.

## Texto e arquivos
- Português do Brasil com acentos. Arquivos em UTF-8 sem BOM.
- Dados de exemplo sempre fictícios: nada de credenciais, tokens ou dados reais de clientes.
