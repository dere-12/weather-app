import { fromUnixTime } from "date-fns";
import { formatInTimeZone, toZonedTime } from "date-fns-tz";

function processWeatherData(resData) {
  const resJsonData = resData.responseJsonData;
  const useCelsius = resData.useCelsius;

  const location = resJsonData.resolvedAddress;
  const temp = resJsonData.currentConditions.temp;
  const date = getFormattedDate(resJsonData);
  const humidity = resJsonData.currentConditions.humidity;
  const windSpeed = resJsonData.currentConditions.windspeed;
  const condition = resJsonData.currentConditions.conditions;
  const description = resJsonData.description;
  const iconCode = resJsonData.currentConditions.icon;

  return {
    location,
    temp,
    date,
    humidity,
    windSpeed,
    condition,
    description,
    iconCode,
    useCelsius,
  };
}

function getFormattedDate(resJsonData) {
  const datetimeEpoch = resJsonData.currentConditions.datetimeEpoch;
  const timezone = resJsonData.timezone;

  const dateObject = fromUnixTime(datetimeEpoch);

  const formattedDate = formatInTimeZone(
    dateObject,
    timezone,
    "MMM d, yyyy, h:mm a"
  );

  return formattedDate;
}

export { processWeatherData };
