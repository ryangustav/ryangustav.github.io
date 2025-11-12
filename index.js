const startDate = new Date('2025-10-12T19:35:15');
const yearsElement = document.getElementById('years');
const monthsElement = document.getElementById('months');
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');


let lastMonthCount = -1;
let lastYearCount = -1;
let isMonthAnniversary = false;
let isYearAnniversary = false;
let heartInterval = null;

function calculateTimeElapsed() {
    const now = new Date();
    const timeDiff = now - startDate;
    
    const years = Math.floor(timeDiff / (365.25 * 24 * 60 * 60 * 1000));
    

    const totalMonths = Math.floor(timeDiff / (30.44 * 24 * 60 * 60 * 1000));
    

    const monthsInYear = Math.floor((timeDiff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
    const daysInMonth = Math.floor((timeDiff % (30.44 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000));
    const hoursInDay = Math.floor((timeDiff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutesInHour = Math.floor((timeDiff % (60 * 60 * 1000)) / (60 * 1000));
    const secondsInMinute = Math.floor((timeDiff % (60 * 1000)) / 1000);
    
    const startDay = startDate.getDate();
    const currentDay = now.getDate();
    const startMonth = startDate.getMonth();
    const currentMonth = now.getMonth();
    const startYear = startDate.getFullYear();
    const currentYear = now.getFullYear();
    
    const isSameDayMonth = currentDay === startDay && currentMonth === startMonth;
    const hasOneYear = years >= 1;
    const isYearAnniversaryDay = isSameDayMonth && hasOneYear;
    
    const isMonthAnniversaryDay = currentDay === startDay && !isYearAnniversaryDay && totalMonths > 0;
    

    if (isYearAnniversaryDay || isMonthAnniversaryDay) {
        console.log('Aniversário detectado:', {
            isYearAnniversaryDay,
            isMonthAnniversaryDay,
            years,
            totalMonths,
            currentDay,
            startDay,
            currentMonth,
            startMonth
        });
    }
    
    return {
        years,
        months: totalMonths,
        monthsInYear,
        days: daysInMonth,
        hours: hoursInDay,
        minutes: minutesInHour,
        seconds: secondsInMinute,
        totalMonths,
        isMonthAnniversaryDay,
        isYearAnniversaryDay
    };
}

function updateTimer() {
    const timeElapsed = calculateTimeElapsed();
    
    updateElementWithAnimation(yearsElement, timeElapsed.years);
    updateElementWithAnimation(monthsElement, timeElapsed.monthsInYear);
    updateElementWithAnimation(daysElement, timeElapsed.days);
    updateElementWithAnimation(hoursElement, timeElapsed.hours);
    updateElementWithAnimation(minutesElement, timeElapsed.minutes);
    updateElementWithAnimation(secondsElement, timeElapsed.seconds);
    
    // Verificar aniversários
    checkAnniversaries(timeElapsed);
}

function updateElementWithAnimation(element, newValue) {
    const currentValue = parseInt(element.textContent);
    
    if (currentValue !== newValue) {
        element.style.transform = 'scale(1.2)';
        element.style.color = '#ff6b6b';
        element.textContent = newValue;
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = '#fff';
        }, 300);
    }
}

function handleScrollEffects() {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionVisible = sectionTop < windowHeight * 0.8;
        
        if (sectionVisible) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
}

function handleParallax() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
}

function addCardInteractivity() {
    const cards = document.querySelectorAll('.moment-card, .dream-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
        });
    });
}

function animateNumbers() {
    const timerItems = document.querySelectorAll('.timer-item');
    
    timerItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.background = 'rgba(255, 255, 255, 0.1)';
        });
    });
}

function typeWriterEffect() {
    const title = document.querySelector('.hero-title');
    const text = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
        }
    }, 100);
}

