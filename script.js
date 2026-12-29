
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    console.log("Reallife OS script loaded.");

    // =====================================
    // MAIN NAVIGATION
    // =====================================

    const launchButton = document.getElementById("launchButton");
    const exploreButton = document.getElementById("exploreButton");

    function openSimulators() {
        const simulatorSection = document.getElementById("simulators");

        if (simulatorSection) {
            simulatorSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            console.error("Simulator section not found.");
        }
    }

    if (launchButton) {
        launchButton.addEventListener("click", openSimulators);
    }

    if (exploreButton) {
        exploreButton.addEventListener("click", openSimulators);
    }


    // =====================================
    // OPERATING SYSTEM SELECTION
    // =====================================

    // Remove old inline click handlers that may
    // still display the previous "coming soon" alert.
    document.querySelectorAll(".simulator-button").forEach(function (button) {
        button.removeAttribute("onclick");
    });

    // Use event delegation so dynamically added buttons work too.
    document.addEventListener("click", function (event) {

        const button = event.target.closest(".simulator-button");

        if (!button) return;

        const operatingSystem = (
            button.dataset.os || ""
        ).trim().toLowerCase();

        console.log("Selected operating system:", operatingSystem);

        if (operatingSystem === "ios") {

            window.location.assign("./ios.html");

        } else if (
            operatingSystem === "oneui" ||
            operatingSystem === "one-ui"
        ) {

            alert("Samsung One UI simulator is coming soon!");

        } else {

            console.error(
                "Unknown operating system:",
                operatingSystem
            );

        }

    });

});
