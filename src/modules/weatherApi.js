async function getWeatherData(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=WRNMJW4VAMPF88YNUYGKHYZ5D`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response Status Code: ${response.status}`);
    }

    const responseJsonData = await response.json();
    console.log(responseJsonData);

    return responseJsonData;
  } catch (error) {
    console.log(error.message);
    return error.message;
  }
}

export { getWeatherData };
