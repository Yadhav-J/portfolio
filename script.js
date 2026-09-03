/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   MOBILE MENU
========================================= */

const menuButton = document.getElementById("menuButton");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("show");

        if (navigation.classList.contains("show")) {
            menuButton.textContent = "✕";
        } else {
            menuButton.textContent = "☰";
        }

    });

}


/* =========================================
   CLOSE MOBILE MENU
========================================= */

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navigation) {
            navigation.classList.remove("show");
        }

        if (menuButton) {
            menuButton.textContent = "☰";
        }

    });

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        const target = link.getAttribute("href");

        if (target === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


/* =========================================
   SKILL BAR ANIMATION
========================================= */

const skillBars = document.querySelectorAll(".skill-bar div");

if ("IntersectionObserver" in window) {

    const skillObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const bar = entry.target;

                    const level = bar.getAttribute("data-level");

                    bar.style.width = level + "%";

                    observer.unobserve(bar);

                }

            });

        },
        {
            threshold: 0.5
        }
    );

    skillBars.forEach(function (bar) {
        skillObserver.observe(bar);
    });

}

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .info-box, .timeline-item"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(function (element) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
    });
}


/* =========================================
   BUTTON HOVER EFFECT
========================================= */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(function (button) {

    button.addEventListener("mouseenter", function () {
        button.style.transform = "translateY(-3px)";
    });

    button.addEventListener("mouseleave", function () {
        button.style.transform = "translateY(0)";
    });

});


/* =========================================
   PAGE LOAD
========================================= */

window.addEventListener("load", function () {

    document.body.classList.add("loaded");

    updateActiveNavigation();

});