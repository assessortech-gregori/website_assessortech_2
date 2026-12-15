import { e, ico } from './util.mjs';

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const rotulos = (rs) => (rs && rs.length ? `<span class="rotulos">${rs.map((x) => `<span class="tag${x.estilo === 'neutro' ? ' tag--neutra' : ''}">${e(x.texto)}</span>`).join('')}</span>` : '');

const NIVEL = { bom: 'Bom', atencao: 'Atenção', risco: 'Risco' };

function corpo(b) {
  const c = b.conteudo;
  const it = c.itens || [];
  const p = it[0] || {};

  if (typeof c.texto === 'string') {
    const texto = c.texto.replace('no portal da AssessorTech', 'no site da AssessorTech');
    const fone = texto.match(/\+55[\d\s-]+\d/);
    return `<p class="b-nota bolha">${ico.fone}<span>${e(texto)}</span>${fone ? `<a class="btn btn--azul btn--p" href="tel:${fone[0].replace(/[^\d+]/g, '')}">Ligar agora</a>` : ''}</p>`;
  }

  if (c.grupos) {
    return `<div class="b-grupos">${c.grupos
      .map((g) => `<div><h3>${e(g.titulo)}</h3><ul>${g.itens.map((i) => `<li>${e(i)}</li>`).join('')}</ul></div>`)
      .join('')}</div>`;
  }

  if ('pergunta' in p && 'resposta' in p) {
    return `<div class="b-faq">${it.map((i) => `<details><summary>${e(i.pergunta)}${ico.baixo}</summary><p>${e(i.resposta)}</p></details>`).join('')}</div>`;
  }

  if ('formula' in p) {
    return `<div class="b-guia">${it
      .map(
        (i) => `<details>
      <summary><span><strong>${e(i.nome)}</strong><em>${e(i.pergunta)}</em></span>${ico.baixo}</summary>
      <div class="b-guia__corpo">
        <p class="b-guia__formula"><small>Fórmula</small>${e(i.formula)}</p>
        ${i.exemplo ? `<p><small>Exemplo</small>${e(i.exemplo)}</p>` : ''}
        ${
          Array.isArray(i.interpretacao) && i.interpretacao.length
            ? `<ul class="b-guia__faixas">${i.interpretacao.map((f) => `<li class="n-${e(f.nivel)}"><b>${e(f.faixa)}</b><span class="estado">${NIVEL[f.nivel] || e(f.nivel)}</span><span>${e(f.texto)}</span></li>`).join('')}</ul>`
            : ''
        }
        ${i.quandoAgir ? `<p><small>Quando agir</small>${e(i.quandoAgir)}</p>` : ''}
      </div>
    </details>`
      )
      .join('')}</div>`;
  }

  if ('valor' in p) {
    return `<dl class="b-numeros">${it.map((i) => `<div><dt>${e(i.valor)}</dt><dd>${e(i.texto)}</dd></div>`).join('')}</dl>`;
  }

  if (c.estilo === 'chips') {
    return `<ul class="chips">${it.map((i) => `<li>${e(i.texto)}</li>`).join('')}</ul>`;
  }

  if (c.estilo === 'check') {
    return `<ul class="b-check">${it.map((i) => `<li>${ico.check}<span>${e(i.texto)}</span></li>`).join('')}</ul>`;
  }

  if (b.titulo === 'Cases') {
    return `<ul class="b-cases">${it.map((i) => `<li class="bolha"><p>${e(i.texto)}</p>${rotulos(i.rotulos)}</li>`).join('')}</ul>`;
  }

  if (c.estilo === 'numerado') {
    return `<ol class="b-niveis">${it
      .map((i, n) => `<li class="bolha"><span class="b-niveis__n">${n + 1}</span><h3>${e(i.titulo)}</h3>${rotulos(i.rotulos)}<p>${e(i.texto)}</p></li>`)
      .join('')}</ol>`;
  }

  if (c.estilo === 'padrao') {
    return `<ul class="b-cartoes">${it.map((i) => `<li><h3>${e(i.titulo)}</h3>${rotulos(i.rotulos)}<p>${e(i.texto)}</p></li>`).join('')}</ul>`;
  }

  return `<ol class="b-passos">${it
    .map((i, n) => `<li><span>${String(n + 1).padStart(2, '0')}</span><div><h3>${e(String(i.titulo || '').replace(/^\d+\.\s*/, ''))}</h3>${i.texto ? `<p>${e(i.texto)}</p>` : ''}</div></li>`)
    .join('')}</ol>`;
}

export function bloco(b, prefixo = '') {
  const numeros = b.conteudo.itens && 'valor' in (b.conteudo.itens[0] || {});
  return `<section class="bloco${numeros ? ' bloco--numeros' : ''}" id="${prefixo}${slug(b.titulo)}" data-revelar>
  <h2 class="bloco__titulo${numeros ? ' sr' : ''}">${e(b.titulo)}</h2>
  ${corpo(b)}
</section>`;
}

export const ehNumeros = (b) => Boolean(b.conteudo.itens && 'valor' in (b.conteudo.itens[0] || {}));
export const ehFaq = (b) => Boolean(b.conteudo.itens && 'pergunta' in (b.conteudo.itens[0] || {}));
