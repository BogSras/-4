function updateNewYearTimer() {
    const now = new Date();
    // Получаем следующий год (например, если сейчас 2026, цель — 1 января 2027, 00:00:00)
    const nextYear = now.getFullYear() + 1;
    const targetDate = new Date(nextYear, 0, 1, 0, 0, 0);

    const diff = targetDate - now;

    // Вычисляем дни, часы, минуты и секунды
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Добавляем ведущий ноль (например, "05" вместо "5")
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  // Запускаем сразу, чтобы не было задержки в 1 секунду при загрузке страницы
  updateNewYearTimer();
  // Обновляем каждую секунду
  setInterval(updateNewYearTimer, 1000);

  const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
const snowToggleBtn = document.getElementById('snow-toggle');

let isSnowing = true;
let snowflakes = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Создаем 120 снежинок
function initSnowflakes() {
    snowflakes = [];
    for (let i = 0; i < 120; i++) {
        snowflakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1.5, // Размер от 1.5 до 4.5px
            speedY: Math.random() * 1.5 + 0.5, // Скорость падения
            speedX: Math.random() * 1 - 0.5    // Легкий ветер
        });
    }
}

function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!isSnowing) return;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();

    for (let flake of snowflakes) {
        ctx.moveTo(flake.x, flake.y);
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        // Двигаем снежинку
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        // Если упала вниз — возвращаем наверх
        if (flake.y > canvas.height) {
            flake.y = -5;
            flake.x = Math.random() * canvas.width;
        }
        // Если улетела за бок — возвращаем с другой стороны
        if (flake.x > canvas.width) flake.x = 0;
        if (flake.x < 0) flake.x = canvas.width;
    }

    ctx.fill();
    requestAnimationFrame(drawSnow);
}

// Кнопка вкл/выкл
snowToggleBtn.addEventListener('click', () => {
    isSnowing = !isSnowing;
    if (isSnowing) {
        snowToggleBtn.textContent = '❄️ Снег: ВКЛ';
        drawSnow();
    } else {
        snowToggleBtn.textContent = '❄️ Снег: ВЫКЛ';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
});

initSnowflakes();
drawSnow();


// ==========================================
// 3. ПРОЛЕТ ДЕДА МОРОЗА С ПАУЗАМИ
// ==========================================
const santa = document.getElementById('santa');

function launchSanta() {
    // Задаем случайную высоту полета (от 90px до 250px от верха экрана)
    const randomTop = 90;
    santa.style.top = `${randomTop}px`;

    // Запускаем анимацию
    santa.classList.add('fly');
}

// Когда полет завершился (прошло 8 секунд)
santa.addEventListener('animationend', () => {
    santa.classList.remove('fly'); // Сбрасываем анимацию (Дед Мороз снова слева за экраном)

    // Ждем случайное время от 8 до 15 секунд перед следующим появлением
    const pauseTime = Math.floor(Math.random() * 7000) + 8000;
    setTimeout(launchSanta, pauseTime);
});

// Первый вылет через 2 секунды после открытия страницы
setTimeout(launchSanta, 2000);


function createGarland() {
    const garland = document.getElementById('garland');
    if (!garland) return;

    garland.innerHTML = '';
    // Примерно по одной лампочке на каждые 45px ширины экрана
    const bulbsCount = Math.floor(window.innerWidth / 45);

    for (let i = 0; i < bulbsCount; i++) {
        const li = document.createElement('li');
        garland.appendChild(li);
    }
}

createGarland();
window.addEventListener('resize', createGarland);


let fireworks = [];

// Запускаем залп при клике в любое место экрана (кроме кнопок)
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') return; // Не запускаем салют при нажатии на кнопку снега
    createFirework(e.clientX, e.clientY);
});

function createFirework(x, y) {
    const colors = ['#ff3b3b', '#ffd700', '#3bff6f', '#3baaff', '#ff66ff', '#ffffff'];
    const particleCount = 45; // Количество искр в одном залпе

    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 / particleCount) * i;
        const speed = Math.random() * 4 + 2; // Скорость разлета

        fireworks.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: 1, // Прозрачность (для плавного затухания)
            decay: Math.random() * 0.02 + 0.015 // Скорость исчезновения
        });
    }
}

