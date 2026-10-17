
const startDate = new Date('2025-10-17T12:27:15');

const moments = [
  { emoji: '💕', image: 'assets/first-photo.jpg', title: 'Nossa Primeira Foto', description: 'Onde tudo começou, entre risos e conversas sobre código e vida.' }
];

const monthMessages = {
  1:  (totalMonths) => `Um novo ciclo começa! Já são ${totalMonths} meses de pura magia ao seu lado — e a sensação é de que nos pertencemos desde sempre, eu te amo minha princesa!`,
  2:  (totalMonths) => `${totalMonths} meses juntos e eu continuo com frio na barriga! Cada conversa com você ainda é o grande ápice do meu dia, eu te amo minha pandinha!`,
  3:  (totalMonths) => `Três vezes viva para nós! Já são ${totalMonths} meses colecionando os meus sorrisos favoritos no mundo: os que você me tira, eu te amo minha pandinha!`,
  4:  (totalMonths) => `${totalMonths} meses celebrando essa história incrível! Te escolher todos os dias continua sendo a decisão mais fácil, linda e certeira da minha vida eu te amo meu amor!`,
  5:  (totalMonths) => `${totalMonths} meses transformando o ordinário em festa! Obrigado por deixar a vida tão leve, colorida e extraordinária!`,
  6:  (totalMonths) => `${totalMonths} meses radiantes! Metade de mais um ano completado, amor transbordando e o dobro de felicidade, saiba que eu te amo cada dia mais minha pandinha!`,
  7:  (totalMonths) => `${totalMonths} meses! Meu coração ainda dá um salto de alegria e meu rosto abre um sorriso bobo só de pensar em você!`,
  8:  (totalMonths) => `${totalMonths} meses de uma história que é escrita cada dia. Cada segundo do seu lado só reforça como vale a pena te amar diariamente!`,
  9:  (totalMonths) => `${totalMonths} meses incrível ao seu lado! Você se tornou a minha paz, a minha melhor companhia e o meu lugar favorito no mundo eu te amo minha princesa!`,
  10: (totalMonths) => `${totalMonths} meses inesquecíveis e o que sinto por você não para de crescer, se multiplicar e me causar um amor intenso, eu te amo minha pandinha!`,
  11: (totalMonths) => `${totalMonths} meses de pura cumplicidade! Quase mais uma volta inteira ao sol juntos, e eu não vejo a hora de te abraçar, beijar e te fazer a mulher mais feliz do mundo!`,
};

