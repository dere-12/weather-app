import "./style.css";
import { getWeatherData } from "./modules/weatherApi.js";
import { processWeatherData } from "./modules/weatherDataProcessor.js";

console.log("Webpack is working");

const resData = await getWeatherData("addis ababa");
const processedData = processWeatherData(resData);

console.log(`
  Country: ${processedData.country}
  Temp Max: ${processedData.tempMax}
  Temp Min: ${processedData.tempMin}
  Humidity: ${processedData.humidity}
  Description: ${processedData.description}
  `);
