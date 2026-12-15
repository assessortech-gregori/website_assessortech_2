import { SITE, CLIENTES, OUTROS_SISTEMAS, DEMOS } from '../conteudo/site.mjs';
import { CENAS, renderResposta } from './cenas.mjs';
import { sistemasComBI, produtosComModulos, porCod, TOTAL } from './dados.mjs';
import { pagina, contatoBloco } from './layout.mjs';
import { e, ico, pontos, plural } from './util.mjs';

const r = '';

function hero() {
  const cena = CENAS[0];
  return `<section class="hero">
  <div class="wrap hero__grade">
    <div class="hero__texto">
      <h1 class="display">Seu ERP já sabe a resposta. <span>A gente faz ele falar.</span></h1>
      <p class="lead">Painéis, integrações e IA que respondem o que a diretoria pergunta.</p>
      <div class="hero__acoes">
        <a class="btn btn--claro" href="#contato">Falar com a gente ${ico.seta}</a>
        <a class="btn btn--vidro" href="solucoes/">Explorar ${TOTAL} soluções</a>
      </div>
    </div>
    <div class="console" data-console>
      <div class="console__topo">
        ${pontos}
        <span class="console__titulo">Pergunte ao seu negócio</span>
        <span class="selo">Dados de demonstração</span>
      </div>
      <div class="console__conversa">
        <p class="console__pergunta bolha" data-pergunta>${e(cena.pergunta)}</p>
        <div class="console__resposta bolha bolha--e" data-resposta>
${renderResposta(cena, r)}
        </div>
        ${CENAS.map((c) => `<template data-cena-molde>${renderResposta(c, r)}</template>`).join('\n        ')}
      </div>
      <div class="console__perguntas">
        <span class="console__rotulo" id="console-rotulo">Faça outra pergunta</span>
        <div class="console__lista" role="group" aria-labelledby="console-rotulo">
          ${CENAS.map((c, i) => `<button type="button" data-cena="${i}"${i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"'}>${e(c.pergunta)}</button>`).join('\n          ')}
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function clientes() {
  const item = ([slug, nome]) => `<li><img src="assets/img/clientes/${slug}.webp" alt="${e(nome)}" loading="lazy" height="44"></li>`;
  return `<section class="clientes" aria-label="Clientes">
  <div class="wrap">
    <p class="clientes__titulo">Empresas que confiam em nosso trabalho</p>
  </div>
  <div class="esteira" data-esteira>
    <ul class="esteira__trilho">${CLIENTES.map(item).join('')}</ul>
    <ul class="esteira__trilho" aria-hidden="true">${CLIENTES.map(item).join('')}</ul>
  </div>
</section>`;
}

function manifesto() {
  const numeros = [
    [String(SITE.desde), 'ano em que começamos', null],
    ['100', 'clientes atendidos', '+'],
    ['30', 'sistemas integrados', '+'],
    [String(TOTAL), 'soluções no catálogo', ''],
  ];
  return `<section class="manifesto">
  <div class="wrap manifesto__grade">
    <h2 class="titulo titulo--g" data-revelar>Traduzimos a regra de negócio em tecnologia que gera resultados.</h2>
    <div class="manifesto__texto" data-revelar>
      <p>A AssessorTech nasceu em ${SITE.desde} da soma de experiência contábil, regra de negócio industrial e domínio técnico em dados.</p>
    </div>
    <dl class="numeros" data-revelar>
      ${numeros
        .map(
          ([n, rot, suf]) =>
            `<div><dt>${suf === null ? n : `<span data-contar="${n}">${n}</span>${suf}`}</dt><dd>${rot}</dd></div>`
        )
        .join('\n      ')}
    </dl>
  </div>
</section>`;
}

function fluxo() {
  const etapas = [
    {
      nome: 'Conexão',
      texto: 'A gente conecta ERP, CRM, folha, fiscal e planilhas.',
      vinheta: `<div class="v-fontes"><span>ERP</span><span>CRM</span><span>Folha</span><span>NF-e</span><span>Planilhas</span></div>`,
    },
    {
      nome: 'Organização',
      texto: 'Os dados vão para uma base própria. O sistema principal segue leve.',
      vinheta: `<div class="v-camadas"><span>Ouro</span><span>Prata</span><span>Bronze</span></div>`,
    },
    {
      nome: 'Tratamento',
      texto: 'Uma definição por indicador. Todas as áreas leem o mesmo número.',
      vinheta: `<div class="v-regra"><span><s>5,31</s><s>4,95</s></span><i>${ico.seta}</i><b>1 número</b></div>`,
    },
    {
      nome: 'Inteligência',
      texto: 'Modelos, medidas e IA, com as permissões de cada pessoa.',
      vinheta: `<div class="v-ia"><span class="bolha">${pontos}</span><em>${ico.cadeado} somente leitura</em></div>`,
    },
    {
      nome: 'Decisão',
      texto: 'Painel, relatório agendado ou resposta no chat.',
      vinheta: `<div class="v-painel"><i style="--h:42"></i><i style="--h:58"></i><i style="--h:50"></i><i style="--h:74"></i><i style="--h:92"></i><span>${ico.check}</span></div>`,
    },
  ];
  return `<section class="fluxo" id="como-funciona">
  <div class="wrap">
    <header class="cabeca" data-revelar>
      <h2 class="titulo">Do dado à decisão.</h2>
    </header>
    <ol class="fluxo__trilha" data-fluxo>
      ${etapas
        .map(
          (et, i) => `<li class="etapa" style="--i:${i}">
        <div class="etapa__vinheta" aria-hidden="true">${et.vinheta}</div>
        <span class="etapa__n">${String(i + 1).padStart(2, '0')}</span>
        <h3>${et.nome}</h3>
        <p>${et.texto}</p>
      </li>`
        )
        .join('\n      ')}
    </ol>
  </div>
</section>`;
}

function sistemas() {
  const aba = (s, i) =>
    `<button type="button" role="tab" id="aba-${s.id}" aria-controls="painel-${s.id}" aria-selected="${i === 0}"${i === 0 ? '' : ' tabindex="-1"'}>${
      s.logo ? `<span class="sis__marca"><img src="assets/img/sistemas/${s.logo}.webp" alt="${e(s.nome)}" height="26" loading="lazy">${s.rotulo ? `<span aria-hidden="true">${e(s.rotulo)}</span>` : ''}</span>` : `<span>Outro sistema</span>`
    }<small>${s.solucoes.length}</small></button>`;
  const painel = (s, i) => `<div class="sis__painel" role="tabpanel" id="painel-${s.id}" aria-labelledby="aba-${s.id}"${i === 0 ? '' : ' hidden'}>
        <p class="sis__resumo"><b>${plural(s.solucoes.length, 'painel pronto', 'painéis prontos')}</b> ${s.id === 'qualquer' ? 'para qualquer sistema contábil' : `para ${e(s.nome)}`}</p>
        <ul class="sis__lista">
          ${s.solucoes
            .map(
              (b) => `<li><a href="${b.url}">
            <span class="sis__area">${e(b.area.nome)}</span>
            <strong>${e(b.nome)}</strong>
            <span class="sis__pergunta">${e(b.perguntas[0] || b.oQueE)}</span>
            ${ico.seta}
          </a></li>`
            )
            .join('\n          ')}
        </ul>
        <a class="link-seta sis__todos" href="solucoes/?grupo=${s.id}">Ver no catálogo ${ico.seta}</a>
      </div>`;
  return `<section class="sis" id="sistemas">
  <div class="wrap">
    <header class="cabeca" data-revelar>
      <h2 class="titulo">Qual é o seu sistema?</h2>
    </header>
    <div class="sis__caixa" data-abas data-revelar>
      <div class="sis__abas" role="tablist" aria-label="Sistemas">
        ${sistemasComBI.map(aba).join('\n        ')}
      </div>
      <div class="sis__paineis">
      ${sistemasComBI.map(painel).join('\n      ')}
      </div>
    </div>
    <div class="sis__outros" data-revelar>
      <p><b>Não achou o seu?</b> A gente garimpa o dado onde ele estiver.</p>
      <ul>${OUTROS_SISTEMAS.map(([slug, nome]) => `<li><img src="assets/img/sistemas/${slug}.webp" alt="${e(nome)}" height="22" loading="lazy"></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}

function plataformas() {
  return `<section class="plat" id="plataformas">
  <div class="wrap">
    <header class="cabeca" data-revelar>
      <h2 class="titulo">Quando o ERP não cobre, a plataforma completa.</h2>
    </header>
    <ul class="plat__grade">
      ${produtosComModulos
        .map(
          (p, i) => `<li class="plat__item${i === 0 ? ' plat__item--destaque' : ''}" data-revelar style="--i:${i}">
        <a href="plataformas/${p.id}.html" class="bolha">
          <span class="plat__topo"><span class="tag">${e(p.fabricante)}${p.parceiro ? ' · parceiro' : ''}</span><span class="plat__n">${p.modulos.length} ${p.rotulo}</span></span>
          <h3>${e(p.nome)}</h3>
          <p>${e(p.chamada)}</p>
          ${i === 0 && porCod[p.principal] ? `<span class="plat__perguntas">${porCod[p.principal].perguntas.slice(0, 3).map((q) => `<span>${e(q)}</span>`).join('')}</span>` : ''}
          <span class="plat__modulos">${p.modulos
            .filter((m) => m.cod !== p.principal)
            .slice(0, i === 0 ? 6 : 4)
            .map((m) => `<span>${e(m.nome)}</span>`)
            .join('')}${p.modulos.length > (i === 0 ? 7 : 4) ? `<span>+${p.modulos.length - (i === 0 ? 7 : 4)}</span>` : ''}</span>
          <span class="link-seta">Conhecer ${ico.seta}</span>
        </a>
      </li>`
        )
        .join('\n      ')}
    </ul>
  </div>
</section>`;
}

function ia() {
  const garantias = [
    [ico.consulta, 'A IA escolhe a consulta, nunca escreve SQL', 'As perguntas são respondidas com consultas prontas do servidor de dados.'],
    [ico.cadeado, 'Somente leitura', 'A IA e as telas não escrevem no ERP nem na base de dados.'],
    [ico.olho, 'Cada pessoa vê só o que pode ver', 'O isolamento por empresa, unidade e usuário é garantido no banco, não só na tela.'],
    [ico.registro, 'O número chega com a fonte', 'A consulta executada acompanha a resposta, para a equipe conferir de onde veio.'],
    [ico.limite, 'Consumo sob controle', 'Limites mensal e diário de uso, e cada chamada registrada.'],
    [ico.rede, 'Na rede da empresa', 'A plataforma roda no seu servidor, perto do ERP. As consultas não saem da rede.'],
  ];
  return `<section class="ia" id="ia">
  <div class="wrap ia__grade">
    <div class="ia__texto">
      <header class="cabeca" data-revelar>
        <h2 class="titulo">IA nos dados da empresa, sem abrir o banco.</h2>
        <p class="lead">Você pergunta em português e recebe a resposta com os números do seu sistema.</p>
      </header>
      <ul class="ia__garantias">
        ${garantias.map(([ic, t, d], i) => `<li data-revelar style="--i:${i}">${ic}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n        ')}
      </ul>
      <p class="ia__links" data-revelar>
        <a class="link-seta" href="plataformas/connectware-suite.html">Connectware Suite ${ico.seta}</a>
        <a class="link-seta" href="plataformas/contaflow-app.html">ContaFlow para contadores ${ico.seta}</a>
      </p>
    </div>
    <div class="chat" data-revelar aria-label="Exemplo de conversa com dados de demonstração">
      <div class="chat__topo">${pontos}<span>Chat de análise</span><span class="selo selo--noite">Demonstração</span></div>
      <p class="chat__eu bolha">Quanto comprei de cada fornecedor neste mês?</p>
      <div class="chat__ia bolha bolha--e">
        <p><b>R$ 3,42 mi</b> em 38 fornecedores. Os três maiores:</p>
        <table>
          <tbody>
            <tr><th scope="row">Fornecedor A</th><td>R$ 742 mil</td></tr>
            <tr><th scope="row">Fornecedor B</th><td>R$ 518 mil</td></tr>
            <tr><th scope="row">Fornecedor C</th><td>R$ 371 mil</td></tr>
          </tbody>
        </table>
        <p class="chat__consulta">${ico.consulta}<span><small>Consulta usada</small>compras_por_fornecedor · mês atual</span></p>
      </div>
      <ul class="chat__selos">
        <li>${ico.cadeado} Somente leitura</li>
        <li>${ico.olho} Escopo: Unidade Matriz</li>
        <li>${ico.registro} Chamada registrada</li>
      </ul>
    </div>
  </div>
</section>`;
}

function servicos() {
  const plano = porCod['plano-de-consultoria-para-empresas'];
  const evo = porCod['evolucao-continua'];
  const dc = porCod['data-control-managed-intelligence'];
  const cartoes = [
    {
      verbo: 'Manter',
      s: plano,
      nome: 'Plano de Consultoria',
      pontos: ['Valor fixo, sem banco de horas', 'Níveis Start, Business e Enterprise', 'Reunião trimestral ou mensal com a gestão'],
    },
    {
      verbo: 'Construir',
      s: evo,
      nome: 'Evolução Contínua',
      pontos: ['De 8 a 40 horas por mês', 'Backlog estimado e priorizado por você', 'Relatório mensal de horas e entregas'],
    },
    {
      verbo: 'Operar',
      s: dc,
      nome: 'Data Control & Managed Intelligence',
      pontos: ['Camadas Bronze, Prata e Ouro', 'Indicadores certificados, com dono', 'Alertas quando uma carga falha'],
    },
  ];
  return `<section class="serv" id="servicos">
  <div class="wrap">
    <header class="cabeca" data-revelar>
      <h2 class="titulo">Depois que o projeto termina, quem cuida?</h2>
    </header>
    <ul class="serv__grade">
      ${cartoes
        .map(
          (c, i) => `<li data-revelar style="--i:${i}">
        <a href="${c.s.url}">
          <span class="serv__verbo">${c.verbo}</span>
          <h3>${e(c.nome)}</h3>
          <ul>${c.pontos.map((p) => `<li>${ico.check}${p}</li>`).join('')}</ul>
          <span class="link-seta">Ver o serviço ${ico.seta}</span>
        </a>
      </li>`
        )
        .join('\n      ')}
    </ul>
    <p class="serv__nota" data-revelar><b>É escritório contábil?</b> <a class="link-seta" href="servicos.html#escritorios">Ver serviços para escritórios ${ico.seta}</a></p>
  </div>
</section>`;
}

function demos() {
  return `<section class="demos" id="demos">
  <div class="wrap">
    <header class="cabeca cabeca--lado" data-revelar>
      <div>
        <h2 class="titulo">Painéis de verdade. Pode clicar.</h2>
      </div>
      <a class="link-seta" href="demos.html">Ver as ${DEMOS.length} demos ${ico.seta}</a>
    </header>
    <div class="janela" data-demos data-revelar>
      <div class="janela__abas" role="tablist" aria-label="Demos">
        ${DEMOS.map((d, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-url="${d.url}" data-titulo="${e(d.titulo)}"${i ? ' tabindex="-1"' : ''}>${e(d.titulo)}</button>`).join('\n        ')}
      </div>
      <div class="janela__tela">
        <div class="janela__espera">${pontos}<p>Carregando o painel do Power BI</p></div>
        <iframe title="${e(DEMOS[0].titulo)}" data-src="${DEMOS[0].url}" allowfullscreen loading="lazy"></iframe>
      </div>
    </div>
    <noscript><p>Abra as demos direto no Power BI: ${DEMOS.map((d) => `<a href="${d.url}">${e(d.titulo)}</a>`).join(', ')}.</p></noscript>
  </div>
</section>`;
}

export function home() {
  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'AssessorTech',
      url: SITE.url,
      logo: SITE.url + 'assets/img/icon-512.png',
      description: SITE.descricao,
      foundingDate: String(SITE.desde),
      email: SITE.email,
      telephone: '+55 54 3196 8474',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Rio Branco, 1620, Sala 22',
        addressLocality: 'Flores da Cunha',
        addressRegion: 'RS',
        addressCountry: 'BR',
      },
      areaServed: 'BR',
      sameAs: [SITE.linkedin, SITE.instagram],
    },
  ];
  return pagina({
    caminho: 'index.html',
    titulo: 'AssessorTech · BI, software e IA para a gestão',
    descricao: SITE.descricao,
    classe: 'p-home',
    jsonld,
    corpo: [hero(), clientes(), manifesto(), fluxo(), sistemas(), plataformas(), ia(), servicos(), demos(), contatoBloco(r)].join('\n'),
  });
}
