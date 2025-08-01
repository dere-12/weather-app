import "./style.css";
import { getWeatherData } from "./modules/weatherApi.js";
import { processWeatherData } from "./modules/weatherDataProcessor.js";

console.log("Webpack is working");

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
