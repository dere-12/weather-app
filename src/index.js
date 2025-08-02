import "./style.css";
import { getWeatherData } from "./modules/weatherApi.js";
import { processWeatherData } from "./modules/weatherDataProcessor.js";
import iconSvg from "./icons/rain-snow-showers-day.svg";
import rainGif from "./icons/Raining Hanna Barbera GIF by Warner Archive.gif";

console.log("Webpack is working");

const testIcon = document.querySelector(".icon img");
testIcon.src = iconSvg;
const testGif = document.querySelector("main");
testGif.style.backgroundImage = `url("${rainGif}")`;
testGif.style.backgroundSize = "cover";
testGif.style.backgroundRepeat = "no-repeat";

const submitBtn = document.querySelector("form button");

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  const inputLocation = document
    .querySelector("form input")
    .value.trim()
    .toLowerCase();

  if (inputLocation === "") {
    console.log("Location is not defined");
    return;
  }

  const resData = await getWeatherData(inputLocation);
  const processedData = processWeatherData(resData);

  console.log(`
  Country: ${processedData.country}
  Temp Max: ${processedData.tempMax}
  Temp Min: ${processedData.tempMin}
  Humidity: ${processedData.humidity}
  Description: ${processedData.description}
  `);
});
