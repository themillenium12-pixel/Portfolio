
// =========================================
// 01. AUTOMATIC COPYRIGHT YEAR
// =========================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =========================================
// 02. WEBSITE INITIALISATION
// =========================================

console.log("MilleniumVA Portfolio loaded successfully!");
 
// =========================================
// ANIMATED AUDIO WAVEFORM
// =========================================

let audioContext;

document.querySelectorAll(".demo").forEach(demo => {

    const audio = demo.querySelector("audio");
    const canvas = demo.querySelector(".waveform");

    if (!audio || !canvas) return;

    const ctx = canvas.getContext("2d");

    let analyser;
    let dataArray;
    let animationId;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function drawIdle() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#d6ae77";

        for (let i = 0; i < 80; i++) {
            ctx.fillRect(
                i * canvas.width / 80,
                canvas.height / 2,
                3,
                2
            );
        }
    }

    audio.addEventListener("play", async () => {

        if (reducedMotion.matches) return;

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        if (!analyser) {
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 256;

            const source =
                audioContext.createMediaElementSource(audio);

            source.connect(analyser);
            analyser.connect(audioContext.destination);

            dataArray = new Uint8Array(
                analyser.frequencyBinCount
            );
        }

        await audioContext.resume();

        cancelAnimationFrame(animationId);

        if (!audio.paused) {
            draw();
        }
    });

    function draw() {

        if (audio.paused || audio.ended) {
            drawIdle();
            return;
        }

        analyser.getByteFrequencyData(dataArray);

        ctx.clearRect(
            0, 0,
            canvas.width,
            canvas.height
        );

        const barCount = 80;
        const barWidth = canvas.width / barCount;

        for (let i = 0; i < barCount; i++) {

            const barHeight = Math.max(
                2,
                dataArray[i] / 255 * canvas.height * 0.9
            );

            ctx.fillStyle = "#d6ae77";

            ctx.fillRect(
                i * barWidth,
                (canvas.height - barHeight) / 2,
                barWidth - 3,
                barHeight
            );
        }

        animationId = requestAnimationFrame(draw);
    }

    function stopDrawing() {
        cancelAnimationFrame(animationId);
        drawIdle();
    }

    audio.addEventListener("pause", stopDrawing);
    audio.addEventListener("ended", stopDrawing);

    drawIdle();
}); 

// =========================================
// ANIMATED BACKGROUND PARTICLES
// =========================================

const particleCanvas = document.getElementById("particles");
const particleCtx = particleCanvas.getContext("2d");

// Customisation settings

const particleCount = 40;
const particleSpeed = 0.5;
const particleGlow = 0.6;

let particles = [];

function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Create individual particles

class Particle {

    constructor() {
        this.reset();
    }

    reset() {

        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = -(Math.random() * 0.5 + 0.1);

        this.opacity = Math.random() * 0.6 + 0.2;
    }

    update() {

        this.x += this.speedX * particleSpeed;
        this.y += this.speedY * particleSpeed;

        if (this.y < -5) {
            this.y = particleCanvas.height + 5;
        }

        if (this.x < -5) {
            this.x = particleCanvas.width + 5;
        }

        if (this.x > particleCanvas.width + 5) {
            this.x = -5;
        }
    }

    draw() {

        particleCtx.beginPath();

        particleCtx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        particleCtx.fillStyle =
            `rgba(214, 174, 119, ${this.opacity * particleGlow})`;

        particleCtx.shadowBlur = particleGlow * 14;
        particleCtx.shadowColor = "#d6ae77";

        particleCtx.fill();
    }
}


// Generate particles

function createParticles() {

    particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}


// Animate particles

function animateParticles() {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    particleCtx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particles.forEach(particle => {

        particle.update();
        particle.draw();

    });

    requestAnimationFrame(animateParticles);
}


// Start the animation

createParticles();
animateParticles();