
/* =====================================
   1. ANIMATED STAR BACKGROUND
===================================== */

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = 2 + Math.random() * 4 + "s";

    starsContainer.appendChild(star);
}


/* =====================================
   2. PERSONALIZED NEW YEAR WISHES
===================================== */

const userName = document.getElementById("userName");
const wishButton = document.getElementById("wishButton");

const namePanel = document.getElementById("namePanel");
const wishPanel = document.getElementById("wishPanel");

const wishTitle = document.getElementById("wishTitle");
const wishMessage = document.getElementById("wishMessage");

const inputError = document.getElementById("inputError");

let typingTimer;


function generateWish() {

    const name = userName.value.trim();

    if (!name) {

        inputError.textContent = "Please enter your name first!";

        userName.focus();

        return;
    }

    if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {

        inputError.textContent = "Please enter a valid name.";

        return;
    }

    inputError.textContent = "";

    const message =
        `Dear ${name}, welcome to an extraordinary new chapter! ` +
        `May 2027 bring you happiness, good health, confidence, ` +
        `new opportunities and incredible achievements. ` +
        `May your hard work turn into success, your failures turn ` +
        `into lessons and your dreams turn into reality. Never compare ` +
        `your journey with anyone else's. Believe in your talent, ` +
        `keep improving your skills and never stop moving forward. ` +
        `The world is waiting to see what you can achieve. ` +
        `Make every day count. Your best chapter starts NOW! ❤️`;

    wishTitle.textContent = `Happy New Year, ${name}! 🎉`;

    wishMessage.textContent = "";

    namePanel.style.display = "none";

    wishPanel.classList.remove("active");

    void wishPanel.offsetWidth;

    wishPanel.classList.add("active");

    clearInterval(typingTimer);

    let index = 0;

    typingTimer = setInterval(() => {

        wishMessage.textContent += message[index];

        index++;

        if (index >= message.length) {

            clearInterval(typingTimer);

        }

    }, 28);

    celebrate();

    wishPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


wishButton.addEventListener("click", generateWish);

userName.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        generateWish();
    }

});


/* =====================================
   3. FIREWORKS ENGINE
===================================== */

const fireCanvas = document.getElementById("fireworks");
const fireCtx = fireCanvas.getContext("2d");

let fireworks = [];
let fireAnimationStarted = false;

function resizeFireworks() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    fireCanvas.width = window.innerWidth * dpr;
    fireCanvas.height = window.innerHeight * dpr;

    fireCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);


function createFirework(x, y) {

    const colors = [
        "#ffd36b",
        "#ff4f91",
        "#8c6bff",
        "#55eaff",
        "#ffffff",
        "#55ffbb"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const count = 90;

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 * i) / count;

        const speed = Math.random() * 5 + 1.5;

        fireworks.push({

            x,
            y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            decay: Math.random() * 0.012 + 0.008,

            radius: Math.random() * 2.5 + 1,

            color

        });

    }

}


function animateFireworks() {

    fireCtx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    fireworks.forEach((particle, index) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vy += 0.035;

        particle.vx *= 0.99;

        particle.alpha -= particle.decay;

        fireCtx.globalAlpha = Math.max(0, particle.alpha);

        fireCtx.fillStyle = particle.color;

        fireCtx.shadowBlur = 12;

        fireCtx.shadowColor = particle.color;

        fireCtx.beginPath();

        fireCtx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        fireCtx.fill();

        if (particle.alpha <= 0) {

            fireworks.splice(index, 1);

        }

    });

    fireCtx.globalAlpha = 1;
    fireCtx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


function launchFireworks(amount = 7) {

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            createFirework(

                Math.random() * window.innerWidth,

                Math.random() * window.innerHeight * 0.65

            );

        }, i * 350);

    }

}


/* =====================================
   4. CONFETTI CELEBRATION
===================================== */

const confettiCanvas = document.getElementById("confetti");

const confettiCtx = confettiCanvas.getContext("2d");

let confettiPieces = [];

function resizeConfetti() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    confettiCanvas.width = window.innerWidth * dpr;

    confettiCanvas.height = window.innerHeight * dpr;

    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeConfetti();

window.addEventListener("resize", resizeConfetti);


