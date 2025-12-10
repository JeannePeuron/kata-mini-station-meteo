function readCityInput() {
  const cityInput = document.getElementById("cityInput");
  const ok = document.getElementById("ok");
  const showGps = document.getElementById("gps");
  const showCity = document.getElementById("city");
  const showTemperature = document.getElementById("temperature");
  const showDetails = document.getElementById("details");

  ok.addEventListener("click", async () => {
    const city = cityInput.value;
    const dataCoordinates = await fetchCoordinates(city);

    if (dataCoordinates.length === 0) {
      showCity.innerText = "Ville introuvable";
      showGps.innerText = "";
      showDetails.innerText = "Vérifiez le nom de la ville";
      showTemperature.innerText = "";

      return;
    }

    const latitude = dataCoordinates[0].lat;
    const longitude = dataCoordinates[0].lon;

    const dataWeather = await fetchWeather(latitude, longitude);

    showTemperature.innerText = ` ${dataWeather.current.temperature_2m}°C`;
    showCity.innerText = ` ${dataCoordinates[0].name}`;
    showGps.innerText = `Coordonnées GPS : ${latitude}, ${longitude}`;
    showDetails.innerText = `Température actuelle`;
  });
}

async function fetchCoordinates(city) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${city}&format=json&addressdetails=1&limit=1`
  );
  return await response.json();
}

async function fetchWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
  );
  return await response.json();
}

readCityInput();
