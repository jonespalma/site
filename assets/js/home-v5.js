(() => {
  const root = document.documentElement;
  const opening = document.getElementById('opening');
  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const masthead = document.querySelector('.masthead');
  const syncMasthead = () => {
    if (masthead) masthead.classList.toggle('is-solid', window.scrollY > 18);
  };
  window.addEventListener('scroll', syncMasthead, { passive: true });
  // No primeiro carregamento, o cabeçalho já é transparente.
  // A restauração da rolagem chega pelo evento pageshow ou pelo próprio scroll.
  window.addEventListener('pageshow', () => requestAnimationFrame(syncMasthead));
  // Economia de dados ligada no celular: fica a foto e o filme não é baixado.
  if (navigator.connection?.saveData) document.querySelectorAll('[data-motion-video]').forEach((video) => video.removeAttribute('data-motion-video'));
  const sceneVideos = [...document.querySelectorAll('[data-motion-video]')];
  const visibleVideos = new Set();
  const nearVideos = new Set();

  // Os filmes repetem sem fim enquanto estão à vista.
  function syncSceneVideos() {
    for (const video of sceneVideos) {
      const play = (visibleVideos.has(video) || nearVideos.has(video)) && !document.hidden && !root.classList.contains('quiet');
      if (!play) video.pause();
      else if (video.paused) video.play().catch(waitForTouch);
    }
  }

  // Com pouca energia, o iPhone recusa o filme automático: ele começa no primeiro toque.
  function waitForTouch(error) {
    if (error?.name === 'NotAllowedError') document.addEventListener('touchend', syncSceneVideos, { once: true, passive: true });
  }

  if (sceneVideos.length && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .16) visibleVideos.add(entry.target);
        else visibleVideos.delete(entry.target);
      }
      syncSceneVideos();
    }, { threshold: .16 });
    for (const video of sceneVideos) videoObserver.observe(video);

    // No celular, o filme é baixado antes de a pessoa chegar nele e já entra na tela em movimento.
    // Por cima fica a foto de capa, que só se dissolve quando o filme está mesmo rodando:
    // assim não aparece nem a troca da foto pelo filme, nem a espera do primeiro quadro.
    if (matchMedia('(max-width: 900px)').matches) {
      const cover = (video) => {
        const photo = new Image();
        const { objectPosition, filter } = getComputedStyle(video);
        photo.className = 'filme-capa';
        photo.alt = '';
        photo.src = video.poster;
        Object.assign(photo.style, { objectPosition, filter });
        video.after(photo);
        // A foto sai quando o relógio do filme anda. No iPhone esse relógio anda em degraus,
        // então basta ter avançado; e, se ele não avisar, a foto sai assim mesmo logo depois de começar.
        let from = 0;
        let timer = 0;
        const reveal = () => { if (!video.paused) photo.classList.add('is-gone'); };
        video.addEventListener('playing', () => {
          from = video.currentTime;
          clearTimeout(timer);
          timer = setTimeout(reveal, 600);
        });
        video.addEventListener('timeupdate', () => { if (video.currentTime > from + .05) reveal(); });
        // Longe da tela, o filme volta ao começo, já com a foto por cima.
        video.addEventListener('pause', () => {
          clearTimeout(timer);
          if (visibleVideos.has(video) || document.hidden) return;
          photo.classList.remove('is-gone');
          video.currentTime = 0;
        });
      };
      const prepare = (video) => {
        if (video.dataset.ready) return;
        video.dataset.ready = '1';
        const scene = video.closest('section');
        if (scene) scene.style.contentVisibility = 'visible';
        cover(video);
        video.loading = 'eager';
        video.removeAttribute('loading');
        video.preload = 'auto';
        // O iPhone só baixa de verdade quando o filme é mandado rodar.
        video.play().then(() => { if (!visibleVideos.has(video) && !nearVideos.has(video)) video.pause(); }).catch(() => {});
      };
      const ahead = new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) {
          ahead.unobserve(entry.target);
          entry.target.querySelectorAll('[data-motion-video]').forEach(prepare);
        }
      }, { rootMargin: '300% 0px' });
      const near = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          for (const video of entry.target.querySelectorAll('[data-motion-video]')) {
            if (entry.isIntersecting) { prepare(video); nearVideos.add(video); } else nearVideos.delete(video);
          }
        }
        syncSceneVideos();
      }, { rootMargin: '100% 0px' });
      for (const video of sceneVideos) {
        const scene = video.closest('section') || video.parentElement;
        ahead.observe(scene);
        near.observe(scene);
      }
      // Se o navegador recusar ou interromper o começo, tenta de novo sozinho enquanto o filme está na tela.
      setInterval(() => {
        if (visibleVideos.size && [...visibleVideos].some((video) => video.paused)) syncSceneVideos();
      }, 400);
      const first = () => prepare(sceneVideos[0]);
      const start = () => {
        // As fotos de capa são leves: ficam prontas para quem pula direto pelo menu.
        for (const video of sceneVideos) new Image().src = video.poster;
        if (window.scrollY > 8) first(); else window.addEventListener('scroll', first, { once: true, passive: true });
      };
      if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    }
  }

  // A foto do início usa máscara; sem suporte, o CSS troca por um corte simples.
  if (!window.CSS?.supports?.('mask-image', 'radial-gradient(#000,#fff)') && !window.CSS?.supports?.('-webkit-mask-image', 'radial-gradient(#000,#fff)')) root.classList.add('no-mask');

  // Abertura com o monograma: a cada página aberta e também na volta.
  // No celular, só na primeira visita do dia (a página já marcou a data).
  const skipOpening = () => matchMedia('(max-width: 600px)').matches;
  let openingTimer = 0;
  function finishOpening() {
    clearTimeout(openingTimer);
    root.classList.remove('intro-active');
    if (opening) opening.hidden = true;
  }
  function playOpening() {
    if (!opening || skipOpening()) return;
    opening.hidden = true;
    void opening.offsetWidth;
    opening.hidden = false;
    clearTimeout(openingTimer);
    openingTimer = setTimeout(finishOpening, 2600);
  }
  if (opening) {
    opening.addEventListener('animationend', (event) => {
      if (event.animationName === 'abertura-baixo' || event.target === opening) finishOpening();
    });
    openingTimer = setTimeout(finishOpening, 2600);
    // O navegador pode guardar a página pronta: ela já fica coberta para a volta.
    window.addEventListener('pagehide', () => { if (!skipOpening()) opening.hidden = false; });
    window.addEventListener('pageshow', (event) => { if (event.persisted) playOpening(); });
    window.jvAbertura = playOpening;
  }

  if (menuButton && nav) {
    const mobile = matchMedia('(max-width: 1060px)');
    const background = document.querySelectorAll('main,footer,.skip-link,.portrait-help');
    const identity = document.querySelector('.identity');
    const links = nav.querySelectorAll('a');
    const focusables = [identity, menuButton, ...links];
    function setMenu(open, restore = false) {
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
      nav.inert = mobile.matches && !open;
      background.forEach(el => { el.inert = open; });
      root.classList.toggle('menu-open', open);
      if (open) links[0].focus({preventScroll:true});
      else if (restore) menuButton.focus({preventScroll:true});
    }
    identity?.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) setMenu(false);
    });
    menuButton.dataset.ready = 'true';
    root.classList.add('menu-ready');
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open'),true));
    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link || !nav.classList.contains('is-open')) return;
      setMenu(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({preventScroll:true});
      }
    });
    document.addEventListener('keydown', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (event.key === 'Escape') { setMenu(false,true); return; }
      if (event.key !== 'Tab') return;
      const first = focusables[0], last = focusables[focusables.length-1];
      const inside = focusables.includes(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !inside)) { event.preventDefault(); first.focus(); }
    });
    mobile.addEventListener('change', () => setMenu(false));
  }

  document.querySelectorAll('.profile-switch').forEach((profile) => {
    profile.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') profile.dataset.preview = '';
    });
    profile.addEventListener('pointerleave', () => delete profile.dataset.preview);
    profile.addEventListener('click', () => {
      delete profile.dataset.preview;
      const next = profile.getAttribute('aria-pressed') !== 'true';
      profile.setAttribute('aria-pressed', String(next));
    });
  });

  const serviceChoices = document.querySelectorAll('[data-service-choice]');
  const servicePhoto = document.querySelector('.service-scene__photo');
  const servicePhotoIndex = document.querySelector('.service-photo__index');
  const setServicePhotoIndex = (index) => {
    if (!servicePhotoIndex || !servicePhoto || !index) return;
    servicePhotoIndex.textContent = index === '00' ? '—' : index;
    servicePhoto.style.setProperty('--service-progress', Number(index) / serviceChoices.length);
  };
  serviceChoices.forEach((choice) => {
    const preview = () => {
      choice.dataset.preview = '';
      setServicePhotoIndex(choice.dataset.serviceChoice);
    };
    const restore = () => {
      delete choice.dataset.preview;
      const selected = document.querySelector('[data-service-choice][aria-pressed="true"]');
      setServicePhotoIndex(selected ? selected.dataset.serviceChoice : '00');
    };
    choice.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') preview(); });
    choice.addEventListener('pointerleave', restore);
    choice.addEventListener('focus', () => { if (choice.matches(':focus-visible')) preview(); });
    choice.addEventListener('blur', restore);
    choice.addEventListener('click', () => {
      delete choice.dataset.preview;
      const expand = choice.getAttribute('aria-pressed') !== 'true';
      serviceChoices.forEach((item) => item.setAttribute('aria-pressed', String(expand && item === choice)));
      const index = expand ? choice.dataset.serviceChoice : '00';
      if (servicePhoto) servicePhoto.dataset.activeService = index;
      setServicePhotoIndex(index);
    });
  });

  const testResponses = [
    'É a resposta mais comum — e a mais honesta. Sem a fotografia completa, ninguém consegue dizer. É exatamente por aí que começamos.',
    'Esse é o ponto mais sensível: reserva e proteção vêm antes de qualquer rentabilidade. Dá para resolver com organização.',
    'Uma base razoável. O próximo passo é transformar esse colchão em independência, com aportes, alocação e proteção conversando entre si.',
    'Você já construiu muito. Agora o desafio é outro: eficiência tributária, proteção e uma sucessão que não custe caro para a família.'
  ];
  const responseBox = document.getElementById('testResponse');
  document.querySelectorAll('.test-choice').forEach((choice) => {
    choice.addEventListener('click', () => {
      document.querySelectorAll('.test-choice').forEach((item) => item.setAttribute('aria-pressed', 'false'));
      choice.setAttribute('aria-pressed', 'true');
      if (responseBox) {
        responseBox.textContent = testResponses[Number(choice.dataset.answer)] || '';
        responseBox.hidden = false;
        responseBox.getAnimations().forEach((animation) => {
          if (animation.animationName === 'answer-entry') animation.currentTime = 0;
        });
      }
    });
  });

  const revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    root.classList.add('motion-running');
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-away');
          entry.target.classList.add('is-visible');
        } else if (entry.target.classList.contains('is-visible')) {
          entry.target.classList.add('is-away');
        }
      }
    }, { rootMargin: '0px 0px 32px 0px' });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }
})();