function createFloatingParticles() {
    const heroSection = document.querySelector('.hero-section');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        heroSection.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
            50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

function addRevealAnimation() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Verificar aniversários imediatamente ao carregar
    const timeElapsed = calculateTimeElapsed();
    checkAnniversaries(timeElapsed);
    
    updateTimer();
    setInterval(updateTimer, 1000);
    
    window.addEventListener('scroll', function() {
        handleScrollEffects();
        handleParallax();
    });
    
    addCardInteractivity();
    animateNumbers();
    createFloatingParticles();
    addRevealAnimation();
    
    setTimeout(() => {
        handleScrollEffects();
    }, 100);
});

function addHeartbeatEffect() {
    const heart = document.querySelector('.heart-decoration');
    if (heart) {
        setInterval(() => {
            heart.style.transform = 'scale(1.2)';
            setTimeout(() => {
                heart.style.transform = 'scale(1)';
            }, 200);
        }, 2000);
    }
}

window.addEventListener('load', function() {
    addHeartbeatEffect();
});

function addConfettiEffect() {
    const today = new Date();
    const startDateObj = new Date(startDate);
    
    if (today.getDate() === startDateObj.getDate() && 
        today.getMonth() === startDateObj.getMonth()) {
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createConfetti();
            }, i * 100);
        }
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        z-index: 1000;
        animation: confettiFall 3s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

addConfettiEffect();

// Função para verificar e aplicar efeitos de aniversário
function checkAnniversaries(timeElapsed) {
    // Verificar aniversário anual (prioridade) - durante todo o dia
    if (timeElapsed.isYearAnniversaryDay) {
        console.log('Aplicando tema de aniversário anual!', timeElapsed.years, 'anos');
        // Aplicar tema se ainda não foi aplicado ou se mudou o ano
        if (lastYearCount !== timeElapsed.years || !isYearAnniversary) {
            if (lastYearCount !== timeElapsed.years) {
                lastYearCount = timeElapsed.years;
            }
            applyYearAnniversaryTheme();
        }
        // Garantir que o tema anual está ativo durante todo o dia
        if (!document.body.classList.contains('year-anniversary')) {
            console.log('Reaplicando tema anual - classe não encontrada');
            applyYearAnniversaryTheme();
        }
        isYearAnniversary = true;
        isMonthAnniversary = false; // Aniversário anual tem prioridade
        return;
    }
    
    // Verificar aniversário mensal (apenas se não for aniversário anual) - durante todo o dia
    if (timeElapsed.isMonthAnniversaryDay && timeElapsed.totalMonths > 0) {
        // Aplicar tema se ainda não foi aplicado ou se mudou o mês
        if (lastMonthCount !== timeElapsed.totalMonths || !isMonthAnniversary) {
            if (lastMonthCount !== timeElapsed.totalMonths) {
                lastMonthCount = timeElapsed.totalMonths;
            }
            applyMonthAnniversaryTheme(timeElapsed.totalMonths);
        }
        // Garantir que o tema mensal está ativo durante todo o dia
        if (!document.body.classList.contains('month-anniversary')) {
            applyMonthAnniversaryTheme(timeElapsed.totalMonths);
        }
        isMonthAnniversary = true;
        isYearAnniversary = false;
        return;
    }
    
    // Se não for nenhum aniversário, remover temas
    if (isMonthAnniversary || isYearAnniversary) {
        removeAnniversaryTheme();
        isMonthAnniversary = false;
        isYearAnniversary = false;
    }
}

// Aplicar tema de aniversário mensal
function applyMonthAnniversaryTheme(monthCount) {
    document.body.classList.add('month-anniversary');
    document.body.classList.remove('year-anniversary');
    
    // Adicionar mais partículas flutuantes
    createCelebratoryParticles();
    
    // Adicionar confetes
    createMonthConfetti();
    
    // Adicionar mensagem comemorativa
    showAnniversaryMessage(`Mais um mês de amor! ${monthCount} meses juntos! 💕`);
}

