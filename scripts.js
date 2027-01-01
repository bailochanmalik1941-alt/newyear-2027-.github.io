
/* =========================================
   NEW YEAR 2027 - JAVASCRIPT
========================================= */


/* =========================================
   1. PERSONALIZED WISH
========================================= */

const userName = document.getElementById("userName");
const wishBtn = document.getElementById("wishBtn");
const wishContainer = document.getElementById("wishContainer");
const wishHeading = document.getElementById("wishHeading");
const wishMessage = document.getElementById("wishMessage");

wishBtn.addEventListener("click", () => {

    const name = userName.value.trim();

    if (name === "") {
        alert("Please enter your name first!");
        userName.focus();
        return;
    }

    wishHeading.textContent = `Happy New Year 2027, ${name}!`;

    wishMessage.textContent =
        `${name}, may 2027 become your most successful year. ` +
        `May you achieve your career goals, build amazing projects, ` +
        `improve your skills and turn your dreams into reality. ` +
        `Believe in yourself. Your best chapter starts now!`;

    wishContainer.classList.add("show");

    wishContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    launchConfetti(120);
});

userName.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        wishBtn.click();
    }

});


/* =========================================
   2. ANIMATED STAR BACKGROUND
========================================= */

const starsCanvas = document.getElementById("starsCanvas");
const starsCtx = starsCanvas.getContext("2d");

let stars = [];

function resizeStars() {

    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 120; i++) {

        stars.push({
            x: Math.random() * starsCanvas.width,
            y: Math.random() * starsCanvas.height,
            radius: Math.random() * 1.8,
            alpha: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        });

    }

}

function animateStars() {

    starsCtx.clearRect(
        0,
        0,
        starsCanvas.width,
        starsCanvas.height
    );

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha >= 1 || star.alpha <= 0.1) {
            star.speed *= -1;
        }

        starsCtx.beginPath();

        starsCtx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        starsCtx.fillStyle =
            `rgba(255,255,255,${star.alpha})`;

        starsCtx.fill();

    });

    requestAnimationFrame(animateStars);

}

resizeStars();
animateStars();


/* =========================================
   3. FIREWORKS SYSTEM
========================================= */

const fireworksCanvas =
    document.getElementById("fireworksCanvas");

const fireworksCtx =
    fireworksCanvas.getContext("2d");

let fireworks = [];

function resizeFireworks() {

    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;

}

resizeFireworks();

function createFirework(x, y) {

    const colors = [
        "#00e5ff",
        "#ffd166",
        "#a855f7",
        "#ff4d6d",
        "#ffffff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1;

        fireworks.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            radius: Math.random() * 3 + 1,

            color: color

        });

    }

}

function animateFireworks() {

    fireworksCtx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

    fireworks.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.035;

        particle.alpha -= 0.012;

        fireworksCtx.beginPath();

        fireworksCtx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        fireworksCtx.fillStyle =
            particle.color;

        fireworksCtx.globalAlpha =
            Math.max(0, particle.alpha);

        fireworksCtx.fill();

        if (particle.alpha <= 0) {
            fireworks.splice(index, 1);
        }

    });

    fireworksCtx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


/* =========================================
   4. CONFETTI SYSTEM
========================================= */

const confettiCanvas =
    document.getElementById("confettiCanvas");

const confettiCtx =
    confettiCanvas.getContext("2d");

let confettiParticles = [];

function resizeConfetti() {

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

}

resizeConfetti();

