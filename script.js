// Initialize Lenis for buttery smooth scrolling (Lagom style)
const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical', 
    gestureDirection: 'vertical', 
    smooth: true,
    mouseMultiplier: 0.8,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Darken Navbar on scroll if needed, though mix-blend-mode handles it nicely
    // Custom Cursor
    const cursor = document.querySelector('.cursor-dot');
    if (cursor) {
        cursor.style.display = 'block';
        window.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
        });

        // Hover effect for links
        const links = document.querySelectorAll('a, button');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 3, duration: 0.3 });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, duration: 0.3 });
            });
        });
    }

    // Hero Image Parallax (scales down and moves down slightly)
    gsap.to(".hero-image", {
        scale: 1.1,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Project Cards Image Parallax
    const projectImages = document.querySelectorAll('.project-img');
    projectImages.forEach(img => {
        gsap.to(img, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Break Image Parallax
    gsap.to(".break-img", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: ".image-break",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Parallel Scroll columns (Lagom effect)
    // Only apply on non-mobile devices
    let matchMedia = gsap.matchMedia();

    matchMedia.add("(min-width: 769px)", () => {
        // Move the right column at a different speed compared to the left
        gsap.to(".col-right", {
            y: -150, 
            ease: "none",
            scrollTrigger: {
                trigger: ".parallel-scroll-wrap",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
        
        gsap.to(".col-left", {
            y: 50, 
            ease: "none",
            scrollTrigger: {
                trigger: ".parallel-scroll-wrap",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
});