;
(() => {
  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const fields = {
    age: $('#legacyAge'), wealth: $('#legacyPat'), contribution: $('#legacyApo'),
    goalAge: $('#legacyMeta'), income: $('#legacyRen')
  };
  // Faixas do simulador, em degraus: [até, de quanto em quanto]. Passos curtos nos
  // valores comuns e largos no fim, para a barra continuar precisa até o máximo.
  const steps = (from, ...ranges) => {
    const list = [from];
    for (const [until, step] of ranges) for (let v = list.at(-1) + step; v <= until; v += step) list.push(v);
    return list;
  };
  const scales = {
    wealth: steps(100000, [5000000, 50000], [10000000, 100000], [30000000, 250000]),
    contribution: steps(0, [20000, 250], [60000, 1000], [200000, 5000], [1000000, 20000]),
    income: steps(5000, [50000, 1000], [100000, 2500], [300000, 10000], [1000000, 25000])
  };
  const amounts = {};
  // O valor digitado vale exato. A barra só vai até o degrau mais próximo.
  function setAmount(key, value) {
    const scale = scales[key];
    amounts[key] = clamp(value, scale[0], scale.at(-1));
    const next = scale.findIndex((n) => n >= amounts[key]);
    const near = next > 0 && amounts[key] - scale[next - 1] < scale[next] - amounts[key] ? next - 1 : next;
    fields[key].value = String(near);
  }
  const tabs = $$('[data-legacy-tab]');
  const panels = $$('[data-legacy-panel]');
  // Exemplo fixo, como no site publicado: [pilar, coberto].
  const protection = [['Seguro de vida', true], ['Invalidez', true], ['Doenças graves', false], ['Reserva de 6 meses', true]];
  if (!fields.age || !tabs.length || !panels.length) return;

  const protectionCopy = [
    'Garante liquidez imediata fora do inventário para a família.',
    'Protege o padrão de vida caso a capacidade de gerar renda seja interrompida.',
    'Custeia tratamentos complexos sem precisar desmontar investimentos.',
    'Evita vender ativos em momentos de baixa diante de imprevistos.'
  ];
  const allocationNames = [
    ['Liquidez & Reserva (Pós-fixado)', 'Colchão imediato para evitar resgates fora de hora', '#94c9ac'],
    ['Inflação & Longo Prazo (IPCA+)', 'Proteção do poder de compra até a independência', '#3b93d6'],
    ['Multimercado & Renda Variável', 'Motor de crescimento real no horizonte de longo prazo', '#8f9eb3'],
    ['Internacional / Offshore (USD)', 'Diversificação cambial, tributária e sucessória em dólar', '#e19e35']
  ];
  const profiles = {
    ultraconservador: { label: 'Ultraconservador', high: [58, 34, 2, 6], standard: [62, 34, 2, 2] },
    conservador: { label: 'Conservador', high: [38, 36, 10, 16], standard: [44, 36, 10, 10] },
    moderado: { label: 'Moderado', high: [20, 34, 24, 22], standard: [25, 35, 24, 16] },
    dinamico: { label: 'Dinâmico', high: [10, 22, 38, 30], standard: [12, 24, 40, 24] }
  };
  let activeTab = 'overview';
  let riskMode = 'moderado';
  let pinnedAllocation = -1;
  let hoveredAllocation = -1;
  let itcmdRate = 4;

  const state = () => {
    const age = Number(fields.age.value);
    const goalAge = Math.max(age + 1, Number(fields.goalAge.value));
    return {
      age,
      wealth: amounts.wealth,
      contribution: amounts.contribution,
      goalAge,
      income: amounts.income,
      horizon: goalAge - age,
      protection: protection.map(([, covered]) => covered)
    };
  };

  // Valores de hoje, juro real por ano. Até a meta entra o aporte de 12 meses no fim
  // de cada ano. Depois da meta sai a renda de 12 meses. A meta é a renda perpétua.
  const lastAge = (st) => Math.max(95, st.goalAge + 5);
  function simulate(st, rate, contributionFactor = 1) {
    const end = lastAge(st);
    const need = st.income * 12 / rate;
    const annualContribution = st.contribution * contributionFactor * 12;
    const ages = [];
    const values = [];
    let capital = st.wealth;
    for (let age = st.age; age <= end; age += 1) {
      ages.push(age);
      values.push(Math.max(0, capital));
      capital = age < st.goalAge
        ? capital * (1 + rate) + annualContribution
        : capital * (1 + rate) - st.income * 12;
    }
    let reach = null;
    let probe = st.wealth;
    for (let age = st.age; age <= end; age += 1) {
      if (probe >= need) { reach = age; break; }
      probe = probe * (1 + rate) + annualContribution;
    }
    const years = Math.max(1, st.horizon);
    const growth = Math.pow(1 + rate, years);
    const requiredContribution = Math.max(0, (need - st.wealth * growth) / ((growth - 1) / rate) / 12);
    return {
      need, ages, values, atGoal: values[years] || 0, reach, requiredContribution
    };
  }

  const pct = (value, target) => target > 0 ? Math.max(0, value / target * 100) : 0;
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const money = (value) => 'R$ ' + Math.round(value).toLocaleString('pt-BR');
  const short = (value) => value >= 999995000
    ? 'R$ ' + (value / 1e9).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' bi'
    : value >= 999500
    ? 'R$ ' + (value / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M'
    : money(value);
  // Resultado esfumaçado: o número completo fica para a reunião.
  const veil = (text) => `<span class="veu" aria-hidden="true">${text}</span>`;

  function updateOutputs(st) {
    $('#legacyPatOut').textContent = money(st.wealth);
    $('#legacyApoOut').textContent = money(st.contribution);
    $('#legacyRenOut').textContent = money(st.income) + '/mês';
    $('#legacyAgeOut').textContent = st.age + ' anos';
    $('#legacyMetaOut').textContent = st.goalAge + ' anos';
    fields.age.setAttribute('aria-valuetext', st.age + ' anos');
    fields.wealth.setAttribute('aria-valuetext', money(st.wealth));
    fields.contribution.setAttribute('aria-valuetext', money(st.contribution));
    fields.goalAge.setAttribute('aria-valuetext', st.goalAge + ' anos');
    fields.income.setAttribute('aria-valuetext', money(st.income) + ' por mês');
    Object.values(fields).forEach((field) => {
      const min = Number(field.min), max = Number(field.max), value = Number(field.value);
      field.style.setProperty('--range-progress', `${clamp((value - min) / Math.max(1, max - min) * 100, 0, 100)}%`);
    });
  }

  // Marca a idade da meta sobre a linha.
  const svgNode = (name, attributes, text) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    if (text) node.textContent = text;
    return node;
  };
  // Degraus redondos no eixo de valores: 0, 5 M, 10 M, 15 M.
  function valueStep(maximum) {
    const rough = maximum / 4, unit = 10 ** Math.floor(Math.log10(rough));
    return [1, 2, 2.5, 5, 10].find((n) => n * unit >= rough) * unit;
  }
  function axisValue(value) {
    const [size, name] = [[1e9, ' bi'], [1e6, ' M'], [1e3, ' mil']].find(([n]) => value >= n) || [1, ''];
    return (value / size).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + name;
  }

  const textWidth = (node, letter) => node.getComputedTextLength() || node.textContent.length * letter;

  function markGoal(st, [x, y], width, bottom, letter) {
    const target = $('#legacyTarget');
    const [guide, marker, box, text] = ['.goal-guide', '.goal-marker', '.goal-box', 'text'].map((q) => target.querySelector(q));
    text.textContent = `Independência · ${st.goalAge} anos`;
    const size = textWidth(text, letter) + 24;
    const start = clamp(x - size / 2, 1, width - size - 1);
    Object.entries({ x1: x, x2: x, y1: 29, y2: bottom }).forEach(([k, v]) => guide.setAttribute(k, v));
    marker.setAttribute('x', x - 4.5); marker.setAttribute('y', y - 4.5);
    box.setAttribute('x', start); box.setAttribute('width', size);
    text.setAttribute('x', start + size / 2);
  }

  // O nome da meta fica onde não toca na curva nem nas linhas do fundo. Sem espaço, some: o valor já está no quadro "Necessário".
  function markNeed(points, need, y, left, right, bottom, goalX, rules, letter) {
    const label = $('#legacyNeedLabel');
    label.textContent = `Meta · ${short(need)}`;
    const size = textWidth(label, letter);
    const spots = [[right - size - 12, y - 10], [left + 12, y - 10], [right - size - 12, y + 21], [left + 12, y + 21]].filter(([, base]) => base < bottom - 3).map(([x, base], order) => {
      const near = points.filter((point) => point[0] >= x - 12 && point[0] <= x + size + 12);
      const clear = Math.min(24, ...near.map((point) => Math.abs(point[1] - base + 4)));
      const crossed = rules.some((rule) => Math.abs(rule - base + 4) < 9);
      return { x, base, clear, score: clear - order - (crossed ? 8 : 0) - (goalX > x - 8 && goalX < x + size + 8 ? 12 : 0) };
    });
    const best = spots.reduce((a, b) => (b.score > a.score ? b : a));
    label.setAttribute('x', best.x); label.setAttribute('y', best.base);
    label.setAttribute('opacity', best.clear < 11 ? 0 : 1);
  }

  function drawAges(axis, ages, left, right, baseline, letter) {
    const start = ages[0], end = ages.at(-1);
    const place = (age) => left + (right - left) * (age - start) / Math.max(1, end - start);
    const room = letter * 7 + 24;
    const step = [5, 10, 20, 40].find((n) => place(start + n) - left >= room) || 80;
    const marks = [start];
    for (let age = Math.ceil((start + 1) / step) * step; age < end; age += step) {
      if (place(age) - left >= room * 1.3 && right - place(age) >= room * 1.3) marks.push(age);
    }
    marks.push(end);
    marks.forEach((age, index) => axis.append(svgNode('text', {
      x: place(age), y: baseline,
      'text-anchor': index === 0 ? 'start' : index === marks.length - 1 ? 'end' : 'middle'
    }, `${age} anos`)));
  }

  function updateChart(st, base, animate = true) {
    const grid = $('#legacyGrid');
    const line = $('#legacyLine');
    const area = $('#legacyArea');
    const needLine = $('#legacyNeedLine');
    const svg = $('#legacyChart');
    if (!grid || !line || !area || !needLine || !svg) return;
    // O desenho usa a medida real do quadro: preenche a largura e a letra não encolhe.
    const wrap = svg.parentElement;
    const width = wrap.clientWidth || Number(svg.dataset.chartWidth) || 640;
    const height = svg.clientHeight || Number(svg.dataset.chartHeight) || 340;
    const letter = parseFloat(getComputedStyle($('#legacyNeedLabel')).fontSize) * 0.605;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const highest = Math.max(base.need * 1.1, ...base.values) || 1;
    const step = valueStep(highest);
    const maximum = Math.ceil(highest / step - 1e-9) * step;
    const labels = Array.from({ length: Math.round(maximum / step) + 1 }, (_, index) => axisValue(step * index));
    const left = Math.ceil(Math.max(...labels.map((label) => label.length)) * letter + 14);
    const right = width - 6, top = 46, bottom = height - 32;
    const points = base.values.map((value, index) => {
      const x = left + (right - left) * index / Math.max(1, base.values.length - 1);
      const y = bottom - (bottom - top) * clamp(value / maximum, 0, 1);
      return [x, y];
    });
    const d = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    markGoal(st, points[st.horizon], width, bottom, letter);
    line.setAttribute('d', d);
    area.setAttribute('d', `${d} L${right} ${bottom} L${left} ${bottom} Z`);
    area.style.fill = 'url(#legacyFade)';
    const needY = bottom - (bottom - top) * clamp(base.need / maximum, 0, 1);
    needLine.setAttribute('x1', left);
    needLine.setAttribute('x2', right);
    needLine.setAttribute('y1', needY.toFixed(1));
    needLine.setAttribute('y2', needY.toFixed(1));
    markNeed(points, base.need, needY, left, right, bottom, points[st.horizon][0], labels.map((_, index) => bottom - (bottom - top) * index / (labels.length - 1)), letter);
    grid.innerHTML = '';
    labels.forEach((label, index) => {
      const y = bottom - (bottom - top) * index / (labels.length - 1);
      grid.append(
        svgNode('line', { x1: left, x2: right, y1: y, y2: y, class: 'legacy-gridline' }),
        svgNode('text', { x: left - 12, y: y + 4.5, 'text-anchor': 'end' }, label)
      );
    });
    drawAges(grid, base.ages, left, right, height - 8, letter);
    $('#legacyChartDesc').textContent = `Projeção ilustrativa entre ${st.age} e ${base.ages.at(-1)} anos, comparada ao valor necessário para a renda desejada.`;
    svg.dataset.ageStart = String(st.age);
    svg.dataset.ageEnd = String(st.age + base.values.length - 1);
    svg.dataset.chartLeft = String(left);
    svg.dataset.chartRight = String(right);
    svg.dataset.chartBottom = String(bottom);
    svg.dataset.chartTop = String(top);
    svg.dataset.chartMax = String(maximum);
    svg.dataset.chartWidth = String(width);
    svg.dataset.chartHeight = String(height);
    // O valor lido antes não vale mais para os novos números.
    $('#legacyScrub').setAttribute('opacity', '0');
    if (!chartHint) chartHint = $('#legacyChartTip').textContent;
    $('#legacyChartTip').textContent = chartHint;
    svg.classList.remove('is-updating');
    if (animate) requestAnimationFrame(() => svg.classList.add('is-updating'));
  }

  let chartHint;
  function setChartPoint(clientX) {
    const matrix = $('#legacyChart').getScreenCTM();
    if (!matrix) return;
    // Converte a posição na tela para a escala do desenho, com as margens do gráfico.
    const { chartLeft, chartRight, ageStart, ageEnd } = $('#legacyChart').dataset;
    const ratio = clamp(((clientX - matrix.e) / matrix.a - chartLeft) / (chartRight - chartLeft), 0, 1);
    setChartAge(Math.round(ratio * (ageEnd - ageStart)));
  }

  function setChartAge(index) {
    const svg = $('#legacyChart');
    const scrub = $('#legacyScrub');
    if (!svg || !scrub) return;
    const left = Number(svg.dataset.chartLeft), right = Number(svg.dataset.chartRight);
    const current = state();
    const base = simulate(current, 0.04);
    const max = Number(svg.dataset.chartMax) || 1;
    const x = left + (right - left) * index / Math.max(1, base.values.length - 1);
    const y = Number(svg.dataset.chartBottom) - (Number(svg.dataset.chartBottom) - Number(svg.dataset.chartTop)) * clamp(base.values[index] / max, 0, 1);
    scrub.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    scrub.querySelector('line').setAttribute('y2', (Number(svg.dataset.chartBottom) - y).toFixed(1));
    scrub.setAttribute('opacity', '1');
    $('#legacyChartTip').textContent = `${base.ages[index]} anos · ${short(base.values[index])}`;
  }

  function drawComparisons(st, base) {
    const conservative = simulate(st, 0.03);
    const alternateContribution = st.contribution > 0 ? st.contribution * 1.15 : Math.max(1000, Math.round(st.income * 0.15 / 500) * 500);
    const alternate = st.contribution > 0
      ? simulate(st, 0.04, 1.15)
      : simulate({ ...st, contribution: alternateContribution }, 0.04);
    const items = [
      { label: 'Conservador (3% real a.a.)', simulation: conservative },
      { label: 'Base Legado (4% real a.a.)', simulation: base },
      { label: st.contribution > 0 ? 'Disciplina +15% no aporte' : 'Com aporte inicial ajustado', simulation: alternate }
    ];
    $('#legacyProjectionBadge').innerHTML = base.atGoal >= base.need
      ? 'Meta superada no cenário base'
      : !st.contribution ? `Aporte sugerido: ${veil(money(base.requiredContribution))} por mês`
      : `Ajuste sugerido: ${veil('+' + Math.ceil(Math.max(0, base.requiredContribution - st.contribution) / st.contribution * 100) + '%')} no aporte`;
    $('#legacyComparisons').innerHTML = items.map((item) => {
      const progress = pct(item.simulation.atGoal, item.simulation.need);
      const reachText = item.simulation.reach ? `Meta estimada aos ${veil(item.simulation.reach)} anos` : `Abaixo da meta até os ${lastAge(st)} anos neste ritmo`;
      return `<article class="legacy-comparison"><div><span>${item.label}</span><strong>${veil(Math.round(progress) + '%')}</strong></div><i><span style="--bar-scale:${clamp(progress, 0, 100) / 100}"></span></i><small>${reachText}</small></article>`;
    }).join('');
    const years = [0, Math.round(st.horizon / 3), Math.round(st.horizon * 2 / 3), st.horizon];
    const milestoneYears = [...new Set(years)].map((offset) => Math.min(base.values.length - 1, Math.max(0, offset)));
    $('#legacyMilestones').innerHTML = milestoneYears.map((offset, index) => {
      const value = base.values[offset] || 0;
      const equivalent = pct(value * 0.04 / 12, st.income);
      const age = base.ages[offset] || st.age;
      const label = index === 0 ? `Hoje (${age} a)` : age === st.goalAge ? `Meta (${age} a)` : `${age} anos`;
      return `<article><small>${label}</small><strong>${veil(Math.round(pct(value, base.need)) + '%')}</strong><span>${veil(Math.round(equivalent) + '%')} da renda desejada</span></article>`;
    }).join('');
  }

  function getAllocation(st) {
    const mode = riskMode;
    const profile = profiles[mode] || profiles.moderado;
    const percentages = st.wealth >= 1500000 ? profile.high : profile.standard;
    return { mode, label: profile.label, percentages };
  }

  function drawAllocation(st) {
    const allocation = getAllocation(st);
    $('#legacyPortfolioLabel').textContent = allocation.label;
    $$('[data-legacy-risk]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.legacyRisk === riskMode)));
    const host = $('#legacyAllocation');
    host.innerHTML = allocationNames.map(([name, , color], index) => {
      const value = allocation.percentages[index];
      return `<button type="button" class="legacy-allocation-row" data-allocation-index="${index}" aria-pressed="${pinnedAllocation === index}" aria-label="${name}"><span class="legacy-allocation-row__mark" style="--allocation-color:${color}"></span><span class="legacy-allocation-row__text"><b>${name}</b><i><span style="--bar-scale:${value / 100};--allocation-color:${color}"></span></i></span><strong>${veil(value + '%')}</strong></button>`;
    }).join('');
    const applyHighlight = () => {
      const active = hoveredAllocation >= 0 ? hoveredAllocation : pinnedAllocation;
      host.querySelectorAll('[data-allocation-index]').forEach((button) => {
        const index = Number(button.dataset.allocationIndex);
        button.classList.toggle('is-active', active === index);
        button.classList.toggle('is-muted', active >= 0 && active !== index);
        button.setAttribute('aria-pressed', String(pinnedAllocation === index));
      });
    };
    host.querySelectorAll('[data-allocation-index]').forEach((button) => {
      const index = Number(button.dataset.allocationIndex);
      button.addEventListener('pointerenter', () => { hoveredAllocation = index; applyHighlight(); });
      button.addEventListener('pointerleave', () => { hoveredAllocation = -1; applyHighlight(); });
      button.addEventListener('focus', () => { hoveredAllocation = index; applyHighlight(); });
      button.addEventListener('blur', () => { hoveredAllocation = -1; applyHighlight(); });
      button.addEventListener('click', () => { pinnedAllocation = pinnedAllocation === index ? -1 : index; hoveredAllocation = -1; applyHighlight(); });
    });
    applyHighlight();
  }

  function drawProtection(st) {
    const count = st.protection.filter(Boolean).length;
    const score = Math.round(count / st.protection.length * 100);
    $('#legacyProtectionScore').textContent = `${count} de ${st.protection.length}`;
    $('#legacyRingValue').textContent = `${score}%`;
    $('#legacyRingArc').style.strokeDashoffset = String(264 * (1 - score / 100));
    $('#legacyProtectionBadge').textContent = `${count} de ${st.protection.length} pilares cobertos`;
    $('#legacyProtectionGrid').innerHTML = st.protection.map((active, index) => {
      const [label] = protection[index];
      return `<article><div><b>${label}</b><span>${active ? 'Ativo' : 'Lacuna'}</span></div><p>${protectionCopy[index]}</p></article>`;
    }).join('');
    $('#legacyLifeNote').textContent = st.protection[0]
      ? 'Seguro de vida ativo ajuda a prover liquidez rápida fora do inventário.'
      : 'Sem seguro de vida selecionado: herdeiros podem precisar vender bens para custear o inventário.';
  }

  function drawSuccession(st) {
    const total = itcmdRate + 6;
    $('#legacyItcmdValue').textContent = `${itcmdRate}%`;
    $('#legacyTotalValue').textContent = `~${total}%`;
    $('#legacyFrictionValue').textContent = `~${total}%`;
    $('#legacySuccessionAge').textContent = String(st.goalAge);
    $('#legacyFrictionBar').style.setProperty('--bar-scale', String(total / 100));
    $$('[data-legacy-itcmd]').forEach((button) => button.setAttribute('aria-pressed', String(Number(button.dataset.legacyItcmd) === itcmdRate)));
  }

  function render() {
    const st = state();
    const minGoal = st.age + 1;
    fields.goalAge.min = String(minGoal);
    if (Number(fields.goalAge.value) < minGoal) fields.goalAge.value = String(minGoal);
    updateOutputs(st);
    const base = simulate(st, 0.04);
    $('#legacyProjected').textContent = short(base.atGoal);
    $('#legacyProjectedAge').textContent = `Aos ${st.goalAge} anos`;
    $('#legacyNeeded').textContent = short(base.need);
    $('#legacyStatusTitle').textContent = base.atGoal >= base.need ? 'Meta superada no cenário base' : 'Ajuste pode ser necessário';
    $('#legacyStatusText').textContent = base.reach ? `Independência estimada aos ${base.reach} anos.` : `Abaixo da meta até os ${lastAge(st)} anos neste ritmo.`;
    updateChart(st, base);
    drawComparisons(st, base);
    drawAllocation(st);
    drawProtection(st);
    drawSuccession(st);
  }

  function selectTab(id, moveFocus = false) {
    if (!panels.some((panel) => panel.dataset.legacyPanel === id)) return;
    activeTab = id;
    tabs.forEach((tab) => {
      const selected = tab.dataset.legacyTab === id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) tab.focus();
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.legacyPanel !== id; });
    const indicator = $('.legacy-tab-rule');
    const active = tabs.find((tab) => tab.dataset.legacyTab === id);
    if (indicator && active) indicator.style.transform = `translateX(${active.offsetLeft}px) scaleX(${active.offsetWidth / 100})`;
    if (active && active.parentElement.scrollWidth > active.parentElement.clientWidth) {
      const strip = active.parentElement;
      const offset = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
      strip.scrollTo({ left: offset, behavior: 'smooth' });
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.legacyTab));
    tab.addEventListener('keydown', (event) => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(tabs[next].dataset.legacyTab, true);
    });
  });

  $('#legacyInstructions').hidden = false;
  for (const [key, field] of Object.entries(fields)) {
    if (scales[key]) {
      const start = Number(field.getAttribute('value'));
      field.min = '0'; field.max = String(scales[key].length - 1); field.step = '1';
      setAmount(key, start);
    }
    field.addEventListener('input', () => {
      if (scales[key]) amounts[key] = scales[key][Number(field.value)];
      render();
    });
    const editor = document.getElementById(field.id + 'Edit');
    editor.hidden = false;
    editor.addEventListener('focus', () => {
      editor.value = (amounts[key] ?? Number(field.value)).toLocaleString('pt-BR');
      editor.select();
    });
    editor.addEventListener('input', () => {
      const digits = editor.value.replace(/\D/g, '').slice(0, 9);
      editor.value = digits && Number(digits).toLocaleString('pt-BR');
    });
    editor.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== 'Escape') return;
      event.preventDefault();
      if (event.key === 'Escape') editor.value = '';
      field.focus({ preventScroll: true });
    });
    editor.addEventListener('blur', () => {
      const value = editor.value.replace(/\D/g, '');
      editor.value = '';
      if (!value) return;
      if (scales[key]) { setAmount(key, Number(value)); render(); }
      else { field.value = value; render(); }
    });
  }
  $$('[data-legacy-risk]').forEach((button) => button.addEventListener('click', () => {
    riskMode = button.dataset.legacyRisk;
    pinnedAllocation = hoveredAllocation = -1;
    drawAllocation(state());
  }));
  $$('[data-legacy-itcmd]').forEach((button) => button.addEventListener('click', () => {
    itcmdRate = Number(button.dataset.legacyItcmd) === 8 ? 8 : 4;
    drawSuccession(state());
  }));
  $('[data-legacy-diagnosis]').addEventListener('click', () => {
    const link = $('#diagnostico');
    link.focus({preventScroll:true});
    link.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  const chart = $('#legacyChart');
  chart.addEventListener('pointermove', (event) => setChartPoint(event.clientX));
  chart.addEventListener('pointerdown', (event) => { chart.setPointerCapture?.(event.pointerId); setChartPoint(event.clientX); });
  chart.addEventListener('pointerleave', () => $('#legacyScrub').setAttribute('opacity', '0'));
  chart.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const start = Number(chart.dataset.ageStart), end = Number(chart.dataset.ageEnd);
    const current = Number($('#legacyChartTip').textContent.match(/\d+/)?.[0]) || start;
    const age = clamp(current + (event.key === 'ArrowRight' ? 1 : -1), start, end);
    setChartAge(age - start);
  });

  // Só mede a faixa de abas e traça o gráfico quando o Legado se aproxima.
  const section = $('#legado');
  let pending;
  function prepare() {
    pending?.disconnect();
    section.classList.add('is-near');
    section.removeEventListener('focusin', prepare, true);
    section.removeEventListener('pointerdown', prepare, true);
    selectTab(activeTab || 'overview');
    if ('ResizeObserver' in window && tabs.length) {
      new ResizeObserver(() => selectTab(activeTab)).observe(tabs[0].parentElement);
      new ResizeObserver(([entry]) => {
        const size = Math.round(entry.contentRect.width);
        if (size && size !== Math.round(Number(chart.dataset.chartWidth))) updateChart(state(), simulate(state(), 0.04), false);
      }).observe(chart.parentElement);
    }
    render();
  }
  if ('IntersectionObserver' in window && matchMedia('(max-width:740px)').matches) {
    pending = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) prepare();
    }, {rootMargin:'650px 0px'});
    section.addEventListener('focusin', prepare, true);
    section.addEventListener('pointerdown', prepare, true);
    pending.observe(section);
  } else prepare();
})();

