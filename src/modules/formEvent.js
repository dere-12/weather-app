import { getWeatherData } from "./weatherApi.js";
import { processWeatherData } from "./weatherDataProcessor.js";
import { renderWeatherInfo } from "./renderWeatherInfo.js";

const form = document.querySelector("header form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const inputLocation = document
    .querySelector("form input")
    .value.trim()
    .toLowerCase();

  if (inputLocation === "") {
    console.log("Location is not defined");
    return;
  }

  try {
    const resData = await getWeatherData(inputLocation);
    const processedData = processWeatherData(resData);

    console.log(`
  Country: ${processedData.country}
  Temp Max: ${processedData.tempMax}
  Temp Min: ${processedData.tempMin}
  Humidity: ${processedData.humidity}
  Description: ${processedData.description}
  `);

    renderWeatherInfo();
  } catch (error) {
    console.log(error.message);
  }
});
