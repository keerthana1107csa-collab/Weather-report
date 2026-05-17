function getWeather(){

  const city = document.getElementById("cityInput").value;

  if(city === ""){
    alert("Please enter a city");
    return;
  }

  // 🌍 Fake Weather Database (Offline)
  const weatherData = {
    mumbai: {temp: 32, humidity: 70, wind: 5, desc: "Hot & Humid"},
    delhi: {temp: 38, humidity: 45, wind: 6, desc: "Very Hot"},
    chennai: {temp: 34, humidity: 75, wind: 7, desc: "Humid Coastal"},
    bangalore: {temp: 28, humidity: 60, wind: 4, desc: "Pleasant"},
    kolkata: {temp: 33, humidity: 80, wind: 5, desc: "Humid"},
    london: {temp: 15, humidity: 65, wind: 10, desc: "Cold"},
    tokyo: {temp: 22, humidity: 55, wind: 6, desc: "Mild"}
  };

  const key = city.toLowerCase();

  if(weatherData[key]){

    const data = weatherData[key];

    document.getElementById("city").innerText = city;
    document.getElementById("temp").innerText = "Temperature: " + data.temp + " °C";
    document.getElementById("humidity").innerText = "Humidity: " + data.humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + data.wind + " m/s";
    document.getElementById("desc").innerText = "Status: " + data.desc;

  } else {

    // 🌡️ Random fallback weather
    const temp = Math.floor(Math.random() * 15) + 20;
    const humidity = Math.floor(Math.random() * 40) + 40;
    const wind = Math.floor(Math.random() * 10) + 2;

    document.getElementById("city").innerText = city;
    document.getElementById("temp").innerText = "Temperature: " + temp + " °C";
    document.getElementById("humidity").innerText = "Humidity: " + humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + wind + " m/s";
    document.getElementById("desc").innerText = "Status: Simulated Weather";
  }
}