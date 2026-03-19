// Custom Glow Cursor Location Tracking (Smooth Lag)
const cursor = document.getElementById('glow-cursor');
let mouseX = 0; let mouseY = 0;
let cursorX = 0; let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    // Add smoothing/lag to cursor glow
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    if (cursor) {
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// --- Floating Embers Particle System (Canvas) ---
const canvas = document.createElement('canvas');
canvas.id = 'ambient-particles';
canvas.style.position = 'fixed';
canvas.style.top = '0'; canvas.style.left = '0';
canvas.style.width = '100vw'; canvas.style.height = '100vh';
canvas.style.pointerEvents = 'none';
canvas.style.zIndex = '5'; // Above background, below text
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 0.8 + 0.3);
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.color = `rgba(247, 200, 115, ${this.alpha})`; // Accent gold
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.y < 0 || this.alpha < 0) {
            this.reset();
        }
    }
    
    draw() {
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(247, 200, 115, 0.6)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
}

const particles = Array.from({ length: 45 }, () => new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// --- Reveal on Scroll Logic ---
const observerOptions = { thresholds: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.spell-card, .story-container, .parchment-scroll').forEach(el => {
    el.classList.add('reveal-element');
    observer.observe(el);
});

console.log('Wand Wizz Arcane logic conjured.');