const yearLetters = {
  1: [
    "Minha querida, um ano se passou. Um ano desde o dia em que decidi que queria ter você por perto em cada amanhecer — e cada um desses dias só fez confirmar que essa foi a escolha mais bonita da minha vida.",
    "Apesar de algumas brigas e desentendimentos, passamos por tudo isso juntos. Nos entendemos e mudamos um pelo outro. Os altos e baixos só fortaleceram nosso relacionamento, e aprendemos a cada dia mais a nos amar. Jamais a Eduarda e o Ryan de um ano atrás saberiam que hoje estariam noivos.",
    `<div class="quote-block">"Tenho poucas certezas na vida, mas você é uma delas
Sei algumas palavras bonitas, tu resume todas elas\n
Meu coração frio\n
Você veio, Sol de janeiro\n
Deixo me conduzir pelo rio\n
Pois eu sei que você é o roteiro\n
Tu chegou e me deu a visão, antes tava sem foco\n
Reparou que agora até saio sorrindo nas fotos\n
Efeito seu\n
Um evento raro que apareceu\n
Não procurava amor, mas aconteceu\n
Aceito o seu\n
Me sinto tocando o céu\n<br>- BK</div>`,
    "Te amo. Este é apenas o primeiro capítulo da nossa história juntos."
  ],
  2: [
    "Dois anos de nós. Se o primeiro ano serviu para nos descobrirmos, o segundo veio para provar a força inabalável do que estamos construindo dia após dia.",
    "[Escreva aqui sobre o 2º ano: os hábitos que criaram juntos, a rotina que ganhou cor e como o amor se consolida.]",
    "Te amo ainda mais do que há 730 dias. Que o nosso caminho continue lado a lado."
  ],
  3: [
    "Três anos se passaram e a sensação é de que o tempo voa quando o coração encontra o seu verdadeiro lugar. Estar com você continua sendo o meu momento favorito da vida.",
    "[Escreva aqui sobre o 3º ano: viagens marcantes, superações juntos ou pequenos detalhes da convivência de vocês.]",
    "Meu amor por você só cresce, amadurece e se renova. Que venham os próximos anos."
  ],
  4: [
    "Quatro anos. Olho para trás e vejo uma trajetória linda, cheia de risos, cumplicidade e um apoio mútuo que me faz querer ser melhor a cada dia.",
    "[Escreva aqui sobre o 4º ano: planos que saíram do papel, como vocês se apoiam nos sonhos um do outro.]",
    "Você é a minha melhor certeza. Te amo com toda a minha alma."
  ],
  5: [
    "Meia década de amor. Cinco anos construindo um lar no coração um do outro, transformando dias comuns em memórias inesquecíveis.",
    "[Escreva aqui sobre o marco de 5 anos: a profundidade da conexão de vocês e o orgulho de olhar para a história construída até aqui.]",
    "Cinco anos é só a metade da nossa primeira década. Obrigado por ser minha companheira de vida."
  ],
  6: [
    "Seis anos juntos. Dizem que o tempo desgasta as coisas, mas o nosso amor insiste em provar o contrário: a cada ano ficamos mais fortes, mais unidos e mais apaixonados.",
    "[Escreva aqui sobre o 6º ano: a maturidade do relacionamento, os olhares que dizem tudo sem precisar de palavras.]",
    "Te escolher continua sendo a decisão mais fácil da minha vida. Eu te amo."
  ],
  7: [
    "Sete anos de história. Olhar para você hoje é ter a certeza de que a vida me deu o presente de caminhar ao lado da pessoa mais incrível que já conheci.",
    "[Escreva aqui sobre o 7º ano: momentos de superação, cumplicidade profunda e a beleza de envelhecer um pouco mais juntos.]",
    "Sete anos de pura paixão e companheirismo. Que o destino continue sendo generoso conosco."
  ],
  8: [
    "Oito anos dividindo a vida com você. Já vivemos tanto, aprendemos tanto e, ainda assim, cada novo dia ao seu lado parece ter o mesmo encanto do começo.",
    "[Escreva aqui sobre o 8º ano: a rotina abençoada, a certeza da parceria e as memórias acumuladas.]",
    "Meu coração continua sendo completamente seu. Te amo infinitamente."
  ],
  9: [
    "Nove anos. Estamos a um passo de completar uma década juntos, e a única coisa que sinto ao olhar para nós é um orgulho imenso de tudo o que somos e representamos.",
    "[Escreva aqui sobre o 9º ano: a ansiedade boa pelo futuro, a solidificação de tudo o que sonharam lá no início.]",
    "Quase dez anos e a certeza permanece intacta: você é o grande amor da minha vida."
  ],
  10: [
    "Dez anos. Uma década inteira de história, de risos, de desafios superados e de um amor que se tornou a base de tudo o que eu sou. Dez anos que pareceram um sopro de tão bons.",
    "[Escreva aqui sobre a celebração dos 10 anos: uma reflexão emocionante sobre toda a jornada, desde o primeiro dia até aqui.]",
    "Obrigado por essa década inesquecível. Que venham os próximos dez, vinte, trinta anos ao seu lado. Te amo para sempre."
  ]
};

function buildStars(container, count) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 4) + 's';
    s.style.animationDuration = (3 + Math.random() * 3) + 's';
    frag.appendChild(s);
  }
  container.appendChild(frag);
}

buildStars(document.getElementById('heroStars'), 60);
buildStars(document.getElementById('overlayStars'), 90);


const momentsGrid = document.getElementById('momentsGrid');

