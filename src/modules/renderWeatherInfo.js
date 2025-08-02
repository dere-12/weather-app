import "./weatherInfoStyle.css";
import sampleIcon from "../icons/rain-snow-showers-day.svg";

const main = document.querySelector("main");

function renderWeatherInfo(processedData) {
  main.innerHTML = "";
  main.innerHTML = `
    <div class="container">
      <div class="icon">
        <img src="${sampleIcon}" alt="icon" width="500px" height="200px" />
      </div>
      <div class="weather-info">
        <div>
          <p>Location: </p>
          <span>${processedData.location}</span>
        </div>
        <div>
          <p>Temp: </p>
          <span>${processedData.temp}</span>
        </div>
        <div>
          <p>Date: </p>
          <span>${processedData.date}</span>
        </div>
        <div>
          <p>Humidity: </p>
          <span>${processedData.humidity}</span>
        </div>
        <div>
          <p>Wind Speed: </p>
          <span>${processedData.windSpeed}</span>
        </div>
        <div>
          <p>Condition: </p>
          <span>${processedData.condition}</span>
        </div>
        <div>
          <p>description: </p>
          <span>${processedData.description}</span>
        </div>
      </div>
    </div>
  `;
}

async function setWeatherIcon(processedData) {
  const iconCode = processedData.iconCode;
  const iconElement = document.querySelector(".container .icon img");

  try {
    const iconModule = await import(`../icons/${iconCode}.svg`);
    iconElement.src = iconModule.default;
    iconElement.alt = `Weather icon for ${iconCode}`;
  } catch (error) {
    console.log(`Failed to load icon for code ${iconCode}: `, error);
  }
}

export { renderWeatherInfo, setWeatherIcon };
