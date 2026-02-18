const cities = [
  "Kamra,PK",
  "Sargodha,PK",
  "Thal,PK",
  "Mianwali,PK",
  "Peshawar,PK",
  "Risalpur,PK"
];

// 🔑 PUT YOUR API KEY HERE
const API_KEY = "ccdd1ad10b66fa9701c941d6c5da6317";

const tbody = document.getElementById("weatherBody");
const lastUpdate = document.getElementById("lastUpdate");

async function loadWeather() {
  tbody.innerHTML = "";

  for (let city of cities) {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
      const remark = data.weather[0].description;
      const windDir = degToDir(data.wind.deg);
      const windSpeed = (data.wind.speed * 3.6).toFixed(1);
      const visibility = (data.visibility / 1000).toFixed(1);

      const row = `
        <tr>
          <td>${data.name}, Pakistan</td>
          <td>${data.main.temp.toFixed(1)}</td>
          <td>
            <img src="${icon}" class="weather-icon">
            ${remark}
          </td>
          <td>${windDir}</td>
          <td>${windSpeed}</td>
          <td>${visibility}</td>
        </tr>
      `;
      tbody.innerHTML += row;

    } catch (err) {
      console.error("Weather error:", err);
    }
  }

  lastUpdate.innerText = "Last updated: " + new Date().toLocaleTimeString();
}

function degToDir(deg) {
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  return dirs[Math.round(deg / 45) % 8];
}

// Initial load
loadWeather();

// 🔄 Refresh every 5 minutes
setInterval(loadWeather, 300000);
