const locationCity = document.querySelector(".location__city");
const locationCityName = document.querySelector(".location__city-name");
const locationList = document.querySelector(".location__sublist");
const locationSubLink = document.querySelectorAll(".location__sublink");

if (locationCity && locationList) {
  locationCity.addEventListener("click", () => {
    locationCity.classList.toggle("location__city--active");
  });

  locationSubLink.forEach((el) => {
    el.addEventListener("click", () => {
      locationCityName.textContent = el.textContent;
      locationCity.classList.remove("location__city--active");
    });
  });
}