;
(() => {
  const $ = s => document.querySelector(s), root = document.documentElement;
  const limited = () => root.classList.contains('quiet');
  // Sequência de leitura da citação, com pausas nas vírgulas e no itálico.
  function directQuote(el) {
    if (!el) return () => {};
    const words = [];
    let cursor = 0, prevEm = false, lastP = -1;
    const walk = (node, inEm) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 1) { walk(child, inEm || child.nodeName === 'EM'); continue; }
        if (child.nodeType !== 3 || !/\S/.test(child.nodeValue)) continue;
        const frag = document.createDocumentFragment();
        for (const part of child.nodeValue.split(/([ \t\r\n]+)/)) {
          if (!part) continue;
          if (/^[ \t\r\n]+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
          const span = document.createElement('span');
          span.textContent = part;
          span.className = 'word';
          frag.appendChild(span);
          if (words.length && inEm && !prevEm) cursor += 0.55;
          words.push({ el: span, at: cursor });
          cursor += /[.,;:!?—–…»”)]$/.test(part) ? 1.6 : 1;
          prevEm = inEm;
        }
        child.replaceWith(frag);
      }
    };
    walk(el, false);
    const n = words.length, maxAt = n ? words[n - 1].at : 0;
    const win = n <= 1 ? 1 : Math.min(0.55, Math.max(0.22, 2.8 / (n + 3)));
    return (progress, quiet) => {
      const p = quiet ? 1 : Math.max(0, Math.min(1, +progress || 0));
      if (p === lastP) return;
      lastP = p;
      for (let i = 0; i < n; i++) {
        const s = maxAt ? (words[i].at / maxAt) * (1 - win) : 0;
        const t = Math.max(0, Math.min(1, (p - s) / win)), inv = 1 - t, st = words[i].el.style;
        st.opacity = t >= 1 ? '1' : t <= 0 ? '0.71' : (1 - 0.29 * inv * inv).toFixed(3);
        st.transform = t >= 1 ? 'none' : `translate3d(0,${(inv * inv * inv * 0.22).toFixed(3)}em,0)`;
      }
    };
  }
  const tickers = [];
  const pad = i => String(i+1).padStart(2,'0');
  const clamp = n => Math.max(0,Math.min(1,n));
  for (const block of document.querySelectorAll('.sequence')) {
    const choices = [...block.querySelectorAll('.opts button')];
    const slides = [...block.querySelectorAll('.captions p, .topics article')];
    const num = block.querySelector('.pager output');
    const size = choices.length;
    let current=-1, x, y;
    function choose(i,manual=false) {
      i=(i+size)%size;
      if(manual) block.classList.add('picked');
      const changed=current!==i;
      current=i;
      block.style.setProperty('--lens',[1,1.04,1.015,1.07,1.025,1.055][i]);
      if(!changed) return;
      choices.forEach((el,k)=>{
        el.setAttribute('aria-pressed',String(k===i));
        slides[k].hidden=k!==i;
      });
      num.textContent=`${pad(i)} / 0${size}`;
      block.style.setProperty('--step',i);
    }
    choose(0);
    choices.forEach((el,i)=>{
      el.onclick=()=>choose(i,true);
      // No computador basta passar o mouse. No toque, um toque escolhe.
      el.onpointerenter=e=>{
        if(e.pointerType!=='mouse') return;
        const marked=document.activeElement;
        if(marked!==el&&choices.includes(marked)) marked.blur();
        choose(i,true);
      };
      el.onkeydown=e=>{
        const delta={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];
        if(!delta) return;
        e.preventDefault();
        const next=(i+delta+size)%size;
        choices[next].focus({preventScroll:true}); choose(next,true);
      };
    });
    block.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>choose(current+Number(el.dataset.go),true));
    block.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
    block.addEventListener('touchend',e=>{
      const dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) choose(current+Math.sign(dx),true);
    },{passive:true});
    const ruler=block.querySelector('.tableau');
    if(ruler){
      const gray=document.createElement('i');
      gray.className='mono-film';gray.setAttribute('aria-hidden','true');
      ruler.querySelector('video').after(gray);
    }
    tickers.push(()=>{
      const r=block.getBoundingClientRect();
      if(r.top>innerHeight||r.bottom<0) return;
      const f=clamp((innerHeight-r.top)/(innerHeight*.94));
      block.style.setProperty('--entry', limited()?1:f);
      if(ruler) ruler.style.setProperty('--mono',limited()?0:1-clamp((f-.62)*3));
    });
  }
  const spine=$('.spine'),hero=$('#topo');
  const quote=$('.quote-line'), invitation=$('.cta-scene');
  const light=$('.hero__bg');
  const quoteScene=quote.closest('.quote-scene');
  let compose;
  // Um traço só: sai da linha do painel, sobe e segue reto até a borda.
  const bridge=document.createElement('div');
  bridge.className='legacy-rise';
  bridge.setAttribute('aria-hidden','true');
  bridge.innerHTML='<svg viewBox="0 0 1000 54" preserveAspectRatio="none"><path d="M0 53.5H600C692 53.5 708 .5 800 .5H1000" vector-effect="non-scaling-stroke"/></svg>';
  $('.legacy-shell').before(bridge);
  const chart=$('#legacyChart');
  const inFrame=(el,enter,span)=>clamp((innerHeight*enter-el.getBoundingClientRect().top)/(innerHeight*span));
  const legacySection=$('#legado');
  function nearby(el){
    const rect=el.getBoundingClientRect();
    return rect.top<innerHeight+240 && rect.bottom>-240;
  }
  let chartIn=false;
  tickers.push(()=>{
    const q=limited(), nearQuote=nearby(quoteScene);
    const progress=q?1:nearQuote?inFrame(quote,.96,.52):0;
    const portrait=q?1:1-clamp(scrollY/(hero.offsetHeight*.84));
    const nearChart=nearby(legacySection);
    const connection=q?1:nearChart?inFrame(bridge,.94,.31):null;
    const approach=q?1:1+.075*inFrame(invitation,1,1.55);
    const vis=nearChart?chart.getBoundingClientRect():null;
    if(nearQuote) {
      if(!compose) compose=directQuote(quote);
      compose(progress,q);
      quote.style.setProperty('--underline',clamp((progress-.67)*3.04));
    }
    light.style.setProperty('--portrait',portrait);
    if(connection!==null) bridge.style.setProperty('--trace',connection);
    invitation.style.setProperty('--approach',approach);
    if(!q&&vis?.height&&vis.top<innerHeight*.94&&vis.bottom>0){
      if(!chartIn) {
        chartIn=true;
        chart.querySelectorAll('#legacyLine,#legacyArea').forEach(el=>el.animate(
          {clipPath:['inset(0 100% 0 0)','inset(0 0 0 0)']},
          {duration:1100,easing:'cubic-bezier(.22,1,.36,1)'}));
      }
    }else chartIn=false;
  });
  function draw(){
    pending=false;
    const total=$('#conteudo').offsetHeight;
    const y=scrollY, windowHeight=innerHeight;
    // As leituras das cenas vêm antes das escritas no fio de cobre.
    tickers.forEach(fn=>fn());
    spine.style.setProperty('--read',clamp((y+windowHeight*.72)/total));
  }
  let pending=false;
  function update(){ if(!pending&&!document.hidden){pending=true;requestAnimationFrame(draw)} }
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe($('#conteudo'));
  else update();
  for(const v of document.querySelectorAll('.film-window video')){
    // A posição do filme percorre a linha dourada da própria janela.
    const rail=document.createElement('i');
    rail.className='film-progress';
    rail.setAttribute('aria-hidden','true');
    v.parentElement.append(rail);
    const played=()=>{
      if (v.duration && !document.hidden) rail.style.transform='scaleX('+clamp(v.currentTime/v.duration)+')';
    };
    v.addEventListener('timeupdate',played);
    v.addEventListener('ended',played);
  }
  // O botão "Reduzir movimento" saiu: quem o usou antes volta a ver os filmes.
  try{localStorage.removeItem('jv-motion')}catch{}
  const stopped=new Set();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) document.querySelectorAll('video').forEach(v=>{if(!v.paused){stopped.add(v);v.pause()}});
    else {if(!limited()) stopped.forEach(v=>v.play().catch(()=>{}));stopped.clear();update()}
  });
})();

