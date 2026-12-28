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
