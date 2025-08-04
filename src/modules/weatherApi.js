async function getWeatherData(location, inCelsius = false) {
  let useCelsius = inCelsius ? "metric" : "us";
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${useCelsius}&key=WRNMJW4VAMPF88YNUYGKHYZ5D`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response Status Code: ${response.status}`);
    }

    const responseJsonData = await response.json();
    console.log(responseJsonData);

    return { responseJsonData, useCelsius };
  } catch (error) {
    console.log(error.message);
    return error.message;
  }
}

export { getWeatherData };