// Aplicar tema de aniversário anual
function applyYearAnniversaryTheme() {
    console.log('applyYearAnniversaryTheme chamada');
    
    // Verificar se o tema já está aplicado para evitar reaplicações desnecessárias
    const alreadyApplied = document.body.classList.contains('year-anniversary');
    
    document.body.classList.add('year-anniversary');
    document.body.classList.remove('month-anniversary');
    
    console.log('Classe year-anniversary adicionada:', document.body.classList.contains('year-anniversary'));
    
    // Se já estava aplicado, apenas garantir que os efeitos estão ativos
    if (!alreadyApplied) {
        console.log('Aplicando efeitos pela primeira vez');
        // Criar corações flutuantes (apenas uma vez)
        createFloatingHearts();
        
        // Criar múltiplos corações no background (apenas uma vez)
        createHeartBackground();
    }
    
    // Adicionar confetes vermelhos periodicamente durante o dia
    createYearConfetti();
    
    // Adicionar/atualizar mensagem especial
    showAnniversaryMessage('Mais um ano ao seu lado, cada dia eu percebo que estou mais apaixonado ❤️');
    
    console.log('Tema anual aplicado completamente');
}

// Função de teste temporária - remova após testar
// Para testar, abra o console do navegador e digite: testYearAnniversary()
window.testYearAnniversary = function() {
    console.log('Testando tema de aniversário anual...');
    applyYearAnniversaryTheme();
    console.log('Teste concluído. Verifique se o site ficou vermelho com corações.');
};

// Remover tema de aniversário
function removeAnniversaryTheme() {
    document.body.classList.remove('month-anniversary', 'year-anniversary');
    const message = document.getElementById('anniversary-message');
    if (message) {
        message.remove();
    }
    
    // Limpar intervalo de corações
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
    
    // Limpar intervalo de confetes
    if (confettiInterval) {
        clearInterval(confettiInterval);
        confettiInterval = null;
    }
    
    // Remover partículas comemorativas
    const particles = document.querySelectorAll('.celebratory-particle');
    particles.forEach(particle => particle.remove());
    
    // Remover corações de background
    const backgroundHearts = document.querySelectorAll('.background-heart');
    backgroundHearts.forEach(heart => heart.remove());
}

// Criar partículas comemorativas para aniversários mensais
function createCelebratoryParticles() {
    const heroSection = document.querySelector('.hero-section');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'celebratory-particle';
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)]};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: celebratoryFloat ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            z-index: 10;
        `;
        heroSection.appendChild(particle);
    }
}

// Criar corações flutuantes para aniversário anual
function createFloatingHearts() {
    // Limpar intervalo anterior se existir
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
    
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    const body = document.body;
    
    heartInterval = setInterval(() => {
        if (document.body.classList.contains('year-anniversary')) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            const randomOffset = Math.random() > 0.5 ? Math.random() * 100 : -Math.random() * 100;
            heart.style.cssText = `
                position: fixed;
                font-size: ${20 + Math.random() * 20}px;
                left: ${Math.random() * 100}%;
                bottom: -50px;
                z-index: 9999;
                pointer-events: none;
                animation: heartFloat ${5 + Math.random() * 5}s ease-out forwards;
                opacity: 0.8;
            `;
            body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 10000);
        } else {
            // Parar o intervalo se não for mais aniversário anual
            if (heartInterval) {
                clearInterval(heartInterval);
                heartInterval = null;
            }
        }
    }, 800);
}

// Criar confetes para aniversário mensal
function createMonthConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            if (document.body.classList.contains('month-anniversary')) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    z-index: 1000;
                    animation: confettiFall ${3 + Math.random() * 2}s linear forwards;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                `;
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
        }, i * 50);
    }
}

// Variável para intervalo de confetes
let confettiInterval = null;

