document.addEventListener("DOMContentLoaded", function () {
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");

    navToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");
        const isOpen = mainNav.classList.contains("open");
        navToggle.setAttribute("aria-expanded", isOpen);
        navToggle.textContent = isOpen ? "×" : "☰";
    });

    document.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.textContent = "☰";
        });
    });

    const contactForm = document.getElementById("contactForm");
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const message = document.getElementById("customerMessage").value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let valid = true;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("messageError").textContent = "";
        document.getElementById("formStatus").textContent = "";

        if (name.length < 2) {
            document.getElementById("nameError").textContent = "Please enter your name.";
            valid = false;
        }
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Please enter a valid email address.";
            valid = false;
        }
        if (message.length < 5) {
            document.getElementById("messageError").textContent = "Please write a slightly longer message.";
            valid = false;
        }

        if (valid) {
            document.getElementById("formStatus").textContent =
                "Thank you, " + name + "! Your sample message has been submitted successfully.";
            contactForm.reset();
        }
    });
});