;
(() => {
  // Abas em linha no modelo do shadcn/ui (Tabs, variant="line"), sem React.
  // Uma aba por frente, passando sozinha enquanto está à vista.
  const root = document.getElementById('fichario');
  if (!root) return;
  const strip = root.querySelector('.fichario__abas');
  const sheet = root.querySelector('.fichario__folha');
  const front = document.getElementById('fichaFrente');
  const count = document.getElementById('fichaConta');
  const tabs = [...strip.querySelectorAll('button')];
  const photos = [...root.querySelectorAll('.fichario__foto')];
  const names = tabs.map(tab => tab.lastChild.textContent);
  const quiet = () => document.documentElement.classList.contains('quiet');
  let active = 0, visible = false, held = false, chosen = false, swap;

  function loadPhoto(i) { photos[i % photos.length].hidden = false; }
  function writeFront() {
    front.querySelector('p').textContent = names[active];
    front.classList.remove('is-out');
  }
  function show(i) {
    i = (i + tabs.length) % tabs.length;
    if (i === active) return;
    active = i;
    tabs.forEach((tab, k) => {
      tab.setAttribute('aria-selected', String(k === i));
      tab.tabIndex = k === i ? 0 : -1;
    });
    sheet.setAttribute('aria-labelledby', tabs[i].id);
    loadPhoto(i);
    loadPhoto(i + 1);
    photos.forEach((photo, k) => photo.classList.toggle('is-on', k === i));
    count.textContent = `${String(i + 1).padStart(2, '0')} / 0${tabs.length}`;
    root.style.setProperty('--frente', i);
    clearTimeout(swap);
    if (quiet()) writeFront();
    else { front.classList.add('is-out'); swap = setTimeout(writeFront, 170); }
  }
  function choose(i) { chosen = true; show(i); }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(i));
    tab.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') show(i); });
  });
  strip.addEventListener('keydown', event => {
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs[active].focus({ preventScroll: true });
  });
  // Qualquer toque no fichário interrompe a passagem automática.
  root.addEventListener('pointerdown', () => { chosen = true; });
  root.addEventListener('pointerenter', event => { held = event.pointerType === 'mouse'; });
  root.addEventListener('pointerleave', () => { held = false; });

  let x, y;
  sheet.addEventListener('touchstart', event => { x = event.touches[0].clientX; y = event.touches[0].clientY; }, { passive: true });
  sheet.addEventListener('touchend', event => {
    const dx = x - event.changedTouches[0].clientX, dy = y - event.changedTouches[0].clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) choose(active + Math.sign(dx));
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) loadPhoto(active + 1);
      else chosen = false;
    }, { threshold: .35 }).observe(root);
    setInterval(() => {
      if (visible && !held && !chosen && !document.hidden && !quiet() && !root.matches(':has(:focus-visible)')) show(active + 1);
    }, 2600);
  }
})();

