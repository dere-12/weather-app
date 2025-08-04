import { getWeatherData } from "./weatherApi.js";
import { processWeatherData } from "./weatherDataProcessor.js";
import {
  renderWeatherInfo,
  setWeatherIcon,
  setBackgroundGif,
} from "./renderWeatherInfo.js";

function setEventToToggleTempBtn() {
  const toggleBtn = document.querySelector(".toggle-temp");
  toggleBtn.addEventListener("click", async (e) => {
    console.log("temp toggler text content = " + e.target.textContent);
    const inCelsius = e.target.textContent === "Show in °C" ? true : false;
    const loadingSpinner = document.querySelector("#loading-spinner");
    const main = document.querySelector("main");
    const inputLocation = document
      .querySelector("form input")
      .value.trim()
      .toLowerCase();

    loadingSpinner.style.display = "flex";
    main.innerHTML = "";

    if (inputLocation === "") {
      loadingSpinner.style.display = "none";
      document.querySelector("body").style.backgroundImage = "none";
      main.innerHTML = `
    <div id="error-message">
      <p class="error-response">Location is not defined.</p>
      <p>Please provide a location and try again.</p>
    </div>`;
      console.log("Location is not defined");
      return;
    }

    try {
      const resData = await getWeatherData(inputLocation, inCelsius);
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
        </div>`;
      console.log(error.message);
    }
  });
}

export { setEventToToggleTempBtn };
