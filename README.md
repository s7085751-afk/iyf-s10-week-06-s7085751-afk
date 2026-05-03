# Week 3: Weather App

## Author
- **Name:** sharleen salma
- **GitHub:** s7085751-afk
- **Date:** May 3, 2026

## Project Description
A responsive weather application built as part of the IYF Computer Programming course. The app allows users to search for current weather conditions and a 5-day forecast for any city worldwide using the OpenWeatherMap API. This project demonstrates API integration, asynchronous JavaScript, DOM manipulation, and responsive CSS design.

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- OpenWeatherMap API
- Git & GitHub

## Features
- Real-time weather search by city name
- Current weather display (temperature, humidity, wind speed, conditions)
- 5-day weather forecast with daily summaries
- Responsive design for mobile and desktop
- Loading states and error handling for invalid cities
- Clean, modern UI with gradient backgrounds

## How to Run
1. Clone this repository
2. Open `index.html` in your browser
3. Enter a city name and click Search

**Note:** Requires a free OpenWeatherMap API key. Create a `config.js` file with your key:

## Lessons Learned
1.How to fetch data from external APIs using async/await

2.Proper error handling with try/catch blocks

3.DOM manipulation to dynamically update content

4.CSS flexbox and grid for responsive layouts

5.Importance of hiding API keys using .gitignore

6.Git workflow: init, add, commit, push to GitHub

## Challenges Faced 
1.Forecast data filtering: The API returns data every 3 hours, so I had to group entries by day and select representative timestamps.

2.API key security: Initially hardcoded the key in JavaScript. Solved by moving it to a separate config.js file and adding it to .gitignore.

3.Layout issues: Weather and forecast sections appeared before searching. Fixed by adding hidden CSS class and only revealing after successful API response.


