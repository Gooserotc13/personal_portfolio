const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

bodyElement.classList.add('light-mode');

themeToggleBtn.addEventListener('click', () => {
    if (bodyElement.classList.contains('light-mode')) {
        bodyElement.classList.replace('light-mode', 'dark-mode');
    } else {
        bodyElement.classList.replace('dark-mode', 'light-mode');
    }
});

const weatherWidget = document.getElementById('weather-widget');

fetch('https://api.open-meteo.com/v1/forecast?latitude=31.28&longitude=-94.58&current_weather=true&temperature_unit=fahrenheit')
    .then(response => response.json())
    .then(data => {
        const temp = data.current_weather.temperature;
        weatherWidget.innerHTML = `<strong>${temp}°F</strong>`;
    })
    .catch(error => {
        console.error("Error fetching weather:", error);
        weatherWidget.innerHTML = `Weather Unavailable`;
    });

    const backgroundImages = [
        'url("https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1920&q=80")',
    'url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1920&q=80")',
    'url("https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1920&q=80")'
    ];

    let currentImageIndex = 0;

    function changeBackgroundImage() {
        document.body.style.backgroundImage = backgroundImages[currentImageIndex];
        currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
    }

    changeBackgroundImage();

    setInterval(changeBackgroundImage, 8000);