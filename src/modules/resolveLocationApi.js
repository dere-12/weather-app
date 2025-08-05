async function getResolvedLocationName(location) {
  const url = `https://api.opencagedata.com/geocode/v1/json?q=${location}&key=226a602294bb40afbb7be404d3b5cdd6&limit=1`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Err GeoLoc. Response Status Code: ${res.status}`);
    }
    const data = await res.json();
    const city =
      data.results[0].components.city ||
      data.results[0].components.town ||
      data.results[0].components.village ||
      location;
    const country = data.results[0].components.country;

    return `${city}, ${country}`;
  } catch (error) {
    console.log(error);
    return error;
  }
}

export { getResolvedLocationName };
