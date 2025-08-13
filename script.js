// script.js

// DOM Element Selectors
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');
const weatherAnimationContainer = document.getElementById('weather-animation-container');
const forecastDisplay = document.getElementById('forecast-display');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const recentSearchesContainer = document.getElementById('recent-searches');
const themeToggler = document.getElementById('theme-toggler');

// API Configuration
const API_KEY = config.apiKey;
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// --- Event Listeners ---

// Event listener for form submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
    cityInput.value = '';
});

// Event listener for theme toggler
themeToggler.addEventListener('change', () => {
    const isChecked = themeToggler.checked;
    if (isChecked) {
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});

// --- Core Functions ---

/**
 * Fetches weather data from the OpenWeatherMap API for a given city.
 * @param {string} city - The name of the city to search for.
 */
async function getWeatherData(city) {
    // Show loader and hide previous data/errors
    loader.classList.remove('d-none');
    weatherDisplay.classList.add('d-none');
    forecastDisplay.classList.add('d-none');
    errorMessage.classList.add('d-none');

    try {
        // Fetch both current weather and forecast data concurrently
        const [currentWeatherResponse, forecastResponse] = await Promise.all([
            fetch(`${CURRENT_WEATHER_URL}?q=${city}&appid=${API_KEY}&units=metric`),
            fetch(`${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        ]);

        if (!currentWeatherResponse.ok) {
            throw new Error(`City not found or API error (${currentWeatherResponse.status})`);
        }
        if (!forecastResponse.ok) {
            // Don't treat forecast error as fatal, just log it. Current weather is primary.
            console.error("Could not fetch forecast data.");
        }

        const currentWeatherData = await currentWeatherResponse.json();
        const forecastData = await forecastResponse.json();

        updateUI(currentWeatherData);
        updateForecastUI(forecastData);
        saveSearch(city);
    } catch (error) {
        handleError(error.message);
    } finally {
        // Hide loader
        loader.classList.add('d-none');
    }
}

/**
 * Updates the UI with the fetched weather data.
 * @param {object} data - The weather data object from the API.
 */
function updateUI(data) {
    const weatherIconContainer = document.getElementById('weather-icon');

    // Extract data
    const cityName = data.name;
    const temperature = `${Math.round(data.main.temp)}°C`;
    const description = data.weather[0].description.replace(/\b\w/g, char => char.toUpperCase()); // Capitalize first letter of each word
    const humidity = `${data.main.humidity}%`;
    const windSpeed = `${(data.wind.speed * 3.6).toFixed(1)} km/h`; // Convert m/s to km/h
    const condition = data.weather[0].main;
    const weatherIcon = getWeatherIcon(condition);

    // Add a class to the container for CSS animations
    weatherIconContainer.className = 'weather-icon my-3'; // Reset classes first
    weatherIconContainer.classList.add(`weather-is-${condition.toLowerCase()}`);
    //Clear existing animations
    weatherAnimationContainer.innerHTML = '';

    // Update DOM elements
    document.getElementById('city-name').textContent = cityName;
    document.getElementById('temperature').textContent = temperature;
    document.getElementById('weather-description').textContent = description;
    document.getElementById('humidity').textContent = humidity;
    document.getElementById('wind-speed').textContent = windSpeed;
    weatherIconContainer.innerHTML = `<i class="bi ${weatherIcon}"></i>`;

    // Show the weather display card

    //Add weather animation
    switch (condition) {
        case 'Clear':
            addSunAnimation();
            break;
        case 'Clouds':
            addCloudAnimation();
            break;
        case 'Rain':
        case 'Drizzle':
            addRainAnimation();
            break;
        case 'Snow':
            addSnowAnimation();
            break;
        case 'Thunderstorm':
            addThunderstormAnimation();
            break;
    }

    weatherDisplay.classList.remove('d-none');
}

function addCloudAnimation() {
    weatherAnimationContainer.innerHTML = '<div class="cloud"></div><div class="cloud"></div>';
}

function addRainAnimation() {
    weatherAnimationContainer.innerHTML = '<div class="rain"></div><div class="rain"></div>';
}
function addSunAnimation() {
    weatherAnimationContainer.innerHTML = '<div class="sun"></div>';
}
function addSnowAnimation() {
    weatherAnimationContainer.innerHTML = '<div class="snowflake"></div><div class="snowflake"></div>';
}
function addThunderstormAnimation() {
    // A thunderstorm has rain, and the lightning flash is
    // already handled by the CSS on the main weather icon.
    addRainAnimation();
}
/**
 * Updates the UI with the 5-day forecast data.
 * @param {object} data - The forecast data object from the API.
 */
function updateForecastUI(data) {
    const forecastCardsContainer = document.getElementById('forecast-cards');
    forecastCardsContainer.innerHTML = ''; // Clear previous forecast cards

    // Filter the forecast list to get one entry per day (e.g., at 12:00)
    const dailyForecasts = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyForecasts.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
        const temp = `${Math.round(forecast.main.temp)}°C`;
        const icon = getWeatherIcon(forecast.weather[0].main);
        const description = forecast.weather[0].description.replace(/\b\w/g, char => char.toUpperCase());

        const card = `
            <div class="col-lg-2 col-md-4 col-sm-6 mb-3">
                <div class="card forecast-card text-center h-100 p-2">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <h5 class="card-title fs-6">${dayOfWeek}</h5>
                        <div class="weather-icon my-2">
                            <i class="bi ${icon}"></i>
                        </div>
                        <p class="card-text fw-bold">${temp}</p>
                        <p class="card-text small d-none d-md-block">${description}</p>
                    </div>
                </div>
            </div>
        `;
        forecastCardsContainer.innerHTML += card;
    });

    forecastDisplay.classList.remove('d-none');
}

/**
 * Handles errors during the API fetch process.
 * @param {string} message - The error message to display.
 */
function handleError(message) {
    errorMessage.textContent = `Error: ${message}. Please try again.`;
    errorMessage.classList.remove('d-none');
    weatherDisplay.classList.add('d-none');
    forecastDisplay.classList.add('d-none');
}

/**
 * Saves a successful search to localStorage and updates the recent searches UI.
 * @param {string} city - The city name that was successfully searched.
 */
function saveSearch(city) {
    let searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    const normalizedCity = city.toLowerCase();

    // Remove the city if it already exists to move it to the front
    searches = searches.filter(s => s.toLowerCase() !== normalizedCity);

    // Add the new city to the beginning of the array
    searches.unshift(city);

    // Keep only the 5 most recent searches
    if (searches.length > 5) {
        searches.pop();
    }

    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(searches));

    // Update the UI
    renderRecentSearches();
}

// --- Helper & Initialization Functions ---

/**
 * Renders the recent search buttons from localStorage.
 */
function renderRecentSearches() {
    const searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    recentSearchesContainer.innerHTML = ''; // Clear existing buttons

    if (searches.length === 0) {
        document.getElementById('recent-searches-container').classList.add('d-none');
    } else {
        document.getElementById('recent-searches-container').classList.remove('d-none');
        searches.forEach(city => {
            const button = document.createElement('button');
            button.className = 'btn btn-outline-secondary btn-sm';
            button.textContent = city;
            button.addEventListener('click', () => getWeatherData(city));
            recentSearchesContainer.appendChild(button);
        });
    }
}

/**
 * Returns a Bootstrap icon class based on the weather condition.
 * @param {string} condition - The main weather condition (e.g., "Clear", "Clouds").
 * @returns {string} A Bootstrap icon class name.
 */
function getWeatherIcon(condition) {
    switch (condition) {
        case 'Clear':
            return 'bi-brightness-high-fill'; // Sunny
        case 'Clouds':
            return 'bi-cloud-fill'; // Cloudy
        case 'Rain':
        case 'Drizzle':
            return 'bi-cloud-rain-heavy-fill'; // Rainy
        case 'Thunderstorm':
            return 'bi-cloud-lightning-rain-fill'; // Thunderstorm
        case 'Snow':
            return 'bi-cloud-snow-fill'; // Snowy
        case 'Mist':
        case 'Fog':
        case 'Haze':
            return 'bi-cloud-haze2-fill'; // Foggy/Misty
        default:
            return 'bi-cloud-sun-fill'; // Default
    }
}

/**
 * Loads the saved theme from localStorage on page load.
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        themeToggler.checked = true;
    } else {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        themeToggler.checked = false;
    }
}

// --- Initial Application Load ---
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderRecentSearches();
});

