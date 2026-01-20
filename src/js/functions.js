// Configuración de OpenWeather
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";
const apiKey = "78215e000777bb6f8643d8a81c611798";
const units = "metric";

// Configuración de OpenUV
const uvApiKey = "openuv-1bulhprmkm01wmv-io";

// Selectores de Interfaz
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// 1. Función para obtener la Radiación UV (usando lat y lon)
async function getUVData(lat, lon) {
    const myHeaders = new Headers();
    myHeaders.append("x-access-token", uvApiKey);
    myHeaders.append("Content-Type", "application/json");

    const requestOptions = {
        method: 'GET',
        headers: myHeaders,
        redirect: 'follow'
    };

    try {
        const response = await fetch(`https://api.openuv.io/api/v1/uv?lat=${lat}&lng=${lon}`, requestOptions);
        
        if (!response.ok) {
            throw new Error(`Error OpenUV: ${response.status}`);
        }

        const result = await response.json();
        console.log("Datos UV recibidos:", result);

        // Accedemos correctamente a result.result.uv
        const uvValue = Math.round(result.result.uv_max * 10) / 10;
        
        // Actualizamos el HTML (asegúrate de tener la clase .uv en tu index.html)
        const uvElement = document.querySelector(".uv");
        if (uvElement) {
            uvElement.innerHTML = uvValue;
        }

    } catch (error) {
        console.error("Fallo al obtener UV:", error.message);
    }
}

// 2. Función principal del Clima
async function checkWeather(city) {
    if (!city) return;

    const welcome = document.querySelector(".welcome");
    const loader = document.querySelector(".earth");
    const weatherContainer = document.querySelector(".weather");

    // 1. Estado inicial de búsqueda
    welcome.style.display = "none";
    weatherContainer.style.display = "none";
    loader.style.display = "flex";

    try {
        const response = await fetch(apiUrl + `q=${city}` + `&appid=${apiKey}` + `&units=${units}`);

        if (response.status == 404) {
            alert("City not found");
            return;
        }

        const data = await response.json();
        console.log("Datos Clima:", data);

        const roundToTenths = (num) => Math.round(num * 10) / 10;

        // --- Actualización de la Interfaz ---
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = roundToTenths(data.main.temp) + "°c";
        document.querySelector(".feels_like").innerHTML = "Feels like " + roundToTenths(data.main.feels_like) + "°c";
        document.querySelector(".highest").innerHTML = roundToTenths(data.main.temp_max) + "°c";
        document.querySelector(".lowest").innerHTML = roundToTenths(data.main.temp_min) + "°c";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h";

        // --- CAMBIO DINÁMICO DE ICONOS ---
        const condition = data.weather[0].main;
        if (condition == "Clouds") {
            weatherIcon.src = "./src/assests/partly-cloudy.svg";
        } else if (condition == "Clear") {
            weatherIcon.src = "./src/assests/sunny.svg";
        } else if (condition == "Rain") {
            weatherIcon.src = "./src/assests/showers.svg";
        } else if (condition == "Drizzle" || condition == "Mist") {
            weatherIcon.src = "./src/assests/drizzle.svg";
        } else if (condition == "Snow") {
            weatherIcon.src = "./src/assests/snow.svg";
        }

        // --- LLAMADA A LA API DE UV ---
        // Usamos las coordenadas que nos dio OpenWeather
        getUVData(data.coord.lat, data.coord.lon);



        // Mostrar el contenedor principal
        loader.style.display = "none";
        weatherContainer.style.display = "block";
        welcome.style.display = "none";

    } catch (error) {
        console.error("Error en la búsqueda:", error.message);
        loader.style.display = "none";
    }
}

// 3. Listeners de Eventos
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
