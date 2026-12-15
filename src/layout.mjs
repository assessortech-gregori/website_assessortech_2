import { SITE, PRODUTOS } from '../conteudo/site.mjs';
import { e, ico } from './util.mjs';

export const raizDe = (caminho) => '../'.repeat(caminho.split('/').length - 1);

const MENU = [
  ['solucoes/', 'Soluções', 'solucoes'],
  ['plataformas/', 'Plataformas', 'plataformas'],
  ['servicos.html', 'Serviços', 'servicos'],
  ['demos.html', 'Demos', 'demos'],
];

function nav(r, secao) {
  const links = MENU.map(
    ([href, nome, id]) => `<a href="${r}${href}"${id === secao ? ' aria-current="page"' : ''}>${nome}</a>`
  ).join('');
  return `<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="nav" data-nav>
  <div class="nav__barra">
    <a class="nav__marca" href="${r || './'}" aria-label="AssessorTech, página inicial">
      <img src="${r}assets/img/logo.png" width="30" height="32" alt="">
      <span>AssessorTech</span>
    </a>
    <nav class="nav__links" aria-label="Principal">${links}</nav>
    <div class="nav__fim">
      <a class="nav__portal" href="${SITE.portal}" target="_blank" rel="noopener">Portal ${ico.setaCima}</a>
      <a class="btn btn--azul btn--p" href="${r}index.html#contato">Falar com a gente</a>
      <button class="nav__menu" type="button" aria-expanded="false" aria-controls="gaveta" aria-label="Abrir menu">${ico.menu}${ico.fechar}</button>
    </div>
  </div>
  <div class="nav__gaveta" id="gaveta" hidden>
    <nav aria-label="Menu">${links}
      <a href="${SITE.portal}" target="_blank" rel="noopener">Portal de soluções ${ico.setaCima}</a>
    </nav>
    <a class="btn btn--azul" href="${r}index.html#contato">Falar com a gente</a>
  </div>
</header>`;
}

function rodape(r) {
  return `<footer class="rodape">
  <div class="wrap rodape__grade">
    <div class="rodape__marca">
      <a class="nav__marca nav__marca--claro" href="${r || './'}">
        <span class="rodape__logo"><img src="${r}assets/img/logo.png" width="26" height="28" alt=""></span>
        <span>AssessorTech</span>
      </a>
      <p>BI, software e IA para a gestão. Flores da Cunha, na Serra Gaúcha.</p>
      <div class="rodape__social">
        <a href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ico.linkedin}</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ico.instagram}</a>
        <a href="${SITE.whats}" target="_blank" rel="noopener" aria-label="WhatsApp">${ico.whats}</a>
      </div>
    </div>
    <nav aria-label="Soluções">
      <h2>Soluções</h2>
      <a href="${r}solucoes/?tipo=bi">BI pronto para o seu ERP</a>
      <a href="${r}solucoes/?tipo=software">Software</a>
      <a href="${r}servicos.html">Serviços e consultoria</a>
      <a href="${r}demos.html">Demos interativas</a>
      <a href="${r}solucoes/">Catálogo completo</a>
    </nav>
    <nav aria-label="Plataformas">
      <h2>Plataformas</h2>
      ${PRODUTOS.map((p) => `<a href="${r}plataformas/${p.id}.html">${e(p.nome)}</a>`).join('\n      ')}
    </nav>
    <div>
      <h2>Contato</h2>
      <a href="mailto:${SITE.email}">${SITE.email}</a>
      <a href="${SITE.foneHref}">${SITE.fone}</a>
      <a href="${SITE.whats}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="${SITE.mapa}" target="_blank" rel="noopener">${SITE.endereco[0]}<br>${SITE.endereco[1]}</a>
    </div>
  </div>
  <div class="wrap rodape__base">
    <span>© ${new Date().getFullYear()} AssessorTech</span>
    <a href="${r}privacidade.html">Política de privacidade</a>
    <a href="${SITE.portal}" target="_blank" rel="noopener">Portal de soluções</a>
  </div>
</footer>`;
}

export function pagina({ caminho, titulo, descricao, corpo, secao = '', classe = '', jsonld = [], indexar = true }) {
  const r = raizDe(caminho);
  const url = SITE.url + (caminho === 'index.html' ? '' : caminho.replace(/index\.html$/, ''));
  const tituloFinal = caminho === 'index.html' ? titulo : `${titulo} · AssessorTech`;
  const desc = descricao || SITE.descricao;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(tituloFinal)}</title>
