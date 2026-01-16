const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";
const apiKey = "78215e000777bb6f8643d8a81c611798";
const units = "metric"
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon")


async function checkWeather(city) {

    if (!city) return;

    const response = await fetch(apiUrl + `q=${city}` + `&appid=${apiKey}` + `&units=${units}`);

    if (response.status == 404) {
        alert("City not found");
        return;
    };
    
    var data = await response.json();

    console.log(data);

    // Función interna para redondear a 1 decimal
    const roundToTenths = (num) => Math.round(num * 10) / 10;

    document.querySelector(".temp").innerHTML = roundToTenths(data.main.temp) + "°c";
    document.querySelector(".feels_like").innerHTML = "Feels like " + roundToTenths(data.main.feels_like) + "°c";
    document.querySelector(".highest").innerHTML = roundToTenths(data.main.temp_max) + "°c";
    document.querySelector(".lowest").innerHTML = roundToTenths(data.main.temp_min) + "°c";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h"; 

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "./src/assests/partly-cloudy.svg"
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "./src/assests/sunny.svg"
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "./src/assests/showers.svg"
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "./src/assests/drizzle.svg"
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "./src/assests/drizzle.svg"
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "./src/assests/snow.svg"
    }

    document.querySelector(".weather").style.display = "block";
    
    

}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
    searchBox.value = "";

});

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
        searchBox.value = "";
    }
});



// const themeButton = document.getElementById("theme-toggle");
// const htmlElement = document.documentElement; // Selecciona la etiqueta <html>

// // 1. CARGA INICIAL
// // Revisamos si hay tema guardado y lo aplicamos al atributo data-theme
// const savedTheme = localStorage.getItem('theme');
// if (savedTheme) {
//     htmlElement.setAttribute('data-theme', savedTheme);
// }

// // 2. LÓGICA DEL CLIC
// themeButton.addEventListener('click', () => {
//     // Obtenemos el valor actual del atributo (puede ser 'dark', 'light' o null)
//     const currentTheme = htmlElement.getAttribute('data-theme');
//     const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//     let newTheme;

//     // Lógica para decidir el siguiente tema
//     if (currentTheme === 'dark') {
//         // Si estaba forzado en oscuro -> cambiamos a claro
//         newTheme = 'light';
//     } else if (currentTheme === 'light') {
//         // Si estaba forzado en claro -> cambiamos a oscuro
//         newTheme = 'dark';
//     } else {
//         // Si es null (Modo Automático), invertimos la preferencia del sistema
//         newTheme = systemPrefersDark ? 'light' : 'dark';
//     }

//     // APLICAMOS EL CAMBIO
//     htmlElement.setAttribute('data-theme', newTheme);
//     localStorage.setItem('theme', newTheme);
// });
