# Weather Detection System

A sleek, responsive, and user-friendly web application to get real-time weather information and a 5-day forecast for any city in the world. It features a dynamic UI with a light/dark mode and an animated background that reflects the current weather conditions.

![Weather Detection System Screenshot](placeholder.png) 
*(Note: You can replace `placeholder.png` with a screenshot of your application)*

## ✨ Features

- **Current Weather Data**: Get up-to-the-minute data on temperature, humidity, wind speed, and a descriptive summary of the weather.
- **5-Day Forecast**: Plan ahead with a detailed 5-day weather forecast.
- **Global City Search**: Easily search for weather information for any city worldwide.
- **Recent Searches**: Quickly access weather for previously searched cities with a single click.
- **Dynamic UI**:
  - **Light/Dark Mode**: Toggle between light and dark themes for comfortable viewing.
  - **Animated Background**: The background animation changes to reflect the current weather (e.g., rain, clouds, sun).
  - **Responsive Design**: A seamless experience on desktops, tablets, and mobile devices.
- **User-Friendly Feedback**: Includes loading indicators during data fetching and clear error messages for invalid searches.

## 🛠️ Technologies Used

- **HTML5**: For the core structure of the application.
- **CSS3**: For custom styling and layout.
- **Bootstrap 5**: For the responsive grid system, components, and utility classes.
- **Bootstrap Icons**: For a clean and modern set of icons.
- **JavaScript (ES6+)**: For application logic, DOM manipulation, and API integration.

## 🚀 Setup and Installation

To run this project locally, follow these simple steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/Weather_Detection_System.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd Weather_Detection_System
    ```

3.  **Get an API Key:**
    This project requires an API key from a weather service provider to fetch data. We recommend using OpenWeatherMap.
    - Sign up for a free account on OpenWeatherMap.
    - Navigate to the 'API keys' tab to find your default key.

4.  **Create the `config.js` file:**
    In the root of the project directory, create a new file named `config.js`.

5.  **Add your API key to `config.js`:**
    Open `config.js` and add the following line, replacing `'YOUR_API_KEY_HERE'` with the key you obtained from OpenWeatherMap.
    ```javascript
    const API_KEY = 'YOUR_API_KEY_HERE';
    ```

6.  **Run the application:**
    Simply open the `index.html` file in your favorite web browser.

    ```bash
    # On Windows
    start index.html

    # On macOS
    open index.html

    # On Linux
    xdg-open index.html
    ```

## 📁 File Structure

```
Weather_Detection_System/
├── 📄 index.html          # Main HTML file for the application structure
├── 🎨 style.css           # Custom CSS for styling
├── ⚙️ script.js           # Core JavaScript for API calls and DOM manipulation
├── 🔑 config.js           # Configuration file for the API key (you must create this)
└── 📖 README.md           # Project documentation
```

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.