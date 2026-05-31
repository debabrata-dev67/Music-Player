const playNowBtn = document.getElementById("playNowBtn");

playNowBtn.addEventListener("click", function () {
    alert("Music Player Started!");
});

// active music status
const playNowBtn = document.getElementById("playNowBtn");
const musicStatus = document.getElementById("musicStatus");

playNowBtn.addEventListener("click", () => {
    musicStatus.innerText = "Now Playing 🎶";
});

// Search Form DOM
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Song Search Feature Coming Soon!");
});