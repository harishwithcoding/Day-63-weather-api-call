async function getWeather(city) {
    try {
        let apiKey = "b614af00cc0476d17ab8b400a7900512";
        let row = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        if (!row.ok) {
            throw new Error("City not found or Something went wrong...");
        };
        let realData = await row.json();
        if (realData.main.temp < 0) {
            console.warn(`to Cold out there... ${realData.main.temp} °C`);
        }
        else if (realData.main.temp > 40) {
            console.warn(`to Hot out there... ${realData.main.temp} °C`);
        }
        else {
            console.log(`Normal temp out there, you can enjoy. ${realData.main.temp} °C`);
        }
    } catch (err) {
        console.log(err.message);
    }
}

getWeather("jaipur");

