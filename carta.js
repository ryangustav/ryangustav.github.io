// =============================================
// A CARTA — declaração + carrossel de momentos
// A abertura em tela cheia aparece até o fim do dia 12/01/2027.
// Depois disso, a carta e o carrossel continuam para sempre na seção #carta.
// =============================================

const LETTER_OVERLAY_UNTIL = new Date('2027-01-13T00:00:00'); // aparece até 12/01 23:59
const REUNION_DATE = new Date('2026-12-24T00:00:00');

const letterSlides = [
  { type: 'image', src: 'assets/couple-photo.jpg',
    alt: 'Nós dois sorrindo, você de suéter preto de coraçõezinhos e eu atrás de você',
    caption: 'Eu nunca quis estar na sua frente. Quero estar do seu lado, torcendo por cada sorriso seu.' },
  { type: 'image', src: 'assets/primeira-foto.jpg',
    alt: 'Selfie nossa no mesmo dia, com um coração desenhado',
    caption: 'A gente nem imaginava o tamanho do que estava começando ali.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.45 (2).jpeg',
    alt: 'Você encostada no meu rosto fazendo biquinho, com uma carinha sorrindo desenhada',
    caption: 'Com você eu baixo a guarda. Não existe marra que resista a você.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.46.jpeg',
    alt: 'Foto tremida, nós dois rosto com rosto, você mordendo o meu dedo',
    caption: 'São os momentos mais bobos com você que eu mais sinto falta.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.45 (1).jpeg',
    alt: 'Nós dois deitados no sofá, rosto colado, rindo, com um coração desenhado entre nós',
    caption: 'Com você eu rio de verdade, daquele jeito que não precisa de motivo.' },
  { type: 'image', src: 'assets/beijo-na-bochecha.jpg',
    alt: 'Eu dando um beijo na sua bochecha enquanto você olha pra câmera',
    caption: 'Cuidar de você nunca devia ter virado esforço. É o que eu mais quero fazer.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.45.jpeg',
    alt: 'Foto de cima, minha cabeça encostada no seu ombro',
    caption: 'Do seu lado o mundo desacelera. É em você que eu descanso.' },
  { type: 'video', src: 'assets/WhatsApp Video 2026-12-15 at 22.11.44.mp4',
    alt: 'Vídeo curto: eu deitado no seu colo, você de vestido vinho',
    caption: 'Paz, pra mim, sempre teve o seu cheiro.' },
  { type: 'video', src: 'assets/WhatsApp Video 2026-12-15 at 22.11.45.mp4',
    alt: 'Vídeo curto: você de vestido vinho no sofá, olhando pra câmera',
    caption: 'O jeito que você me olha é a coisa que eu mais quero voltar a merecer.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.44 (2).jpeg',
    alt: 'Nós deitados juntos, você de olhos fechados fazendo biquinho e eu encostado na sua cabeça',
    caption: 'Saudade de dormir e acordar sabendo que você tá ali.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.43.jpeg',
    alt: 'Selfie nossa, eu de camisa vermelha, sua mão no meu peito com o anel no dedo',
    caption: 'Uma promessa não é só pra ser dita. Eu escolho cumprir a nossa todos os dias.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.44 (1).jpeg',
    alt: 'Foto tremida de nós dois abraçados, rindo',
    caption: 'Foi real. E o que a gente construir daqui pra frente também pode ser.' },
  { type: 'image', src: 'assets/WhatsApp Image 2026-12-15 at 22.11.44.jpeg',
    alt: 'Nós dois nos beijando à beira do rio, debaixo de uma árvore, num dia de sol',
    caption: 'Ainda tem um mundo inteiro pra gente viver junto.' },
];

