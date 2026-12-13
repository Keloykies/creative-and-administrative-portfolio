/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    /* CLOSE MENU AFTER CLICKING A LINK */

    const navigationLinks = document.querySelectorAll(".navigation a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    /* CLOSE MENU WHEN RETURNING TO DESKTOP */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 650) {

            navigation.classList.remove("show");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ========================================
   SCROLL REVEAL ANIMATIONS
======================================== */

const animatedElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion || !("IntersectionObserver" in window)) {

    animatedElements.forEach(element => {
        element.classList.add("show");
    });

} else {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    animatedElements.forEach(element => {
        observer.observe(element);
    });

}
