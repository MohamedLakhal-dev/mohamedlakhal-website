"use strict";

let darkmode = sessionStorage.getItem("darkmode");
const themeSwitch = document.getElementById('theme-switch');

function enableDarkmode(){
    document.body.classList.add("light");
    sessionStorage.setItem("darkmode", "active");
}

function disableDarkmode(){
    document.body.classList.remove("light");
    sessionStorage.setItem("darkmode", null);
}

if(darkmode === "active") enableDarkmode();

themeSwitch.addEventListener("click", () => {
    darkmode = sessionStorage.getItem("darkmode");
    darkmode !== "active" ? enableDarkmode() : disableDarkmode();
    window.location.reload();
});
