import { SITE, AREAS, SISTEMAS, PRODUTOS } from '../conteudo/site.mjs';
import { SOLUCOES, TOTAL, BI, porCod, sistemasComBI } from './dados.mjs';
import { pagina, raizDe, chamada } from './layout.mjs';
import { cartao } from './solucao.mjs';
import { bloco, ehNumeros } from './blocos.mjs';
import { e, ico, pontos, plural } from './util.mjs';

const cabecaPagina = ({ titulo, texto, extra = '' }) => `<section class="pg-hero">
  <div class="wrap">
    <h1 class="display display--m">${titulo}</h1>
    ${texto ? `<p class="lead">${texto}</p>` : ''}
    ${extra}
  </div>
</section>`;

export function catalogo() {
  const caminho = 'solucoes/index.html';
  const r = raizDe(caminho);
  const ordemGrupo = [...SISTEMAS.map((s) => s.id), ...PRODUTOS.map((p) => p.id), 'servicos'];
  const lista = [...SOLUCOES].sort((a, b) => ordemGrupo.indexOf(a.grupoId) - ordemGrupo.indexOf(b.grupoId));
  const n = (t) => SOLUCOES.filter((s) => (s.tipo === 'integracao' ? 'software' : s.tipo) === t).length;
  const corpo = `${cabecaPagina({
    titulo: `${TOTAL} soluções. <span>Comece pela pergunta.</span>`,
  })}
<section class="cat">
  <div class="wrap">
    <form class="filtros" data-filtros role="search" aria-label="Filtrar soluções">
      <div class="filtros__tipo" role="group" aria-label="Tipo de solução">
        <button type="button" data-tipo="" aria-pressed="true">Tudo <small>${TOTAL}</small></button>
        <button type="button" data-tipo="bi" aria-pressed="false">BI <small>${n('bi')}</small></button>
        <button type="button" data-tipo="software" aria-pressed="false">Software <small>${n('software')}</small></button>
        <button type="button" data-tipo="servico" aria-pressed="false">Serviços <small>${n('servico')}</small></button>
      </div>
      <label class="filtros__campo" for="f-grupo"><span>Sistema ou plataforma</span>
        <select id="f-grupo" name="grupo">
          <option value="">Todos</option>
          <optgroup label="BI para o sistema">${sistemasComBI.map((s) => `<option value="${s.id}">${e(s.nome)}</option>`).join('')}</optgroup>
          <optgroup label="Plataformas">${PRODUTOS.map((p) => `<option value="${p.id}">${e(p.nome)}</option>`).join('')}</optgroup>
          <optgroup label="Consultoria"><option value="servicos">Serviços AssessorTech</option></optgroup>
        </select>
      </label>
      <label class="filtros__campo" for="f-area"><span>Área</span>
        <select id="f-area" name="area">
          <option value="">Todas</option>
          ${AREAS.map((a) => `<option value="${a.id}">${e(a.nome)}</option>`).join('')}
        </select>
      </label>
      <label class="filtros__campo filtros__busca" for="f-busca"><span>Buscar</span>
        <span class="filtros__input">${ico.busca}<input id="f-busca" name="q" type="search" placeholder="DRE, estoque, conciliação…" autocomplete="off"></span>
      </label>
    </form>
    <p class="cat__conta" aria-live="polite"><b data-conta>${TOTAL}</b> <span data-conta-rotulo>soluções</span> <button type="button" class="cat__limpar" data-limpar hidden>Limpar filtros</button></p>
    <div class="cat__grade" data-grade>
      ${lista.map((s) => cartao(s, r)).join('\n')}
    </div>
    <div class="cat__vazio bolha" data-vazio hidden>
      <h2>Nenhuma solução com esses filtros.</h2>
      <p>Se o seu sistema ou a sua dor não está aqui, é provável que a gente já tenha resolvido algo parecido.</p>
      <a class="btn btn--azul" href="${r}index.html#contato">Conta o problema ${ico.seta}</a>
    </div>
  </div>
</section>
${chamada(r, { titulo: 'Não achou o que procura?' })}`;
  return pagina({
    caminho,
    titulo: 'Catálogo de soluções',
    descricao: `${TOTAL} soluções de BI, software e consultoria: módulos de BI para Focco, Promob, TDS, Protheus, Datasul, Domínio e JBSoft, plataformas Connectware e ContaFlow.`,
    secao: 'solucoes',
    classe: 'p-catalogo',
    corpo,
  });
}

