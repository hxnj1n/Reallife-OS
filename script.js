
"use strict";

// Reallife OS - Main interactions

const launchButton = document.getElementById("launchButton");
const exploreButton = document.getElementById("exploreButton");


// Navigate to simulator selection

function openSimulators() {
    document.getElementById("simulators").scrollIntoView({
        behavior: "smooth"
    });
}

launchButton.addEventListener("click", openSimulators);

exploreButton.addEventListener("click", openSimulators);


// Operating system selection

const simulatorButtons = document.querySelectorAll(".simulator-button");

simulatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        const operatingSystem = button.dataset.os;

        if (operatingSystem === "ios") {
            alert("Reallife OS: iOS simulator coming soon!");
        }

        else if (operatingSystem === "oneui") {
            alert("Reallife OS: Samsung One UI simulator coming soon!");
        }

    });

});

console.log("Reallife OS initialized successfully.");
