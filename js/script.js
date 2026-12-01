const header = document.querySelector('header');
let sticking = false;

const navList = document.querySelectorAll(".nav-bord a");

const sections = [];
const validLinks = [];

navList.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    const section = document.querySelector(href);
    if (!section) return;
    sections.push(section);
    validLinks.push(link);
});

function updateActiveLink() {
    if (sections.length === 0) return;

    const triggerLine = window.innerHeight * 0.35;
    let activeIndex = 0;

    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= triggerLine) {
            activeIndex = index;
        }
    });

    const pageHeight = document.documentElement.scrollHeight;
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= pageHeight - 2) {
        activeIndex = sections.length - 1;
    }

    validLinks.forEach((link, index) => {
        link.classList.toggle('is-active', index === activeIndex);
    });
}

function onScroll() {
    header?.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();
    sticking = false;
}

window.addEventListener('scroll', () => {
    if (!sticking) {
        window.requestAnimationFrame(onScroll);
        sticking = true;
    }
}, { passive: true });


window.addEventListener('resize', updateActiveLink);

onScroll();