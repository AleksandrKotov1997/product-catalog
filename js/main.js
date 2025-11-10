import "./components/burger.js";
import "./components/location.js";
import "./components/accordion.js";
import "./components/filter.js";
import "./components/formValidation.js";
import { renderCards } from "./components/createCard.js";
import { initFilters } from "./components/filter.js";
import { initBasket } from "./components/basket.js";
import { getProductsDay } from "./components/sliderDay.js";

window.addEventListener("DOMContentLoaded", () => {
  fetch("./data/data.json")
    .then((response) => response.json())
    .then((data) => {
      renderCards(data);
      initFilters(data);
      const catalogList = document.querySelector(".catalog__list");
      initBasket(data, catalogList);
      getProductsDay(data);
    })
    .catch((error) => {
      console.error("Ошибка при загрузке данных:", error);
    });
});
