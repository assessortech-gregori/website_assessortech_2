const milhar = (n) => n.toLocaleString('pt-BR');
const pct = (n, casas = 1) =>
  (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + '%';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function tabela(titulo, cab, linhas) {
  return `<table class="sr"><caption>${esc(titulo)}</caption><thead><tr>${cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${linhas
    .map((l) => `<tr>${l.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

function colunas({ titulo, dados, max, marcas, unidade }) {
  const pico = dados.reduce((a, d, i) => (d[1] > dados[a][1] ? i : a), 0);
  return `<figure class="g g-colunas">
  <figcaption>${esc(titulo)}</figcaption>
  <div class="g-colunas__plot" style="--max:${max}">
    ${marcas.map((m) => `<span class="g-grade" style="--v:${m}"><em>${milhar(m)}</em></span>`).join('')}
    <div class="g-colunas__barras" aria-hidden="true">
      ${dados
        .map(
          ([r, v], i) =>
            `<div class="g-col${i === pico ? ' is-pico' : ''}" style="--v:${v};--i:${i}" data-tip="${esc(r)} · ${milhar(v)} (${unidade})"><i>${i === pico ? `<b>${milhar(v)}</b>` : ''}</i><span>${esc(r)}</span></div>`
        )
        .join('')}
    </div>
  </div>
  ${tabela(titulo, ['Mês', unidade], dados.map(([r, v]) => [r, milhar(v)]))}
</figure>`;
}

function barras({ titulo, dados, max, fmt, destaque = -1 }) {
  return `<figure class="g g-barras">
  <figcaption>${esc(titulo)}</figcaption>
  <div class="g-barras__linhas" aria-hidden="true">
    ${dados
      .map(
        ([r, v], i) =>
          `<div class="g-barra${i === destaque ? ' is-destaque' : ''}" style="--v:${(v / max) * 100};--i:${i}" data-tip="${esc(r)} · ${fmt(v)}"><span>${esc(r)}</span><div><i></i></div><b>${fmt(v)}</b></div>`
      )
      .join('')}
  </div>
  ${tabela(titulo, ['Item', 'Valor'], dados.map(([r, v]) => [r, fmt(v)]))}
</figure>`;
}

function desvio({ titulo, dados, max, destaque }) {
  return `<figure class="g g-desvio">
  <figcaption>${esc(titulo)}</figcaption>
  <div class="g-desvio__linhas" aria-hidden="true">
    ${dados
      .map(
        ([r, v], i) =>
          `<div class="g-desv${v < 0 ? ' is-neg' : ''}${i === destaque ? ' is-destaque' : ''}" style="--v:${(Math.abs(v) / max) * 100};--i:${i}" data-tip="${esc(r)} · ${pct(v)} sobre o orçado"><span>${esc(r)}</span><div><i></i></div><b>${pct(v)}</b></div>`
      )
      .join('')}
  </div>
  ${tabela(titulo, ['Linha da DRE', 'Desvio'], dados.map(([r, v]) => [r, pct(v)]))}
</figure>`;
}

function ciclo({ titulo, dados, max }) {
  return `<figure class="g g-ciclo">
  <figcaption>${esc(titulo)}</figcaption>
  <div class="g-ciclo__linhas" aria-hidden="true">
    ${dados
      .map(
        ([r, cicloMedio, dias], i) =>
          `<div class="g-cic" style="--v:${(dias / max) * 100};--c:${(cicloMedio / max) * 100};--i:${i}" data-tip="${esc(r)} · ${dias} dias sem comprar · ciclo médio de ${cicloMedio} dias"><span>${esc(r)}</span><div><i></i><u></u></div><b>${dias} dias</b></div>`
      )
      .join('')}
  </div>
  <p class="g-legenda"><u></u> ciclo médio de compra do cliente</p>
  ${tabela(titulo, ['Cliente', 'Ciclo médio', 'Dias sem comprar'], dados.map(([r, c, d]) => [r, c + ' dias', d + ' dias']))}
</figure>`;
}

function linha({ titulo, pontos, max, ref, cruzamento, eixo }) {
  const n = pontos.length;
  const x = (i) => (i / (n - 1)) * 100;
  const y = (v) => 100 - (v / max) * 100;
  const d = pontos.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join(' ');
  const fim = pontos[n - 1];
  return `<figure class="g g-linha">
  <figcaption>${esc(titulo)}</figcaption>
  <div class="g-linha__plot" aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <path class="g-linha__area" d="${d} L100 100 L0 100 Z"/>
      <path class="g-linha__traco" d="${d}" pathLength="1"/>
    </svg>
    <span class="g-ref" style="--y:${y(ref.valor)}"><em>${esc(ref.rotulo)}</em></span>
    <span class="g-ponto" style="--x:${x(cruzamento.i)};--y:${y(pontos[cruzamento.i])}" data-tip="${esc(cruzamento.tip)}"><em>${esc(cruzamento.rotulo)}</em></span>
    <span class="g-ponto g-ponto--fim" style="--x:100;--y:${y(fim)}" data-tip="${esc(eixo.fimTip)}"><em>${esc(eixo.fim)}</em></span>
  </div>
  <div class="g-linha__eixo" aria-hidden="true">${eixo.dias.map((dia) => `<span style="--x:${x(dia - 1)}">${dia}</span>`).join('')}</div>
  ${tabela(titulo, ['Dia', 'Acumulado (R$ mi)'], eixo.dias.map((dia) => ['Dia ' + dia, pontos[dia - 1].toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })]))}
</figure>`;
}

function ponte({ a, b, titulo, dados, max, fmt }) {
  return `<div class="g-ponte">
  <div class="g-ponte__lados">
    <div><span>${esc(a[0])}</span><b>${esc(a[1])}</b></div>
    <i aria-hidden="true">≠</i>
    <div><span>${esc(b[0])}</span><b>${esc(b[1])}</b></div>
  </div>
  ${barras({ titulo, dados, max, fmt })}
</div>`;
}

const outubro = (() => {
  const pts = [];
  let acc = 0;
  for (let dia = 1; dia <= 31; dia++) {
    const semana = (3 + dia) % 7;
    acc += semana === 0 || semana === 6 ? 0.03 : 0.29;
    pts.push(Math.round(acc * 100) / 100);
  }
  return pts;
})();

const mil = (v) => 'R$ ' + milhar(v) + ' mil';

export const CENAS = [
  {
    id: 'resultado',
    pergunta: 'Estamos ganhando dinheiro?',
    frase: 'Sim. <b>Margem líquida de 8,4%</b> no acumulado do ano, 1,2 ponto acima do ano anterior.',
    fonte: ['Painel de Controladoria', 'solucoes/controladoria-focco.html'],
    grafico: () =>
      colunas({
        titulo: 'Resultado líquido por mês · R$ mil',
        unidade: 'R$ mil',
        max: 500,
        marcas: [0, 250, 500],
        dados: [
          ['Jan', 210], ['Fev', 265], ['Mar', 240], ['Abr', 255], ['Mai', 330], ['Jun', 300],
          ['Jul', 345], ['Ago', 360], ['Set', 420], ['Out', 465], ['Nov', 410], ['Dez', 450],
        ],
      }),
  },
  {
    id: 'orcado',
    pergunta: 'Em que linha da DRE o realizado fugiu do orçado?',
    frase: 'Em <b>fretes</b>: 11,3% acima do orçado no mês. O custo dos produtos vendidos também subiu mais que a receita.',
    fonte: ['Painel de Controladoria', 'solucoes/controladoria-focco.html'],
    grafico: () =>
      desvio({
        titulo: 'Realizado sobre o orçado, no mês',
        max: 12,
        destaque: 2,
        dados: [
          ['Receita líquida', 2.1],
          ['Custo dos produtos vendidos', 6.8],
          ['Fretes', 11.3],
          ['Despesas comerciais', -1.4],
          ['Despesas administrativas', 0.9],
          ['Resultado líquido', -4.2],
        ],
      }),
  },
  {
    id: 'clientes',
    pergunta: 'Quais clientes estão esfriando?',
    frase: '<b>5 clientes</b> passaram do dobro do ciclo médio de compra. Juntos, compraram R$ 1,9 mi nos últimos 12 meses.',
    fonte: ['Inteligência · Connectware Suite', 'solucoes/inteligencia-connectware-suite.html'],
    grafico: () =>
      ciclo({
        titulo: 'Dias sem comprar',
        max: 100,
        dados: [
          ['Cliente 0229', 45, 97],
          ['Cliente 0312', 30, 74],
          ['Cliente 0401', 28, 60],
          ['Cliente 0147', 21, 58],
          ['Cliente 0085', 14, 41],
        ],
      }),
  },
  {
    id: 'fornecedores',
    pergunta: 'Quanto comprei de cada fornecedor neste mês?',
    frase: '<b>R$ 3,42 mi</b> em 38 fornecedores. Os cinco maiores somam 61% das compras.',
    fonte: ['Chat de análise · Connectware Suite', 'solucoes/connectware-suite.html'],
    grafico: () =>
      barras({
        titulo: 'Compras no mês, cinco maiores',
        max: 800,
        fmt: mil,
        dados: [
          ['Fornecedor A', 742],
          ['Fornecedor B', 518],
          ['Fornecedor C', 371],
          ['Fornecedor D', 264],
          ['Fornecedor E', 191],
        ],
      }),
  },
  {
    id: 'equilibrio',
    pergunta: 'Quanto preciso faturar para cobrir os custos fixos?',
    frase: '<b>R$ 3,9 mi por mês.</b> Em outubro, o ponto de equilíbrio foi atingido no dia 19.',
    fonte: ['Painel de Controladoria', 'solucoes/controladoria-focco.html'],
    grafico: () =>
      linha({
        titulo: 'Faturamento acumulado em outubro · R$ mi',
        pontos: outubro,
        max: 7.5,
        ref: { valor: 3.9, rotulo: 'Ponto de equilíbrio · 3,9' },
        cruzamento: { i: 18, rotulo: 'dia 19', tip: 'Dia 19 · R$ 3,95 mi acumulados' },
        eixo: { dias: [1, 10, 19, 31], fim: '6,7', fimTip: 'Dia 31 · R$ 6,65 mi acumulados' },
      }),
  },
  {
    id: 'divergencia',
    pergunta: 'Por que o faturamento do comercial não bate com o do financeiro?',
    frase: 'Porque cada área usa uma regra. A diferença de <b>R$ 360 mil</b> tem três motivos, e agora os dois leem o mesmo número.',
    fonte: ['Data Control & Managed Intelligence', 'solucoes/data-control-managed-intelligence.html'],
    grafico: () =>
      ponte({
        a: ['Comercial', 'R$ 5,31 mi'],
        b: ['Financeiro', 'R$ 4,95 mi'],
        titulo: 'O que explica a diferença',
        max: 200,
        fmt: mil,
        dados: [
          ['Devoluções', 180],
          ['Faturamento antecipado', 110],
          ['Notas canceladas', 70],
        ],
      }),
  },
];

export function renderResposta(cena, raiz = '') {
  return `<p class="console__frase">${cena.frase}</p>
${cena.grafico()}
<p class="console__fonte">Responde: <a href="${raiz}${cena.fonte[1]}">${esc(cena.fonte[0])}</a></p>`;
}