;
/* Teste: o celular recebe uma mensagem por vez, como no site publicado. */
(() => {
  const phone = document.querySelector('#teste .phone-frame');
  const list = phone && phone.querySelector('.phone-notes');
  if (!list || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;
  const clock = phone.querySelector('.phone-frame__top span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const quiet = () => reduced.matches || root.classList.contains('quiet');
  const messages = [...list.children].map((note) => ({
    from: note.querySelector('b').firstChild.data.trim(),
    text: note.querySelector('p').textContent
  }));
  let index = 0, timer = 0, visible = false, running = false;

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const note = ({ from, text }, typing) => {
    const item = element('li', typing ? 'phone-note is-typing' : 'phone-note');
    const title = element('b', '', from + ' ');
    const body = element('p', '', typing ? '' : text);
    title.append(element('small', '', 'agora'));
    if (typing) body.append(element('i'), element('i'), element('i'));
    item.append(title, body);
    return item;
  };
  const age = () => {
    const notes = [...list.children];
    notes.forEach((item, place) => {
      const minutes = notes.length - 1 - place;
      item.querySelector('small').textContent = minutes ? minutes + ' min' : 'agora';
    });
  };
  // Só aparece a mensagem que cabe inteira na tela.
  const fit = () => {
    const room = list.clientHeight;
    let used = 0;
    [...list.children].reverse().forEach((item) => {
      used += item.offsetHeight;
      item.classList.toggle('is-out', used > room);
    });
  };
  // O relógio parte de 09:41 e anda um minuto por mensagem.
  const time = (count) => {
    const total = 9 * 60 + 41 + count;
    return [Math.floor(total / 60) % 24, total % 60].map((part) => String(part).padStart(2, '0')).join(':');
  };

  function next() {
    if (!running) return;
    const message = messages[index % messages.length];
    const item = note(message, true);
    list.append(item);
    // A lista gira sem parar: a mais antiga sai por baixo, fora da tela.
    if (list.children.length > messages.length + 1) list.firstElementChild.remove();
    age();
    fit();
    timer = setTimeout(() => {
      item.classList.remove('is-typing');
      item.querySelector('p').textContent = message.text;
      fit();
      index += 1;
      clock.textContent = time(index);
      timer = setTimeout(next, 2200);
    }, 1100);
  }
  function update() {
    const play = visible && !document.hidden && !quiet();
    if (quiet()) {
      running = false;
      clearTimeout(timer);
      list.replaceChildren(...messages.map((message) => note(message)));
      age();
      fit();
      return;
    }
    if (play === running) return;
    running = play;
    clearTimeout(timer);
    list.querySelectorAll('.is-typing').forEach((item) => item.remove());
    if (running) next();
  }

  /* A resposta escolhida também aparece no celular. */
  const answers = [
    ['Prioridade · Diagnóstico', 'Sem mapa completo: o primeiro passo é consolidar ativos, caixa e passivos no Legado.'],
    ['Alerta · Blindagem', 'Colchão abaixo de 1 ano: priorizar reserva de liquidez e proteção de renda antes de risco.'],
    ['Próximo passo · Plano', 'Boa base formada: hora de conectar aportes, alocação e prazo de independência.'],
    ['Patrimônio · Eficiência', 'Foco em eficiência tributária 2026, diversificação em dólar e planejamento sucessório.']
  ];
  document.querySelectorAll('#teste .test-choice').forEach((choice) => choice.addEventListener('click', () => {
    const [title, text] = answers[Number(choice.dataset.answer)];
    const banner = element('div', 'phone-banner');
    banner.append(element('b', '', title), element('p', '', text));
    phone.querySelector('.phone-banner')?.remove();
    list.before(banner);
    fit();
  }));

  if (!quiet()) list.replaceChildren();
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: .3 }).observe(phone);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['class'] });
})();

