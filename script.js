const i18n = {
    en: {
        badge: "UNDER CONSTRUCTION",
        desc: "This domain is currently being set up and prepared for future projects. While it's in the works, you can visit my main hub with browser games and interactive tools.",
        btn_main: "Go to ken.wwxx.uk →",
        term_status: "status: deploying… check back soon.",
        footer: `© ${new Date().getFullYear()} KenDeveloper · Ken.kk0.uk`,
        phrases: [
            "Building something new here…",
            "Main hub is live at ken.wwxx.uk",
            "Pure HTML, CSS & JS."
        ]
    },
    ru: {
        badge: "САЙТ В РАЗРАБОТКЕ",
        desc: "Этот домен сейчас настраивается и готовится для будущих проектов. Пока всё в работе, загляните на основной сайт с браузерными играми и инструментами.",
        btn_main: "Перейти на ken.wwxx.uk →",
        term_status: "status: в разработке… загляните позже.",
        footer: `© ${new Date().getFullYear()} KenDeveloper · Ken.kk0.uk`,
        phrases: [
            "Здесь скоро появится что-то новое…",
            "Основной сайт работает на ken.wwxx.uk",
            "Чистый HTML, CSS и JS."
        ]
    }
};

let lang = localStorage.getItem("kk0_lang") || "en";
const langBtn = document.getElementById("lang-btn");
const typedEl = document.getElementById("typed");

let pIdx = 0, cIdx = 0, deleting = false;

function applyLang(next) {
    lang = next;
    localStorage.setItem("kk0_lang", lang);
    document.documentElement.lang = lang;
    langBtn.textContent = lang === "en" ? "RU" : "EN";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
    pIdx = 0;
    cIdx = 0;
    deleting = false;
}

langBtn.addEventListener("click", () => {
    applyLang(lang === "en" ? "ru" : "en");
});

function typeLoop() {
    const list = i18n[lang].phrases;
    const phrase = list[pIdx % list.length];
    typedEl.textContent = deleting ? phrase.slice(0, cIdx--) : phrase.slice(0, cIdx++);

    let delay = deleting ? 35 : 70;
    if (!deleting && cIdx > phrase.length) {
        deleting = true;
        delay = 1800;
    } else if (deleting && cIdx < 0) {
        deleting = false;
        pIdx++;
        delay = 350;
    }
    setTimeout(typeLoop, delay);
}

// Лёгкий фон с частицами (дружелюбен к слабым ПК и телефонам)
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0, H = 0;
let dots = [];

function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    const count = Math.min(Math.max(Math.floor((W * H) / 22000), 28), 75);
    dots = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.2 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        a: 0.25 + Math.random() * 0.45
    }));
}

function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!reduceMotion) {
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < -10) d.x = W + 10;
            if (d.x > W + 10) d.x = -10;
            if (d.y < -10) d.y = H + 10;
            if (d.y > H + 10) d.y = -10;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(88, 166, 255, ${d.a})`;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
            const o = dots[j];
            const dx = d.x - o.x;
            const dy = d.y - o.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 130 * 130) {
                const alpha = (1 - Math.sqrt(distSq) / 130) * 0.16;
                ctx.beginPath();
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(o.x, o.y);
                ctx.strokeStyle = `rgba(88, 166, 255, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
    if (!reduceMotion) requestAnimationFrame(draw);
}

window.addEventListener("resize", resize, { passive: true });
applyLang(lang);
typeLoop();
resize();
draw();