// Criar confetes vermelhos para aniversário anual (periodicamente durante o dia)
function createYearConfetti() {
    const redColors = ['#ff0000', '#ff3333', '#ff6666', '#ff9999', '#ffcccc', '#ff1744', '#e91e63'];
    
    // Criar uma explosão inicial de confetes
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            if (document.body.classList.contains('year-anniversary')) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: ${8 + Math.random() * 8}px;
                    height: ${8 + Math.random() * 8}px;
                    background: ${redColors[Math.floor(Math.random() * redColors.length)]};
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    z-index: 1000;
                    animation: confettiFall ${3 + Math.random() * 2}s linear forwards;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                `;
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.remove();
                    }
                }, 5000);
            }
        }, i * 30);
    }
    
    // Criar confetes periodicamente durante o dia (a cada 5 segundos)
    if (confettiInterval) {
        clearInterval(confettiInterval);
    }
    
    confettiInterval = setInterval(() => {
        if (document.body.classList.contains('year-anniversary')) {
            // Criar alguns confetes a cada intervalo
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    if (document.body.classList.contains('year-anniversary')) {
                        const confetti = document.createElement('div');
                        confetti.style.cssText = `
                            position: fixed;
                            width: ${8 + Math.random() * 8}px;
                            height: ${8 + Math.random() * 8}px;
                            background: ${redColors[Math.floor(Math.random() * redColors.length)]};
                            left: ${Math.random() * 100}%;
                            top: -10px;
                            z-index: 1000;
                            animation: confettiFall ${3 + Math.random() * 2}s linear forwards;
                            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                        `;
                        document.body.appendChild(confetti);
                        
                        setTimeout(() => {
                            if (confetti.parentNode) {
                                confetti.remove();
                            }
                        }, 5000);
                    }
                }, i * 50);
            }
        } else {
            // Parar o intervalo se não for mais aniversário anual
            if (confettiInterval) {
                clearInterval(confettiInterval);
                confettiInterval = null;
            }
        }
    }, 5000); // A cada 5 segundos
}

// Mostrar mensagem de aniversário
function showAnniversaryMessage(text) {
    // Remover mensagem anterior se existir
    const existingMessage = document.getElementById('anniversary-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.id = 'anniversary-message';
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.95);
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-size: 1.2rem;
        font-weight: 600;
        text-align: center;
        animation: messageSlideIn 0.5s ease-out;
        max-width: 90%;
    `;
    
    document.body.appendChild(message);
    
    // Adicionar animação de pulsação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes messageSlideIn {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    if (!document.getElementById('anniversary-animations')) {
        style.id = 'anniversary-animations';
        document.head.appendChild(style);
    }
}

// Criar corações no background para aniversário anual
function createHeartBackground() {
    const heroImage = document.querySelector('.hero-image');
    if (!heroImage) return;
    
    // Verificar se já existem corações de background para evitar duplicação
    const existingHearts = heroImage.querySelectorAll('.background-heart');
    if (existingHearts.length > 0) {
        return; // Já existem corações, não criar novamente
    }
    
    // Criar múltiplos corações decorativos
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'background-heart';
        heart.textContent = '❤️';
        heart.style.cssText = `
            position: absolute;
            font-size: ${30 + Math.random() * 40}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${0.1 + Math.random() * 0.2};
            z-index: 1;
            pointer-events: none;
            animation: backgroundHeartFloat ${10 + Math.random() * 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        heroImage.appendChild(heart);
    }
}

// Adicionar estilos de animação para partículas e corações
const anniversaryStyles = document.createElement('style');
anniversaryStyles.textContent = `
    @keyframes celebratoryFloat {
        0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.6; 
        }
        50% { 
            transform: translateY(-30px) rotate(180deg) scale(1.2); 
            opacity: 1; 
        }
    }
    
    @keyframes heartFloat {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? Math.random() * 100 : -Math.random() * 100}px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes backgroundHeartFloat {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 0.1;
        }
        50% {
            transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) rotate(180deg) scale(1.2);
            opacity: 0.3;
        }
    }
`;
document.head.appendChild(anniversaryStyles);