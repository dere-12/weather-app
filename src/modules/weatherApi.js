import { getResolvedLocationName } from "./resolveLocationApi.js";

async function getWeatherData(location, inCelsius = false) {
  let useCelsius = inCelsius ? "metric" : "us";

  try {
    const resolvedLocation = await getResolvedLocationName(location);
    if (typeof resolvedLocation !== "string") {
      throw new Error(resolvedLocation);
    }

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${resolvedLocation}?unitGroup=${useCelsius}&key=S2T6QCDWBUWLV49U7LN3TMYX7`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Err VC. Response Status Code: ${response.status}`);
    }

    const responseJsonData = await response.json();
    console.log(responseJsonData); // debugging

    return { responseJsonData, useCelsius };
  } catch (error) {
    console.log(error.message);
    return error.message;
  }
}

export { getWeatherData };
