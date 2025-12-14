async function getWeather() {
    const apiKey = '7d9261221ad76e49c3303432db234976'; 
    let city = document.getElementById('Search');
    city = city.value;


    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`; 

    try {
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    document.getElementById('location').textContent = data.name;
    document.getElementById('temperature').textContent = data.main.temp + "  C" ;
    document.getElementById('condition').textContent = data.weather[0].main;
    document.getElementById('humidity').textContent = "Humidity: " + data.main.humidity + " % ";
    document.getElementById('description').textContent = data.weather[0].description;

    const weatherMain = data.weather[0].main;
    const backgroundSelect = document.getElementById('backgroundWeather');

    let imagePath = "images/Sunny.png";

    if(weatherMain === "Cloud") {
        imagesPath = "images/Cloudy.png";
    }

    else if (weatherMain === "Clear") {
        imagePath = "images/Clear.png";
    }

     else if (weatherMain === "Snow") {
        imagePath = "images/Snowy.jpeg";
    }

     else if (weatherMain === "Thunderstorm") {
        imagePath = "images/Stormy.jpeg";
    }

     else if (weatherMain === "Rain") {
        imagePath = "images/Rainy.jpeg";
    }

    if (data.wind.speed > 10) {
        imagePath = "images/Windy.png";
    }





    backgroundSelect.src = imagePath;

    
    


    } catch (error) {
        console.error('Error fetching weather data: ', error);
    }

}

getWeather();