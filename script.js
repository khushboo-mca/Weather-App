// ======== DOM ELEMENTS =========
const startBtn = document.getElementById("startBtn");
const homeBtn = document.getElementById("homeBtn");
const searchIcon = document.getElementById("searchIcon");
const inputField = document.getElementById("inputfield");

const mainBox = document.querySelector(".mainbox");
const errorBox = document.querySelector(".errorBox");

const temper = document.getElementById("temper");
const city = document.getElementById("city");
const description = document.getElementById("description");
const humidityPer = document.getElementById("humidityper");
const iconBox = document.getElementById("weatherIcon");

// ======== API KEY =========
const apiKey = "0f25d8a51cf053b2941f77a3741446f4";

// ======== Weather Icons Mapping =========
const weatherIcons = {
  clouds: "images/cloud.jpg",
  clear: "images/clear.jpg",
  rain: "images/rain.jpg",
  drizzle: "images/drizzle.webp",
  snow: "images/snow.jpg",
  mist: "images/mist.jpg",
  wind: "images/wind.jpg",
  haze: "images/haze.jpg",
  humidity: "images/humidity.jpg",
};

// ======== Fetch Weather Function =========
async function fetchWeather(cityName) {
  if (!cityName) return;

  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(apiURL);
    if (!response.ok) {
      mainBox.style.display = "none";
      errorBox.style.display = "block";
      return;
    }

    const data = await response.json();

    // ===== Update UI =====
    city.innerText = data.name;
    temper.innerText = `${Math.round(data.main.temp)}°C`;
    humidityPer.innerText = `${data.main.humidity}%`;
    description.innerText = data.weather[0].description;

    // ===== Update Weather Icon =====
    const weatherMain = data.weather[0].main.toLowerCase();
    iconBox.src = weatherIcons[weatherMain] || "images/clear.jpg";

    // Show main box, hide error
    mainBox.style.display = "block";
    errorBox.style.display = "none";

  } catch (error) {
    console.error(error);
    mainBox.style.display = "none";
    errorBox.style.display = "block";
  }
}

// ======== Event Listeners =========
startBtn.addEventListener("click", () => fetchWeather("New York"));
homeBtn.addEventListener("click", () => fetchWeather("New York"));

searchIcon.addEventListener("click", () => {
  const cityName = inputField.value.trim();
  if (cityName) {
    fetchWeather(cityName);
    inputField.value = "";
  }
});

inputField.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    const cityName = inputField.value.trim();
    if (cityName) {
      fetchWeather(cityName);
      inputField.value = "";
    }
  }
});

// ======== Load default weather on page load =========
window.addEventListener("load", () => fetchWeather("New York"));
