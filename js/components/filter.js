import { renderCards } from "./createCard.js";

const checkboxes = document.querySelectorAll("input.custom-checkbox__field");
const radios = document.querySelectorAll("input[name='status']");
const sortSelect = document.querySelector(".catalog__sort-select");

export function initFilters(data) {
  const products = data;

  renderCards(products);
  updateCategoryCounts(products);

  // слушаем чекбоксы
  checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
      applyAndRender();
    });
  });

  // слушаем радиокнопки
  radios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      applyAndRender();
    });
  });

  // слушаем селект
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      applyAndRender();
    });
  }

  // получаем выбранные категории
  function getSelectedTypes() {
    let selected = [];
    checkboxes.forEach(function (checkbox) {
      if (checkbox.checked) {
        selected.push(checkbox.value);
      }
    });
    return selected;
  }

  // получаем выбранный статус
  function getSelectedStatus() {
    let checkedRadio = document.querySelector("input[name='status']:checked");
    if (checkedRadio) {
      return checkedRadio.value;
    }
    return "all-item";
  }

  // применяем фильтры
  function applyFilters(list) {
    let selectedTypes = getSelectedTypes();
    let selectedStatus = getSelectedStatus();

    return list.filter(function (item) {
      // проверка категории
      let typeMatch = true;
      if (selectedTypes.length > 0) {
        typeMatch = item.type.some(function (type) {
          return selectedTypes.includes(type);
        });
      }

      // проверка наличия
      let available = isAvailable(item);
      if (selectedStatus === "instock") {
        return typeMatch && available;
      } else {
        return typeMatch;
      }
    });
  }

  // сортировка
  function applySort(list) {
    if (!sortSelect) {
      return list;
    }
    let criteria = sortSelect.value;
    let sorted = [...list];

    if (criteria === "price-min") {
      sorted.sort(function (a, b) {
        return a.price.new - b.price.new;
      });
    }
    if (criteria === "price-max") {
      sorted.sort(function (a, b) {
        return b.price.new - a.price.new;
      });
    }
    if (criteria === "rating-max") {
      sorted.sort(function (a, b) {
        return b.rating - a.rating;
      });
    }
    return sorted;
  }

  // общая функция
  function applyAndRender() {
    let filtered = applyFilters(products);
    let sorted = applySort(filtered);
    renderCards(sorted);
    updateCategoryCounts(products);
  }
}

// проверка есть ли товар в наличии
function isAvailable(item) {
  let counts = Object.values(item.availability);
  return counts.some(function (count) {
    return count > 0;
  });
}

// подсчёт количества товаров по категориям
function updateCategoryCounts(products) {
  let categoryCount = {};

  products.forEach(function (item) {
    item.type.forEach(function (type) {
      if (categoryCount[type]) {
        categoryCount[type]++;
      } else {
        categoryCount[type] = 1;
      }
    });
  });

  checkboxes.forEach(function (checkbox) {
    let label = checkbox.closest(".custom-checkbox").querySelector("label");
    let countEl = label.querySelector(".custom-checkbox__count");
    if (countEl) {
      countEl.textContent = categoryCount[checkbox.value] || 0;
    }
  });
}
