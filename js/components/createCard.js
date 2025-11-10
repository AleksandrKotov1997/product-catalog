export { renderCards };

function renderCards(products) {
  const catalog = document.querySelector(".catalog__list");

  catalog.innerHTML = "";
  products.forEach((item) => {
    const card = new Card(
      item.image,
      item.name,
      item.price,
      item.availability,
      item.id,
      "catalog"
    );
    catalog.append(card.render());
  });
}

export class Card {
  constructor(image, name, price, availability, id, context = "catalog") {
    this.image = image;
    this.name = name;
    this.price = price;
    this.availability = availability;
    this.id = id;
    this.context = context;
  }

  render() {
    const liEl = document.createElement("li");

    if (this.context === "catalog") {
      liEl.classList.add("catalog__item");
    } else if (this.context === "day-products") {
      liEl.classList.add("day-products__item", "swiper-slide");
    }

    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const visual = document.createElement("div");
    visual.classList.add("product-card__visual");
    visual.append(this.createImage(), this.showBtns());

    const info = this.createInfo();

    productCard.append(visual, info);
    liEl.append(productCard);

    return liEl;
  }

  showBtns() {
    const wrapBtns = document.createElement("div");
    wrapBtns.classList.add("product-card__more");

    const basketBtn = document.createElement("button");
    basketBtn.textContent = "В корзину";
    basketBtn.classList.add("product-card__link", "btn", "btn--icon");
    basketBtn.setAttribute("data-id", this.id);

    const moreDetailed = document.createElement("button");
    moreDetailed.textContent = "Подробнее";

    moreDetailed.classList.add("product-card__link", "btn", "btn--secondary");

    wrapBtns.append(basketBtn, moreDetailed);

    return wrapBtns;
  }

  createSpan(className, text) {
    const span = document.createElement("span");
    span.classList.add(className);
    span.textContent = text;
    return span;
  }

  createImage() {
    const img = document.createElement("img");
    img.src = this.image;
    return img;
  }

  createHeader() {
    const h2 = document.createElement("h2");
    h2.classList.add("product-card__title");
    h2.textContent = this.name;
    return h2;
  }

  createPriceBlock(price) {
    const oldWrapper = document.createElement("span");
    oldWrapper.classList.add("product-card__old");
    oldWrapper.append(
      this.createSpan("product-card__old-number", String(price.old)),
      this.createSpan("product-card__old-add", " ₽")
    );

    const newWrapper = document.createElement("span");
    newWrapper.classList.add("product-card__price");
    newWrapper.append(
      this.createSpan("product-card__price-number", String(price.new)),
      this.createSpan("product-card__price-add", " ₽")
    );

    return { oldWrapper, newWrapper };
  }

  createInfo() {
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("product-card__info");

    const header = this.createHeader();
    const price = this.createPriceBlock(this.price);
    const tooltip = this.createTooltipContent();

    infoDiv.append(header, price.oldWrapper, price.newWrapper, tooltip);
    return infoDiv;
  }

  createTooltipContent() {
    const tooltipEl = document.createElement("div");
    tooltipEl.classList.add("product-card__tooltip", "tooltip");

    const btnTooltip = document.createElement("button");
    btnTooltip.classList.add("tooltip__btn");

    const img = document.createElement("img");
    img.src = "images/sprite/icon-i.svg";
    img.classList.add("tooltip__icon");
    btnTooltip.append(img);

    tooltipEl.append(btnTooltip);

    const divContentTooltip = document.createElement("div");
    divContentTooltip.classList.add("tooltip__content");

    const spanTextTooltip = document.createElement("span");
    spanTextTooltip.classList.add("tooltip__text");
    spanTextTooltip.textContent = "Наличие товара по городам";

    const ulTooltipContent = document.createElement("ul");
    ulTooltipContent.classList.add("tooltip__list");

    const objValue = Object.entries(this.availability);
    objValue.forEach((item) => {
      const itemLiTooltip = document.createElement("li");
      itemLiTooltip.classList.add("tooltip__item");

      const spanText = document.createElement("span");
      spanText.classList.add("tooltip__text");

      const spanTooltip = document.createElement("span");
      spanTooltip.classList.add("tooltip__count");

      const cityName = item[0];
      spanText.textContent =
        cityName.charAt(0).toUpperCase() + cityName.slice(1);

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

    return tooltipEl;
  }
}
