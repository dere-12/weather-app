import "./style.css";
import "./modules/formEvent.js";
import { getWeatherData } from "./modules/weatherApi.js";
import { processWeatherData } from "./modules/weatherDataProcessor.js";
import { renderWeatherInfo } from "./modules/renderWeatherInfo.js";
// import iconSvg from "./icons/rain-snow-showers-day.svg";
// import rainGif from "./icons/Raining Hanna Barbera GIF by Warner Archive.gif";

console.log("Webpack is working");

// renderWeatherInfo();

// const testIcon = document.querySelector(".icon img");
// testIcon.src = iconSvg;
// const testGif = document.querySelector("main");
// testGif.style.backgroundImage = `url("${rainGif}")`;
// testGif.style.backgroundSize = "cover";
// testGif.style.backgroundRepeat = "no-repeat";

// const submitBtn = document.querySelector("form button");

// nb: addEventListener on form element instead.
// submitBtn.addEventListener("click", async (e) => {
//   e.preventDefault();
//   const inputLocation = document
//     .querySelector("form input")
//     .value.trim()
//     .toLowerCase();

//   if (inputLocation === "") {
//     console.log("Location is not defined");
//     return;
//   }

//   const resData = await getWeatherData(inputLocation);
//   const processedData = processWeatherData(resData);

//   console.log(`
//   Country: ${processedData.country}
//   Temp Max: ${processedData.tempMax}
//   Temp Min: ${processedData.tempMin}
//   Humidity: ${processedData.humidity}
//   Description: ${processedData.description}
//   `);
// });