export function paginaProduto(p) {
  const caminho = `plataformas/${p.id}.html`;
  const r = raizDe(caminho);
  const principal = p.principal ? porCod[p.principal] : null;
  const modulos = p.modulos.filter((m) => !principal || m.cod !== principal.cod);
  const porArea = AREAS.map((a) => ({ a, itens: modulos.filter((m) => m.area.id === a.id) })).filter((g) => g.itens.length);
  const tds = p.id === 'erp-tds';
  const corpo = `<section class="sol-hero">
  <div class="wrap">
    <nav class="trilha" aria-label="Você está em"><a href="${r}index.html#plataformas">Plataformas</a><span aria-hidden="true">/</span><span>${e(p.nome)}</span></nav>
    <div class="sol-hero__grade">
      <div>
        <p class="sol-hero__tags"><span class="tag">${e(p.fabricante)}${p.parceiro ? ' · parceiro' : ''}</span><span class="tag tag--neutra">${p.modulos.length} ${p.rotulo}</span></p>
        <h1 class="display display--m">${e(p.nome)}</h1>
        <p class="lead">${e(p.descricao)}</p>
        <div class="hero__acoes">
          <a class="btn btn--azul" href="${r}index.html#contato">Quero conhecer ${ico.seta}</a>
          <a class="btn btn--linha" href="${SITE.whats}" target="_blank" rel="noopener">${ico.whats} WhatsApp</a>
        </div>
      </div>
      <aside class="sol-hero__lado">
        ${principal && principal.dor ? `<figure class="dor bolha"><figcaption>A dor que resolve</figcaption><blockquote>${principal.dorCitada ? '“' : ''}${e(principal.dor)}${principal.dorCitada ? '”' : ''}</blockquote></figure>` : ''}
        ${principal && principal.paraQuem ? `<p class="para-quem"><small>Para quem</small>${e(principal.paraQuem)}</p>` : ''}
        ${
          tds
            ? `<p class="para-quem"><small>Como funciona a indicação</small>O ERP é da TDS. A AssessorTech indica, integra e constrói os painéis de BI sobre os dados dele. Para conhecer um módulo, fale com a TDS e diga que foi indicado por nós.</p>`
            : ''
        }
      </aside>
    </div>
    ${principal ? principal.blocos.filter(ehNumeros).map((b) => bloco(b)).join('\n') : ''}
  </div>
</section>
<div class="wrap sol-corpo">
  ${
    principal && principal.perguntas.length
      ? `<section class="bloco" data-revelar>
    <h2 class="bloco__titulo">Perguntas que o ${e(p.nome)} responde</h2>
    <ul class="b-perguntas">${principal.perguntas.map((q) => `<li class="bolha">${e(q)}</li>`).join('')}</ul>
  </section>`
      : ''
  }
  <section class="bloco" data-revelar>
    <h2 class="bloco__titulo">${plural(modulos.length, p.rotulo.replace(/s$/, ''), p.rotulo)}${principal ? '' : ', contratados conforme a necessidade'}</h2>
    ${porArea
      .map(
        (g) => `<div class="prod-area">
      <h3>${e(g.a.nome)}</h3>
      <div class="cat__grade">${g.itens.map((m) => cartao(m, r)).join('\n')}</div>
    </div>`
      )
      .join('\n    ')}
  </section>
  ${
    tds
      ? `<section class="bloco" data-revelar>
    <h2 class="bloco__titulo">Módulos de BI para quem já usa o ERP TDS</h2>
    <div class="cat__grade">${BI.filter((b) => b.grupoId === 'tds').map((b) => cartao(b, r)).join('\n')}</div>
  </section>`
      : ''
  }
  ${principal ? principal.blocos.filter((b) => !ehNumeros(b)).map((b) => bloco(b)).join('\n  ') : ''}
</div>
${chamada(r, { titulo: `Quer ver o ${e(p.nome)} funcionando?` })}`;
  return pagina({
    caminho,
    titulo: p.nome,
    descricao: p.descricao,
    secao: 'plataformas',
    classe: 'p-solucao',
    corpo,
  });
}

