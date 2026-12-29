"use strict";

// =========================================
// DEVICE DATABASE
// =========================================

const devices = {
    13: {
        launch: 15,
        models: ["mini", "Standard", "Pro", "Pro Max"]
    },
    14: {
        launch: 16,
        models: ["Standard", "Plus", "Pro", "Pro Max"]
    },
    15: {
        launch: 17,
        models: ["Standard", "Plus", "Pro", "Pro Max"]
    },
    16: {
        launch: 18,
        models: ["Standard", "Plus", "Pro", "Pro Max"]
    },
    17: {
        launch: 26,
        models: ["Standard", "Air", "Pro", "Pro Max"]
    }
};

const versions = [15, 16, 17, 18, 26, 27];

let generation = null;
let model = null;
let version = null;
let currentPage = 1;

let selectedRating = 0;


// =========================================
// PAGE NAVIGATION
// =========================================

function showPage(number) {

    document.querySelectorAll(".wizard-page").forEach(page => {
        page.classList.remove("active");
    });

    const next = document.getElementById(`page${number}`);

    if (!next) {
        console.error(`Page ${number} could not be found.`);
        return;
    }

    void next.offsetWidth;

    next.classList.add("active");

    currentPage = number;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================================
// PAGE 1: GENERATION
// =========================================

function renderGenerations() {

    const container = document.getElementById("generationList");

    container.innerHTML = "";

    Object.keys(devices).forEach((number, index) => {

        const button = document.createElement("button");

        button.className = "generation-card";

        button.innerHTML = `
            <span class="number">GENERATION 0${index + 1}</span>

            <img
                class="generation-image"
                src="assets/iphones/generations/iphone-${number}.webp"
                alt="iPhone ${number}"
                onerror="this.style.display='none'"
            >

            <h2>iPhone ${number}</h2>

            <p>Explore the iPhone ${number} series →</p>
        `;

        button.addEventListener("click", () => {

            generation = Number(number);
            model = null;
            version = null;

            renderModels();

            showPage(2);

        });

        container.appendChild(button);

    });

}


// =========================================
// PAGE 2: MODEL
// =========================================

function renderModels() {

    const container = document.getElementById("modelList");

    container.innerHTML = "";

    document.getElementById("modelSubtitle").textContent =
        `Select a model from the iPhone ${generation} series.`;

    devices[generation].models.forEach(name => {

        const button = document.createElement("button");

        button.className = "model-card";

        // Correct image filename for Standard models.
        const modelSlug = name === "Standard"
            ? ""
            : "-" + name.toLowerCase().replace(/\s+/g, "-");

        const imagePath =
            `assets/iphones/models/iphone-${generation}${modelSlug}.webp`;

        button.innerHTML = `
            <img
                class="model-image"
                src="${imagePath}"
                alt="iPhone ${generation} ${name}"
                onerror="this.style.display='none'"
            >

            <h3>${name}</h3>

            <p>iPhone ${generation} ${name}</p>
        `;

        button.addEventListener("click", () => {

            model = name;

            version = devices[generation].launch;

            renderVersions();

            showPage(3);

        });

        container.appendChild(button);

    });

}


// =========================================
// HARDWARE APPEARANCE
// =========================================

function hasDynamicIsland() {

    return (
        generation >= 15 ||
        (
            generation === 14 &&
            (model === "Pro" || model === "Pro Max")
        )
    );

}


function deviceName() {

    return `iPhone ${generation} ${model}`;

}


// =========================================
// APP PREVIEW
// =========================================

function createApps(target, selectedVersion) {

    target.innerHTML = "";

    const oldApps = [
        ["☎", "Phone", "#46bc70"],
        ["✉", "Mail", "#388bea"],
        ["◉", "Photos", "#e9a5c7"],
        ["●", "Camera", "#777777"],
        ["◷", "Clock", "#eeeeee"],
        ["⚙", "Settings", "#aaaaaa"],
        ["♫", "Music", "#e87575"],
        ["☀", "Weather", "#55a6e8"]
    ];

    const newApps = [
        ["☎", "Phone", "#48bd78"],
        ["✉", "Mail", "#428bea"],
        ["◎", "Photos", "#e6b2d0"],
        ["◉", "Camera", "#555555"],
        ["◷", "Clock", "#f0f0f0"],
        ["⚙", "Settings", "#999999"],
        ["♫", "Music", "#ed7777"],
        ["☀", "Weather", "#65b5ef"]
    ];

    const apps = selectedVersion >= 26 ? newApps : oldApps;

    apps.forEach(app => {

        const item = document.createElement("div");

        item.className = "app";

        item.innerHTML = `
            <div class="app-icon" style="background:${app[2]}">
                ${app[0]}
            </div>

            <span>${app[1]}</span>
        `;

        target.appendChild(item);

    });

}


// =========================================
// UPDATE PHONE PREVIEW
// =========================================

function updatePhone(targetId, appsId, islandId) {

    const phone = document.getElementById(targetId);

    phone.className = `phone-screen theme-${version}`;

    if (hasDynamicIsland()) {
        phone.classList.add("dynamic");
    }

    createApps(
        document.getElementById(appsId),
        version
    );

    if (islandId) {

        const island = document.getElementById(islandId);

        island.style.display = hasDynamicIsland()
            ? "block"
            : "none";

    }

}


// =========================================
// PAGE 3: SOFTWARE
// =========================================

function renderVersions() {

    const container = document.getElementById("versionList");

    container.innerHTML = "";

    const available = versions.filter(v => {
        return v >= devices[generation].launch;
    });

    available.forEach(v => {

        const button = document.createElement("button");

        button.className = "version-button";

        button.innerHTML = `
            <strong>iOS ${v}</strong>

            <small>
                ${
                    v === devices[generation].launch
                        ? "Original release"
                        : v === 27
                            ? "Latest version"
                            : "Software update"
                }
            </small>
        `;

        button.addEventListener("click", () => {

            version = v;

            renderVersions();

            updatePhone(
                "versionPhone",
                "versionApps",
                "versionIsland"
            );

            document.getElementById("versionPhoneName").textContent =
                deviceName();

            document.getElementById("versionPhoneSoftware").textContent =
                `iOS ${version}`;

        });

        if (v === version) {
            button.classList.add("selected");
        }

        container.appendChild(button);

    });

    updatePhone(
        "versionPhone",
        "versionApps",
        "versionIsland"
    );

    document.getElementById("versionPhoneName").textContent =
        deviceName();

    document.getElementById("versionPhoneSoftware").textContent =
        `iOS ${version}`;

}


// =========================================
// PAGE 4: FINAL PREVIEW
// =========================================

document.getElementById("continueButton").addEventListener(
    "click", () => {

        document.getElementById("finalModel").textContent =
            deviceName();

        document.getElementById("finalVersion").textContent =
            `iOS ${version}`;

        updatePhone(
            "finalPhone",
            "finalApps",
            "finalIsland"
        );

        showPage(4);

    }
);


// =========================================
// BACK BUTTONS
// =========================================

document.querySelectorAll(".back-button").forEach(button => {

    button.addEventListener("click", () => {

        const destination = Number(button.dataset.back);

        showPage(destination);

    });

});


// =========================================
// LAUNCH SIMULATOR
// =========================================

document.getElementById("launchButton").addEventListener(
    "click", () => {

        if (!generation || !model || !version) {
            alert("Please complete the phone configuration first.");
            return;
        }

        document.getElementById("wizard").classList.add("hidden");

        const simulator = document.getElementById("simulator");

        simulator.classList.remove("hidden");

        document.getElementById("simulatorDeviceName").textContent =
            `${deviceName()} · iOS ${version}`;

        updatePhone(
            "runningScreen",
            "runningApps",
            "runningIsland"
        );

        window.scrollTo(0, 0);

    }
);


// =========================================
// REVIEW SCREEN: RESET
// =========================================

function resetReviewForm() {

    selectedRating = 0;

    document.getElementById("reviewText").value = "";

    document.getElementById("ratingText").textContent =
        "Select your rating";

    document.getElementById("reviewMessage").textContent = "";

    document.getElementById("submitReview").disabled = false;

    updateStars();

}


// =========================================
// REVIEW SCREEN: STAR DISPLAY
// =========================================

function updateStars() {

    document.querySelectorAll(
        "#starRating button[data-rating]"
    ).forEach(button => {

        const rating = Number(button.dataset.rating);

        button.classList.toggle(
            "selected",
            rating <= selectedRating
        );

    });

}


// =========================================
// REVIEW SCREEN: OPEN
// =========================================

document.getElementById("exitSimulator").addEventListener(
    "click", () => {

        document.getElementById("simulator").classList.add("hidden");

        document.getElementById("reviewScreen").classList.remove("hidden");

        document.getElementById("reviewPhoneName").textContent =
            `${deviceName()} · iOS ${version}`;

        resetReviewForm();

        window.scrollTo(0, 0);

    }
);


// =========================================
// REVIEW SCREEN: STAR SELECTION
// =========================================

document.querySelectorAll(
    "#starRating button[data-rating]"
).forEach(button => {

    button.addEventListener("click", () => {

        selectedRating = Number(button.dataset.rating);

        updateStars();

        document.getElementById("ratingText").textContent =
            `${selectedRating} out of 5 stars`;

    });

});


// =========================================
// REVIEW SCREEN: RETURN TO CONFIGURATION
// =========================================

function returnToConfiguration() {

    document.getElementById("reviewScreen").classList.add("hidden");

    document.getElementById("wizard").classList.remove("hidden");

    resetReviewForm();

    showPage(4);

}


// =========================================
// REVIEW SCREEN: SKIP
// =========================================

document.getElementById("skipReview").addEventListener(
    "click", () => {

        returnToConfiguration();

    }
);


// =========================================
// REVIEW SCREEN: SUBMIT TO SUPABASE
// =========================================

document.getElementById("submitReview").addEventListener(
    "click", async () => {

        const message = document.getElementById("reviewMessage");

        const submitButton = document.getElementById("submitReview");

        const reviewText = document.getElementById("reviewText")
            .value.trim();

        // Check rating.

        if (!selectedRating) {

            message.textContent =
                "Please select a star rating.";

            return;

        }

        // Check written review length.

        if (reviewText.length > 0 && reviewText.length < 5) {

            message.textContent =
                "Please write at least 5 characters, or leave it blank.";

            return;

        }

        if (reviewText.length > 1000) {

            message.textContent =
                "Your review must be 1000 characters or fewer.";

            return;

        }

        // Check Supabase connection.

        if (typeof supabaseClient === "undefined") {

            message.textContent =
                "Supabase is not configured. Please check supabase.js.";

            return;

        }

        submitButton.disabled = true;

        message.textContent = "Submitting your review...";

        try {

            const { error } = await supabaseClient
                .from("phone_reviews")
                .insert([
                    {
                        generation: generation,
                        model: model,
                        rating: selectedRating,
                        review: reviewText || null
                    }
                ]);

            if (error) {
                throw error;
            }

            message.textContent =
                "Thank you! Your review was submitted successfully.";

            setTimeout(() => {

                returnToConfiguration();

            }, 1500);

        } catch (error) {

            console.error("Review submission failed:", error);

            message.textContent =
                "Couldn't submit your review. Please check your connection and try again.";

        } finally {

            submitButton.disabled = false;

        }

    }
);


// =========================================
// INITIALIZE
// =========================================

renderGenerations();

console.log(
    "Reallife OS initialized with phone reviews and Supabase integration."
);