moments.forEach((m, i) => {
  const card = document.createElement('div');
  card.className = 'moment-card';
  card.style.setProperty('--tilt', (i % 2 === 0 ? '-1.5deg' : '1.2deg'));
  card.tabIndex = 0;
  card.innerHTML = `
    <div class="moment-image">${m.image ? `<img src="${m.image}" alt="${m.title}">` : m.emoji}</div>
    <div class="moment-caption">
      <h3>${m.title}</h3>
      <p>${m.description}</p>
    </div>`;
  card.addEventListener('click', () => openModal(m));
  card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(m); });
  momentsGrid.appendChild(card);
});


const modal = document.getElementById('photoModal');

function openModal(m) {
  const emojiEl = document.getElementById('modalEmoji');
  const imgEl = document.getElementById('modalImage');

  if (m.image) {
    emojiEl.style.display = 'none';
    imgEl.src = m.image;
    imgEl.alt = m.title;
    imgEl.style.display = 'block';
  } else {
    imgEl.style.display = 'none';
    emojiEl.style.display = 'block';
    emojiEl.textContent = m.emoji;
  }

  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalDescription').textContent = m.description;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModalFn() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('closeModal').addEventListener('click', closeModalFn);
modal.addEventListener('click', e => { if (e.target === modal) closeModalFn(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModalFn();
    closeYearOverlay();
  }
});


const els = {
  years: document.getElementById('years'),
  months: document.getElementById('months'),
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
};

function calendarDiff(start, now) {
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  if (months < 0) { months += 12; years--; }

  const totalMonths = years * 12 + months;
  const monthInCycle = totalMonths % 12; // 1-11 recorrente; 0 quando bate ano exato
  const isSameDay = now.getDate() === start.getDate();
  const isYearDay = isSameDay && now.getMonth() === start.getMonth() && years >= 1;
  const isMonthDay = isSameDay && !isYearDay && totalMonths >= 1;

  return { years, months, days, hours, minutes, seconds, totalMonths, monthInCycle, isYearDay, isMonthDay };
}


const state = {
  activeTheme: null,
  monthShownFor: null,
  yearShownFor: null,
  shootingStarTimer: null,
  confettiTimer: null
};


function updateTimer() {
  const now = new Date();
  const d = calendarDiff(startDate, now);

  setVal(els.years, d.years);
  setVal(els.months, d.months);
  setVal(els.days, d.days);
  setVal(els.hours, d.hours);
  setVal(els.minutes, d.minutes);
  setVal(els.seconds, d.seconds);

  checkAnniversary(d);
}

function setVal(el, val) {
  if (parseInt(el.textContent, 10) !== val) el.textContent = val;
}


function checkAnniversary(d) {
  // Prioridade 1: Aniversário anual
  if (d.isYearDay) {
    if (state.activeTheme !== 'year') {
      activateYearTheme(d.years);
    }
    return;
  }

  // Prioridade 2: Mêsversário
  if (d.isMonthDay) {
    if (state.activeTheme !== 'month') {
      activateMonthTheme(d.monthInCycle, d.totalMonths);
    }
    return;
  }

  // Dia normal
  if (state.activeTheme) {
    deactivateTheme();
  }
}


function getYearLetter(years) {
  return yearLetters[years] || [
    `Minha querida, mais um ano se passou — já são ${years}. Ainda não escrevi a carta desse ano, mas o que sinto por você só cresce.`
  ];
}

function renderYearLetter(years) {
  const container = document.getElementById('yearLetter');
  container.innerHTML = getYearLetter(years).map(p => `<p>${p}</p>`).join('') +
    `<p class="signature">— Ryan</p>`;
}

function activateYearTheme(years) {
  state.activeTheme = 'year';
  document.body.classList.add('year-anniversary');
  document.body.classList.remove('month-anniversary');

  document.getElementById('yearCount').textContent = years;
  renderYearLetter(years);

  const overlay = document.getElementById('yearOverlay');
  overlay.classList.add('open');
  fireBurst(document.getElementById('burstWrap'), 70);

  dropConfetti(120, ['#e7b65f', '#f3d9a0', '#e2919c', '#ffffff']);
  startShootingStars();
  startPeriodicConfetti();

  showYearMessage(`✦ ${years} ${years === 1 ? 'ano' : 'anos'} de constelação — feliz aniversário, meu amor ✦`);
}

function closeYearOverlay() {
  document.getElementById('yearOverlay').classList.remove('open');
}

document.getElementById('closeYearOverlay').addEventListener('click', closeYearOverlay);


function activateMonthTheme(monthInCycle, totalMonths) {
  state.activeTheme = 'month';
  document.body.classList.add('month-anniversary');
  document.body.classList.remove('year-anniversary');

  const banner = document.getElementById('monthBanner');
  const template = monthMessages[monthInCycle];
  const text = template ? template(totalMonths) : `${totalMonths} meses juntos hoje ✦`;
  document.getElementById('monthBannerText').textContent = text;
  banner.classList.add('show');

  dropConfetti(36, ['#e7b65f', '#f3d9a0', '#e2919c']);
}


function deactivateTheme() {
  document.body.classList.remove('year-anniversary', 'month-anniversary');
  document.getElementById('monthBanner').classList.remove('show');
  closeYearOverlay();
  stopShootingStars();
  stopPeriodicConfetti();

  const msg = document.getElementById('anniversary-year-message');
  if (msg) msg.remove();

  state.activeTheme = null;
}


function startShootingStars() {
  stopShootingStars();
  state.shootingStarTimer = setInterval(() => {
    if (!document.body.classList.contains('year-anniversary')) return stopShootingStars();

    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = (20 + Math.random() * 60) + '%';
    star.style.top = (Math.random() * 40) + '%';
    star.style.animation = 'shootAcross 1.4s ease-out forwards';
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1500);
  }, 2600);
}

