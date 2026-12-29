// ============================================================
// 1. DATA: Indian States & Union Territories with city coords
//    Each city has its latitude (lat) and longitude (lon)
//    so we can ask Open-Meteo for its live weather.
// ============================================================
const INDIA_LOCATIONS = {
  "Andaman and Nicobar Islands": [
    { name: "Sri Vijaya Puram (Port Blair)", lat: 11.6234, lon: 92.7265 }
  ],
  "Andhra Pradesh": [
    { name: "Amaravati", lat: 16.5131, lon: 80.5165 },
    { name: "Visakhapatnam", lat: 17.6868, lon: 83.2185 },
    { name: "Vijayawada", lat: 16.5062, lon: 80.6480 }
  ],
  "Arunachal Pradesh": [
    { name: "Itanagar", lat: 27.0844, lon: 93.6053 },
    { name: "Tawang", lat: 27.5861, lon: 91.8594 }
  ],
  "Assam": [
    { name: "Dispur", lat: 26.1433, lon: 91.7898 },
    { name: "Guwahati", lat: 26.1445, lon: 91.7362 },
    { name: "Dibrugarh", lat: 27.4728, lon: 94.9120 }
  ],
  "Bihar": [
    { name: "Patna", lat: 25.5941, lon: 85.1376 },
    { name: "Gaya", lat: 24.7955, lon: 85.0002 },
    { name: "Bhagalpur", lat: 25.2425, lon: 86.9842 }
  ],
  "Chandigarh": [
    { name: "Chandigarh", lat: 30.7333, lon: 76.7794 }
  ],
  "Chhattisgarh": [
    { name: "Raipur", lat: 21.2514, lon: 81.6296 },
    { name: "Bilaspur", lat: 22.0797, lon: 82.1409 }
  ],
  "Dadra and Nagar Haveli and Daman and Diu": [
    { name: "Daman", lat: 20.3974, lon: 72.8328 },
    { name: "Silvassa", lat: 20.2763, lon: 73.0083 }
  ],
  "Delhi": [
    { name: "New Delhi", lat: 28.6139, lon: 77.2090 }
  ],
  "Goa": [
    { name: "Panaji", lat: 15.4909, lon: 73.8278 },
    { name: "Margao", lat: 15.2832, lon: 73.9862 },
    { name: "Vasco da Gama", lat: 15.3982, lon: 73.8113 }
  ],
  "Gujarat": [
    { name: "Gandhinagar", lat: 23.2156, lon: 72.6369 },
    { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
    { name: "Surat", lat: 21.1702, lon: 72.8311 }
  ],
  "Haryana": [
    { name: "Chandigarh", lat: 30.7333, lon: 76.7794 },
    { name: "Gurugram", lat: 28.4595, lon: 77.0266 },
    { name: "Faridabad", lat: 28.4089, lon: 77.3178 }
  ],
  "Himachal Pradesh": [
    { name: "Shimla", lat: 31.1048, lon: 77.1734 },
    { name: "Manali", lat: 32.2432, lon: 77.1892 },
    { name: "Dharamshala", lat: 32.2190, lon: 76.3234 }
  ],
  "Jammu and Kashmir": [
    { name: "Srinagar", lat: 34.0837, lon: 74.7973 },
    { name: "Jammu", lat: 32.7266, lon: 74.8570 }
  ],
  "Jharkhand": [
    { name: "Ranchi", lat: 23.3441, lon: 85.3096 },
    { name: "Jamshedpur", lat: 22.8046, lon: 86.2029 },
    { name: "Dhanbad", lat: 23.7957, lon: 86.4304 }
  ],
  "Karnataka": [
    { name: "Bengaluru", lat: 12.9716, lon: 77.5946 },
    { name: "Mysuru", lat: 12.2958, lon: 76.6394 },
    { name: "Mangaluru", lat: 12.9141, lon: 74.8560 }
  ],
  "Kerala": [
    { name: "Thiruvananthapuram", lat: 8.5241, lon: 76.9366 },
    { name: "Kochi", lat: 9.9312, lon: 76.2673 },
    { name: "Kozhikode", lat: 11.2588, lon: 75.7804 }
  ],
  "Ladakh": [
    { name: "Leh", lat: 34.1526, lon: 77.5771 },
    { name: "Kargil", lat: 34.5539, lon: 76.1349 }
  ],
  "Lakshadweep": [
    { name: "Kavaratti", lat: 10.5667, lon: 72.6417 }
  ],
  "Madhya Pradesh": [
    { name: "Bhopal", lat: 23.2599, lon: 77.4126 },
    { name: "Indore", lat: 22.7196, lon: 75.8577 },
    { name: "Jabalpur", lat: 23.1815, lon: 79.9864 }
  ],
  "Maharashtra": [
    { name: "Mumbai", lat: 19.0760, lon: 72.8777 },
    { name: "Pune", lat: 18.5204, lon: 73.8567 },
    { name: "Nagpur", lat: 21.1458, lon: 79.0882 }
  ],
  "Manipur": [
    { name: "Imphal", lat: 24.8170, lon: 93.9368 }
  ],
  "Meghalaya": [
    { name: "Shillong", lat: 25.5788, lon: 91.8933 },
    { name: "Cherrapunji", lat: 25.2702, lon: 91.7323 }
  ],
  "Mizoram": [
    { name: "Aizawl", lat: 23.7271, lon: 92.7176 }
  ],
  "Nagaland": [
    { name: "Kohima", lat: 25.6751, lon: 94.1086 },
    { name: "Dimapur", lat: 25.9091, lon: 93.7266 }
  ],
  "Odisha": [
    { name: "Bhubaneswar", lat: 20.2961, lon: 85.8245 },
    { name: "Cuttack", lat: 20.4625, lon: 85.8830 },
    { name: "Puri", lat: 19.8135, lon: 85.8312 }
  ],
  "Puducherry": [
    { name: "Puducherry", lat: 11.9416, lon: 79.8083 }
  ],
  "Punjab": [
    { name: "Chandigarh", lat: 30.7333, lon: 76.7794 },
    { name: "Amritsar", lat: 31.6340, lon: 74.8723 },
    { name: "Ludhiana", lat: 30.9010, lon: 75.8573 }
  ],
  "Rajasthan": [
    { name: "Jaipur", lat: 26.9124, lon: 75.7873 },
    { name: "Udaipur", lat: 24.5854, lon: 73.7125 },
    { name: "Jodhpur", lat: 26.2389, lon: 73.0243 }
  ],
  "Sikkim": [
    { name: "Gangtok", lat: 27.3389, lon: 88.6065 }
  ],
  "Tamil Nadu": [
    { name: "Chennai", lat: 13.0827, lon: 80.2707 },
    { name: "Coimbatore", lat: 11.0168, lon: 76.9558 },
    { name: "Madurai", lat: 9.9252, lon: 78.1198 }
  ],
  "Telangana": [
    { name: "Hyderabad", lat: 17.3850, lon: 78.4867 },
    { name: "Warangal", lat: 17.9689, lon: 79.5941 }
  ],
  "Tripura": [
    { name: "Agartala", lat: 23.8315, lon: 91.2868 }
  ],
  "Uttar Pradesh": [
    { name: "Lucknow", lat: 26.8467, lon: 80.9462 },
    { name: "Agra", lat: 27.1767, lon: 78.0081 },
    { name: "Varanasi", lat: 25.3176, lon: 82.9739 }
  ],
  "Uttarakhand": [
    { name: "Dehradun", lat: 30.3165, lon: 78.0322 },
    { name: "Nainital", lat: 29.3919, lon: 79.4542 },
    { name: "Haridwar", lat: 29.9457, lon: 78.1642 }
  ],
  "West Bengal": [
    { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
    { name: "Darjeeling", lat: 27.0410, lon: 88.2663 },
    { name: "Siliguri", lat: 26.7271, lon: 88.3953 }
  ]
};

// ============================================================
// 2. GRAB HTML ELEMENTS SO JAVASCRIPT CAN UPDATE THEM
// ============================================================
const stateSelect = document.getElementById("state-select");
const citySelect = document.getElementById("city-select");
const refreshBtn = document.getElementById("refresh-btn");
const unitToggleBtn = document.getElementById("unit-toggle");

const statusEl = document.getElementById("status");
const weatherCard = document.getElementById("weather-card");
const locationNameEl = document.getElementById("location-name");
const weatherDescEl = document.getElementById("weather-desc");
const weatherIconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const updatedTimeEl = document.getElementById("updated-time");

// Keep track of the current temperature unit and latest weather data
let unit = "C";
let lastWeather = null;

// ============================================================
// 3. HELPER: Turn Open-Meteo weather code into text + emoji
// ============================================================
function getWeatherInfo(code) {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code === 1) return { text: "Mainly clear", icon: "🌤️" };
  if (code === 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Overcast", icon: "☁️" };
  if (code === 45 || code === 48) return { text: "Foggy", icon: "🌫️" };
  if (code >= 51 && code <= 57) return { text: "Drizzle", icon: "🌦️" };
  if (code >= 61 && code <= 67) return { text: "Rain", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { text: "Snow", icon: "❄️" };
  if (code >= 80 && code <= 82) return { text: "Rain showers", icon: "🌦️" };
  if (code >= 85 && code <= 86) return { text: "Snow showers", icon: "🌨️" };
  if (code >= 95) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Weather update", icon: "🌡️" };
}

// Convert Celsius to Fahrenheit when needed
function formatTemp(celsius) {
  if (unit === "F") {
    const fahrenheit = (celsius * 9) / 5 + 32;
    return `${fahrenheit.toFixed(1)}°F`;
  }
  return `${celsius.toFixed(1)}°C`;
}

// Show a status message (loading or error)
function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? "status error" : "status";
  statusEl.hidden = false;
}

function hideStatus() {
  statusEl.hidden = true;
}

// ============================================================
// 4. FILL THE DROPDOWNS
// ============================================================
function populateStates() {
  const states = Object.keys(INDIA_LOCATIONS).sort();
  stateSelect.innerHTML = "";

  for (const state of states) {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  }

  // Pick Delhi as the starting default
  stateSelect.value = "Delhi";
  populateCities("Delhi");
}

function populateCities(stateName) {
  const cities = INDIA_LOCATIONS[stateName];
  citySelect.innerHTML = "";

  cities.forEach((city, index) => {
    const option = document.createElement("option");
    option.value = index; // Save array index so we can easily find lat/lon
    option.textContent = city.name;
    citySelect.appendChild(option);
  });
}

// ============================================================
// 5. DISPLAY WEATHER DATA ON THE PAGE
// ============================================================
function renderWeather() {
  if (!lastWeather) return;

  const { cityName, stateName, current } = lastWeather;
  const info = getWeatherInfo(current.weather_code);

  locationNameEl.textContent = `${cityName}, ${stateName}`;
  weatherDescEl.textContent = info.text;
  weatherIconEl.textContent = info.icon;
  temperatureEl.textContent = formatTemp(current.temperature_2m);
  feelsLikeEl.textContent = formatTemp(current.apparent_temperature);
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;

  const timeText = current.time.replace("T", " ");
  updatedTimeEl.textContent = `Updated: ${timeText} IST`;

  unitToggleBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
  weatherCard.hidden = false;
}

// ============================================================
// 6. FETCH LIVE WEATHER FROM THE OPEN-METEO API
// ============================================================
async function fetchWeather() {
  const stateName = stateSelect.value;
  const cityIndex = Number(citySelect.value);
  const city = INDIA_LOCATIONS[stateName][cityIndex];

  // Build the API URL with the selected city's coordinates
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${city.lat}` +
    `&longitude=${city.lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
    `&timezone=Asia%2FKolkata`;

  showStatus(`Loading weather for ${city.name}...`);

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    // Save the result so the °C / °F button can re-render without refetching
    lastWeather = {
      cityName: city.name,
      stateName,
      current: data.current
    };

    hideStatus();
    renderWeather();
  } catch (error) {
    weatherCard.hidden = true;
    showStatus("Could not load weather data. Please check your internet connection and try again.", true);
    console.error("Weather API error:", error);
  }
}

// ============================================================
// 7. LISTEN FOR USER ACTIONS
// ============================================================
stateSelect.addEventListener("change", () => {
  populateCities(stateSelect.value);
  fetchWeather();
});

citySelect.addEventListener("change", () => {
  fetchWeather();
});

refreshBtn.addEventListener("click", () => {
  fetchWeather();
});

unitToggleBtn.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  renderWeather();
});

// Start the app when the page loads
populateStates();
fetchWeather();