export function privacidade() {
  const caminho = 'privacidade.html';
  const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
  const secoes = [
    ['Quem somos', `<p>A AssessorTech é uma empresa de soluções em dados, software e consultoria sediada em Flores da Cunha, RS, Brasil. Para falar sobre esta política ou exercer seus direitos como titular de dados, escreva para ${mail}.</p>`],
    [
      'Quais dados coletamos',
      `<p>Coletamos apenas o que você nos envia voluntariamente quando entra em contato, pelo formulário do site, por e-mail, telefone ou WhatsApp. Normalmente isso inclui:</p>
      <ul><li>Nome e empresa</li><li>E-mail ou telefone</li><li>O sistema que você usa, se informar</li><li>O conteúdo da mensagem</li></ul>
      <p>Não coletamos dados sensíveis e não compramos listas de contatos.</p>`,
    ],
    ['Para que usamos', `<p>Usamos seus dados para responder ao seu contato, entender o que você precisa, eventualmente apresentar uma proposta e dar continuidade à relação comercial, caso ela aconteça. Não enviamos newsletter nem comunicação automática de marketing.</p>`],
    [
      'Com quem compartilhamos',
      `<p>Não vendemos, alugamos nem compartilhamos seus dados com terceiros para fins comerciais. Utilizamos ferramentas operacionais (e-mail, planilhas, sistemas de mensageria) que processam dados em nosso nome, escolhidas com cuidado para manter o sigilo das informações. O formulário deste site é entregue ao nosso e-mail pelo serviço Web3Forms.</p>
      <p>Em projetos contratados, qualquer dado da sua empresa a que tivermos acesso é tratado sob acordo de confidencialidade e usado exclusivamente para a entrega do projeto.</p>`,
    ],
    ['Por quanto tempo guardamos', `<p>Mensagens de contato que não evoluem para projeto são mantidas por até 12 meses, para o caso de retomarmos a conversa. Em projetos ativos, os dados ficam armazenados enquanto durar a relação contratual e pelo prazo legal aplicável após o encerramento.</p>`],
    [
      'Seus direitos',
      `<p>Como titular dos dados, a LGPD garante a você:</p>
      <ul><li>Confirmar se tratamos seus dados e acessá-los</li><li>Corrigir dados incompletos, inexatos ou desatualizados</li><li>Solicitar a exclusão dos seus dados</li><li>Revogar o consentimento a qualquer momento</li><li>Pedir informação sobre com quem compartilhamos</li></ul>
      <p>Para exercer qualquer um desses direitos, escreva para ${mail}. Respondemos em até 15 dias úteis.</p>`,
    ],
    ['Cookies e site', `<p>Este site não utiliza cookies de rastreamento, pixels de publicidade nem ferramentas de analytics que identifiquem você individualmente. As fontes e os arquivos do site são servidos por nós, sem chamadas a redes de anúncios.</p><p>As demos interativas são painéis do Power BI incorporados à página. Ao abri-las, o serviço da Microsoft pode usar cookies próprios.</p>`],
    ['Alterações nesta política', `<p>Podemos atualizar este documento para refletir mudanças na lei ou na forma como trabalhamos. A data da última atualização fica sempre no topo da página.</p>`],
  ];
  const corpo = `${cabecaPagina({
    titulo: 'Política de privacidade',
    texto: 'Como a AssessorTech trata os dados pessoais que recebe de quem nos procura.',
    extra: '<p class="pg-hero__data">Última atualização: 15 de dezembro de 2026</p>',
  })}
<section class="texto">
  <div class="wrap texto__coluna">
    ${secoes.map(([t, h], i) => `<section><h2><span>${String(i + 1).padStart(2, '0')}</span>${t}</h2>${h}</section>`).join('\n    ')}
  </div>
</section>`;
  return pagina({
    caminho,
    titulo: 'Política de privacidade',
    descricao: 'Como a AssessorTech trata os dados pessoais de quem entra em contato, de acordo com a LGPD.',
    classe: 'p-texto',
    corpo,
  });
}

export function erro404() {
  const html = pagina({
    caminho: '404.html',
    titulo: 'Página não encontrada',
    descricao: 'Esta página não existe.',
    classe: 'p-404',
    indexar: false,
    corpo: `<section class="e404">
  <div class="wrap">
    <p class="console__pergunta bolha">Cadê a página que estava aqui?</p>
    <div class="e404__resposta bolha bolha--e">
      ${pontos}
      <h1 class="display display--m">Essa a gente não achou.</h1>
      <p class="lead">O endereço mudou ou nunca existiu. O catálogo e a página inicial continuam no lugar.</p>
      <div class="hero__acoes">
        <a class="btn btn--azul" href="./">Ir para o início ${ico.seta}</a>
        <a class="btn btn--linha" href="solucoes/">Ver o catálogo</a>
      </div>
    </div>
  </div>
</section>`,
  });
  const base = `<script>(function(){var p=location.pathname.split('/');document.write('<base href="'+(/github\\.io$/.test(location.hostname)?'/'+p[1]+'/':'/')+'">')})()</script>`;
  return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + base);
}
