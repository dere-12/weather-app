# Weather App

A simple web application to get real-time weather information for any location in the world. Built as part of [The Odin Project's](https://www.theodinproject.com/) curriculum, this app demonstrates modern JavaScript fundamentals, API fetching, and dynamic UI manipulation.

## Features

- Real-Time Data: Fetches and displays current weather conditions from the Visual Crossing Weather API for any city.
- Dynamic Visuals:

  - Displays a corresponding SVG weather icon for the current conditions.

  - Sets a dynamic, animated GIF background based on the weather conditions using the Giphy API.

- Toggleable Units: Easily switch between Celsius and Fahrenheit.

- Loading State: Provides a seamless user experience with a loading indicator while fetching data from the API.

## Live Preview

Try the app online: [Live Demo](https://dere-12.github.io/weather-app/)

## Usage

- Simply enter a city name into the search bar and hit enter or click the "Get Weather" button to see the current conditions for that location.

## Technologies Used

- HTML
- CSS
- JavaScript
- Webpack

## API Keys & Usage Disclaimer

This project integrates with the following public APIs. ** Important Notes:** All API keys used in this project are intended for **educational and demo** purposes only. If you plan to fork, clone, or reuse this project, please register **your own API keys** from the respective services

- [Visual Crossing Weather API](https://www.visualcrossing.com/)
- [Giphy API](https://giphy.com/api/)
- [OpenCage Geocoding API](https://opencagedata.com/)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dere-12/weather-app.git
   cd weather-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## Build

To create a production build:

```bash
npm run build
```

## Deployment

Deploy to GitHub Pages:

```bash
npm run deploy
```

## License

This project is licensed under the ISC License.

## Note

Please use this web app on a desktop or laptop for the best experience. It is not optimized for mobile.

## Credits

- [Visual Crossing Weather API](https://www.visualcrossing.com/)
- [Giphy API](https://giphy.com/api/)
- [OpenCage Geocoding API](https://opencagedata.com/)
- [Weather Icons:](https://github.com/visualcrossing/WeatherIcons)
