// =================================
// CRYPTEX - Main JavaScript
// =================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("CRYPTEX Platform Loaded Successfully");

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});