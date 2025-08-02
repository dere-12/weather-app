import { fromUnixTime } from "date-fns";
import { formatInTimeZone, toZonedTime } from "date-fns-tz";

function processWeatherData(resJsonData) {
  const location = resJsonData.resolvedAddress;
  const temp = resJsonData.currentConditions.temp;
  const date = getFormattedDate(resJsonData.currentConditions.datetimeEpoch);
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
  };
}

function getFormattedDate(datetimeEpoch) {
  const now = new Date();
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const formattedDate = formatInTimeZone(
    now,
    userTimeZone,
    "MMM d, yyyy, h:mm a"
  );

  return formattedDate;
}

export { processWeatherData };