// Отдельный цикл отрисовки фейерверков (работает даже если снег выключен)
function animateFireworks() {
    // Если снег выключен, очищаем холст сами, чтобы искры не оставляли бесконечный след
    if (!isSnowing) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
        const p = fireworks[i];

        // Движение + легкая гравитация вниз
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06; 
        p.alpha -= p.decay;

        // Удаляем потухшую искру
        if (p.alpha <= 0) {
            fireworks.splice(i, 1);
            continue;
        }

        // Рисуем искру
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


const dragItems = document.querySelectorAll('.draggable');
const dropzone = document.getElementById('dropzone');
const dropHint = document.getElementById('drop-hint');
const errorToast = document.getElementById('error-toast');
const snowCountSpan = document.getElementById('snow-count');
const destroyBtn = document.getElementById('destroy-btn');

// Элементы снеговика
const snowBottom = document.getElementById('snow-bottom');
const snowMiddle = document.getElementById('snow-middle');
const snowHead = document.getElementById('snow-head');
const partFace = document.getElementById('part-face');
const partArms = document.getElementById('part-arms');
const partScarf = document.getElementById('part-scarf');
const partBucket = document.getElementById('part-bucket');

// Состояние сборки
let snowballsCount = 0; // Сколько комов уже установлено (нужно 3)
let details = {
    carrot: false,
    stick: false,
    scarf: false,
    bucket: false
};

// Показ всплывающей подсказки, если игрок торопится
function showToast(text) {
    errorToast.textContent = text;
    errorToast.classList.remove('hidden');
    clearTimeout(errorToast.timer);
    errorToast.timer = setTimeout(() => {
        errorToast.classList.add('hidden');
    }, 2200);
}

dragItems.forEach((item) => {
    item.setAttribute('draggable', 'true');
    item.addEventListener('dragstart', (e) => {
        if (item.classList.contains('locked')) {
            e.preventDefault();
            showToast('Сначала скатайте все 3 снежных кома!');
            return;
        }
        e.dataTransfer.setData('text/plain', item.id);
    });
});

dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('hovered');
});

dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('hovered');
});

dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('hovered');

    const id = e.dataTransfer.getData('text/plain');
    if (!id) return;

    // 1. Обработка снежных комов (нужно 3 штуки)
    if (id === 'snowball' && snowballsCount < 3) {
        snowballsCount++;
        snowCountSpan.textContent = 3 - snowballsCount;
        dropHint.classList.add('hidden');

        if (snowballsCount === 1) {
            snowBottom.classList.remove('hidden');
        } else if (snowballsCount === 2) {
            snowMiddle.classList.remove('hidden');
        } else if (snowballsCount === 3) {
            snowHead.classList.remove('hidden');
            document.getElementById('snowball').classList.add('used');
            // Разблокируем все остальные детали!
            document.querySelectorAll('.draggable.locked').forEach(el => {
                el.classList.remove('locked');
            });
        }
        return;
    }

    // 2. Обработка украшений (доступны только когда все 3 кома на месте)
    if (snowballsCount === 3 && details.hasOwnProperty(id) && !details[id]) {
        details[id] = true;
        document.getElementById(id).classList.add('used');

        if (id === 'carrot') partFace.classList.remove('hidden');
        if (id === 'stick') partArms.classList.remove('hidden');
        if (id === 'scarf') partScarf.classList.remove('hidden');
        if (id === 'bucket') partBucket.classList.remove('hidden');

        // Если все 4 детали на месте — показываем кнопку взрыва
        if (details.carrot && details.stick && details.scarf && details.bucket) {
            destroyBtn.classList.remove('hidden');
        }
    }
});

// ==========================================
// ФИЗИКА РЕАЛИСТИЧНОГО ВЗРЫВА НА CANVAS
// ==========================================
let explosionParticles = [];
let shockwaves = [];
let flashAlpha = 0;
let floorY = window.innerHeight - 75;

window.addEventListener('resize', () => {
    floorY = window.innerHeight - 75;
});

function playSmallExplosionSound() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioCtx();
        const duration = 0.8;

        // Короткий хлопок
        const bufferSize = audioCtx.sampleRate * duration;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.2));
        }

        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + duration);

        const noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.8, audioCtx.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);
        noise.start();
    } catch (e) {}
}