const letterParagraphs = [
  `Meu amor,`,
  `Eu não sou bom com palavras, você sabe disso melhor do que ninguém. Mas tem coisa que não dá pra deixar só numa ligação ou numa mensagem que vai subindo e se perdendo na conversa. Então fiz este cantinho, pra ficar aqui, parado, esperando você sempre que quiser voltar.`,
  `Antes de tudo eu preciso te dizer uma coisa sem rodeio: você tinha razão. Eu mudei, e não foi pra melhor. Deixei o ego falar mais alto, fui me acostumando com você do meu lado como se isso estivesse garantido, e fui te deixando de escanteio. Você tentou me mostrar isso, e não foi uma vez, foram várias. Eu não quis ouvir. E o pior: eu esqueci de fazer a coisa mais básica, que era fazer você se sentir amada.`,
  `Eu sei que isso te machucou de um jeito que um pedido de desculpas não apaga. Você se sentiu sozinha estando comigo, e isso é a última coisa que eu queria pra você. Não vou inventar desculpa, porque não tem. Tem só o que eu fiz e o que eu escolho fazer daqui pra frente.`,
  `E eu sei exatamente qual foi a noite. Aquela briga em que, em vez de fazer o que eu sempre fiz (te ligar e ficar até você se acalmar), eu fui dormir. E te deixei chorando sozinha a madrugada inteira. Eu sei que foi ali que alguma coisa em você desistiu de mim, mesmo que o fim só tenha vindo semanas depois. Naquela noite você aprendeu que não podia contar comigo. Se eu pudesse voltar em uma única noite da minha vida, seria aquela. Eu teria ligado.`,
  `Por isso eu entendo que seja difícil acreditar na minha mudança agora. Pra você, ela chegou depois que você já tinha ido embora por dentro, e faz todo sentido se perguntar se eu só mudei porque te perdi. Eu não vou tentar te convencer do contrário com palavras. Só o tempo e o que eu fizer vão poder te mostrar.`,
  `E quando a sua cabeça voltar pra aquela madrugada, de novo e de novo, você não precisa esconder isso de mim nem fingir que já passou. Pode me falar, quantas vezes precisar. Dessa vez eu fico acordado.`,
  `Eu também sei que, por enquanto, tem uma voz dentro de você repetindo “termina, termina”. Eu não vou brigar com ela. Ela nasceu de tudo aquilo que eu deixei de fazer, e ela tem os motivos dela. Não te peço pra calar essa voz, nem pra confiar em mim de novo amanhã. Confiança não se pede: se reconstrói, devagar, um dia de cada vez. E é isso que eu tô fazendo.`,
  `As ligações, as mensagens, o “bom dia” que chega cedo, a pergunta de como foi o seu dia: nada disso é pra cumprir tabela. É o que eu deveria ter feito sempre. Quero que vire o normal da gente, não um esforço de temporada.`,
  `E nos dias em que você acordar pensando em nós, quero que você saiba que do lado de cá tem alguém que pensa em você todos os dias. Sem cobrança, sem pressa. Só presente.`,
  `São mais de dois mil quilômetros entre Boquim e Nova Europa. Mas eu entendi uma coisa nesses meses: a distância nunca foi o nosso problema. O problema foi eu ter ficado longe de você mesmo quando estava perto. Esse tipo de distância eu não deixo voltar.`,
  `No dia 24 eu atravesso esse mapa pra te ver. Não vou com discurso pronto. Vou pra te abraçar, pra olhar no seu olho e, principalmente, pra te ouvir. Quero ouvir tudo o que doeu, até o que for difícil de escutar. Você merece ser ouvida por mim do jeito que não foi antes.`,
  `Olha essas fotos com calma. Cada uma é um pedaço de uma coisa que foi real, que é real. O seu sorriso nelas não é pose, e o meu também não. Mas você não precisa voltar a ser quem era antes. Depois de tudo, é normal que algo tenha mudado em você também. Eu quero conhecer e amar quem você é agora, no seu tempo.`,
  `Eu não te prometo perfeição, porque eu ia errar de novo em alguma coisa e você ia saber que era mentira. Eu te prometo atenção. Te prometo cuidado. Te prometo que você nunca mais vai precisar me pedir várias vezes pra ser vista.`,
  `Eu te amo, minha pandinha. Não daquele jeito distraído de antes, mas do jeito que presta atenção.`,
];

// Bilhete: aparece no topo da abertura e fica para sempre na seção #bilhete
const noteDate = '18 · 12 · 2026';
const noteParagraphs = [
  `Oi, minha pandinha,`,
  `Passei aqui só pra deixar um beijo escondido no meio das estrelas. Achou? Então já é seu.`,
  `Eu tava pensando em você. Grande novidade, né? Eu olho pro vento e lembro de você. Paro pra pensar em nada e lembro de você também.`,
  `Lembro de todas as suas risadas, de todos os nossos momentos, de cada abraço, de cada vez que ficamos juntos. E do seu biquinho também, claro.`,
  `Então vai preparando esse abraço, porque eu vou chegar cobrando. Com juros. E os juros são em beijo.`,
  `Quando bater saudade, cansaço ou só vontade de sorrir, volta aqui. Esse cantinho é seu, e o dono dele também.`,
  `Bom trabalho minha princesinha, eu estarei aqui sempre por você.`,
];

