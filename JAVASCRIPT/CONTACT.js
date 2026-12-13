
/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MENU AFTER CLICKING A LINK

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });


    // CLOSE MENU WHEN RESIZING TO DESKTOP

    window.addEventListener("resize", function () {

        if (window.innerWidth > 650) {

            navigation.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("show");

    });

}


/* ========================================
   CONTACT FORM SUBMISSION
======================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = document.getElementById("submitButton");
        const formStatus = document.getElementById("formStatus");

        const formEndpoint = "https://formspree.io/f/mrpkbyrb";


        // CHECK IF FORMSPREE IS CONNECTED

        if (formEndpoint.includes("YOUR_FORM_ID")) {

            formStatus.textContent =
                "The contact form is not connected yet. Please configure its Formspree endpoint.";

            formStatus.className = "form-status error";

            return;

        }


        // DISABLE BUTTON WHILE SENDING

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";
        formStatus.className = "form-status";


        try {

            const response = await fetch(formEndpoint, {

                method: "POST",

                body: new FormData(contactForm),

                headers: {
                    "Accept": "application/json"
                }

            });


            const result = await response.json();


            if (response.ok) {

                formStatus.textContent =
                    "Your message has been sent successfully! Thank you for contacting me.";

                formStatus.className = "form-status success";

                contactForm.reset();

            } else {

                const errorMessage = result.errors
                    ? result.errors.map(error => error.message).join(" ")
                    : "Please check your information and try again.";

                throw new Error(errorMessage);

            }

        } catch (error) {

            formStatus.textContent =
                "Sorry, your message could not be sent. " + error.message;

            formStatus.className = "form-status error";

        } finally {

            submitButton.disabled = false;

            submitButton.textContent = "Send Message ↗";

        }

    });

}
