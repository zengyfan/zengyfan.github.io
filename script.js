// ===== Navbar scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== Mobile menu =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// ===== Active nav highlight =====
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// ===== Counter animation =====
function animateCounters() {
    document.querySelectorAll('.metric-num').forEach(el => {
        const target = +el.dataset.target;
        const dur = 1200;
        const step = target / (dur / 16);
        let val = 0;
        const tick = () => {
            val += step;
            if (val < target) { el.textContent = Math.ceil(val); requestAnimationFrame(tick); }
            else el.textContent = target;
        };
        tick();
    });
}

const metricsObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); metricsObs.unobserve(e.target); } });
}, { threshold: 0.4 });
const metrics = document.querySelector('.hero-metrics');
if (metrics) metricsObs.observe(metrics);

// ===== Publication filters =====
document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('.pub').forEach(p => {
            const show = f === 'all' || p.dataset.year === f;
            p.classList.toggle('hidden', !show);
            if (show) {
                p.style.opacity = '0';
                p.style.transform = 'translateY(12px)';
                requestAnimationFrame(() => {
                    p.style.transition = 'opacity .4s, transform .4s';
                    p.style.opacity = '1';
                    p.style.transform = 'translateY(0)';
                });
            }
        });
    });
});

// ===== Scroll reveal =====
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in-view');
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => revealObs.observe(el));

// ===== Back to top =====
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 500));
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Smooth load =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity .45s ease';
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});
