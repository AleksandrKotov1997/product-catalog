const container = document.querySelector(".basket");
const btn = document.querySelector(".header__user-btn");
const counter = document.querySelector(".header__user-count");
counter.style.display = "none";

const titleEmpty = document.querySelector(".basket__empty-block");
const basketList = document.querySelector(".basket__list");

export let basketItems = [];

export function initBasket(data, containerWrap) {
  containerWrap.addEventListener("click", (event) => {
    const inBasket = event.target.closest(".product-card__link.btn.btn--icon");
    if (inBasket) {
      const id = inBasket.dataset.id;
      const product = data.find((item) => String(item.id) === id);
      basketItems.push(product);
      updateBasketView();
    }
  });
}

btn.addEventListener("click", () => {
  container.classList.toggle("basket--active");
});

export function updateBasketView() {
  if (basketItems.length > 0) {
    titleEmpty.style.display = "none";
  } else {
    titleEmpty.style.display = "block";
  }
  basketList.innerHTML = "";

  for (let index = 0; index < basketItems.length; index++) {
    const liBasket = document.createElement("li");
    liBasket.classList.add("basket__item");

    const nameBasket = document.createElement("span");
    nameBasket.classList.add("basket__name");
    nameBasket.textContent = basketItems[index].name;

    const basketImgDiv = document.createElement("div");
    basketImgDiv.classList.add("basket__img");

    const imgBasket = document.createElement("img");
    imgBasket.src = basketItems[index].image;
    imgBasket.setAttribute("height", "60");
    imgBasket.setAttribute("width", "60");

    const priceBasket = document.createElement("span");
    priceBasket.classList.add("basket__price");
    priceBasket.textContent = basketItems[index].price.new;

    const btnBasket = document.createElement("button");
    btnBasket.classList.add("basket__close");
    btnBasket.setAttribute("type", "button");

    btnBasket.addEventListener("click", () => {
      liBasket.remove();
      basketItems.splice(index, 1);
      updateBasketView();
    });

    const svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgEl.classList.add("main-menu__icon");
    svgEl.setAttribute("width", "24");
    svgEl.setAttribute("height", "24");
    svgEl.setAttribute("aria-hidden", "true");

    const useEl = document.createElementNS("http://www.w3.org/2000/svg", "use");
    useEl.setAttributeNS(
      "http://www.w3.org/1999/xlink",
      "xlink:href",
      "images/sprite.svg#icon-close"
    );

    svgEl.append(useEl);
    btnBasket.append(svgEl);

    basketImgDiv.append(imgBasket);

    liBasket.append(basketImgDiv, nameBasket, priceBasket, btnBasket);
    basketList.append(liBasket);
  }

  if (basketItems.length > 0) {
    const checkoutBtn = document.createElement("a");
    checkoutBtn.classList.add("basket__link", "btn", "btn--big");
    checkoutBtn.href = "#";
    checkoutBtn.textContent = "Перейти к оформлению";
    basketList.append(checkoutBtn);
  }
  if (basketItems.length === 0) {
    counter.style.display = "none";
  } else {
    counter.style.display = "flex";
    counter.textContent = basketItems.length;
  }
}
