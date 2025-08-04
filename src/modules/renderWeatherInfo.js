import "./weatherInfoStyle.css";
import sampleIcon from "../icons/rain-snow-showers-day.svg";
import { getGif } from "./gifApi.js";

const main = document.querySelector("main");

function renderWeatherInfo(processedData) {
  main.innerHTML = "";
  main.innerHTML = `
    <div class="container">
      <div class="icon">
        <img src="${sampleIcon}" alt="icon" width="400px" height="160px" />
      </div>
      <div class="weather-info">
        <div>
          <p>Location: </p>
          <span>${processedData.location}</span>
        </div>
        <div>
          <p>Temp: </p>
          <span>${
            processedData.useCelsius === "metric"
              ? processedData.temp + " °C"
              : processedData.temp + " °F"
          }</span>
          <button class="toggle-temp">${
            processedData.useCelsius === "metric" ? "Show in °F" : "Show in °C"
          }</button>
        </div>
        <div>
          <p>Date: </p>
          <span>${processedData.date}</span>
        </div>
        <div>
          <p>Humidity: </p>
          <span>${Math.round(processedData.humidity)}%</span>
        </div>
        <div>
          <p>Wind Speed: </p>
          <span>${
            processedData.useCelsius === "metric"
              ? processedData.windSpeed + " km/h"
              : processedData.windSpeed + " mph"
          }</span>
        </div>
        <div>
          <p>Condition: </p>
          <span>${processedData.condition}</span>
        </div>
        <div>
          <p>Description: </p>
          <span id="desc-span">${processedData.description}</span>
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

async function setBackgroundGif(processedData) {
  const gifKeyWordsSet = {
    "clear-day": "blue sky",
    "clear-night": "clear night sky stars no people",
    cloudy: "overcast clouds sky only",
    fog: "foggy landscape no people",
    hail: "hail storm",
    "partly-cloudy-day": "partly cloudy sky no people",
    "partly-cloudy-night": "partly cloudy night sky no people",
    rain: "rainfall",
    "rain-snow": "rain and snow falling animated",
    "rain-snow-showers-day": "snow",
    "rain-snow-showers-night": "night rain and snow mix",
    "showers-day": "rainfall",
    "showers-night": "rainfall",
    sleet: "dry ice",
    snow: "snow no people",
    "snow-showers-day": "snow",
    "snow-showers-night": "snow",
    thunder: "lightning thunderstorm sky only",
    "thunder-rain": "thunderstorm with rain",
    "thunder-showers-day": "day thunderstorm lightning rain",
    "thunder-showers-night": "night thunderstorm lightning rain",
    wind: "wind blowing trees",
  };

  const iconCode = processedData.iconCode;
  const gifKeyword = gifKeyWordsSet[iconCode];
  const body = document.querySelector("body");

  try {
    const gifUrl = await getGif(gifKeyword);
    body.style.backgroundImage = `url("${gifUrl}")`;
    body.style.backgroundSize = "cover";
    body.style.backgroundRepeat = "no-repeat";
  } catch (error) {
    console.log("Failed to fetch GIF: ", error);
  }
}

export { renderWeatherInfo, setWeatherIcon, setBackgroundGif };
