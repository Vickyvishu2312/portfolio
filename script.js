// YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// SMOOTH SECTION CHANGES
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");

function activateSection(id) {
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");

    navLinks.forEach(a => a.classList.remove("active"));
    document.querySelector(`a[href="#${id}"]`).classList.add("active");
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        const id = link.getAttribute("href").replace("#", "");
        activateSection(id);
    });
});

// SCROLL TO SECTION BUTTONS
function scrollToSection(id) {
    activateSection(id);
}

// SKILL BAR ANIMATION
const bars = document.querySelectorAll(".bar div");

function animateBars() {
    bars.forEach(bar => {
        const width = bar.getAttribute("data-width");
        bar.style.width = width;
    });
}
setTimeout(animateBars, 500);

// CONTACT FORM SAVE
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("savedMsg").innerText = "Saved!";
    setTimeout(() => document.getElementById("savedMsg").innerText = "", 3000);
    this.reset();
});

// PARTICLES ANIMATION
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

window.onresize = resizeCanvas;

function createParticles() {
    particles = [];
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.6,
            speedY: (Math.random() - 0.5) * 0.6
        });
    }
}
createParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.fillStyle = "rgba(139, 92, 246, 0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();