function spawnSmallBlast(x, y) {
    // Одна небольшая ударная волна
    shockwaves.push({ 
        x, y, 
        radius: 10, 
        speed: 10, 
        lineWidth: 8, 
        alpha: 0.9, 
        color: '255, 230, 120' 
    });

    // Компактное облако огня и дыма
    for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1;
        const isFire = i < 18;
        explosionParticles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            size: isFire ? Math.random() * 20 + 12 : Math.random() * 28 + 18,
            grow: isFire ? 0.35 : 0.55,
            drag: 0.9,
            gravity: -0.04,
            alpha: 1,
            heat: 1.0,
            coolRate: 0.025,
            decay: isFire ? 0.025 : 0.015,
            type: isFire ? 'fire' : 'smoke'
        });
    }

    // Разлетающиеся детали снеговика (морковка, ведро, ветки, шарф, угольки)
    const partsList = ['carrot', 'bucket', 'stick', 'stick', 'scarf', 'coal', 'coal', 'coal'];
    partsList.forEach(partName => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = Math.random() * 10 + 6;
        explosionParticles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 3,
            angle: Math.random() * Math.PI * 2,
            vAngle: (Math.random() - 0.5) * 0.35,
            drag: 0.985,
            gravity: 0.35,
            bounce: 0.5,
            alpha: 1,
            decay: 0.006,
            type: 'part',
            partName: partName
        });
    });
}

function triggerSnowmanExplosion(x, y) {
    playSmallExplosionSound();

    // Легкая короткая тряска экрана
    document.body.classList.add('shake-effect');
    setTimeout(() => document.body.classList.remove('shake-effect'), 450);

    // Небольшая вспышка
    flashAlpha = 0.35;

    // Запускаем локальный взрыв на месте снеговика
    spawnSmallBlast(x, y);

    // Запускаем серию фейерверков (используем вашу существующую функцию createFirework)
    if (typeof createFirework === 'function') {
        createFirework(x, y - 30);
        setTimeout(() => createFirework(x - 110, y - 90), 200);
        setTimeout(() => createFirework(x + 110, y - 90), 350);
        setTimeout(() => createFirework(x - 60, y - 160), 550);
        setTimeout(() => createFirework(x + 60, y - 160), 700);
        setTimeout(() => createFirework(x, y - 200), 900);
    }
}

function drawDebrisPart(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.alpha;

    if (p.partName === 'carrot') {
        ctx.fillStyle = '#ff6b00';
        ctx.beginPath();
        ctx.moveTo(-16, -6);
        ctx.lineTo(18, 0);
        ctx.lineTo(-16, 6);
        ctx.closePath();
        ctx.fill();
    } else if (p.partName === 'bucket') {
        ctx.fillStyle = '#6c757d';
        ctx.strokeStyle = '#2c3035';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-16, -17);
        ctx.lineTo(16, -17);
        ctx.lineTo(20, 17);
        ctx.lineTo(-20, 17);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (p.partName === 'stick') {
        ctx.strokeStyle = '#4e311c';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-25, 0);
        ctx.lineTo(25, 0);
        ctx.moveTo(8, 0);
        ctx.lineTo(18, -10);
        ctx.stroke();
    } else if (p.partName === 'scarf') {
        ctx.fillStyle = '#d92626';
        ctx.fillRect(-20, -7, 40, 14);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-10, -7, 7, 14);
        ctx.fillRect(6, -7, 7, 14);
    } else if (p.partName === 'coal') {
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

function animateExplosion() {
    if (flashAlpha > 0) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 245, 210, ' + flashAlpha + ')';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
        flashAlpha -= 0.05;
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += sw.speed;
        sw.alpha -= 0.04;
        sw.lineWidth *= 0.94;
        if (sw.alpha <= 0) {
            shockwaves.splice(i, 1);
            continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + sw.color + ', ' + sw.alpha + ')';
        ctx.lineWidth = sw.lineWidth;
        ctx.stroke();
        ctx.restore();
    }

    for (let i = explosionParticles.length - 1; i >= 0; i--) {
        const p = explosionParticles[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.bounce && p.y > floorY) {
            p.y = floorY;
            p.vy = -p.vy * p.bounce;
            p.vx *= 0.8;
            if (p.vAngle) p.vAngle *= 0.7;
        }

        if (p.alpha <= 0) {
            explosionParticles.splice(i, 1);
            continue;
        }

        if (p.type === 'fire') {
            p.size += p.grow;
            p.heat = Math.max(0, p.heat - p.coolRate);
            ctx.save();
            const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size);
            grad.addColorStop(0, 'rgba(255, 245, 150, ' + p.alpha + ')');
            grad.addColorStop(0.5, 'rgba(255, 120, 20, ' + (p.alpha * 0.85) + ')');
            grad.addColorStop(1, 'rgba(200, 30, 0, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else if (p.type === 'smoke') {
            p.size += p.grow;
            ctx.save();
            const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size);
            grad.addColorStop(0, 'rgba(60, 65, 75, ' + (p.alpha * 0.7) + ')');
            grad.addColorStop(1, 'rgba(55, 60, 70, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else if (p.type === 'part') {
            p.angle += p.vAngle;
            drawDebrisPart(ctx, p);
        }
    }

    requestAnimationFrame(animateExplosion);
}
animateExplosion();

