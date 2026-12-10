/* Formatos interactivos y CTV · Sergio Coll Ramírez
   Datos bilingües, render de la galería/visor y puente con las piezas HTML5. */
(function () {
  'use strict';

  var PIECES = [
    {
      id: 'cuarteto-v1', group: 'ctv', kind: 'video',
      src: 'ads/cuarteto-v1/index.html', poster: 'assets/posters/cuarteto-v1.jpg',
      exit: 'https://open.spotify.com/artist/13JJKrUewC1CJYmIDXQNoH',
      es: {
        fmt: 'CTV · L-shape', title: 'Cuarteto de Nos — Puertas',
        desc: 'Branded motion para Connected TV. El video entra a pantalla completa y se reduce a un slot del 75 % mientras el marco presenta el álbum Puertas: ilustración celeste, portada con vinilo, ticker continuo y un CTA que lleva al perfil de la banda en Spotify.',
        size: '1920 × 1080 · 25 fps', time: '15 s', tools: 'After Effects, Photoshop, Google Web Designer',
        cta: 'Escuchalo ahora → Spotify oficial de la banda', hint: ''
      },
      en: {
        fmt: 'CTV · L-shape', title: 'Cuarteto de Nos — Puertas',
        desc: 'Branded motion for Connected TV. The video opens full screen and shrinks into a 75% slot while the frame introduces the album Puertas: sky-blue illustration, cover with vinyl, a running ticker and a CTA that leads to the band’s Spotify profile.',
        size: '1920 × 1080 · 25 fps', time: '15 s', tools: 'After Effects, Photoshop, Google Web Designer',
        cta: '“Escuchalo ahora” → band’s official Spotify', hint: ''
      }
    },
    {
      id: 'cuarteto-v2', group: 'ctv', kind: 'video',
      src: 'ads/cuarteto-v2/index.html', poster: 'assets/posters/cuarteto-v2.jpg',
      exit: 'https://www.youtube.com/user/cuartetodenos',
      es: {
        fmt: 'CTV · L-shape', title: 'Cuarteto de Nos — Raro (Live Session)',
        desc: 'Segunda versión con un lenguaje editorial opuesto: fondo oscuro, rojo y crema, tipografía condensada, ticker en contorno y un CTA con sombra desplazada que lleva a la sesión en el canal oficial de YouTube.',
        size: '1920 × 1080 · 25 fps', time: '15 s', tools: 'After Effects, Photoshop, Google Web Designer',
        cta: 'Miralo en YouTube → canal oficial de la banda', hint: ''
      },
      en: {
        fmt: 'CTV · L-shape', title: 'Cuarteto de Nos — Raro (Live Session)',
        desc: 'A second version with the opposite editorial language: dark background, red and cream, condensed type, an outlined ticker and an offset-shadow CTA that leads to the session on the band’s official YouTube channel.',
        size: '1920 × 1080 · 25 fps', time: '15 s', tools: 'After Effects, Photoshop, Google Web Designer',
        cta: '“Miralo en YouTube” → band’s official channel', hint: ''
      }
    },
    {
      id: 'poker-scratch', group: 'scratch', kind: 'scratch',
      src: 'ads/poker-scratch/index.html', poster: 'assets/posters/poker-scratch.jpg',
      exit: 'https://tadadelivery.com.co/',
      es: {
        fmt: 'Rich media · Scratch', title: 'Poker — Amigos de verdad',
        desc: 'Formato de raspar: la pantalla roja pregunta “¿Quién trae las frías?” y al raspar se destapa el key visual del brindis con el CTA de pedido a domicilio. Incluye la leyenda legal de consumo responsable exigida para bebidas alcohólicas en Colombia.',
        size: '16:9 · responsive', time: 'Raspado con mouse o dedo · revelado automático', tools: 'Photoshop, Google Web Designer, HTML5/JS',
        cta: 'Pide tu Poker bien fría → TaDa (domicilios de Bavaria)', hint: 'Raspa la pantalla'
      },
      en: {
        fmt: 'Rich media · Scratch', title: 'Poker — Amigos de verdad',
        desc: 'Scratch-off format: the red screen asks “Who’s bringing the cold ones?” and scratching uncovers the toast key visual with a home-delivery CTA. It carries the responsible-drinking legal line required for alcohol advertising in Colombia.',
        size: '16:9 · responsive', time: 'Scratch with mouse or finger · auto reveal', tools: 'Photoshop, Google Web Designer, HTML5/JS',
        cta: '“Pide tu Poker bien fría” → TaDa (Bavaria delivery)', hint: 'Scratch the screen'
      }
    },
    {
      id: 'tesla-scratch', group: 'scratch', kind: 'scratch',
      src: 'ads/tesla-scratch/index.html', poster: 'assets/posters/tesla-scratch.jpg',
      exit: 'https://www.tesla.com/es_co/drive',
      es: {
        fmt: 'Rich media · Scratch', title: 'Tesla Model Y — Despídete de la gasolinera',
        desc: 'Un gesto de raspar que dibuja la línea de un pulso eléctrico sobre una superficie grafito y revela el Model Y en carretera. Dirección minimalista, jerarquía de una sola idea y CTA a la prueba de manejo.',
        size: '16:9 · responsive', time: 'Raspado con mouse o dedo · revelado automático', tools: 'Photoshop, Google Web Designer, HTML5/JS',
        cta: 'Agenda tu prueba de manejo → tesla.com (Colombia)', hint: 'Raspa la pantalla'
      },
      en: {
        fmt: 'Rich media · Scratch', title: 'Tesla Model Y — Despídete de la gasolinera',
        desc: 'A scratch gesture that traces an electric pulse over a graphite surface and reveals the Model Y on the road. Minimal direction, a single-idea hierarchy and a test-drive CTA.',
        size: '16:9 · responsive', time: 'Scratch with mouse or finger · auto reveal', tools: 'Photoshop, Google Web Designer, HTML5/JS',
        cta: '“Agenda tu prueba de manejo” → tesla.com (Colombia)', hint: 'Scratch the screen'
      }
    }
  ];

  var T = {
    es: {
      docTitle: 'Formatos interactivos y CTV | Sergio Coll Ramírez',
      back: 'Portafolio', eyebrow: 'Onboarding · ShowHeroes Group · Diciembre 2026',
      h1: 'Formatos interactivos y <em>CTV</em>',
      lead: 'Cuatro ejercicios de temática libre realizados durante mi onboarding como diseñador en ShowHeroes Group. El concepto, la dirección de arte, el diseño, la animación y el armado HTML5 son míos; las marcas, logos, fotografías y videos pertenecen a sus titulares. Todas las piezas funcionan aquí: se reproducen, se raspan y sus CTA abren el destino real.',
      f1: '<b>4</b> piezas', f2: '<b>2</b> formatos', f3: 'CTV L-shape y rich media scratch', f4: 'After Effects · Photoshop · Google Web Designer',
      g1k: 'Formato 01', g1: 'CTV · L-shape', g1p: 'Video hero dentro de un marco de marca para televisión conectada, con CTA clicable. Dos versiones para la misma banda con lenguajes visuales opuestos.',
      g2k: 'Formato 02', g2: 'Rich media · Scratch', g2p: 'Pantallas que el usuario raspa para revelar el mensaje. La interacción es el centro del concepto.',
      load: 'Reproducir pieza', loadS: 'Probar la pieza',
      replay: 'Repetir', sound: 'Sonido', full: 'Pantalla completa', open: 'Vista completa', openLong: 'Abrir en vista completa',
      sFmt: 'Formato', sSize: 'Medidas', sTime: 'Duración', sTimeS: 'Interacción', sTools: 'Herramientas', sCta: 'CTA',
      noteV: 'El sonido se activa con el botón Sonido. El CTA de la esquina inferior derecha es clicable.',
      noteS: 'En celular, raspa con el dedo; en escritorio, con el mouse. Después del revelado, el CTA es clicable.',
      toast: 'Tu navegador bloqueó la ventana.', toastLink: 'Abrir destino',
      legalK: 'Créditos y avisos legales', legalH: 'Autoría, marcas y uso',
      l1h: 'Autoría y contexto',
      l1p: [
        'Concepto, dirección de arte, diseño, animación y armado HTML5: Sergio Coll Ramírez.',
        'Ejercicios de formación de temática libre realizados en diciembre de 2026 durante el onboarding en ShowHeroes Group. No son campañas encargadas, aprobadas ni pautadas por las marcas que aparecen.',
        'ShowHeroes es una marca de ShowHeroes Group. Esta página es personal y no es un sitio oficial de ShowHeroes; las piezas se muestran fuera de su plataforma.'
      ],
      l2h: 'Marcas y elementos de terceros',
      l2p: [
        'Cuarteto de Nos, Poker, Bavaria, TaDa, Tesla y Model Y son marcas de sus respectivos titulares. Los logotipos, portadas, fotografías de producto, videos y música pertenecen a sus titulares.',
        'Se usan únicamente con fines ilustrativos, académicos y de portafolio, sin ánimo de lucro y sin afiliación, patrocinio ni respaldo de ninguna de las marcas.',
        'Los fragmentos audiovisuales provienen de material oficial publicado por el Cuarteto de Nos.'
      ],
      l3h: 'Contenido publicitario',
      l3list: [
        'Las piezas no contienen ofertas, precios ni promociones reales. Los textos son conceptuales.',
        'Pieza Poker: el exceso de alcohol es perjudicial para la salud. Prohíbese el expendio de bebidas embriagantes a menores de edad (Ley 30 de 1986). Contenido dirigido a mayores de 18 años.',
        'Los CTA enlazan a los canales oficiales de cada marca solo como demostración del clic; no hay seguimiento ni medición.'
      ],
      l4h: 'Retiro de contenido',
      l4p: [
        'Si eres titular de alguno de los elementos mostrados y quieres que lo retire o lo modifique, escríbeme a <a href="mailto:sergiocr9991@gmail.com">sergiocr9991@gmail.com</a> y lo atenderé de inmediato.',
        'Las fuentes tipográficas, archivos de trabajo (PSD, AEP) y recursos originales de las marcas no se distribuyen en este repositorio.'
      ],
      foot: 'Sergio Coll Ramírez · Diseñador gráfico y motion designer · Bogotá',
      footBack: 'Volver al portafolio', rotate: 'Gira el teléfono para verlo más grande', notFound: 'Pieza no encontrada.'
    },
    en: {
      docTitle: 'Interactive & CTV formats | Sergio Coll Ramírez',
      back: 'Portfolio', eyebrow: 'Onboarding · ShowHeroes Group · December 2026',
      h1: 'Interactive & <em>CTV</em> formats',
      lead: 'Four open-brief exercises created during my onboarding as a designer at ShowHeroes Group. Concept, art direction, design, animation and HTML5 build are mine; brands, logos, photos and videos belong to their owners. Every piece works here: it plays, it scratches and its CTA opens the real destination.',
      f1: '<b>4</b> pieces', f2: '<b>2</b> formats', f3: 'CTV L-shape and rich media scratch', f4: 'After Effects · Photoshop · Google Web Designer',
      g1k: 'Format 01', g1: 'CTV · L-shape', g1p: 'A hero video inside a branded frame for connected TV, with a clickable CTA. Two versions for the same band with opposite visual languages.',
      g2k: 'Format 02', g2: 'Rich media · Scratch', g2p: 'Screens the user scratches to reveal the message. The interaction is the core of the concept.',
      load: 'Play piece', loadS: 'Try the piece',
      replay: 'Replay', sound: 'Sound', full: 'Full screen', open: 'Full view', openLong: 'Open in full view',
      sFmt: 'Format', sSize: 'Size', sTime: 'Duration', sTimeS: 'Interaction', sTools: 'Tools', sCta: 'CTA',
      noteV: 'Turn the audio on with the Sound button. The CTA in the lower right corner is clickable.',
      noteS: 'On mobile, scratch with your finger; on desktop, with the mouse. After the reveal, the CTA is clickable.',
      toast: 'Your browser blocked the new window.', toastLink: 'Open destination',
      legalK: 'Credits & legal notice', legalH: 'Authorship, trademarks and use',
      l1h: 'Authorship and context',
      l1p: [
        'Concept, art direction, design, animation and HTML5 build: Sergio Coll Ramírez.',
        'Open-brief training exercises created in December 2026 during onboarding at ShowHeroes Group. They are not campaigns commissioned, approved or run by the brands shown.',
        'ShowHeroes is a trademark of ShowHeroes Group. This is a personal page, not an official ShowHeroes site; the pieces are shown outside its platform.'
      ],
      l2h: 'Third-party trademarks and assets',
      l2p: [
        'Cuarteto de Nos, Poker, Bavaria, TaDa, Tesla and Model Y are trademarks of their respective owners. Logos, album covers, product photos, videos and music belong to their owners.',
        'They are used for illustrative, educational and portfolio purposes only, on a non-commercial basis and without affiliation, sponsorship or endorsement by any of the brands.',
        'Audiovisual excerpts come from official material published by Cuarteto de Nos.'
      ],
      l3h: 'Advertising content',
      l3list: [
        'The pieces contain no real offers, prices or promotions. All copy is conceptual.',
        'Poker piece: excessive alcohol consumption is harmful to health. Sale of alcoholic beverages to minors is prohibited (Colombian Law 30 of 1986). Intended for audiences over 18.',
        'CTAs link to each brand’s official channels only to demonstrate the click; there is no tracking or measurement.'
      ],
      l4h: 'Takedown requests',
      l4p: [
        'If you own any of the elements shown and want it removed or changed, email me at <a href="mailto:sergiocr9991@gmail.com">sergiocr9991@gmail.com</a> and I will handle it right away.',
        'Fonts, working files (PSD, AEP) and the brands’ original assets are not distributed in this repository.'
      ],
      foot: 'Sergio Coll Ramírez · Graphic designer and motion designer · Bogotá',
      footBack: 'Back to portfolio', rotate: 'Turn your phone for a larger view', notFound: 'Piece not found.'
    }
  };

  var ICON = {
    play: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>',
    replay: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4"/><path d="M2.5 2.5v3h3"/></svg>',
    sound: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6h2.5l3.5-3v10L5 10H2.5z"/><path class="w" d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4"/></svg>',
    full: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',
    open: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 2.5h4.5V7M13.5 2.5 7.5 8.5M11.5 9.5v4h-9v-9h4"/></svg>'
  };

  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') === 'en' ? 'en' : 'es';
  var t = T[lang];
  var isViewer = document.body.classList.contains('viewer');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function q(sel, root) { return (root || document).querySelector(sel); }
  function withLang(url) { return lang === 'en' ? url + (url.indexOf('?') > -1 ? '&' : '?') + 'lang=en' : url; }

  /* ---------- shared chrome ---------- */
  document.documentElement.lang = lang;
  document.title = t.docTitle;
  document.querySelectorAll('[data-back]').forEach(function (a) { a.href = withLang(isViewer ? './' : '../'); });
  q('[data-back] .lbl').textContent = t.back;
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    b.addEventListener('click', function () {
      var p = new URLSearchParams(location.search);
      if (b.dataset.lang === 'en') p.set('lang', 'en'); else p.delete('lang');
      var qs = p.toString();
      location.href = location.pathname + (qs ? '?' + qs : '') + location.hash;
    });
  });

  /* ---------- piece markup ---------- */
  function stageHTML(p) {
    var d = p[lang];
    return '<div class="stage" data-id="' + p.id + '">' +
      '<img class="poster" src="' + p.poster + '" alt="' + esc(d.title) + '" loading="lazy" width="1280" height="720">' +
      (d.hint ? '<span class="hint">' + esc(d.hint) + '</span>' : '') +
      '<button class="load" type="button" aria-label="' + esc((p.kind === 'video' ? t.load : t.loadS) + ': ' + d.title) + '"><span>' + ICON.play + esc(p.kind === 'video' ? t.load : t.loadS) + '</span></button>' +
      '</div>';
  }
  function controlsHTML(p, viewer) {
    var h = '<button class="ctl" type="button" data-act="replay">' + ICON.replay + '<span>' + t.replay + '</span></button>';
    if (p.kind === 'video') h += '<button class="ctl" type="button" data-act="sound" aria-pressed="false">' + ICON.sound + '<span>' + t.sound + '</span></button>';
    h += '<button class="ctl" type="button" data-act="full">' + ICON.full + '<span>' + t.full + '</span></button>';
    if (!viewer) h += '<a class="ctl" data-act="open" href="' + withLang('ver.html?p=' + p.id) + '">' + ICON.open + '<span class="lbl-long">' + t.openLong + '</span><span class="lbl-short" hidden>' + t.open + '</span></a>';
    return '<div class="controls" data-for="' + p.id + '">' + h + '</div>';
  }
  function pieceHTML(p, i) {
    var d = p[lang];
    var host = p.exit.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    return '<article class="piece" id="' + p.id + '" aria-labelledby="t-' + p.id + '">' +
      '<div class="stage-col">' + stageHTML(p) + controlsHTML(p, false) + '</div>' +
      '<div class="info">' +
        '<span class="fmt">' + String(i + 1).padStart(2, '0') + ' · ' + esc(d.fmt) + '</span>' +
        '<h3 id="t-' + p.id + '">' + esc(d.title) + '</h3>' +
        '<p>' + esc(d.desc) + '</p>' +
        '<ul class="spec">' +
          '<li><span>' + t.sSize + '</span><span>' + esc(d.size) + '</span></li>' +
          '<li><span>' + (p.kind === 'video' ? t.sTime : t.sTimeS) + '</span><span>' + esc(d.time) + '</span></li>' +
          '<li><span>' + t.sTools + '</span><span>' + esc(d.tools) + '</span></li>' +
          '<li><span>' + t.sCta + '</span><span>' + esc(d.cta) + '<br><a href="' + p.exit + '" target="_blank" rel="noopener noreferrer">' + esc(host) + '</a></span></li>' +
        '</ul>' +
        '<p class="note">' + (p.kind === 'video' ? t.noteV : t.noteS) + '</p>' +
      '</div></article>';
  }

  /* ---------- player bridge ---------- */
  var players = {};
  var toastTimer;

  function toast(url) {
    var el = q('.toast');
    el.innerHTML = '<span>' + esc(t.toast) + '</span><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(t.toastLink) + '</a>';
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 6000);
  }

  function Player(p, stage, controls) {
    this.p = p; this.stage = stage; this.controls = controls;
    this.iframe = null; this.visible = false; this.muted = true; this.lastExit = 0; this.width = 0;
    var self = this;
    stage.querySelector('.load').addEventListener('click', function () { self.load(true); });
    controls.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.dataset.act;
      if (act === 'replay') self.replay();
      if (act === 'sound') self.toggleSound(b);
      if (act === 'full') self.fullscreen();
    });
    players[p.id] = this;
  }
  Player.prototype.load = function (userStart) {
    if (this.iframe) return;
    var f = document.createElement('iframe');
    f.src = this.p.src;
    f.title = this.p[lang].title;
    f.setAttribute('allow', 'autoplay; fullscreen');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('loading', 'eager');
    f.setAttribute('scrolling', 'no');
    this.stage.insertBefore(f, this.stage.firstChild);
    this.iframe = f; this.width = this.stage.clientWidth;
    if (userStart) this.visible = true;
  };
  Player.prototype.send = function (msg) {
    if (this.iframe && this.iframe.contentWindow) this.iframe.contentWindow.postMessage(JSON.stringify(msg), '*');
  };
  Player.prototype.video = function () {
    try { return this.iframe.contentDocument.querySelector('gwd-video video'); } catch (e) { return null; }
  };
  Player.prototype.onMessage = function (msg) {
    if (msg.intent === 'gwdLoaded') {
      this.stage.classList.add('ready');
      if (this.p.kind === 'video') {
        if (this.visible) this.play();
      }
    }
    if (msg.intent === 'clickThrough') this.exit();
  };
  Player.prototype.play = function () {
    var v = this.video();
    if (v) { v.muted = this.muted; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    else this.send({ intent: 'play' });
  };
  Player.prototype.pause = function () {
    var v = this.video(); if (v) v.pause(); else this.send({ intent: 'pause' });
  };
  Player.prototype.replay = function () {
    if (!this.iframe) { this.load(true); return; }
    if (this.p.kind === 'video') {
      var v = this.video();
      if (v) { v.currentTime = 0; this.play(); } else this.send({ intent: 'restart' });
    } else {
      this.reload();
    }
  };
  Player.prototype.reload = function () {
    if (!this.iframe) return;
    this.stage.classList.remove('ready');
    this.iframe.remove(); this.iframe = null;
    this.load(true);
  };
  Player.prototype.toggleSound = function (btn) {
    if (!this.iframe) this.load(true);
    this.muted = !this.muted;
    btn.setAttribute('aria-pressed', String(!this.muted));
    var v = this.video();
    if (v) { v.muted = this.muted; if (!this.muted && v.paused) this.play(); }
    else this.send({ intent: 'volumechange', value: this.muted ? 0 : 1 });
  };
  Player.prototype.fullscreen = function () {
    var el = this.stage;
    if (!this.iframe) this.load(true);
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
      var r = req.call(el); if (r && r.catch) r.catch(function () {});
    } else if (!isViewer) {
      location.href = withLang('ver.html?p=' + this.p.id);
    }
  };
  Player.prototype.exit = function () {
    var now = Date.now();
    if (now - this.lastExit < 1200) return; // the L-shape tap area fires two click events
    this.lastExit = now;
    var w = window.open(this.p.exit, '_blank', 'noopener');
    if (!w) toast(this.p.exit);
  };
  Player.prototype.resized = function () {
    if (!this.iframe || this.p.kind !== 'scratch') return;
    var w = this.stage.clientWidth;
    if (Math.abs(w - this.width) / (this.width || 1) > 0.08) this.reload();
  };

  window.addEventListener('message', function (e) {
    var msg; try { msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!msg || !msg.intent) return;
    for (var id in players) {
      var pl = players[id];
      if (pl.iframe && pl.iframe.contentWindow === e.source) { pl.onMessage(msg); break; }
    }
  });

  var rT;
  window.addEventListener('resize', function () {
    clearTimeout(rT);
    rT = setTimeout(function () { for (var id in players) players[id].resized(); }, 450);
  });
  document.addEventListener('fullscreenchange', function () {
    setTimeout(function () { for (var id in players) players[id].resized(); }, 300);
  });

  function observe() {
    if (!('IntersectionObserver' in window)) {
      for (var id in players) { players[id].visible = true; players[id].load(false); }
      return;
    }
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) players[en.target.dataset.id].load(false); });
    }, { rootMargin: '300px 0px' });
    var vis = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var pl = players[en.target.dataset.id];
        pl.visible = en.intersectionRatio >= 0.5;
        if (pl.p.kind !== 'video' || !pl.stage.classList.contains('ready')) return;
        if (pl.visible) pl.play(); else pl.pause();
      });
    }, { threshold: [0, 0.5, 1] });
    for (var id2 in players) { near.observe(players[id2].stage); vis.observe(players[id2].stage); }
  }

  /* ---------- render ---------- */
  if (isViewer) {
    var p = PIECES.filter(function (x) { return x.id === params.get('p'); })[0];
    var main = q('main');
    if (!p) { main.innerHTML = '<p>' + t.notFound + ' <a href="' + withLang('./') + '">' + t.footBack + '</a></p>'; return; }
    document.title = p[lang].title + ' | Sergio Coll Ramírez';
    q('.v-title').textContent = p[lang].title;
    document.querySelectorAll('[data-back]').forEach(function (a) { a.href = withLang('./') + '#' + p.id; });
    q('[data-back] .lbl').textContent = lang === 'en' ? 'All formats' : 'Todos los formatos';
    main.innerHTML = stageHTML(p);
    q('.v-foot').innerHTML = controlsHTML(p, true).replace('<div class="controls"', '<div class="controls" style="margin:0;justify-content:center"');
    q('.rotate').textContent = t.rotate;
    var pl = new Player(p, q('.stage', main), q('.controls'));
    pl.visible = true; pl.load(false);
  } else {
    q('[data-eyebrow]').textContent = t.eyebrow;
    q('[data-h1]').innerHTML = t.h1;
    q('[data-lead]').textContent = t.lead;
    q('[data-facts]').innerHTML = [t.f1, t.f2, t.f3, t.f4].map(function (x) { return '<li>' + x + '</li>'; }).join('');
    var groups = { ctv: [t.g1k, t.g1, t.g1p], scratch: [t.g2k, t.g2, t.g2p] };
    var html = '';
    ['ctv', 'scratch'].forEach(function (g) {
      html += '<section class="group" aria-labelledby="g-' + g + '"><div class="wrap"><div class="group-head"><div><span class="mono">' + groups[g][0] + '</span><h2 id="g-' + g + '">' + groups[g][1] + '</h2></div><p>' + groups[g][2] + '</p></div>';
      PIECES.forEach(function (p, i) { if (p.group === g) html += pieceHTML(p, i); });
      html += '</div></section>';
    });
    q('[data-pieces]').innerHTML = html;
    var L = q('[data-legal]');
    L.innerHTML = '<div class="wrap"><span class="mono">' + t.legalK + '</span><h2>' + t.legalH + '</h2><div class="legal-grid">' +
      '<div class="legal-card"><h3>' + t.l1h + '</h3>' + t.l1p.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>' +
      '<div class="legal-card"><h3>' + t.l2h + '</h3>' + t.l2p.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>' +
      '<div class="legal-card"><h3>' + t.l3h + '</h3><ul>' + t.l3list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="legal-card"><h3>' + t.l4h + '</h3>' + t.l4p.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>' +
      '</div></div>';
    q('[data-foot]').textContent = t.foot;
    q('[data-foot-back]').textContent = t.footBack;
    q('[data-foot-back]').href = withLang('../');
    PIECES.forEach(function (p) {
      new Player(p, q('.stage[data-id="' + p.id + '"]'), q('.controls[data-for="' + p.id + '"]'));
    });
    observe();
    if (location.hash) { var target = q(location.hash); if (target) setTimeout(function () { target.scrollIntoView(); }, 50); }
  }
})();
