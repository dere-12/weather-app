import { getWeatherData } from "./weatherApi.js";
import { processWeatherData } from "./weatherDataProcessor.js";
import {
  renderWeatherInfo,
  setWeatherIcon,
  setBackgroundGif,
} from "./renderWeatherInfo.js";

const form = document.querySelector("header form");
const loadingSpinner = document.querySelector("#loading-spinner");
const main = document.querySelector("main");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const inputLocation = document
    .querySelector("form input")
    .value.trim()
    .toLowerCase();
  loadingSpinner.style.display = "block";
  main.innerHTML = "";

  if (inputLocation === "") {
    console.log("Location is not defined");
    return;
  }

  try {
    const resData = await getWeatherData(inputLocation);
    const processedData = processWeatherData(resData);

    loadingSpinner.style.display = "none";

    renderWeatherInfo(processedData);
    setBackgroundGif(processedData);
    setWeatherIcon(processedData);
  } catch (error) {
    loadingSpinner.style.display = "none";
    console.log(error.message);
  }
});