;
(() => {
  'use strict';
  const $ = s => document.querySelector(s);

  const more = $('.legacy-more');
  const controls = $('#extraControls');
  const small = matchMedia('(max-width: 740px)');
  function showControls(open) {
    more.hidden = !small.matches;
    controls.hidden = small.matches && !open;
    more.setAttribute('aria-expanded', String(!controls.hidden));
    more.textContent = controls.hidden ? 'Mais 3 ajustes' : 'Menos ajustes';
  }
  showControls(false);
  small.addEventListener('change', () => showControls(controls.contains(document.activeElement)));
  more.addEventListener('click', () => showControls(controls.hidden));

  // Celular: o Legado mostra o resultado e o gráfico; o resto abre com um toque.
  const phone = matchMedia('(max-width: 600px)');
  const display = $('.legacy-display');
  const diagnosis = $('.legacy-diagnosis');
  const details = $('.legacy-details');
  const topics = $('.legacy-mais');
  const legalText = $('#legalTexto');
  const legalMore = $('.legal-mais');
  function showDetails(open) {
    const short = phone.matches && !open;
    if (short) $('#legacy-tab-overview').click();
    display.classList.toggle('is-short', short);
    topics.hidden = !short;
    details.hidden = !phone.matches || short;
  }
  function showLegal(open) {
    const short = phone.matches && !open;
    legalText.classList.toggle('is-short', short);
    legalMore.hidden = !phone.matches;
    legalMore.setAttribute('aria-expanded', String(!short));
    legalMore.textContent = short ? 'Ler o texto legal completo' : 'Recolher o texto legal';
  }
  function fitPhone() {
    if (phone.matches) $('.legacy-disclaimer').after(diagnosis);
    else $('.legacy-controls').append(diagnosis);
    showDetails(false);
    showLegal(false);
  }
  fitPhone();
  phone.addEventListener('change', fitPhone);
  // Cada assunto abre direto na sua aba; "Menos detalhes" volta ao resumo.
  const showDisplay = () => scrollTo({ top: display.getBoundingClientRect().top + scrollY - 84, behavior: 'instant' });
  topics.addEventListener('click', (event) => {
    const topic = event.target.closest('button');
    if (!topic) return;
    showDetails(true);
    const tab = $('#legacy-tab-' + topic.dataset.legacyOpen);
    tab.click();
    tab.focus({ preventScroll: true });
    showDisplay();
  });
  details.addEventListener('click', () => {
    showDetails(false);
    topics.firstElementChild.focus({ preventScroll: true });
    showDisplay();
  });

  legalMore.addEventListener('click', () => showLegal(legalText.classList.contains('is-short')));
  legalText.addEventListener('focusin', () => showLegal(true));

  const shortcut = $('#portraitHelp');
  const nav = $('#siteNav');
  const occupied = new Set();
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) occupied.add(entry.target);
        else occupied.delete(entry.target);
      }
      shortcut.hidden = occupied.size > 0 || $('#jvbFab').hidden;
    });
    for (const part of document.querySelectorAll('#topo,#perguntas,.site-footer')) watch.observe(part);
    const highlight = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        nav.querySelectorAll('a').forEach(a => {
          if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current','location');
          else a.removeAttribute('aria-current');
        });
      }
    }, {rootMargin:'-16% 0px -55% 0px'});
    for (const section of document.querySelectorAll('main > .scene[id]')) highlight.observe(section);
  }
  // The data file is owned by the client's existing publication workflow.
  const cards = [...document.querySelectorAll('.reading')];
  const stamp = $('#newsTime');
  const date = (t,opts) => new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',...opts}).format(t);
  async function updateReadings() {
    try {
      const response = await fetch('noticias.json',{cache:'no-cache',credentials:'omit'});
      if (!response.ok) return;
      const feed = await response.json();
      const published = new Date(feed.atualizado);
      if (!Number.isFinite(+published) || !Array.isArray(feed.itens) || feed.itens.length<cards.length) return;
      const rows = feed.itens.slice(0,cards.length).map(item => {
        const link = new URL(item.link);
        const when = new Date(item.data);
        if (link.origin !== 'https://oespecialista.safra.com.br' || link.username || link.password ||
            !Number.isFinite(+when) || typeof item.titulo !== 'string' || !item.titulo.trim()) throw new Error();
        return {url:link.href,when,title:item.titulo,tag:(item.tema ? 'Em alta · '+item.tema : 'Destaque Safra') + (item.analise?' · Análise Safra':'')};
      });
      rows.forEach((row,i) => {
        const card=cards[i];
        card.href=row.url;
        card.querySelector('.reading-type').textContent=row.tag;
        const time=card.querySelector('time');
        time.dateTime=row.when.toISOString();
        time.textContent=date(row.when,{day:'2-digit',month:'short',year:'numeric'}).replaceAll(' de ',' ').replace('.','');
        card.querySelector('strong').textContent=row.title;
      });
      stamp.dateTime=published.toISOString();
      stamp.textContent='Atualizado em '+date(published,{day:'2-digit',month:'2-digit'})+' às '+date(published,{hour:'2-digit',minute:'2-digit'});
    } catch {
      // A versão estática informa a data da cópia mesmo sem conexão.
    }
  }
  const readings = $('#leituras');
  if (readings && 'IntersectionObserver' in window) {
    const news = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      news.disconnect();
      updateReadings();
    }, { rootMargin: '1400px 0px' });
    news.observe(readings);
  } else updateReadings();
})();

