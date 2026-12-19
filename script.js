
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const status = document.getElementById("form-status");

        status.textContent =
            "Thank you! Your form has been validated.";

        form.reset();
    });
}