<meta name="description" content="${e(desc)}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${url}">
<meta name="theme-color" content="#2A62A6">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AssessorTech">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${e(tituloFinal)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:image" content="${SITE.url}assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${r}assets/img/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/red-hat-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/red-hat-text-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/site.css">
<script>document.documentElement.classList.add('js')</script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${classe}" data-raiz="${r}">
${nav(r, secao)}
<main id="conteudo">
${corpo}
</main>
${rodape(r)}
<script defer src="${r}assets/js/site.js"></script>
</body>
</html>
`;
}

export function contatoBloco(r, { titulo = 'Conta o problema.<br>A gente responde rápido.', texto } = {}) {
  return `<section class="contato" id="contato">
  <div class="wrap contato__grade">
    <div class="contato__texto" data-revelar>
      <h2 class="titulo">${titulo}</h2>
      <p class="lead">${texto || 'Diga o sistema que você usa e a pergunta que hoje ninguém responde rápido.'}</p>
      <ul class="contato__canais">
        <li><a href="${SITE.whats}" target="_blank" rel="noopener">${ico.whats}<span><small>WhatsApp</small>Conversar agora</span></a></li>
        <li><a href="${SITE.foneHref}">${ico.fone}<span><small>Telefone</small>${SITE.fone}</span></a></li>
        <li><a href="mailto:${SITE.email}">${ico.mail}<span><small>E-mail</small>${SITE.email}</span></a></li>
        <li><a href="${SITE.mapa}" target="_blank" rel="noopener">${ico.pino}<span><small>Endereço</small>${SITE.endereco[0]}<br>${SITE.endereco[1]}</span></a></li>
      </ul>
    </div>
    <form class="form bolha" action="https://api.web3forms.com/submit" method="post" data-form data-revelar>
      <input type="hidden" name="access_key" value="${SITE.web3forms}">
      <input type="hidden" name="subject" value="Novo contato pelo site · AssessorTech">
      <input type="hidden" name="from_name" value="Site AssessorTech">
      <input type="checkbox" name="botcheck" class="sr" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form__campos">
        <label class="campo" for="f-nome"><span>Nome</span><input id="f-nome" name="nome" type="text" autocomplete="name" required placeholder="Como podemos te chamar?"></label>
        <label class="campo" for="f-empresa"><span>Empresa</span><input id="f-empresa" name="empresa" type="text" autocomplete="organization" placeholder="Nome da empresa"></label>
        <label class="campo" for="f-email"><span>E-mail</span><input id="f-email" name="email" type="email" autocomplete="email" required placeholder="voce@empresa.com.br"></label>
        <label class="campo" for="f-sistema"><span>Sistema que você usa</span><input id="f-sistema" name="sistema" type="text" placeholder="Focco, Promob, Protheus, Domínio…"></label>
        <label class="campo campo--largo" for="f-msg"><span>Qual pergunta você quer responder?</span><textarea id="f-msg" name="mensagem" rows="4" required placeholder="Ex.: em que linha da DRE o realizado fugiu do orçado?"></textarea></label>
      </div>
      <p class="form__erro" data-form-erro role="alert" hidden></p>
      <div class="form__fim">
        <button class="btn btn--azul" type="submit">Enviar mensagem ${ico.seta}</button>
        <small>Usamos seus dados só para responder. <a href="${r}privacidade.html">Privacidade</a></small>
      </div>
      <div class="form__ok" data-form-ok hidden>
        <span class="pontos pontos--g" aria-hidden="true"><i></i><i></i><i></i></span>
        <h3>Mensagem enviada.</h3>
        <p>Recebemos seu contato e respondemos em breve. Obrigado.</p>
      </div>
    </form>
  </div>
</section>`;
}

export function chamada(r, { titulo, texto, botao = 'Falar com a gente', href }) {
  return `<section class="chamada">
  <div class="wrap">
    <div class="chamada__caixa bolha" data-revelar>
      <div>
        <h2 class="titulo">${titulo}</h2>
        ${texto ? `<p>${texto}</p>` : ''}
      </div>
      <div class="chamada__acoes">
        <a class="btn btn--claro" href="${href || r + 'index.html#contato'}">${botao} ${ico.seta}</a>
        <a class="btn btn--vidro" href="${SITE.whats}" target="_blank" rel="noopener">${ico.whats} WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}