;
(() => {
  // Conteúdo e critérios de correspondência do assistente local do site-v3.
const WA='https://wa.me/5519982563476?text='+encodeURIComponent('Olá, João Victor! Vim pelo assistente do seu site e gostaria de conversar.');
const waBtn='<br><a class="wa" href="'+WA+'" target="_blank" rel="noopener">Falar com o João no WhatsApp →</a>';
const KB=[
{q:'O que faz um assessor?',k:['assessor faz','o que faz','assessoria','assessor de investimento','papel','função'],a:'O assessor de investimentos atua como preposto de uma instituição autorizada — no meu caso, a Safra Corretora de Valores e Câmbio. Eu entendo o seu perfil e os seus objetivos, apresento recomendações adequadas e acompanho a carteira com você. Toda operação depende da sua ordem: a decisão é sempre sua.'},
{q:'Quanto custa?',k:['custa','custo','cobra','pagar','preço','remunera','taxa','comissão','ganha'],a:'Você não me paga nada diretamente. Sou remunerado pela instituição à qual a Evyan é credenciada (Safra Invest), com base nos produtos e serviços contratados — normalmente parte das taxas e comissões já embutidas em cada investimento. Seguindo as regras de transparência da CVM, você pode pedir os detalhes em qualquer recomendação.'},
{q:'Meu dinheiro fica com vocês?',k:['dinheiro fica','custódia','custodia','onde fica','fica com','depositar','transferir para vocês','conta em nome'],a:'Não. Seus recursos ficam em conta no seu próprio nome, na instituição (Safra). O assessor não recebe dinheiro do cliente nem movimenta nada sem a sua autorização — isso é proibido pela regulamentação da CVM. Você acompanha tudo pelo app e pelos extratos da instituição.'},
{q:'É seguro? E o FGC?',k:['seguro','segurança','fgc','garantia','risco','quebrar','perder'],a:'Todo investimento tem algum risco, e parte do meu trabalho é deixar isso claro antes de qualquer decisão. Alguns produtos de renda fixa bancária (como CDB, LCI e LCA) contam com a garantia do FGC, de até R$ 250 mil por CPF e por instituição, com limite global de R$ 1 milhão a cada 4 anos. Outros, como fundos, ações e títulos públicos, têm regras próprias — explico cada caso na conversa.'},
{q:'Tem valor mínimo?',k:['mínimo','minimo','quanto preciso','começar com','pouco dinheiro','valor inicial'],a:'Não existe um valor mínimo fixo para conversarmos. Na primeira reunião entendemos o seu momento e avaliamos juntos se o meu atendimento faz sentido para você.'},
{q:'Preciso tirar do meu banco?',k:['outro banco','transferir','portabilidade','tirar do banco','mudar de banco','trazer meus investimentos'],a:'Não é obrigatório. Muitos investimentos podem ser transferidos sem resgate, por transferência de custódia ou portabilidade, e cada caso é avaliado considerando custos, prazos e impostos. Às vezes, o melhor é manter parte onde está — o importante é enxergar tudo junto num plano só.'},
{q:'Qual o melhor investimento?',k:['melhor investimento','onde investir','o que comprar','recomenda','indica','qual investimento','rende mais','cdi','tesouro','ação','ações','fii','fundo'],a:'Depende de você: objetivos, prazo, necessidade de liquidez e tolerância a risco. Por regra, qualquer recomendação precisa considerar o seu perfil de investidor (suitability) — por isso não indico produtos por aqui. Na conversa, montamos isso com base nos seus números.'},
{q:'Como funciona a primeira conversa?',k:['primeira conversa','reunião','reuniao','agendar','marcar','como funciona','encontro'],a:'É uma conversa sem custo e sem compromisso, no escritório do Galleria Office Park ou online. Falamos sobre onde você está, onde quer chegar e se faz sentido seguirmos juntos. Se fizer, o próximo passo é o diagnóstico completo no Legado.'},
{q:'Investimentos no exterior',k:['exterior','offshore','dólar','dolar','fora do brasil','internacional','eua'],a:'Sim. Trabalho a diversificação em dólar com investimentos no exterior, considerando também a tributação e a sucessão desse patrimônio fora do Brasil.'},
{q:'Sucessão e holding',k:['sucessão','sucessao','herança','heranca','inventário','inventario','holding','testamento','itcmd','previdência','previdencia'],a:'Esse é um dos pontos centrais do meu trabalho. Usamos ferramentas como previdência privada e seguros, e — com advogados e contadores parceiros — avaliamos estruturas como a holding, para que a transmissão do patrimônio seja mais simples e menos custosa. Faça também o diagnóstico gratuito aqui do site para ver uma estimativa do custo de inventário hoje.'},
{q:'O que é o Legado?',k:['legado','plataforma','sistema','app'],a:'É a plataforma exclusiva da Evyan que reúne investimentos, metas, proteção e sucessão numa visão só. É nela que testamos cenários durante as reuniões e acompanhamos a evolução do plano. Você pode ter um gostinho na seção Legado aqui da página.'},
{q:'Onde fica o escritório?',k:['onde fica','endereço','endereco','escritório','escritorio','localização','galleria','campinas'],a:'A Evyan fica na Av. Bailarina Selma Parada, 201 — Bloco 3, Sala 303, Galleria Office Park, em Campinas (SP). Também atendo online. <a href="https://maps.google.com/?q=Av.+Bailarina+Selma+Parada,+201,+Campinas+SP" target="_blank" rel="noopener">Ver no mapa</a>'},
{q:'Falar com o João',k:['falar','contato','whatsapp','telefone','ligar','humano','pessoa','joão','joao'],a:'Claro! Você pode falar diretamente comigo pelo WhatsApp (19) 98256-3476 ou pelo e-mail joao.palma@evyaninvest.com.br.',wa:true}
];
  const open = document.getElementById('jvbFab');
  const panel = document.getElementById('jvbPanel');
  const messages = document.getElementById('jvbMsgs');
  const input = document.getElementById('jvbIn');
  const questions = document.getElementById('jvbChips');
  const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function find(text) {
    const query = normalize(text);
    let match = null;
    let best = 0;
    for (const item of KB) {
      const score = item.k.reduce((total, key) => total + (query.includes(normalize(key)) ? key.length : 0), normalize(item.q) === query ? 100 : 0);
      if (score > best) {
        best = score;
        match = item;
      }
    }
    return match;
  }
  function reply(html) {
    const answer = document.createElement('p');
    // Apenas as respostas editoriais locais contêm links.
    answer.innerHTML = html;
    messages.append(answer);
    messages.scrollTop = Math.min(answer.offsetTop, messages.scrollHeight - messages.clientHeight);
  }
  function ask(text, match = find(text)) {
    const question = document.createElement('p');
    question.className = 'question';
    question.textContent = text;
    messages.append(question);
    reply(match ? match.a + (match.wa ? waBtn : '') : 'Boa pergunta! Essa eu prefiro responder pessoalmente, com calma e considerando o seu caso.' + waBtn);
  }
  document.getElementById('jvbForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text) ask(text);
    input.value = '';
    input.focus();
  });
  const quick = document.getElementById('portraitHelp');
  let origin = open;
  const show = (event) => {
    origin = event.currentTarget;
    if (!questions.childElementCount) {
      for (const item of KB) {
        const choice = document.createElement('button');
        choice.type = 'button';
        choice.textContent = item.q;
        choice.addEventListener('click', () => ask(item.q, item));
        questions.append(choice);
      }
    }
    panel.showModal();
    origin.setAttribute('aria-expanded', 'true');
    if (!messages.childElementCount) reply('Olá! 👋 Sou o assistente do João Victor. Escolha uma das dúvidas mais comuns abaixo ou escreva a sua.');
  };
  open.addEventListener('click', show);
  quick?.addEventListener('click', show);
  document.getElementById('jvbClose').addEventListener('click', () => panel.close());
  panel.addEventListener('close', () => {
    origin.setAttribute('aria-expanded', 'false');
    origin.focus({ preventScroll: true });
  });
  open.hidden = false;
})();
