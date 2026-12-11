const headerInput = document.querySelector("input.header__input");
const gridCards = document.querySelector("div.grid-cards");
headerInput.addEventListener("change", () => {
  gridCards.classList.toggle("is-annually");
});
