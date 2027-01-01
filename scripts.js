
const nameInput = document.getElementById("userName");
const wishResult = document.getElementById("wishResult");
const wishTitle = document.getElementById("wishTitle");
const wishMessage = document.getElementById("wishMessage");


// PERSONALIZED WISH

function generateWish() {

    const name = nameInput.value.trim();

    if (!name) {
        alert("Please enter your name first!");
        nameInput.focus();
        return;
    }

    wishTitle.textContent = `Happy New Year 2027, ${name}! 🎉`;

    wishMessage.textContent =
        `Dear ${name}, may this beautiful year bring you endless happiness, ` +
        `good health, confidence, success and unforgettable memories. ` +
        `May every challenge make you stronger and every dream bring you closer ` +
        `to the career and life you deserve. Keep learning, keep growing and ` +
        `never stop believing in yourself. Your best chapter starts now! ❤️`;

    wishResult.style.display = "block";

    wishResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    celebrate();
}


// ENTER KEY

nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        generateWish();
    }
});


// FIREWORKS

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework(x, y) {

    const colors = [
        "#ffd166",
        "#ff477e",
        "#00d4ff",
        "#ffffff",
        "#a78bfa"
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}


function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 100);

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);

        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


function celebrate() {

    for (let i = 0; i < 5; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.7
            );

        }, i * 300);

    }

}


// BACKGROUND MUSIC
// Original celebratory melody generated with Web Audio API.

let audioContext = null;
let musicTimer = null;
let musicPlaying = false;
let noteIndex = 0;

const musicBtn = document.getElementById("musicBtn");

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880, 783.99,
    659.25, 783.99, 1046.5, 880,
    783.99, 659.25, 587.33, 523.25
];

function playNote(frequency) {

    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.12,
        audioContext.currentTime + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.45
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}


async function toggleMusic() {

    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            alert("Your browser does not support audio.");
            return;
        }

        audioContext = new AudioContextClass();
    }

    if (musicPlaying) {

        clearInterval(musicTimer);

        musicPlaying = false;

        musicBtn.textContent = "🎵 Play Music";

        return;
    }

    await audioContext.resume();

    musicPlaying = true;

    musicBtn.textContent = "🔇 Stop Music";

    playNote(melody[noteIndex]);

    musicTimer = setInterval(() => {

        playNote(melody[noteIndex]);

        noteIndex = (noteIndex + 1) % melody.length;

    }, 400);

}

musicBtn.addEventListener("click", toggleMusic);


// SCRATCH CARD FUNCTIONALITY

document.querySelectorAll(".scratch-canvas").forEach(canvas => {

    const card = canvas.parentElement;
    const ctx = canvas.getContext("2d");

    let isScratching = false;
    let scratched = false;

    function setupScratchCard() {

        const rect = canvas.getBoundingClientRect();

        const dpr = window.devicePixelRatio || 1;

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        ctx.scale(dpr, dpr);

        // Golden scratch coating

        const gradient = ctx.createLinearGradient(
            0, 0, rect.width, rect.height
        );

        gradient.addColorStop(0, "#fff0a3");
        gradient.addColorStop(0.4, "#d5a63b");
        gradient.addColorStop(0.7, "#fff1a6");
        gradient.addColorStop(1, "#b8860b");

        ctx.fillStyle = gradient;

        ctx.fillRect(0, 0, rect.width, rect.height);

        // Decorative pattern

        ctx.fillStyle = "rgba(255,255,255,0.35)";

        ctx.font = "bold 30px Poppins";

        ctx.textAlign = "center";

        ctx.fillText(
            "2027",
            rect.width / 2,
            rect.height / 2 - 5
        );

        ctx.font = "bold 13px Poppins";

        ctx.fillText(
            "SCRATCH TO REVEAL",
            rect.width / 2,
            rect.height / 2 + 30
        );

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

        if (!isScratching || scratched) return;

        const pos = getPosition(event);

        ctx.beginPath();

        ctx.arc(pos.x, pos.y, 23, 0, Math.PI * 2);

        ctx.fill();

    }

    function checkScratchProgress() {

        const image = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );

        let cleared = 0;

        for (let i = 3; i < image.data.length; i += 4) {

            if (image.data[i] < 50) {
                cleared++;
            }

        }

        const percentage = cleared / (image.data.length / 4);

        if (percentage > 0.45 && !scratched) {

            scratched = true;

            canvas.style.opacity = "0";

            card.classList.add("scratched");

            setTimeout(() => {
                canvas.style.display = "none";
            }, 300);

        }

    }

    canvas.addEventListener("pointerdown", event => {

        if (scratched) return;

        isScratching = true;

        canvas.setPointerCapture(event.pointerId);

        scratch(event);

    });

    canvas.addEventListener("pointermove", scratch);

    canvas.addEventListener("pointerup", () => {

        if (isScratching) {
            checkScratchProgress();
        }

        isScratching = false;

    });

    canvas.addEventListener("pointercancel", () => {
        isScratching = false;
    });

    setupScratchCard();

});
