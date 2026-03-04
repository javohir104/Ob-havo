if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/service-worker.js");
}

let card = document.querySelector('.card')
let form = document.querySelector('form')
let temperature = document.querySelector('.temperature')
let cityName = document.querySelector('.cityName')
let img = document.querySelector('img')
form.addEventListener('submit', (e) => {
    e.preventDefault()

    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${form[0].value}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'a907b3b05amsh6c9ef53c6d73c40p1ecfb4jsna4925d2acb99',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    };


    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            cityName.textContent = data.location.name
            temperature.textContent = data.current.temp_c + '°C'
            img.src = "https:" + data.current.condition.icon;
        })
})


let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = "block";
});

installBtn.addEventListener("click", async () => {
    installBtn.style.display = "none";
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
});