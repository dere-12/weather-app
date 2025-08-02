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
          <p>Location</p>
          <span>Somewhere</span>
        </div>
        <div>
          <p>Temp</p>
          <span>In c or f</span>
        </div>
        <div>
          <p>Humidity</p>
          <span>In percent</span>
        </div>
        <div>
          <p>Description</p>
          <span>some texts</span>
        </div>
      </div>
    </div>
  `;
}

export { renderWeatherInfo };
