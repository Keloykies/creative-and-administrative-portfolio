
// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


// ========================================
// CLOSE MENU AFTER CLICKING A LINK
// ========================================

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("show");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ========================================
// RESPONSIVE GRADIENT TITLE
// EACH WRAPPED LINE GETS ITS OWN GRADIENT
// ========================================

const gradientSources = document.querySelectorAll(
    ".gradient-title .gradient-source"
);


function createGradientLines(element) {

    // Save the original text only once
    if (!element.dataset.originalText) {

        element.dataset.originalText = element.textContent
            .replace(/\s+/g, " ")
            .trim();

    }

    const originalText = element.dataset.originalText;

    if (!originalText) return;

    // Get the actual styling of the title
    const computedStyle = window.getComputedStyle(element);

    const availableWidth = element.clientWidth;

    if (!availableWidth) return;

    // Create an invisible measurement container
    const measure = document.createElement("div");

    measure.style.position = "absolute";
    measure.style.visibility = "hidden";
    measure.style.pointerEvents = "none";

    measure.style.width = availableWidth + "px";

    measure.style.fontFamily = computedStyle.fontFamily;
    measure.style.fontSize = computedStyle.fontSize;
    measure.style.fontWeight = computedStyle.fontWeight;
    measure.style.fontStyle = computedStyle.fontStyle;
    measure.style.letterSpacing = computedStyle.letterSpacing;
    measure.style.lineHeight = computedStyle.lineHeight;

    measure.style.whiteSpace = "normal";
    measure.style.textAlign = "left";

    measure.style.left = "-9999px";
    measure.style.top = "0";

    document.body.appendChild(measure);


    // Divide the text into individual words
    const words = originalText.split(/\s+/);

    const wordElements = [];

    words.forEach(word => {

        const wordElement = document.createElement("span");

        wordElement.textContent = word;

        wordElement.style.display = "inline-block";
        wordElement.style.marginRight = "0.28em";

        measure.appendChild(wordElement);

        wordElements.push(wordElement);

    });


    // Group words according to their actual visual line
    const lines = [];

    let currentLine = [];
    let previousTop = null;

    wordElements.forEach(wordElement => {

        const currentTop = wordElement.offsetTop;

        if (
            previousTop !== null &&
            currentTop !== previousTop
        ) {

            lines.push(currentLine);

            currentLine = [];

        }

        currentLine.push(wordElement.textContent);

        previousTop = currentTop;

    });

    if (currentLine.length > 0) {
        lines.push(currentLine);
    }


    // Remove the invisible measurement container
    document.body.removeChild(measure);


    // Rebuild the title using separate gradient lines
    element.replaceChildren();

    lines.forEach(wordsInLine => {

        const line = document.createElement("span");

        line.className = "gradient-line";

        line.textContent = wordsInLine.join(" ");

        element.appendChild(line);

    });

}


// ========================================
// UPDATE ALL GRADIENT TITLES
// ========================================

function updateGradientTitles() {

    gradientSources.forEach(element => {

        createGradientLines(element);

    });

}


// ========================================
// AUTOMATIC RESIZING
// ========================================

// Recalculate when the browser window changes size
window.addEventListener("resize", updateGradientTitles);


// Recalculate when the page finishes loading
window.addEventListener("load", updateGradientTitles);


// Recalculate after Google Fonts finish loading
if (document.fonts && document.fonts.ready) {

    document.fonts.ready.then(() => {

        updateGradientTitles();

    });

}


// Observe title containers for width changes
if ("ResizeObserver" in window) {

    const titleObserver = new ResizeObserver(() => {

        updateGradientTitles();

    });

    gradientSources.forEach(element => {

        titleObserver.observe(element);

    });

}


// Initial rendering
updateGradientTitles();
