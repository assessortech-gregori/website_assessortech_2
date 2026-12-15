import fs from 'node:fs';
import { MAPA, SISTEMAS, PRODUTOS, AREAS, TIPOS } from '../conteudo/site.mjs';
import { tirarAspas } from './util.mjs';

const bruto = JSON.parse(fs.readFileSync(new URL('../conteudo/catalogo.json', import.meta.url), 'utf8'));

const FORA = new Set(['Ideias & roadmap']);

const vazio = (c) => {
  if (!c) return true;
  if (typeof c.texto === 'string') return !c.texto.trim();
  const lista = c.itens || c.grupos || [];
  return lista.length === 0;
};

const sistemaPorId = Object.fromEntries(SISTEMAS.map((s) => [s.id, s]));
const produtoPorId = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
const areaPorId = Object.fromEntries(AREAS.map((a) => [a.id, a]));

export const SOLUCOES = bruto.map((s) => {
  const mapa = MAPA[s.cod];
  if (!mapa) throw new Error(`Solução sem classificação em conteudo/site.mjs: ${s.cod}`);
  const [tipo, grupoId, areaId] = mapa;
  const sistema = tipo === 'bi' ? sistemaPorId[grupoId] : null;
  const produto = produtoPorId[grupoId] || null;
  let nome = s.nome.trim();
  if (sistema && nome.endsWith(sistema.sufixo)) nome = nome.slice(0, -sistema.sufixo.length);
  nome = nome.replace(/ - Consultoria e Desenvolvimento$/, '');
  const grupoNome = sistema ? sistema.nome : produto ? produto.nome : 'Serviço AssessorTech';
  return {
    cod: s.cod,
    nome,
    nomeCompleto: sistema && sistema.id !== 'qualquer' ? `${nome} para ${sistema.nome}` : produto ? `${nome} · ${produto.nome}` : nome,
    tipo,
    tipoNome: TIPOS[tipo].nome,
    grupoId,
    grupoNome,
    sistema,
    produto,
    area: areaPorId[areaId],
    oQueE: s.o_que_e,
    paraQuem: s.para_quem,
    dor: tirarAspas(s.dor),
    dorCitada: /^["“]/.test(String(s.dor).trim()),
    perguntas: s.perguntas || [],
    blocos: (s.blocos || []).filter((b) => !FORA.has(b.titulo) && !vazio(b.conteudo)),
    url: `solucoes/${s.cod}.html`,
  };
});

for (const p of PRODUTOS) {
  const s = p.principal && SOLUCOES.find((x) => x.cod === p.principal);
  if (s) {
    s.url = `plataformas/${p.id}.html`;
    s.semPagina = true;
  }
}

const faltando = Object.keys(MAPA).filter((c) => !SOLUCOES.some((s) => s.cod === c));
if (faltando.length) throw new Error(`Classificadas mas ausentes do catálogo: ${faltando.join(', ')}`);

export const porCod = Object.fromEntries(SOLUCOES.map((s) => [s.cod, s]));
export const doTipo = (t) => SOLUCOES.filter((s) => s.tipo === t);
export const doGrupo = (g) => SOLUCOES.filter((s) => s.grupoId === g);
export const BI = doTipo('bi');
export const SERVICOS = doTipo('servico');
export const sistemasComBI = SISTEMAS.map((s) => ({ ...s, solucoes: BI.filter((b) => b.grupoId === s.id) })).filter((s) => s.solucoes.length);
export const produtosComModulos = PRODUTOS.map((p) => ({ ...p, modulos: doGrupo(p.id).filter((m) => m.cod !== p.principal) }));

export const TOTAL = SOLUCOES.length;
