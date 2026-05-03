/**
 * MINIMAL WEATHER APP
 * Demonstrates:
 * - Fetching from a real API
 * - Error handling with try/catch
 * - Updating DOM with data
 * - Loading/error states
 */

// Get DOM elements
const form = document.getElementById('searchForm');
const input = document.getElementById('cityInput');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weather = document.getElementById('weather');

// API configuration
const API_KEY = 'fd1db7a2fb6bb83776603e6de7e3d968';
// FIX: Removed the trailing space after "forecast"
const API_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// Form submit handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = input.value.trim();

    if (!city) return;

    await fetchWeather(city);
    input.value = ''; // Clears the input box after searching
});

async function fetchWeather(city) {
    // HIDE everything first
    loading.classList.remove('hidden');
    error.classList.add('hidden');
    weather.classList.add('hidden');
    document.getElementById('forecast').classList.add('hidden');

    try {
        // FIX: Proper URL construction (no extra spaces)
        const url = `${API_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
        
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(response.status === 404 ? 'City not found' : 'API Error');
        }

        const data = await response.json();
        
        // Display Current Weather (using the first item in the list)
        displayWeather(data.list[0], data.city);

        // Display 5-Day Forecast
        displayForecast(data.list);

    } catch (err) {
        error.textContent = err.message;
        error.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
    }
}

function displayForecast(list) {
    const forecastCards = document.getElementById('forecastCards');
    forecastCards.innerHTML = ''; // Clear previous results

    // FIX: More robust daily filtering (handles timezone differences)
    // Group by date, take the middle entry of each day (closest to noon)
    const dailyMap = {};
    
    list.forEach(item => {
        const date = item.dt_txt.split(' ')[0]; // "2024-01-15"
        if (!dailyMap[date]) {
            dailyMap[date] = [];
        }
        dailyMap[date].push(item);
    });

    // Take first 5 days, pick middle entry of each
    const dailyData = Object.values(dailyMap)
        .slice(0, 5)
        .map(dayEntries => dayEntries[Math.floor(dayEntries.length / 2)]);

    dailyData.forEach(item => {
        const date = new Date(item.dt_txt).toLocaleDateString('en-US', { weekday: 'short' });
        const temp = Math.round(item.main.temp);
        const desc = item.weather[0].main;
        const iconCode = item.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const card = `
            <div class="forecast-card">
                <p class="forecast-date">${date}</p>
                <img src="${iconUrl}" alt="${desc}" width="50" height="50">
                <p class="forecast-temp">${temp}°C</p>
                <p>${desc}</p>
            </div>
        `;
        forecastCards.innerHTML += card;
    });

    // FIX: Only show forecast if we actually have cards
    if (dailyData.length > 0) {
        document.getElementById('forecast').classList.remove('hidden');
    }
}

function displayWeather(current, cityInfo) {
    document.getElementById('cityName').textContent = `${cityInfo.name}, ${cityInfo.country}`;
    document.getElementById('temp').textContent = `${Math.round(current.main.temp)}°C`;
    document.getElementById('description').textContent = current.weather[0].description;
    
    document.getElementById('details').textContent = 
        `Humidity ${current.main.humidity}% • Wind ${Math.round(current.wind.speed)} m/s`;

    weather.classList.remove('hidden');
}