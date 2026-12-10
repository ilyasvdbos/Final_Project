// Run code after DOM content has loaded
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial API Integration (Open-Meteo public weather API)
  const weatherDisplay = document.getElementById("weather-display");
  const refreshWeatherBtn = document.getElementById("refresh-weather-btn");

  async function fetchCampusWeather() {
    if (!weatherDisplay) return;
    weatherDisplay.textContent = "Fetching weather data...";

    try {
      // Sample coordinates (Liberty, MO area)
      const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=39.2461&longitude=-94.4191&current_weather=true&temperature_unit=fahrenheit"
      );
      const data = await response.json();
      const temp = data.current_weather.temperature;
      const wind = data.current_weather.windspeed;
      weatherDisplay.textContent = `Current Temp: ${temp}°F | Wind: ${wind} mph`;
    } catch (error) {
      weatherDisplay.textContent = "Weather API placeholder (offline or blocked).";
    }
  }

  if (weatherDisplay) {
    fetchCampusWeather();
  }
  if (refreshWeatherBtn) {
    refreshWeatherBtn.addEventListener("click", fetchCampusWeather);
  }

  // 2. Event Filtering on events.html
  const filterButtons = document.querySelectorAll(".filter-btn");
  const eventCards = document.querySelectorAll(".event-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");

      // Update active button state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Show/hide event cards
      eventCards.forEach((card) => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. RSVP Button Toggle on events.html
  const rsvpButtons = document.querySelectorAll(".rsvp-btn");
  rsvpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.textContent === "RSVP") {
        btn.textContent = "Going ✓";
        btn.classList.replace("btn-outline-success", "btn-success");
      } else {
        btn.textContent = "RSVP";
        btn.classList.replace("btn-success", "btn-outline-success");
      }
    });
  });

  // 4. Campus Map Building Directory on map.html
  const buildingButtons = document.querySelectorAll(".building-btn");
  const buildingInfo = document.getElementById("selected-building-info");

  buildingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buildingButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (buildingInfo) {
        buildingInfo.textContent = btn.getAttribute("data-info");
      }
    });
  });
});