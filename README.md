# Tech.Care Patient Dashboard - Skills Test

## Overview
This project is a high-fidelity conversion of an Adobe XD template into a responsive HTML/CSS/JS dashboard. It integrates with the Coalition Technologies Patient Data API to fetch and display dynamic information for **Jessica Taylor**.

## Features
- **Dynamic Data Integration**: Fetches real-time patient data using Basic Authentication.
- **Blood Pressure Visualization**: Interactive line chart implemented with Chart.js, showing 6-month trends.
- **Health Metrics**: Real-time display of Respiratory Rate, Temperature, and Heart Rate with trend indicators.
- **Diagnostic History**: A complete list of previous diagnoses and their current status.
- **Lab Results**: Comprehensive list of available laboratory reports.
- **Responsive Design**: Fluid layout that adapts to various screen sizes.

## Technology Stack
- **Structure**: Semantic HTML5
- **Logic**: Vanilla JavaScript (ES6+ Modules)
- **Styling**: Modern CSS3 (Grid, Flexbox, Custom Variables)
- **Typography**: Manrope (Google Fonts)
- **Charts**: Chart.js v4

## How to Run
1. Open `index.html` in any modern web browser.
2. Note: Because the project uses ES Modules, it is recommended to serve it via a local web server (e.g., Live Server, Vite, or `python -m http.server`).

## Project Structure
- `index.html`: Main dashboard entry point.
- `css/styles.css`: Core styling and design tokens.
- `js/main.js`: Application entry point and orchestration.
- `js/api.js`: API service with authentication logic.
- `js/ui.js`: DOM rendering and chart initialization.
- `assets/`: Directory for static icons and logos.
- `CoalitionTest_Submission.zip`: Packaged source files for submission.
