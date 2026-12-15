# Site AssessorTech

Site institucional estático, gerado por `node build.mjs` e servido pelo GitHub Pages a partir da raiz do repositório.

## Ideia central

"Seu ERP já sabe a resposta. A gente faz ele falar."
O site é organizado pelas perguntas que a gestão faz. Cada solução mostra a dor que resolve e as perguntas que responde, com o texto publicado no portal (portal.assessortech.com.br).

## Como alterar

1. Edite a fonte (`conteudo/`, `src/`, `assets/css`, `assets/js`).
2. Rode `node build.mjs` (Node 20 ou mais novo, sem dependências).
3. Confira em `python -m http.server 4173` e abra `http://localhost:4173/`.

Nunca edite à mão o que o build gera: `index.html`, `privacidade.html`, `404.html`, `solucoes/`, `plataformas/`, `sitemap.xml`, `robots.txt` e os redirecionamentos (`servicos.html`, `demos.html`, `plataformas/index.html`). O build apaga e recria `solucoes/` e `plataformas/`.

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `conteudo/catalogo.json` | As soluções, copiadas do portal (só blocos publicados) |
| `conteudo/site.mjs` | Contato, áreas, sistemas, plataformas, clientes, segmentos, demos e o `MAPA` que classifica cada solução |
| `src/home.mjs` | Seções da página inicial |
| `src/cenas.mjs` | Perguntas e gráficos do console do topo (dados de demonstração) |
| `src/solucao.mjs` | Cartão e página de cada solução |
| `src/blocos.mjs` | Desenho de cada formato de bloco do portal |
| `src/paginas.mjs` | Catálogo, página de cada plataforma, privacidade e 404 |
| `src/layout.mjs` | Cabeçalho, rodapé, formulário de contato e `<head>` |
| `src/og.html` | Origem da imagem de compartilhamento `assets/img/og.png` |
| `assets/css/site.css` | Todo o visual, com os tokens no `:root` |
| `assets/js/site.js` | Todo o comportamento, script clássico sem módulo |

## Atualizar o catálogo

- A fonte é o portal. Leia a solução pelos conectores do portal e grave em `catalogo.json` no mesmo formato: `cod`, `nome`, `o_que_e`, `para_quem`, `dor`, `perguntas`, `blocos`.
- Solução nova precisa de uma linha no `MAPA` de `conteudo/site.mjs`: `[tipo, sistema ou plataforma, área]`. O build para com erro se faltar.
- O bloco "Ideias & roadmap" fica fora do site (`FORA` em `src/dados.mjs`).
- Não escreva texto de solução no site que não esteja no portal.

## Regras

- Um site só. A página inicial tem todas as seções e o menu rola até elas (`MENU` em `src/layout.mjs`). Página separada só existe para o catálogo e para o detalhe de uma solução ou de uma plataforma. Não crie página que repita uma seção do início.
- A solução principal de uma plataforma (`principal` em `PRODUTOS`) não tem página própria: o conteúdo dela está na página da plataforma.
- Endereço que deixou de existir vira redirecionamento em `mudou`, no `build.mjs`.
- Links e arquivos sempre relativos (`raizDe` em `src/layout.mjs`). O site roda em subpasta no GitHub Pages.
- Número inventado só no console do topo e no chat da seção de IA, sempre com o selo de demonstração visível.
- Seção leva só o título: sem eyebrow e sem parágrafo de preenchimento. Cada informação aparece num lugar só.
- Quem lê é gestor, não técnico. Sem SQL, banco, carga, backlog ou nome de camada solto: diga o que a pessoa ganha.
- BI é módulo, nunca "pronto". Cada empresa tem as suas regras de negócio, e a implantação é consultoria.
- Sem emoji. Ícones são os SVG de `src/util.mjs`.
- Sem comentário no código.
- Fontes servidas pelo próprio site (`assets/fonts`). Sem CDN, sem analytics, sem cookie.
- Página completa sem JavaScript: o JS só acrescenta movimento, filtros e trocas.
- O formulário envia para o Web3Forms. Não envie teste real: simule o `fetch` no navegador.

## Sistema visual

- Cores da marca: azul `#3374BB`, verde `#97C93B`. Os demais tokens estão no `:root` do CSS.
- Tipografia: Red Hat Display (títulos, peso 800), Red Hat Text (texto), Red Hat Mono (rótulos em caixa alta).
- Forma da marca: o balão do logo. Cartões e botões usam três cantos arredondados e um canto vivo (`.bolha`, `.bolha--e`).
- Os três pontos verdes do logo marcam o console, o chat e o estado "pensando".
- Ritmo de fundo: topo azul, corpo claro, uma seção escura (IA) e rodapé escuro.
- Gráficos: uma série, uma cor. Destaque por tom mais forte, nunca por cor nova. Texto sempre na cor de texto. Cada gráfico leva uma tabela equivalente para leitor de tela.
- Tom de voz: direto e próximo. "A gente entrega", "Traga a pergunta", "Pode clicar". Use o nome que o BI usa (resultado líquido, margem líquida).

## Imagens

- Logos de cliente: WebP com fundo transparente, recortado, até 132 px de altura, em `assets/img/clientes/<slug>.webp`. Cadastre em `CLIENTES`.
- Logos de sistema: mesmo padrão, até 96 px de altura, em `assets/img/sistemas/<slug>.webp`.
- Imagem de compartilhamento: abra `src/og.html` em 1200 x 630 e salve a captura em `assets/img/og.png`.
