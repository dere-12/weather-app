import { getWeatherData } from "./weatherApi.js";
import { processWeatherData } from "./weatherDataProcessor.js";
import {
  renderWeatherInfo,
  setWeatherIcon,
  setBackgroundGif,
} from "./renderWeatherInfo.js";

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

    renderWeatherInfo(processedData);
    setBackgroundGif(processedData);
    setWeatherIcon(processedData);
  } catch (error) {
    console.log(error.message);
  }
});
