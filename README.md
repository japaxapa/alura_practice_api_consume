# Climapp

> **Project status: guided React API-consumption project.**  
> Climapp is a weather dashboard built as a practice project based on an Alura React course exercise. It demonstrates component composition, React Hooks, browser geolocation, and integration with an external weather API.

## Overview

Climapp allows users to view current weather conditions and a short forecast for a location. It can request the user's current location through the browser Geolocation API or search for a city by name.

Weather information is retrieved from the HG Brasil weather API and presented through a current-conditions card and forecast items.

## Technology stack

- **React 19** — component-based user interface
- **JavaScript (ES modules)**
- **Vite 6** — development server and production build
- **CSS** — component and application styling
- **HG Brasil Weather API** — current weather and forecast data
- **Browser Geolocation API** — coordinates-based weather lookup
- **ESLint 9** — linting

## Features implemented

### Location and city search

- Requests the browser's location on initial load.
- Uses latitude and longitude to retrieve local weather when geolocation is available and permission is granted.
- Provides a city search form.
- Trims search input and ignores empty submissions.

### Current weather

- Displays the selected city.
- Shows current temperature and weather description.
- Displays humidity.
- Displays minimum and maximum temperatures for the current day.
- Displays sunrise and sunset times.
- Uses condition-specific weather icons.

### Forecast

- Displays the current day and the next three forecast entries returned by the API.
- Shows weekday, date, minimum and maximum temperatures, and weather condition icons.

### UI components

The interface is divided into reusable components:

- `SearchBar` — city search form.
- `WeatherCard` — current weather information.
- `ForecastList` and `ForecastItem` — forecast presentation.
- `Loading` — loading indicator.

The weather-fetching and geolocation logic is encapsulated in the `useLocalWeather` custom hook.

## How it works

1. The application mounts and requests the user's browser location.
2. If location permission is granted, the coordinates are sent to the HG Brasil API.
3. The user can also search for a city through the search form.
4. The custom hook manages weather data, forecast data, and loading state.
5. The application renders the weather card and forecast when data is available.

## Current limitations and improvement opportunities

The following points were identified from the inspected source code:

- The API key is read from `VITE_WEATHER_API_KEY`. A local environment file and a valid key are required to make API requests.
- The API key is included in browser-side requests. Vite environment variables prefixed with `VITE_` are exposed to the client, so this should not be treated as a secret. A backend proxy would be preferable if the provider's key must be protected.
- The hook maintains an error state, but the main `App` component does not currently render an error message.
- The city-search request does not set an explicit error when the API returns an unsuccessful result, and the hook does not check `response.ok`.
- The geolocation failure path sets an error, but the UI does not display it.
- The weather hook does not cancel or otherwise coordinate overlapping requests, so a slower earlier request could potentially overwrite a newer result.
- No automated test suite or test script was identified in the repository.
- The app currently has no dedicated backend; API requests are made directly from the browser.

These are improvement opportunities rather than claims that the application is production-ready.

## Getting started

### Prerequisites

- Node.js
- npm
- An HG Brasil weather API key

### Install dependencies

```bash
npm install
```

### Configure the API key

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_api_key
```

Do not commit private credentials. Note that a `VITE_` variable is included in the client bundle and should not be considered secret.

### Run the development server

```bash
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates a production build. |
| `npm run preview` | Serves the production build locally for preview. |
| `npm run lint` | Runs ESLint. |

## Repository structure

```text
src/
├── components/
│   ├── ForecastItem/
│   ├── ForecastList/
│   ├── Loading/
│   ├── SearchBar/
│   └── WeatherCard/
├── hooks/
│   └── useLocalWeather.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

- `src/App.jsx` — main application component and view composition.
- `src/hooks/useLocalWeather.js` — API requests, geolocation, and weather state.
- `src/components/` — UI components and their styles.
- `src/main.jsx` — React application entry point.
- `vite.config.js` — Vite configuration.

## Learning outcomes demonstrated

- Building a React application with reusable components.
- Managing state and side effects with `useState` and `useEffect`.
- Creating and using a custom React Hook.
- Integrating a third-party REST API with `fetch`.
- Working with browser geolocation and asynchronous operations.
- Managing loading and error state.
- Separating data-fetching logic from presentation components.
- Styling a responsive weather dashboard with CSS.

## Attribution and learning context

This repository's original README identifies the project as an Alura course exercise and links to the starter project, [Praticando React: consumindo APIs](https://github.com/NeiltonSeguins/4663-praticando-react-apis), as well as the [Figma community prototype](https://www.figma.com/community/file/1491129858344649743).

It should be presented as a **guided learning project**, not as an independently specified weather platform.
