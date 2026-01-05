// language
function updateLanguageLabel() {
    const selector = document.getElementById('language-selector');
    const selectedLanguage = selector.options[selector.selectedIndex].text;
    selector.setAttribute('title', selectedLanguage);
}
// Initialize with the default selected language
document.addEventListener('DOMContentLoaded', updateLanguageLabel);

// text appearence 
document.addEventListener("DOMContentLoaded", function () {
    const textElement = document.getElementById("text");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When the element is in view, add the 'visible' class
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.5 }); // Trigger when at least 50% of the element is in the viewport

    observer.observe(textElement);
});

// cards apparence
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }, {
        threshold: 0.1 // Adjust this threshold as needed
    });

    cards.forEach((card) => observer.observe(card));
});
// active page
document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop(); // Get current page name
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        if (link.getAttribute("href").includes(currentPage)) {
            link.classList.add("active");
        }
    });
});


  