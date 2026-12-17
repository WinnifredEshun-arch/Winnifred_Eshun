// FEATURE 1: MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        });
    });
}


// FEATURE 2: CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("formFeedback");

        if (!name || !email || !message) {
            feedback.textContent = "Please complete all fields.";
            feedback.style.color = "red";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.style.color = "red";
            return;
        }

        feedback.textContent =
            "Thank you, " + name +
            "! Your form has been validated successfully. " +
            "Please note that this demonstration does not send messages.";

        feedback.style.color = "green";

        contactForm.reset();
    });
}


// FEATURE 3: PORTFOLIO CONTENT FILTERING

const portfolioGrid = document.getElementById("portfolioGrid");

if (portfolioGrid) {
    const cards = portfolioGrid.querySelectorAll(".portfolio-card");

    const filterContainer = document.createElement("div");
    filterContainer.className = "filter-buttons";

    const categories = ["all", "interests", "goals", "values"];

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent =
            category.charAt(0).toUpperCase() + category.slice(1);

        button.className = "filter-btn";

        if (category === "all") {
            button.classList.add("selected");
        }

        button.addEventListener("click", function () {
            document.querySelectorAll(".filter-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            cards.forEach(card => {
                const matches =
                    category === "all" ||
                    card.dataset.category === category;

                card.style.display = matches ? "block" : "none";
            });
        });

        filterContainer.appendChild(button);
    });

    portfolioGrid.parentNode.insertBefore(
        filterContainer,
        portfolioGrid
    );
}