async function getGif(iconCode) {
  const url = `https://api.giphy.com/v1/gifs/translate?api_key=qBG3x7VAYaLbXEwycqJUPM0RpbROzhIT&s=${iconCode}`;

  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) {
      throw new Error(`Response Status Code: ${response.status}`);
    }
    const responseJson = await response.json();
    const gifUrl = responseJson.data.images.original.url;
    return gifUrl;
  } catch (error) {
    console.log(error.message);
  }
}

export { getGif };
