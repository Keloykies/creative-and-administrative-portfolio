
/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    /* OPEN AND CLOSE MENU */

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen.toString()
        );

    });


    /* CLOSE MENU AFTER CLICKING A LINK */

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener("click", event => {

        const clickedInsideMenu = navigation.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });


    /* CLOSE MENU WHEN SCREEN BECOMES DESKTOP SIZE */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 650) {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* ========================================
   SCROLL REVEAL ANIMATIONS
======================================== */

const animatedElements = document.querySelectorAll(`

    .about-intro .section-main-title,
    .about-intro .intro-container > *,

    .skills-section .section-title,
    .skills-section .skill-card,

    .journey-section .section-title,
    .journey-section .journey-subtitle,
    .journey-section .timeline-item

`);


/* CHECK REDUCED MOTION PREFERENCE */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ========================================
   INTERSECTION OBSERVER
======================================== */

if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window
) {

    /* ADD REVEAL CLASS */

    animatedElements.forEach(element => {

        element.classList.add("reveal");

    });


    /* CREATE OBSERVER */

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    /* OBSERVE ELEMENTS */

    animatedElements.forEach(element => {

        observer.observe(element);

    });

} else {

    /* FALLBACK */

    animatedElements.forEach(element => {

        element.classList.add("show");

    });

}
