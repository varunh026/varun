const apiKey = "11e941b495f6628e5bb910598ea3b33b";

function getWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) return alert("Please enter a city name");

    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

    fetch(currentUrl)
        .then(res => res.json())
        .then(data => displayCurrentWeather(data));

    fetch(forecastUrl)
        .then(res => res.json())
        .then(data => displayForecast(data));
}

function displayCurrentWeather(data) {
    const weatherDiv = document.getElementById("currentWeather");

    weatherDiv.innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        <p><strong>${data.main.temp}°C</strong></p>
        <p>${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
    `;
}

function displayForecast(data) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyData.forEach(day => {
        const date = new Date(day.dt_txt).toLocaleDateString();

        forecastDiv.innerHTML += `
            <div class="forecast-card">
                <p>${date}</p>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
                <p>${day.main.temp}°C</p>
            </div>
        `;
    });
}
