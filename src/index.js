import "./style.css";
import "./modules/formEvent.js";
import { getWeatherData } from "./modules/weatherApi.js";
import { processWeatherData } from "./modules/weatherDataProcessor.js";
import {
  renderWeatherInfo,
  setWeatherIcon,
  setBackgroundGif,
} from "./modules/renderWeatherInfo.js";
import { setEventToToggleTempBtn } from "./modules/toggleTempBtnEvent.js";

console.log("Webpack is working");

const loadingSpinner = document.querySelector("#loading-spinner");
const main = document.querySelector("main");
const formInput = document.querySelector("form input");

loadingSpinner.style.display = "flex";
main.innerHTML = "";

try {
  const defaultLocation = "addis ababa";
  formInput.value = defaultLocation;
  const resData = await getWeatherData(defaultLocation);
  if (!resData || typeof resData === "string") {
    throw new Error(resData);
  }
  const processedData = processWeatherData(resData);

  loadingSpinner.style.display = "none";

  renderWeatherInfo(processedData);
  setEventToToggleTempBtn();
  setBackgroundGif(processedData);
  setWeatherIcon(processedData);
} catch (error) {
  loadingSpinner.style.display = "none";
  document.querySelector("body").style.backgroundImage = "none";
  main.innerHTML = `
    <div id="error-message">
      <p>Error occurred while fetching weather information:</p>
      <p class="error-response">${error.message}</p>
      <p>If the problem persist check your internet connections and try again.</p>
      <p>For More: console</p>
    </div>`;
  console.log(error.message);
}