// Нажатие на кнопку «Взорвать снеговика»
destroyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = document.getElementById('snowman-stage').getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    snowBottom.classList.add('hidden');
    snowMiddle.classList.add('hidden');
    snowHead.classList.add('hidden');
    partFace.classList.add('hidden');
    partArms.classList.add('hidden');
    partScarf.classList.add('hidden');
    partBucket.classList.add('hidden');
    destroyBtn.classList.add('hidden');

    triggerSnowmanExplosion(centerX, centerY);

    setTimeout(() => {
        snowballsCount = 0;
        snowCountSpan.textContent = '3';
        details = { carrot: false, stick: false, scarf: false, bucket: false };
        dropHint.classList.remove('hidden');
        dragItems.forEach(item => {
            item.classList.remove('used');
            if (item.id !== 'snowball') {
                item.classList.add('locked');
            }
        });
    }, 3000);
});
const openGiftBtn = document.getElementById('open-gift-btn');
const rouletteStage = document.getElementById('roulette-stage');
const rouletteTrack = document.getElementById('roulette-track');
const prizeResult = document.getElementById('prize-result');
const wonItemCard = document.getElementById('won-item-card');
const resetGiftBtn = document.getElementById('reset-gift-btn');

// Список новогодних подарков с разной редкостью (как в CS2)
const nyGiftsPool = [
    { name: 'Сладкие мандарины', icon: '🍊', rarity: 'rarity-blue', chance: 30 },
    { name: 'Тёплые носки с оленями', icon: '🧦', rarity: 'rarity-blue', chance: 30 },
    { name: 'Имбирный пряник', icon: '🍪', rarity: 'rarity-blue', chance: 25 },
    { name: 'Хлопушка с конфетти', icon: '🎉', rarity: 'rarity-purple', chance: 18 },
    { name: 'Набор ёлочных шаров', icon: '🔮', rarity: 'rarity-purple', chance: 15 },
    { name: 'Сладкий новогодний набор', icon: '🍬', rarity: 'rarity-pink', chance: 10 },
    { name: 'Плюшевый мишка', icon: '🧸', rarity: 'rarity-pink', chance: 8 },
    { name: 'Горные лыжи', icon: '🎿', rarity: 'rarity-red', chance: 4 },
    { name: 'Игровая консоль', icon: '🎮', rarity: 'rarity-red', chance: 3 },
    { name: 'Мешок золота Деда Мороза', icon: '💰', rarity: 'rarity-gold', chance: 1.5 }
];

// Функция выбора случайного предмета с учетом шанса выпадения
function getRandomGift() {
    const totalWeight = nyGiftsPool.reduce((sum, item) => sum + item.chance, 0);
    let random = Math.random() * totalWeight;
    for (let item of nyGiftsPool) {
        if (random < item.chance) return item;
        random -= item.chance;
    }
    return nyGiftsPool[0];
}

// Звук щелчка рулетки CS2 при прохождении карточки через центр
let rouletteAudioCtx = null;
function playTickSound() {
    try {
        if (!rouletteAudioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            rouletteAudioCtx = new AudioCtx();
        }
        const osc = rouletteAudioCtx.createOscillator();
        const gain = rouletteAudioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(650, rouletteAudioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, rouletteAudioCtx.currentTime + 0.03);

        gain.gain.setValueAtTime(0.25, rouletteAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, rouletteAudioCtx.currentTime + 0.03);

        osc.connect(gain);
        gain.connect(rouletteAudioCtx.destination);
        osc.start();
        osc.stop(rouletteAudioCtx.currentTime + 0.03);
    } catch (e) {}
}

