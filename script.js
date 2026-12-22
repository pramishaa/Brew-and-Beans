
/* ===== Mobile Navigation ===== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

/* Close Navigation After Selecting a Link */
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

/* Automatically Update Copyright Year */
document.getElementById("year").textContent =
    new Date().getFullYear();

/* Coffee Order Buttons */
document.querySelectorAll(".order-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const item = button.dataset.item;

        alert(
            `Thank you for choosing Brew & Bean!\n\n` +
            `${item} has been selected.\n\n` +
            `Please contact the cafe to complete your order.`
        );
    });
});
