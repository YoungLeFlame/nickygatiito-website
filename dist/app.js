(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('open', open);
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); }
  });
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.clip-card')];
  filters.forEach((filter) => filter.addEventListener('click', () => {
    filters.forEach((button) => { const active = button === filter; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    let shown = 0;
    cards.forEach((card) => { card.hidden = filter.dataset.filter !== 'all' && card.dataset.category !== filter.dataset.filter; if (!card.hidden) shown++; });
    document.querySelector('#clip-status').textContent = `${shown} ${shown === 1 ? 'clip disponible' : 'clips disponibles'}.`;
  }));
  const dialog = document.querySelector('#clip-dialog');
  const playerContainer = document.querySelector('#player-container');
  const externalLink = document.querySelector('#clip-external');
  let activeClip = null;
  let lastButton = null;
  let renderingMode = null;
  function renderPlayer() {
    if (!activeClip || !dialog.open) return;
    // Twitch requires a minimum 400×300 player. Narrow phones get a direct link.
    const canEmbed = dialog.clientWidth >= 400 && location.protocol !== 'file:';
    const mode = canEmbed ? 'embed' : 'link';
    if (mode === renderingMode) return;
    renderingMode = mode;
    playerContainer.replaceChildren();
    if (canEmbed) {
      const url = new URL('https://clips.twitch.tv/embed');
      url.searchParams.set('clip', activeClip.slug);
      url.searchParams.set('parent', location.hostname);
      url.searchParams.set('autoplay', 'false');
      url.searchParams.set('muted', 'false');
      const iframe = document.createElement('iframe');
      iframe.src = url.href;
      iframe.title = `${activeClip.title} — clip de NickyGatiito en Twitch`;
      iframe.allow = 'autoplay; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      playerContainer.append(iframe);
      document.querySelector('#player-help').textContent = 'Si el clip no carga, puedes verlo directamente en Twitch.';
    } else {
      const message = document.createElement('div');
      message.className = 'mobile-player';
      const text = document.createElement('p');
      text.textContent = 'Este momento merece pantalla completa. Abre el clip en Twitch y disfruta la aventura.';
      const link = document.createElement('a');
      link.className = 'button primary';
      link.href = activeClip.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Reproducir en Twitch';
      message.append(text, link);
      playerContainer.append(message);
      document.querySelector('#player-help').textContent = 'El clip se abrirá en una nueva pestaña.';
    }
  }
  document.querySelectorAll('[data-clip]').forEach((button) => button.addEventListener('click', () => {
    lastButton = button;
    activeClip = { slug: button.dataset.clip, title: button.dataset.title, url: `https://www.twitch.tv/nickygatiito/clip/${encodeURIComponent(button.dataset.clip)}` };
    document.querySelector('#player-title').textContent = activeClip.title;
    externalLink.href = activeClip.url;
    renderingMode = null;
    dialog.showModal();
    renderPlayer();
    document.querySelector('#close-dialog').focus();
  }));
  document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target !== dialog) return; const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); });
  dialog.addEventListener('close', () => { playerContainer.replaceChildren(); activeClip = null; renderingMode = null; lastButton?.focus(); });
  window.addEventListener('resize', renderPlayer);
  document.querySelector('#year').textContent = String(new Date().getFullYear());
})();
