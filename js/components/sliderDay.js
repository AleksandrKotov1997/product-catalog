import {
  basketItems,
  initBasket,
  updateBasketView,
} from "../components/basket.js";
import { Card } from "../components/createCard.js";

export function getProductsDay(data) {
  const ulEl = document.querySelector(".day-products__list");

  const dayProducts = data.filter((item) => item.goodsOfDay);

  dayProducts.forEach((item) => {
    const card = new Card(
      item.image,
      item.name,
      item.price,
      item.availability,
      item.id,
      "day-products"
    );
    const cardEl = card.render();
    ulEl.append(cardEl);
  });

  initDayProductsSlider();
  initBasket(data, ulEl);
}

function createTooltipContent(productData) {
  const tooltipWrap = document.createElement("div");
  tooltipWrap.classList.add("product-card__tooltip", "tooltip");

  const btnTooltip = document.createElement("button");
  btnTooltip.classList.add("tooltip__btn");

  const img = document.createElement("img");
  img.src = "images/sprite/icon-i.svg";
  img.classList.add("tooltip__icon");
  btnTooltip.append(img);

  const divContentTooltip = document.createElement("div");
  divContentTooltip.classList.add("tooltip__content");

  const spanTextTooltip = document.createElement("span");
  spanTextTooltip.classList.add("tooltip__text");
  spanTextTooltip.textContent = "Наличие товара по городам";

  const ulTooltipContent = document.createElement("ul");
  ulTooltipContent.classList.add("tooltip__list");

  const objValue = Object.entries(productData.availability);
  objValue.forEach((item) => {
    const itemLiTooltip = document.createElement("li");
    itemLiTooltip.classList.add("tooltip__item");

    const spanText = document.createElement("span");
    spanText.classList.add("tooltip__text");

    const spanTooltip = document.createElement("span");
    spanTooltip.classList.add("tooltip__count");

    const cityName = item[0];
    spanText.textContent = cityName.charAt(0).toUpperCase() + cityName.slice(1);

    spanTooltip.textContent = item[1];

    itemLiTooltip.append(spanText, spanTooltip);
    ulTooltipContent.append(itemLiTooltip);
  });

  divContentTooltip.append(spanTextTooltip, ulTooltipContent);

  tippy(btnTooltip, {
    content: divContentTooltip.innerHTML,
    allowHTML: true,
    placement: "top",
    theme: "light",
  });
  tooltipWrap.append(btnTooltip);
  return tooltipWrap;
}

function initDayProductsSlider() {
  new Swiper(".day-products__slider", {
    slidesPerView: 4,
    spaceBetween: 20,
    navigation: {
      nextEl: ".day-products__navigation-btn--next",
      prevEl: ".day-products__navigation-btn--prev",
    },
  });
}