function launchConfetti(amount = 100) {

    const colors = [
        "#00e5ff",
        "#ffd166",
        "#a855f7",
        "#ff4d6d",
        "#ffffff"
    ];

    for (let i = 0; i < amount; i++) {

        confettiParticles.push({

            x: Math.random() * confettiCanvas.width,

            y: -20 - Math.random() * 300,

            size: Math.random() * 7 + 3,

            speed: Math.random() * 4 + 2,

            drift: Math.random() * 3 - 1.5,

            rotation: Math.random() * 360,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}

function animateConfetti() {

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confettiParticles.forEach((particle, index) => {

        particle.y += particle.speed;
        particle.x += particle.drift;

        particle.rotation += 5;

        confettiCtx.save();

        confettiCtx.translate(
            particle.x,
            particle.y
        );

        confettiCtx.rotate(
            particle.rotation * Math.PI / 180
        );

        confettiCtx.fillStyle = particle.color;

        confettiCtx.fillRect(
            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size * 1.5
        );

        confettiCtx.restore();

        if (particle.y > confettiCanvas.height + 20) {
            confettiParticles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateConfetti);

}

animateConfetti();


/* =========================================
   5. SCRATCH CARD FUNCTIONALITY
========================================= */

const rewardCards =
    document.querySelectorAll(".reward-card");

rewardCards.forEach((card, cardIndex) => {

    const canvas =
        card.querySelector(".scratch-layer");

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    const overlay =
        card.querySelector(".scratch-overlay-text");

    const status =
        card.querySelector(".card-status");

    let isScratching = false;
    let isRevealed = false;

    function setupScratchCard() {

        const rect = canvas.getBoundingClientRect();

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Silver and purple scratch surface

        const gradient = ctx.createLinearGradient(
            0,
            0,
            rect.width,
            rect.height
        );

        gradient.addColorStop(0, "#1b2450");
        gradient.addColorStop(0.5, "#7046a5");
        gradient.addColorStop(1, "#172b54");

        ctx.globalCompositeOperation = "source-over";

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            0,
            rect.width,
            rect.height
        );

        // Decorative text

        ctx.fillStyle = "rgba(255,255,255,0.15)";

        ctx.font = "bold 18px Poppins";

        ctx.textAlign = "center";

        ctx.fillText(
            "2027 ✨",
            rect.width / 2,
            rect.height - 25
        );

    }

    setupScratchCard();

    function getPosition(event) {

        const rect = canvas.getBoundingClientRect();

        let clientX;
        let clientY;

        if (event.touches && event.touches.length > 0) {

            clientX = event.touches[0].clientX;
            clientY = event.touches[0].clientY;

        } else {

            clientX = event.clientX;
            clientY = event.clientY;

        }

        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };

    }

    function scratch(event) {

        if (!isScratching || isRevealed) {
            return;
        }

        const position = getPosition(event);

        ctx.globalCompositeOperation =
            "destination-out";

        ctx.beginPath();

        ctx.arc(
            position.x,
            position.y,
            25,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    function checkScratchProgress() {

        if (isRevealed) return;

        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        const pixels = imageData.data;

        let transparentPixels = 0;

        const totalPixels = pixels.length / 4;

        // Check every 16th pixel for performance

        for (let i = 3; i < pixels.length; i += 64) {

            if (pixels[i] === 0) {
                transparentPixels++;
            }

        }

        const checkedPixels =
            Math.ceil(totalPixels / 16);

        const progress =
            transparentPixels / checkedPixels;

        if (progress > 0.38) {
            revealCard();
        }

    }

    function revealCard() {

        if (isRevealed) return;

        isRevealed = true;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        canvas.style.display = "none";

        overlay.style.display = "none";

        card.classList.add("revealed");

        status.textContent = "✨ ACHIEVEMENT UNLOCKED!";

        launchConfetti(45);

        const rect = card.getBoundingClientRect();

        createFirework(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );

    }

    canvas.addEventListener("pointerdown", event => {

        if (isRevealed) return;

        isScratching = true;

        canvas.setPointerCapture(event.pointerId);

        scratch(event);

    });

    canvas.addEventListener("pointermove", event => {

        if (!isScratching || isRevealed) return;

        scratch(event);

    });

    canvas.addEventListener("pointerup", () => {

        if (!isScratching) return;

        isScratching = false;

        checkScratchProgress();

    });

    canvas.addEventListener("pointercancel", () => {

        isScratching = false;

    });

    // Prevent context menu while scratching

    canvas.addEventListener("contextmenu", event => {
        event.preventDefault();
    });

});


/* =========================================
   6. CELEBRATE BUTTON
========================================= */

const celebrateBtn =
    document.getElementById("celebrateBtn");

celebrateBtn.addEventListener("click", () => {

    // Fireworks at random positions

    for (let i = 0; i < 7; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * fireworksCanvas.width,
                Math.random() * fireworksCanvas.height * 0.65
            );

        }, i * 250);

    }

    launchConfetti(250);

});


/* =========================================
   7. BACKGROUND MUSIC
========================================= */

// Music is generated using Web Audio API.
// No external audio file is required.

const musicBtn =
    document.getElementById("musicBtn");

let audioContext = null;
let masterGain = null;
let musicTimer = null;
let musicPlaying = false;

let noteIndex = 0;

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50,
    880.00, 783.99, 659.25, 523.25
];

function playNote(frequency) {

    if (!audioContext || !masterGain) return;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    const now = audioContext.currentTime;

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
        0.08,
        now + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.45
    );

    oscillator.connect(gain);

    gain.connect(masterGain);

    oscillator.start(now);

    oscillator.stop(now + 0.5);

}

async function startMusic() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {

        alert("Your browser does not support Web Audio API.");

        return;

    }

    if (!audioContext) {

        audioContext = new AudioContextClass();

        masterGain = audioContext.createGain();

        masterGain.gain.value = 0.35;

        masterGain.connect(audioContext.destination);

    }

    await audioContext.resume();

    musicPlaying = true;

    musicBtn.textContent = "🔇 Stop Music";

    clearInterval(musicTimer);

    musicTimer = setInterval(() => {

        if (!musicPlaying) return;

        playNote(melody[noteIndex]);

        noteIndex = (noteIndex + 1) % melody.length;

    }, 350);

}

function stopMusic() {

    musicPlaying = false;

    clearInterval(musicTimer);

    musicTimer = null;

    musicBtn.textContent = "🎵 Play Music";

}

musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {

        stopMusic();

    } else {

        await startMusic();

    }

});


/* =========================================
   8. WINDOW RESIZE
========================================= */

window.addEventListener("resize", () => {

    resizeStars();

    resizeFireworks();

    resizeConfetti();

});


/* =========================================
   9. AUTOMATIC FIREWORKS
========================================= */

setInterval(() => {

    if (document.hidden) return;

    if (Math.random() > 0.5) {

        createFirework(
            Math.random() * fireworksCanvas.width,
            Math.random() * fireworksCanvas.height * 0.5
        );

    }

}, 2200);


/* =========================================
   10. CONSOLE MESSAGE
========================================= */

console.log(
    "%c🎉 HAPPY NEW YEAR 2027! 🎉",
    "color:#ffd166;font-size:22px;font-weight:bold;"
);

console.log(
    "%cDream Big | Work Hard | Achieve More",
    "color:#00e5ff;font-size:14px;"
);