function stopShootingStars() {
  if (state.shootingStarTimer) {
    clearInterval(state.shootingStarTimer);
    state.shootingStarTimer = null;
  }
}


function startPeriodicConfetti() {
  stopPeriodicConfetti();
  state.confettiTimer = setInterval(() => {
    if (!document.body.classList.contains('year-anniversary')) return stopPeriodicConfetti();
    dropConfetti(18, ['#e7b65f', '#f3d9a0', '#e2919c']);
  }, 7000);
}

function stopPeriodicConfetti() {
  if (state.confettiTimer) {
    clearInterval(state.confettiTimer);
    state.confettiTimer = null;
  }
}


function fireBurst(container, count) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'burst-dot';
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 260;
    const size = 3 + Math.random() * 5;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';
    dot.style.background = ['#e7b65f', '#f3d9a0', '#e2919c', '#ffffff'][Math.floor(Math.random() * 4)];
    dot.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    dot.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    dot.style.animationDelay = (Math.random() * 0.15) + 's';
    container.appendChild(dot);
    setTimeout(() => dot.remove(), 2000);
  }
}

function dropConfetti(count, colors) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = 6 + Math.random() * 6;
      piece.style.left = Math.random() * 100 + '%';
      piece.style.width = size + 'px';
      piece.style.height = size + 'px';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = Math.random() > .5 ? '50%' : '2px';
      piece.style.animationDuration = (2.6 + Math.random() * 1.6) + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4500);
    }, i * 35);
  }
}


function showYearMessage(text) {
  const old = document.getElementById('anniversary-year-message');
  if (old) old.remove();

  const msg = document.createElement('div');
  msg.id = 'anniversary-year-message';
  msg.textContent = text;
  document.body.appendChild(msg);
}


const revealTargets = document.querySelectorAll('section');

revealTargets.forEach(s => {
  s.style.opacity = 0;
  s.style.transform = 'translateY(24px)';
  s.style.transition = 'opacity .7s ease, transform .7s ease';
});

const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(s => io.observe(s));

// =============================================
// FUNÇÕES DE TESTE (console do navegador)
// =============================================
window.testYearAnniversary = function (year = 1) {
  console.log(`Testando tema de aniversário anual (${year} ano(s))...`);
  activateYearTheme(year);
};

window.testMonthAnniversary = function (month = 3, total = 3) {
  console.log(`Testando mêsversário (ciclo ${month}, total ${total})...`);
  activateMonthTheme(month, total);
};

window.testRemoveTheme = function () {
  deactivateTheme();
  console.log('Tema removido.');
};

// =============================================
// INICIALIZAÇÃO
// =============================================
updateTimer();
setInterval(updateTimer, 1000);