// ---------- Montagem ----------

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function renderLetter(container) {
  container.innerHTML =
    letterParagraphs.map((p, i) => `<p${i === 0 ? ' class="letter-greeting"' : ''}>${p}</p>`).join('') +
    `<p class="signature">Com todo o meu amor, e agora com toda a minha atenção,<br>Ryan</p>`;
}

function renderNote(container) {
  const last = noteParagraphs.length - 1;
  container.innerHTML =
    `<p class="note-date">${noteDate}</p>` +
    noteParagraphs.map((p, i) => {
      const cls = i === 0 ? ' class="letter-greeting"' : i === last ? ' class="note-closing"' : '';
      return `<p${cls}>${p}</p>`;
    }).join('') +
    `<p class="signature">Eu te amo,<br>Ryan</p>`;
}

class MomentsCarousel {
  constructor(root, slides, { label }) {
    this.root = root;
    this.slides = slides;
    this.index = 0;
    this.timer = null;
    this.delay = 6000;
    this.userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.hoverPaused = false;
    this.build(label);
    this.go(0, false);
    this.updatePlayButton();
    this.schedule();
  }

  build(label) {
    const uid = 'c' + Math.random().toString(36).slice(2, 8);
    this.root.classList.add('carousel');
    this.root.setAttribute('role', 'region');
    this.root.setAttribute('aria-roledescription', 'carrossel');
    this.root.setAttribute('aria-label', label);

    const slidesHtml = this.slides.map((s, i) => {
      const src = encodeURI(s.src);
      const media = s.type === 'video'
        ? `<video class="slide-media" src="${src}" muted loop playsinline preload="metadata" aria-label="${escapeAttr(s.alt)}"></video>`
        : `<img class="slide-media" src="${src}" alt="${escapeAttr(s.alt)}" ${i < 2 ? '' : 'loading="lazy"'} decoding="async">`;
      const bg = s.type === 'video' ? '' : `<div class="slide-bg" style="background-image:url('${src}')" aria-hidden="true"></div>`;
      return `
        <div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${this.slides.length}" id="${uid}-s${i}">
          <div class="slide-frame">${bg}${media}</div>
          <p class="slide-caption">${s.caption}</p>
        </div>`;
    }).join('');

    const dotsHtml = this.slides.map((_, i) =>
      `<button class="carousel-dot" type="button" aria-label="Ir para o momento ${i + 1}" aria-controls="${uid}-s${i}"></button>`
    ).join('');

    this.root.innerHTML = `
      <div class="carousel-viewport">
        <div class="carousel-track" aria-live="off">${slidesHtml}</div>
        <button class="carousel-arrow prev" type="button" aria-label="Momento anterior">‹</button>
        <button class="carousel-arrow next" type="button" aria-label="Próximo momento">›</button>
      </div>
      <div class="carousel-controls">
        <button class="carousel-play" type="button"></button>
        <div class="carousel-dots">${dotsHtml}</div>
        <span class="carousel-count" aria-hidden="true"></span>
      </div>`;

    this.track = this.root.querySelector('.carousel-track');
    this.slideEls = [...this.root.querySelectorAll('.slide')];
    this.dots = [...this.root.querySelectorAll('.carousel-dot')];
    this.count = this.root.querySelector('.carousel-count');
    this.playBtn = this.root.querySelector('.carousel-play');

    this.root.querySelector('.prev').addEventListener('click', () => this.go(this.index - 1));
    this.root.querySelector('.next').addEventListener('click', () => this.go(this.index + 1));
    this.dots.forEach((d, i) => d.addEventListener('click', () => this.go(i)));
    this.playBtn.addEventListener('click', () => {
      this.userPaused = !this.userPaused;
      this.updatePlayButton();
      this.schedule();
    });

    this.root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.index + 1); }
    });

    // Pausa enquanto o mouse ou o foco estão no carrossel
    const pause = () => { this.hoverPaused = true; this.schedule(); };
    const resume = () => { this.hoverPaused = false; this.schedule(); };
    this.root.addEventListener('mouseenter', pause);
    this.root.addEventListener('mouseleave', resume);
    this.root.addEventListener('focusin', pause);
    this.root.addEventListener('focusout', e => { if (!this.root.contains(e.relatedTarget)) resume(); });

    // Arrastar no celular
    let startX = null, startY = null;
    this.track.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    }, { passive: true });
    this.track.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) this.go(this.index + (dx < 0 ? 1 : -1));
      startX = null;
    });

    // Não roda escondido (aba em segundo plano ou fora da tela)
    this.visible = true;
    new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.syncVideos();
      this.schedule();
    }, { threshold: 0.25 }).observe(this.root);
    document.addEventListener('visibilitychange', () => this.schedule());
  }

  go(i, announce = true) {
    const n = this.slides.length;
    this.index = (i + n) % n;
    this.track.style.transform = `translateX(-${this.index * 100}%)`;
    this.slideEls.forEach((el, k) => {
      const active = k === this.index;
      el.classList.toggle('active', active);
      el.setAttribute('aria-hidden', active ? 'false' : 'true');
      el.inert = !active;
    });
    this.dots.forEach((d, k) => d.setAttribute('aria-current', k === this.index ? 'true' : 'false'));
    this.count.textContent = `${this.index + 1} / ${n}`;
    // Anuncia a troca só quando foi a pessoa que trocou (não no automático)
    this.track.setAttribute('aria-live', announce && this.isPaused() ? 'polite' : 'off');
    this.syncVideos();
    this.schedule();
  }

  syncVideos() {
    this.slideEls.forEach((el, k) => {
      const v = el.querySelector('video');
      if (!v) return;
      if (k === this.index && this.visible) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }

  isPaused() {
    return this.userPaused || this.hoverPaused;
  }

  updatePlayButton() {
    this.playBtn.textContent = this.userPaused ? '▶' : '❚❚';
    this.playBtn.setAttribute('aria-label', this.userPaused ? 'Passar as fotos automaticamente' : 'Pausar a passagem automática');
  }

  schedule() {
    clearTimeout(this.timer);
    if (this.isPaused() || !this.visible || document.hidden) return;
    this.timer = setTimeout(() => this.go(this.index + 1, false), this.delay);
  }
}

// ---------- Contagem para o reencontro ----------

function reunionText(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((REUNION_DATE - today) / 86400000);
  if (days > 1) return `faltam ${days} dias pro nosso abraço`;
  if (days === 1) return 'amanhã eu tô indo te ver';
  if (days === 0) return 'hoje eu atravesso o mapa até você';
  return 'para você, de novo';
}

// ---------- Abertura em tela cheia ----------

function closeLetterOverlay() {
  const overlay = document.getElementById('letterOverlay');
  if (!overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  if (window.__letterReturnFocus) window.__letterReturnFocus.focus();
}

function openLetterOverlay() {
  const overlay = document.getElementById('letterOverlay');
  window.__letterReturnFocus = document.activeElement;
  overlay.classList.add('open');
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  if (typeof fireBurst === 'function') fireBurst(document.getElementById('letterBurst'), 60);
  document.getElementById('closeLetterOverlay').focus({ preventScroll: true });
}

// ---------- Inicialização ----------

(function initLetter() {
  const eyebrow = reunionText();
  document.getElementById('letterOverlayEyebrow').textContent = eyebrow;

  // Seções permanentes
  renderNote(document.getElementById('noteText'));
  renderLetter(document.getElementById('letterText'));
  new MomentsCarousel(document.getElementById('momentsCarousel'), letterSlides, { label: 'Nossos momentos' });

  // Abertura em tela cheia (só até 12/01)
  const overlay = document.getElementById('letterOverlay');
  if (new Date() < LETTER_OVERLAY_UNTIL) {
    if (typeof buildStars === 'function') buildStars(document.getElementById('letterStars'), 80);
    renderNote(document.getElementById('overlayNote'));
    renderLetter(document.getElementById('letterOverlayText'));
    new MomentsCarousel(document.getElementById('overlayCarousel'), letterSlides, { label: 'Nossos momentos' });
    document.getElementById('closeLetterOverlay').addEventListener('click', closeLetterOverlay);
    document.getElementById('enterFromLetter').addEventListener('click', closeLetterOverlay);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLetterOverlay(); });
    // Não abre por cima da carta de aniversário anual, se ela estiver aberta
    if (!document.getElementById('yearOverlay').classList.contains('open')) openLetterOverlay();
  } else {
    overlay.remove();
  }
})();

window.testLetterOverlay = openLetterOverlay;