function launchConfetti(amount = 180) {

    const colors = [
        "#ffd36b",
        "#ff4f91",
        "#9b72ff",
        "#55eaff",
        "#ffffff"
    ];

    for (let i = 0; i < amount; i++) {

        confettiPieces.push({

            x: Math.random() * window.innerWidth,

            y: -20 - Math.random() * 300,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 4 + 2,

            rotation: Math.random() * 360,

            rotateSpeed: Math.random() * 10 - 5,

            sway: Math.random() * 2,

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
        window.innerWidth,
        window.innerHeight
    );

    confettiPieces.forEach((piece, index) => {

        piece.y += piece.speed;

        piece.x += Math.sin(piece.y * 0.015) * piece.sway;

        piece.rotation += piece.rotateSpeed;

        confettiCtx.save();

        confettiCtx.translate(piece.x, piece.y);

        confettiCtx.rotate(piece.rotation * Math.PI / 180);

        confettiCtx.fillStyle = piece.color;

        confettiCtx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size * 0.55
        );

        confettiCtx.restore();

        if (piece.y > window.innerHeight + 30) {

            confettiPieces.splice(index, 1);

        }

    });

    requestAnimationFrame(animateConfetti);

}

animateConfetti();


/* =====================================
   5. CELEBRATION FUNCTION
===================================== */

function celebrate() {

    launchFireworks(9);

    launchConfetti(220);

}

document.getElementById("celebrateButton")
    .addEventListener("click", celebrate);

document.getElementById("finalCelebrate")
    .addEventListener("click", () => {

        celebrate();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


/* =====================================
   6. ORIGINAL BACKGROUND MUSIC
   Synthesized upbeat celebration melody
===================================== */

const musicBtn = document.getElementById("musicBtn");

const musicText = document.getElementById("musicText");

const musicIcon = document.getElementById("musicIcon");

let audioContext = null;

let musicPlaying = false;

let musicInterval = null;

let melodyIndex = 0;


// Notes for an original upbeat melody.

const melody = [
    523.25, 659.25, 783.99, 1046.50,
    880, 783.99, 659.25, 587.33,
    659.25, 783.99, 880, 1046.50,
    1174.66, 1046.50, 880, 783.99
];


function playNote(frequency, duration = 0.3) {

    if (!audioContext || !musicPlaying) return;

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    const now = audioContext.currentTime;

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(
        frequency,
        now
    );

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
        0.10,
        now + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + duration
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start(now);

    oscillator.stop(now + duration + 0.05);

}


async function toggleMusic() {

    try {

        if (!audioContext) {

            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) {

                alert("Audio is not supported by this browser.");

                return;
            }

            audioContext = new AudioContextClass();

        }

        if (musicPlaying) {

            musicPlaying = false;

            clearInterval(musicInterval);

            await audioContext.suspend();

            musicText.textContent = "Play Music";

            musicIcon.textContent = "♫";

            return;

        }

        await audioContext.resume();

        musicPlaying = true;

        musicText.textContent = "Stop Music";

        musicIcon.textContent = "♪";

        musicInterval = setInterval(() => {

            playNote(melody[melodyIndex], 0.35);

            melodyIndex = (melodyIndex + 1) % melody.length;

        }, 350);

    } catch (error) {

        console.error("Music error:", error);

        musicText.textContent = "Play Music";

        musicPlaying = false;

    }

}

musicBtn.addEventListener("click", toggleMusic);


/* =====================================
   7. REALISTIC GOLD SCRATCH CARDS
===================================== */

document.querySelectorAll(".reward-card").forEach(card => {

    const canvas = card.querySelector(".scratch-layer");

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    let scratching = false;

    let unlocked = false;

    let lastCheck = 0;


    function setupScratch() {

        const rect = card.getBoundingClientRect();

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(rect.width * dpr);

        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Metallic golden surface

        const gradient = ctx.createLinearGradient(
            0, 0, rect.width, rect.height
        );

        gradient.addColorStop(0, "#fff0b1");

        gradient.addColorStop(0.18, "#d6a536");

        gradient.addColorStop(0.35, "#fff3c2");

        gradient.addColorStop(0.55, "#b87b19");

        gradient.addColorStop(0.75, "#f7d36c");

        gradient.addColorStop(1, "#9c681a");

        ctx.globalCompositeOperation = "source-over";

        ctx.fillStyle = gradient;

        ctx.fillRect(0, 0, rect.width, rect.height);


        // Decorative gold lines

        ctx.strokeStyle = "rgba(255,255,255,.35)";

        ctx.lineWidth = 1;

        for (let i = -rect.height; i < rect.width; i += 22) {

            ctx.beginPath();

            ctx.moveTo(i, 0);

            ctx.lineTo(i + rect.height, rect.height);

            ctx.stroke();

        }


        // Gold sparkle dots

        for (let i = 0; i < 120; i++) {

            const x = Math.random() * rect.width;

            const y = Math.random() * rect.height;

            ctx.fillStyle = "rgba(255,255,255,.55)";

            ctx.beginPath();

            ctx.arc(x, y, Math.random() * 1.5, 0, Math.PI * 2);

            ctx.fill();

        }


        // Reveal scratching layer

        ctx.globalCompositeOperation = "destination-out";

    }


    function getPosition(event) {

        const rect = canvas.getBoundingClientRect();

        return {

            x: event.clientX - rect.left,

            y: event.clientY - rect.top

        };

    }


    function scratch(event) {

        if (!scratching || unlocked) return;

        const pos = getPosition(event);

        ctx.beginPath();

        ctx.arc(
            pos.x,
            pos.y,
            23,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }


    // Check how much gold coating has disappeared.

    function checkProgress() {

        const width = canvas.width;

        const height = canvas.height;

        const image = ctx.getImageData(
            0,
            0,
            width,
            height
        );

        const data = image.data;

        let transparent = 0;

        let total = 0;

        // Sample pixels to keep performance smooth.

        const step = 4 * 12;

        for (let i = 3; i < data.length; i += step) {

            total++;

            if (data[i] < 80) {

                transparent++;

            }

        }

        const percentage = transparent / total;

        if (percentage > 0.38) {

            unlockCard();

        }

    }


    function unlockCard() {

        if (unlocked) return;

        unlocked = true;

        scratching = false;

        card.classList.add("unlocked");

        canvas.style.transition = "opacity .5s ease";

        canvas.style.opacity = "0";

        setTimeout(() => {

            canvas.style.display = "none";

        }, 550);

        const status = card.querySelector(".card-status");

        status.textContent = "UNLOCKED ✓";

        launchConfetti(55);

        createFirework(
            window.innerWidth / 2,
            window.innerHeight / 2
        );

    }


    canvas.addEventListener("pointerdown", event => {

        if (unlocked) return;

        scratching = true;

        canvas.setPointerCapture(event.pointerId);

        scratch(event);

    });


    canvas.addEventListener("pointermove", event => {

        if (!scratching || unlocked) return;

        scratch(event);

        const now = performance.now();

        if (now - lastCheck > 450) {

            checkProgress();

            lastCheck = now;

        }

    });


    canvas.addEventListener("pointerup", () => {

        if (!scratching) return;

        scratching = false;

        checkProgress();

    });


    canvas.addEventListener("pointercancel", () => {

        scratching = false;

    });


    setupScratch();

});
