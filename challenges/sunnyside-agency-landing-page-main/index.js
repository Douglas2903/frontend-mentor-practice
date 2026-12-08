const menuButton = document.querySelector('button.menu-toggle');
menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === "true";
    menuButton.setAttribute('aria-expanded', String(!isOpen));
});