import { SITE } from '../conteudo/site.mjs';
import { SOLUCOES } from './dados.mjs';
import { pagina, raizDe, chamada } from './layout.mjs';
import { bloco, ehNumeros, ehFaq } from './blocos.mjs';
import { e, ico, limitar } from './util.mjs';

export function cartao(s, r) {
  return `<article class="sol-card" data-tipo="${s.tipo === 'integracao' ? 'software' : s.tipo}" data-grupo="${s.grupoId}" data-area="${s.area.id}" data-busca="${e(
    `${s.nome} ${s.grupoNome} ${s.area.nome} ${s.tipoNome} ${s.oQueE} ${s.perguntas.join(' ')}`.toLowerCase()
  )}">
  <a href="${r}${s.url}">
    <span class="sol-card__topo"><span class="tag tag--${s.tipo}">${e(s.tipoNome)}</span><span class="sol-card__grupo">${e(s.grupoNome)}</span></span>
    <h3>${e(s.nome)}</h3>
    ${s.perguntas[0] ? `<span class="sol-card__pergunta bolha">${e(s.perguntas[0])}</span>` : `<p>${e(limitar(s.oQueE, 110))}</p>`}
  </a>
</article>`;
}

function relacionadas(s) {
  const mesmas = SOLUCOES.filter((o) => o.cod !== s.cod && o.grupoId === s.grupoId);
  const outras = SOLUCOES.filter((o) => o.cod !== s.cod && o.grupoId !== s.grupoId && o.area.id === s.area.id && o.tipo === s.tipo);
  return [...mesmas, ...outras].slice(0, 3);
}

export function paginaSolucao(s) {
  const caminho = s.url;
  const r = raizDe(caminho);
  const numeros = s.blocos.filter(ehNumeros);
  const resto = s.blocos.filter((b) => !ehNumeros(b));
  const faq = s.blocos.find(ehFaq);
  const rel = relacionadas(s);
  const grupoHref = s.sistema ? `${r}solucoes/?grupo=${s.grupoId}` : s.produto ? `${r}plataformas/${s.produto.id}.html` : `${r}index.html#servicos`;
  const servico = s.tipo === 'servico';

  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Soluções', item: SITE.url + 'solucoes/' },
        { '@type': 'ListItem', position: 2, name: s.nomeCompleto, item: SITE.url + s.url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': servico || s.tipo === 'bi' ? 'Service' : 'SoftwareApplication',
      name: s.nomeCompleto,
      description: s.oQueE,
      provider: { '@type': 'Organization', name: 'AssessorTech', url: SITE.url },
      ...(servico || s.tipo === 'bi' ? { areaServed: 'BR' } : { applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Windows' }),
    },
  ];
  if (faq) {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.conteudo.itens.map((i) => ({ '@type': 'Question', name: i.pergunta, acceptedAnswer: { '@type': 'Answer', text: i.resposta } })),
    });
  }

  const corpo = `<section class="sol-hero">
  <div class="wrap">
    <nav class="trilha" aria-label="Você está em"><a href="${r}solucoes/">Soluções</a><span aria-hidden="true">/</span><a href="${grupoHref}">${e(s.grupoNome)}</a></nav>
    <div class="sol-hero__grade">
      <div>
        <p class="sol-hero__tags"><span class="tag tag--${s.tipo}">${e(s.tipoNome)}</span><span class="tag tag--neutra">${e(s.area.nome)}</span>${
          s.sistema && s.sistema.logo ? `<img src="${r}assets/img/sistemas/${s.sistema.logo}.webp" alt="${e(s.sistema.nome)}" height="22">` : ''
        }</p>
        <h1 class="display display--m">${e(s.nome)}${s.sistema && s.sistema.id !== 'qualquer' ? ` <span>para ${e(s.sistema.nome)}</span>` : s.produto ? ` <span>${e(s.produto.nome)}</span>` : ''}</h1>
        <p class="lead">${e(s.oQueE)}</p>
        <div class="hero__acoes">
          <a class="btn btn--azul" href="${r}index.html#contato">Quero ver com os meus dados ${ico.seta}</a>
          <a class="btn btn--linha" href="${SITE.whats}" target="_blank" rel="noopener">${ico.whats} WhatsApp</a>
        </div>
      </div>
      <aside class="sol-hero__lado">
        ${s.dor ? `<figure class="dor bolha"><figcaption>A dor que resolve</figcaption><blockquote>${s.dorCitada ? '“' : ''}${e(s.dor)}${s.dorCitada ? '”' : ''}</blockquote></figure>` : ''}
        ${s.paraQuem ? `<p class="para-quem"><small>Para quem</small>${e(s.paraQuem)}</p>` : ''}
      </aside>
    </div>
    ${numeros.map((b) => bloco(b)).join('\n')}
  </div>
</section>
<div class="wrap sol-corpo">
  ${
    s.perguntas.length
      ? `<section class="bloco" id="perguntas" data-revelar>
    <h2 class="bloco__titulo">Perguntas que ${servico ? 'este serviço' : 'esta solução'} responde</h2>
    <ul class="b-perguntas">${s.perguntas.map((p) => `<li class="bolha">${e(p)}</li>`).join('')}</ul>
  </section>`
      : ''
  }
  ${resto.map((b) => bloco(b)).join('\n  ')}
</div>
${chamada(r, {
  titulo: servico ? 'Vamos desenhar isso para a sua empresa?' : 'Quer ver isso funcionando com os seus dados?',
})}
${
  rel.length
    ? `<section class="relacionadas">
  <div class="wrap">
    <h2 class="titulo titulo--p">Veja também</h2>
    <div class="cat__grade">${rel.map((o) => cartao(o, r)).join('\n')}</div>
  </div>
</section>`
    : ''
}`;

  return pagina({
    caminho,
    titulo: s.nomeCompleto,
    descricao: limitar(s.oQueE, 155),
    secao: servico ? 'servicos' : 'solucoes',
    classe: 'p-solucao',
    jsonld,
    corpo,
  });
}
