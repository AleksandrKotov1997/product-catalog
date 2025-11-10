const accordionBtn = document.querySelectorAll(".accordion__btn");

accordionBtn.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const isActive = event.currentTarget.classList.contains(
      "accordion__btn--active"
    );

    accordionBtn.forEach((button) => {
      button.classList.remove("accordion__btn--active");
      button.nextElementSibling.style.display = "none";
    });

    if (!isActive) {
      event.currentTarget.classList.add("accordion__btn--active");
      event.currentTarget.nextElementSibling.style.display = "flex";
    }
  });
});
