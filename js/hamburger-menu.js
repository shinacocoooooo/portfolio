const openBtn = document.querySelector(".openbtn");
const navLists = document.querySelector(".navigation-hambergur");

openBtn.addEventListener("click", () => {
    openBtn.classList.toggle("active");
    navLists.classList.toggle("panelactive");
});