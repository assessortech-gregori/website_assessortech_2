(() => {
  'use strict';

  const doc = document;
  const $ = (seletor, raiz = doc) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = doc) => [...raiz.querySelectorAll(seletor)];
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observa = 'IntersectionObserver' in window;
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

  window.addEventListener('load', () => setTimeout(() => doc.documentElement.classList.add('is-suave'), 400));

  const nav = $('[data-nav]');
  if (nav) {
    const botao = $('.nav__menu', nav);
    const gaveta = $('#gaveta');
    const abrir = (sim) => {
      gaveta.hidden = !sim;
      botao.setAttribute('aria-expanded', String(sim));
      botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    };
    botao.addEventListener('click', () => abrir(gaveta.hidden));
    gaveta.addEventListener('click', (ev) => ev.target.closest('a') && abrir(false));
    doc.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !gaveta.hidden) {
        abrir(false);
        botao.focus();
      }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => m.matches && abrir(false));
    const rolar = () => nav.classList.toggle('is-rolado', window.scrollY > 12);
    rolar();
    window.addEventListener('scroll', rolar, { passive: true });
  }

  const revelar = $$('[data-revelar]');
  if (calmo || !observa) {
    revelar.forEach((el) => el.classList.add('is-visivel'));
  } else {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-visivel');
          io.unobserve(en.target);
        }),
      { rootMargin: '0px 0px -6% 0px' }
    );
    revelar.forEach((el) => io.observe(el));
  }

  if (!calmo && observa) {
    $$('[data-contar]').forEach((el) => {
      const fim = Number(el.dataset.contar);
      if (!fim) return;
      const io = new IntersectionObserver(
        ([en]) => {
          if (!en.isIntersecting) return;
          io.disconnect();
          const inicio = performance.now();
          const passo = (agora) => {
            const p = Math.min(1, (agora - inicio) / 1200);
            el.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(passo);
          };
          requestAnimationFrame(passo);
        },
        { threshold: 0.6 }
      );
      io.observe(el);
    });
  }

  const abasComTeclado = (abas, escolher) => {
    abas.forEach((aba, i) => {
      aba.addEventListener('click', () => escolher(aba));
      aba.addEventListener('keydown', (ev) => {
        const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key];
        if (!passo && ev.key !== 'Home' && ev.key !== 'End') return;
        ev.preventDefault();
        const n = ev.key === 'Home' ? 0 : ev.key === 'End' ? abas.length - 1 : (i + passo + abas.length) % abas.length;
        escolher(abas[n]);
        abas[n].focus();
      });
    });
  };
  const marcar = (abas, ativa) =>
    abas.forEach((a) => {
      a.setAttribute('aria-selected', String(a === ativa));
      a.tabIndex = a === ativa ? 0 : -1;
    });

  $$('[data-abas]').forEach((caixa) => {
    const abas = $$('[role=tab]', caixa);
    abasComTeclado(abas, (ativa) => {
      marcar(abas, ativa);
      abas.forEach((a) => {
        const painel = doc.getElementById(a.getAttribute('aria-controls'));
        if (painel) painel.hidden = a !== ativa;
      });
    });
  });

  const carregar = (quadro) => {
    if (quadro.dataset.carregado) return;
    quadro.dataset.carregado = '1';
    quadro.addEventListener('load', () => quadro.parentElement.classList.add('is-pronta'));
    quadro.src = quadro.dataset.src;
  };
  const quadros = $$('iframe[data-src]');
  if (observa) {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (!en.isIntersecting) return;
          carregar(en.target);
          io.unobserve(en.target);
        }),
      { rootMargin: '300px 0px' }
    );
    quadros.forEach((q) => io.observe(q));
  } else {
    quadros.forEach(carregar);
  }

  $$('[data-demos]').forEach((janela) => {
    const abas = $$('[role=tab]', janela);
    const tela = $('.janela__tela', janela);
    const quadro = $('iframe', janela);
    abasComTeclado(abas, (ativa) => {
      if (ativa.getAttribute('aria-selected') === 'true') return;
      marcar(abas, ativa);
      tela.classList.remove('is-pronta');
      quadro.title = ativa.dataset.titulo;
      quadro.dataset.src = ativa.dataset.url;
      if (quadro.dataset.carregado) quadro.src = ativa.dataset.url;
      else carregar(quadro);
    });
  });

  const elos = $$('.nav__links a').filter((a) => a.getAttribute('href').charAt(0) === '#');
  if (elos.length && observa) {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          const elo = elos.find((a) => a.hash === '#' + en.target.id);
          if (!elo) return;
          if (en.isIntersecting) {
            elos.forEach((a) => a.removeAttribute('aria-current'));
            elo.setAttribute('aria-current', 'true');
          } else elo.removeAttribute('aria-current');
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    elos.forEach((a) => {
      const alvo = doc.getElementById(a.hash.slice(1));
      if (alvo) io.observe(alvo);
    });
  }

  const con = $('[data-console]');
  if (con) {
    const pergunta = $('[data-pergunta]', con);
    const resposta = $('[data-resposta]', con);
    const botoes = $$('[data-cena]', con);
    const moldes = $$('template[data-cena-molde]', con);
    let atual = 0;
    let ficha = 0;
    let automatico = !calmo && observa;
    let pausado = false;
    let naTela = false;
    let relogio;

    const mostrar = async (i) => {
      const minha = ++ficha;
      atual = i;
      botoes.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      const texto = botoes[i].textContent;
      if (calmo) {
        pergunta.textContent = texto;
        resposta.innerHTML = moldes[i].innerHTML;
        return;
      }
      resposta.classList.remove('is-entrando');
      resposta.innerHTML = '<span class="pontos pontos--pensando" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr">Consultando os dados</span>';
      pergunta.classList.add('is-digitando');
      for (let n = 1; n <= texto.length; n++) {
        pergunta.textContent = texto.slice(0, n);
        await espera(13);
        if (minha !== ficha) return;
      }
      pergunta.classList.remove('is-digitando');
      await espera(480);
      if (minha !== ficha) return;
      resposta.innerHTML = moldes[i].innerHTML;
      resposta.classList.add('is-entrando');
    };

    const agendar = () => {
      clearTimeout(relogio);
      if (!automatico) return;
      relogio = setTimeout(() => {
        if (naTela && !pausado && !doc.hidden) mostrar((atual + 1) % botoes.length);
        agendar();
      }, 7000);
    };

    botoes.forEach((b, i) =>
      b.addEventListener('click', () => {
        automatico = false;
        clearTimeout(relogio);
        resposta.setAttribute('aria-live', 'polite');
        mostrar(i);
      })
    );
    con.addEventListener('pointerenter', () => (pausado = true));
    con.addEventListener('pointerleave', () => (pausado = false));
    con.addEventListener('focusin', () => (pausado = true));
    con.addEventListener('focusout', () => (pausado = false));
    if (observa) new IntersectionObserver(([en]) => (naTela = en.isIntersecting), { threshold: 0.5 }).observe(con);
    agendar();
  }

  let dica;
  const esconderDica = () => dica && (dica.hidden = true);
  doc.addEventListener('pointerover', (ev) => {
    const alvo = ev.target.closest ? ev.target.closest('[data-tip]') : null;
    if (!alvo) return esconderDica();
    if (!dica) {
      dica = doc.createElement('div');
      dica.className = 'dica';
      doc.body.appendChild(dica);
    }
    dica.textContent = alvo.dataset.tip;
    dica.hidden = false;
    const r = alvo.getBoundingClientRect();
    const d = dica.getBoundingClientRect();
    const x = Math.max(8, Math.min(r.left + r.width / 2 - d.width / 2, window.innerWidth - d.width - 8));
    const y = r.top - d.height - 8 < 8 ? r.bottom + 8 : r.top - d.height - 8;
    dica.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  });
  window.addEventListener('scroll', esconderDica, { passive: true });

  const filtros = $('[data-filtros]');
  if (filtros) {
    const grade = $('[data-grade]');
    const cartoes = $$('.sol-card', grade);
    const conta = $('[data-conta]');
    const rotulo = $('[data-conta-rotulo]');
    const vazio = $('[data-vazio]');
    const limpar = $('[data-limpar]');
    const tipos = $$('[data-tipo]', filtros);
    const { grupo, area, q: busca } = filtros.elements;
    const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const textos = new Map(cartoes.map((c) => [c, semAcento(c.dataset.busca)]));
    const estado = { tipo: '', grupo: '', area: '', q: '' };

    const aplicar = (gravar) => {
      if (!tipos.some((b) => b.dataset.tipo === estado.tipo)) estado.tipo = '';
      tipos.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tipo === estado.tipo)));
      grupo.value = estado.grupo;
      estado.grupo = grupo.value;
      area.value = estado.area;
      estado.area = area.value;
      if (busca.value !== estado.q) busca.value = estado.q;
      const termos = semAcento(estado.q).split(/\s+/).filter(Boolean);
      let n = 0;
      cartoes.forEach((c) => {
        const ok =
          (!estado.tipo || c.dataset.tipo === estado.tipo) &&
          (!estado.grupo || c.dataset.grupo === estado.grupo) &&
          (!estado.area || c.dataset.area === estado.area) &&
          termos.every((t) => textos.get(c).includes(t));
        c.hidden = !ok;
        if (ok) n++;
      });
      conta.textContent = n;
      rotulo.textContent = n === 1 ? 'solução' : 'soluções';
      vazio.hidden = n > 0;
      grade.hidden = n === 0;
      limpar.hidden = !Object.values(estado).some(Boolean);
      if (gravar) {
        const p = new URLSearchParams();
        Object.entries(estado).forEach(([k, v]) => v && p.set(k, v));
        const s = p.toString();
        history.replaceState(null, '', s ? '?' + s : location.pathname);
      }
    };

    const p = new URLSearchParams(location.search);
    Object.keys(estado).forEach((k) => (estado[k] = p.get(k) || ''));
    aplicar(false);

    tipos.forEach((b) =>
      b.addEventListener('click', () => {
        estado.tipo = b.dataset.tipo;
        aplicar(true);
      })
    );
    grupo.addEventListener('change', () => {
      estado.grupo = grupo.value;
      aplicar(true);
    });
    area.addEventListener('change', () => {
      estado.area = area.value;
      aplicar(true);
    });
    busca.addEventListener('input', () => {
      estado.q = busca.value;
      aplicar(true);
    });
    filtros.addEventListener('submit', (ev) => ev.preventDefault());
    limpar.addEventListener('click', () => {
      Object.keys(estado).forEach((k) => (estado[k] = ''));
      aplicar(true);
      busca.focus();
    });
  }

  $$('[data-form]').forEach((form) => {
    const erro = $('[data-form-erro]', form);
    const ok = $('[data-form-ok]', form);
    const botao = $('button[type=submit]', form);
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (form.classList.contains('is-enviando')) return;
      erro.hidden = true;
      form.classList.add('is-enviando');
      const rotulo = botao.innerHTML;
      botao.textContent = 'Enviando…';
      try {
        const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === false) throw new Error('envio');
        form.classList.add('is-enviado');
        ok.hidden = false;
        ok.tabIndex = -1;
        ok.focus();
      } catch {
        erro.textContent = 'Não foi possível enviar agora. Tente de novo ou escreva para contato@assessortech.com.br.';
        erro.hidden = false;
      } finally {
        form.classList.remove('is-enviando');
        botao.innerHTML = rotulo;
      }
    });
  });
})();
