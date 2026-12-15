import { SITE, AREAS, SISTEMAS, PRODUTOS, DEMOS } from '../conteudo/site.mjs';
import { SOLUCOES, TOTAL, BI, porCod, produtosComModulos, sistemasComBI } from './dados.mjs';
import { pagina, raizDe, chamada, contatoBloco } from './layout.mjs';
import { cartao } from './solucao.mjs';
import { bloco } from './blocos.mjs';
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
    descricao: `${TOTAL} soluções de BI, software e consultoria: painéis prontos para Focco, Promob, TDS, Protheus, Datasul, Domínio e JBSoft, plataformas Connectware e ContaFlow.`,
    secao: 'solucoes',
    classe: 'p-catalogo',
    corpo,
  });
}

export function plataformas() {
  const caminho = 'plataformas/index.html';
  const r = raizDe(caminho);
  const corpo = `${cabecaPagina({
    titulo: 'Quando o ERP não cobre, <span>a plataforma completa.</span>',
  })}
<section class="prod-lista">
  <div class="wrap">
    ${produtosComModulos
      .map(
        (p) => `<article class="prod-linha" id="${p.id}" data-revelar>
      <div class="prod-linha__texto">
        <p><span class="tag">${e(p.fabricante)}${p.parceiro ? ' · parceiro' : ''}</span></p>
        <h2 class="titulo">${e(p.nome)}</h2>
        <p class="lead">${e(p.chamada)}</p>
        <a class="btn btn--azul" href="${r}plataformas/${p.id}.html">Conhecer o ${e(p.nome)} ${ico.seta}</a>
      </div>
      <div class="prod-linha__modulos bolha">
        <h3>${p.modulos.length} ${p.rotulo}</h3>
        <ul>${p.modulos.map((m) => `<li><a href="${r}${m.url}">${e(m.nome)}</a></li>`).join('')}</ul>
      </div>
    </article>`
      )
      .join('\n    ')}
  </div>
</section>
${chamada(r, { titulo: 'Qual plataforma faz sentido para você?' })}`;
  return pagina({
    caminho,
    titulo: 'Plataformas',
    descricao: 'Connectware Suite, Connectware App, Connectware Analytics, ContaFlow App e ERP TDS: software que completa o sistema de gestão, implantado pela AssessorTech.',
    secao: 'plataformas',
    classe: 'p-plataformas',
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
    <nav class="trilha" aria-label="Você está em"><a href="${r}plataformas/">Plataformas</a><span aria-hidden="true">/</span><span>${e(p.nome)}</span></nav>
    <div class="sol-hero__grade">
      <div>
        <p class="sol-hero__tags"><span class="tag">${e(p.fabricante)}${p.parceiro ? ' · parceiro' : ''}</span><span class="tag tag--neutra">${p.modulos.length} ${p.rotulo}</span></p>
        <h1 class="display display--m">${e(p.nome)}</h1>
        <p class="lead">${e(p.descricao)}</p>
        <div class="hero__acoes">
          <a class="btn btn--azul" href="${r}index.html#contato">Quero conhecer ${ico.seta}</a>
          ${principal ? `<a class="btn btn--linha" href="${r}${principal.url}">Visão geral completa</a>` : ''}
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
    <h2 class="bloco__titulo">BI pronto para quem já usa o ERP TDS</h2>
    <div class="cat__grade">${BI.filter((b) => b.grupoId === 'tds').map((b) => cartao(b, r)).join('\n')}</div>
  </section>`
      : ''
  }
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

export function servicos() {
  const caminho = 'servicos.html';
  const r = raizDe(caminho);
  const achar = (s, titulo) => s.blocos.find((b) => b.titulo === titulo);
  const linha = (verbo, s, blocoTitulo, resumo) => {
    const b = achar(s, blocoTitulo);
    return `<article class="serv-linha" id="${s.cod}" data-revelar>
      <header>
        <span class="serv__verbo">${verbo}</span>
        <h2 class="titulo">${e(s.nome)}</h2>
        ${s.dor ? `<figure class="dor bolha"><figcaption>A dor que resolve</figcaption><blockquote>“${e(s.dor)}”</blockquote></figure>` : ''}
        <p class="serv-linha__resumo">${resumo}</p>
        <a class="btn btn--linha" href="${r}${s.url}">Ver o serviço completo ${ico.seta}</a>
      </header>
      ${b ? bloco(b, s.cod + '-') : ''}
    </article>`;
  };
  const plano = porCod['plano-de-consultoria-para-empresas'];
  const evo = porCod['evolucao-continua'];
  const dc = porCod['data-control-managed-intelligence'];
  const esc = porCod['plano-de-consultoria-para-escritorios-contabeis'];
  const dom = porCod['dominio-a-decisao-escritorios'];
  const corpo = `${cabecaPagina({
    titulo: 'Depois que o projeto termina, <span>quem cuida?</span>',
    extra: `<ul class="serv-indice">
      <li><a href="#${plano.cod}"><b>Manter</b>Plano de Consultoria${ico.baixo}</a></li>
      <li><a href="#${evo.cod}"><b>Construir</b>Evolução Contínua${ico.baixo}</a></li>
      <li><a href="#${dc.cod}"><b>Operar</b>Data Control${ico.baixo}</a></li>
      <li><a href="#escritorios"><b>Contabilidade</b>Para escritórios${ico.baixo}</a></li>
    </ul>`,
  })}
<section class="serv-lista">
  <div class="wrap">
    ${linha('Manter', plano, 'Níveis do plano', 'Valor fixo mensal. Não é banco de horas: o monitoramento, a manutenção e o acompanhamento continuam mesmo quando tudo roda sem erro.')}
    ${linha('Construir', evo, 'Pacotes de desenvolvimento', 'Horas mensais para o backlog que você prioriza. As horas não usadas ficam disponíveis por até 3 meses.')}
    ${linha('Operar', dc, 'Números em destaque', 'A AssessorTech monitora cargas, qualidade e custos, trata incidentes e presta contas todo mês. Os dados continuam sendo da sua empresa.')}
  </div>
</section>
<section class="serv-diferenca">
  <div class="wrap">
    <div class="serv-diferenca__caixa bolha" data-revelar>
      <h2 class="titulo titulo--p">Qual a diferença entre o plano e o pacote de horas?</h2>
      <p>O Plano de Consultoria mantém a estrutura funcionando e acompanha a gestão, com valor fixo. O pacote de desenvolvimento serve para construir coisas novas, com horas. Os dois se complementam.</p>
    </div>
  </div>
</section>
<section class="serv-lista serv-lista--esc" id="escritorios">
  <div class="wrap">
    <header class="cabeca" data-revelar>
      <h2 class="titulo">Para escritórios contábeis: da emissão de guia ao serviço consultivo.</h2>
      <p class="lead">Controle da carteira, auditorias e painéis com a marca do escritório, sem montar um time de dados.</p>
    </header>
    ${linha('Manter', esc, 'Níveis do plano', 'Muitos escritórios começam pela gestão interna e sobem de nível quando passam a entregar painéis aos clientes.')}
    ${linha('Aplicar IA', dom, 'Três camadas, uma ideia', 'O DW e as telas rodam no servidor do escritório. A IA e as telas só leem os dados, e cada arquivo enviado a um cliente leva só a empresa dele.')}
  </div>
</section>
${contatoBloco(r, { titulo: 'Vamos desenhar o serviço para a sua empresa?', texto: 'O diagnóstico de entrada mostra o que já existe, o que dá para aproveitar e por onde começar.' })}`;
  return pagina({
    caminho,
    titulo: 'Serviços e consultoria',
    descricao: 'Plano de Consultoria com valor fixo, pacote de horas de desenvolvimento e operação gerenciada da base de dados. Para empresas e para escritórios contábeis.',
    secao: 'servicos',
    classe: 'p-servicos',
    corpo,
  });
}

export function demos() {
  const caminho = 'demos.html';
  const r = raizDe(caminho);
  const corpo = `${cabecaPagina({
    titulo: 'Painéis de verdade. <span>Pode clicar.</span>',
    texto: 'Dados de demonstração. Filtre, clique nas barras, troque de página.',
  })}
<section class="demos-pg">
  <div class="wrap demos-pg__grade">
    <nav class="demos-pg__indice" aria-label="Demos" data-indice>
      ${DEMOS.map((d, i) => `<a href="#${d.id}"${i === 0 ? ' aria-current="true"' : ''}><span>${String(i + 1).padStart(2, '0')}</span>${e(d.titulo)}</a>`).join('\n      ')}
    </nav>
    <div class="demos-pg__lista">
      ${DEMOS.map(
        (d) => `<article class="demo" id="${d.id}">
        <header>
          <div>
            <h2 class="titulo titulo--p">${e(d.titulo)}</h2>
            <p>${e(d.texto)}</p>
          </div>
          <a class="link-seta" href="${d.url}" target="_blank" rel="noopener">Tela cheia ${ico.setaCima}</a>
        </header>
        <div class="janela">
          <div class="janela__tela">
            <div class="janela__espera">${pontos}<p>Carregando o painel do Power BI</p></div>
            <iframe title="${e(d.titulo)}" data-src="${d.url}" allowfullscreen loading="lazy"></iframe>
          </div>
        </div>
      </article>`
      ).join('\n      ')}
    </div>
  </div>
</section>
${chamada(r, { titulo: 'Quer um painel desses para a sua empresa?' })}`;
  return pagina({
    caminho,
    titulo: 'Demos interativas',
    descricao: 'Sete painéis interativos do Power BI: contábil e orçamento, RH, comercial, suprimentos, ponto de equilíbrio, preço de venda e dados do IBGE.',
    secao: 'demos',
    classe: 'p-demos',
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
