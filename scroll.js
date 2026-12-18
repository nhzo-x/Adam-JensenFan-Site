
const revealElements = document.querySelectorAll(".reveal");

let lastScrollY = window.scrollY;
let scrollDirection = 0;
let observer;

function createObserver() {
    if (observer) observer.disconnect();

    const height = window.innerHeight;

    observer = new IntersectionObserver((entries) => {
        const crossed = entries.filter(entry => entry.isIntersecting);

        crossed.sort((a, b) => {
            const difference =
                a.boundingClientRect.top - b.boundingClientRect.top;

            return scrollDirection >= 0 ? difference : -difference;
        });

        crossed.forEach((entry, index) => {
            const element = entry.target;

            element.style.transitionDelay = `${index * 100}ms`;

if (scrollDirection >= 0) {
    element.classList.add("seen");
    element.classList.add("visible");
} else if (scrollDirection < 0) {
    element.classList.remove("visible");
}
        });
    }, {
        rootMargin:
            `-${Math.round(height * 0.70)}px 0px -${Math.round(height * 0.20)}px 0px`,
        threshold: 0
    });

    revealElements.forEach(element => {
        if (element.getBoundingClientRect().top < height * 0.75) {
            element.classList.add("seen");
            element.classList.add("visible");
        } else {
            element.classList.remove("seen");
            element.classList.remove("visible");
        }

        observer.observe(element);
    });
}

window.addEventListener("scroll", () => {
    const currentY = window.scrollY;

    if (currentY > lastScrollY) {
        scrollDirection = 1;
    } else if (currentY < lastScrollY) {
        scrollDirection = -1;
    }

    lastScrollY = currentY;
}, { passive: true });

window.addEventListener("resize", createObserver);

createObserver();
