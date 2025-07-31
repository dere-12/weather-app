function processWeatherData(resJsonData) {
  const country = resJsonData.resolvedAddress;
  const tempMax = resJsonData.days[0].tempmax;
  const tempMin = resJsonData.days[0].tempmin;
  const humidity = resJsonData.days[0].humidity;
  const description = resJsonData.days[0].description;

  return { country, tempMax, tempMin, humidity, description };
}

export { processWeatherData };