// Запуск открытия подарка
openGiftBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    // 1. Скрываем коробку, показываем рулетку
    giftBoxStage.classList.add('hidden');
    prizeResult.classList.add('hidden');
    rouletteStage.classList.remove('hidden');

    // Сбрасываем позицию ленты в начало
    rouletteTrack.style.transition = 'none';
    rouletteTrack.style.transform = 'translateX(0px)';
    rouletteTrack.innerHTML = '';

    // 2. Генерируем ленту из 55 карточек (выигрышная будет под номером 45)
    const totalCards = 55;
    const winningIndex = 45;
    const winningItem = getRandomGift();

    for (let i = 0; i < totalCards; i++) {
        const item = (i === winningIndex) ? winningItem : getRandomGift();
        const card = document.createElement('div');
        card.className = 'case-item ' + item.rarity;
        card.innerHTML =
            '<div class="case-item-icon">' + item.icon + '</div>' +
            '<div class="case-item-name">' + item.name + '</div>';
        rouletteTrack.appendChild(card);
    }

    // 3. Рассчитываем точную координату остановки (справа налево)
    const cardWidth = 130; // Ширина карточки из CSS
    const gap = 10;        // Отступ между карточками из CSS
    const step = cardWidth + gap; // 140px на одну карточку
    const windowWidth = rouletteStage.querySelector('.roulette-window').offsetWidth;

    // Добавляем небольшое случайное смещение внутри победной карточки (как в CS2, чтобы останавливалось не строго по пикселю в центр, а реалистично)
    const randomOffset = Math.floor(Math.random() * 90) - 45;
    const targetX = (winningIndex * step) + (cardWidth / 2) - (windowWidth / 2) + 10 + randomOffset;

    // 4. Запускаем плавную анимацию с замедлением (6.5 секунд)
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            rouletteTrack.style.transition = 'transform 6.5s cubic-bezier(0.08, 0.85, 0.15, 1)';
            rouletteTrack.style.transform = 'translateX(-' + targetX + 'px)';
        });
    });

    // 5. Отслеживаем прохождение карточек через центр для воспроизведения щелчков
    let lastPassedIndex = -1;
    const startTime = performance.now();
    const duration = 6500;

    function trackTicks(now) {
        const elapsed = now - startTime;
        if (elapsed >= duration) return;

        // Считываем текущую позицию ленты прямо во время движения
        const style = window.getComputedStyle(rouletteTrack);
        const matrix = new DOMMatrix(style.transform);
        const currentTranslateX = Math.abs(matrix.m41);

        const centerPos = currentTranslateX + (windowWidth / 2);
        const currentIndex = Math.floor(centerPos / step);

        if (currentIndex !== lastPassedIndex) {
            lastPassedIndex = currentIndex;
            playTickSound();
        }

        requestAnimationFrame(trackTicks);
    }
    requestAnimationFrame(trackTicks);

    // 6. По завершении прокрутки (через 6.8 сек) показываем выигранный приз
    setTimeout(() => {
        rouletteStage.classList.add('hidden');
        prizeResult.classList.remove('hidden');

        wonItemCard.className = 'won-item-card ' + winningItem.rarity;
        wonItemCard.innerHTML =
            '<div class="case-item-icon">' + winningItem.icon + '</div>' +
            '<div class="case-item-name">' + winningItem.name + '</div>';

        // Запускаем праздничный фейерверк вокруг окна приза
        if (typeof createFirework === 'function') {
            const rect = prizeResult.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            createFirework(cx, cy);
            setTimeout(() => createFirework(cx - 80, cy - 30), 200);
            setTimeout(() => createFirework(cx + 80, cy - 30), 400);
        }
    }, 6800);
});

// Кнопка «Открыть ещё раз»
resetGiftBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prizeResult.classList.add('hidden');
    giftBoxStage.classList.remove('hidden');
});

const santaimg = document.getElementById("santaimg")
const santatext = document.getElementById("santatext")
santa.addEventListener("click", function(){
    santaimg.src = "images/santastand-Photoroom.png"
    santatext.classList.remove("hidden")
    santaimg.style.width = "300px"
    santa.style.animationPlayState = "paused"
    setTimeout(() => {
        santaimg.style.width = "auto"

        santatext.classList.add("hidden")
        santa.style.animationPlayState = "running"
        santaimg.src = "images/Screenshot_2-e1607372458925-Photoroom.png"
    }, 5000);
})