const burgerBtn = document.querySelector(".header__catalog-btn");
const burgerMenu = document.querySelector(".main-menu");
const burgerBtnClose = document.querySelector(".main-menu__close");

if (burgerBtn && burgerMenu && burgerBtnClose) {
  burgerBtn.addEventListener("click", () => {
    burgerMenu.classList.toggle("main-menu--active");
  });

  burgerBtnClose.addEventListener("click", () => {
    burgerMenu.classList.remove("main-menu--active");
  });
}
