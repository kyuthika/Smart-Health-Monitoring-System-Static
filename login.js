/* =====================================
   BACKEND API
===================================== */

const API_BASE =
    "https://smart-health-monitoring-system-static.onrender.com";


/* =====================================
   TRANSLATIONS
===================================== */

const translations = {

    en: {

        loginTitle:
            "Smart Health Monitoring System For Water Quality Assessment",

        village:
            "Village Name",

        villagePlaceholder:
            "Select Village",

        river:
            "River Flowing Through Region",

        riverPlaceholder:
            "Select River",

        language:
            "Choose Language",

        button:
            "Enter Home Page",

        loading:
            "Loading available locations...",

        error:
            "Unable to load locations. Please refresh the page.",

        validation:
            "Please select a village and river."

    },

    hi: {

        loginTitle:
            "जल गुणवत्ता मूल्यांकन हेतु स्मार्ट स्वास्थ्य निगरानी प्रणाली",

        village:
            "गांव का नाम",

        villagePlaceholder:
            "गांव चुनें",

        river:
            "क्षेत्र से बहने वाली नदी",

        riverPlaceholder:
            "नदी चुनें",

        language:
            "भाषा चुनें",

        button:
            "होम पेज में प्रवेश करें",

        loading:
            "स्थान लोड हो रहे हैं...",

        error:
            "स्थान लोड नहीं हो सके। पेज रीफ्रेश करें।",

        validation:
            "कृपया गांव और नदी चुनें।"

    },

    kn: {

        loginTitle:
            "ನೀರಿನ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನಕ್ಕಾಗಿ ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",

        village:
            "ಗ್ರಾಮದ ಹೆಸರು",

        villagePlaceholder:
            "ಗ್ರಾಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        river:
            "ಪ್ರದೇಶದ ಮೂಲಕ ಹರಿಯುವ ನದಿ",

        riverPlaceholder:
            "ನದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        language:
            "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        button:
            "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ",

        loading:
            "ಸ್ಥಳಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",

        error:
            "ಸ್ಥಳಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",

        validation:
            "ದಯವಿಟ್ಟು ಗ್ರಾಮ ಮತ್ತು ನದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ."

    },

    ta: {

        loginTitle:
            "நீர் தர மதிப்பீட்டிற்கான ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",

        village:
            "கிராமத்தின் பெயர்",

        villagePlaceholder:
            "கிராமத்தை தேர்ந்தெடுக்கவும்",

        river:
            "பகுதியில் ஓடும் நதி",

        riverPlaceholder:
            "நதியை தேர்ந்தெடுக்கவும்",

        language:
            "மொழியை தேர்ந்தெடுக்கவும்",

        button:
            "முகப்புப் பக்கத்திற்குச் செல்லவும்",

        loading:
            "இடங்கள் ஏற்றப்படுகின்றன...",

        error:
            "இடங்களை ஏற்ற முடியவில்லை. பக்கத்தை புதுப்பிக்கவும்.",

        validation:
            "கிராமம் மற்றும் நதியை தேர்ந்தெடுக்கவும்."

    },

    te: {

        loginTitle:
            "నీటి నాణ్యత అంచనా కోసం స్మార్ట్ ఆరోగ్య పర్యవేక్షణ వ్యవస్థ",

        village:
            "గ్రామం పేరు",

        villagePlaceholder:
            "గ్రామాన్ని ఎంచుకోండి",

        river:
            "ప్రాంతం గుండా ప్రవహించే నది",

        riverPlaceholder:
            "నదిని ఎంచుకోండి",

        language:
            "భాషను ఎంచుకోండి",

        button:
            "హోమ్ పేజీకి వెళ్లండి",

        loading:
            "ప్రదేశాలు లోడ్ అవుతున్నాయి...",

        error:
            "ప్రదేశాలను లోడ్ చేయలేకపోయాము. పేజీని రిఫ్రెష్ చేయండి.",

        validation:
            "దయచేసి గ్రామం మరియు నదిని ఎంచుకోండి."

    }

};


/* =====================================
   GET HTML ELEMENTS
===================================== */

const villageInput =
    document.getElementById("villageInput");

const riverInput =
    document.getElementById("riverInput");

const languageSwitcher =
    document.getElementById("languageSwitcher");

const loginButton =
    document.querySelector(".login-btn");

const loginMessage =
    document.getElementById("loginMessage");


/* =====================================
   LOCATION DATA
===================================== */

let locationsData = {};

let loadingState = "loading";


/* =====================================
   LOAD SAVED LANGUAGE
===================================== */

const savedLanguage =
    localStorage.getItem("selectedLanguage") || "en";

languageSwitcher.value =
    translations[savedLanguage]
        ? savedLanguage
        : "en";


/* =====================================
   GET CURRENT LANGUAGE
===================================== */

function getLanguage() {

    return translations[languageSwitcher.value]
        || translations.en;

}


/* =====================================
   UPDATE LANGUAGE
===================================== */

function updateLanguage() {

    const lang = getLanguage();

    localStorage.setItem(
        "selectedLanguage",
        languageSwitcher.value
    );

    document.documentElement.lang =
        languageSwitcher.value;

    document.getElementById(
        "loginTitle"
    ).innerText = lang.loginTitle;

    document.getElementById(
        "villageLabel"
    ).innerText = lang.village;

    document.getElementById(
        "riverLabel"
    ).innerText = lang.river;

    document.getElementById(
        "languageLabel"
    ).innerText = lang.language;

    loginButton.innerText = lang.button;

    if (villageInput.options.length > 0) {

        villageInput.options[0].text =
            lang.villagePlaceholder;

    }

    if (riverInput.options.length > 0) {

        riverInput.options[0].text =
            lang.riverPlaceholder;

    }

    if (loadingState === "loading") {

        loginMessage.innerText = lang.loading;

    } else if (loadingState === "error") {

        loginMessage.innerText = lang.error;

    } else {

        loginMessage.innerText = "";

    }

}


/* =====================================
   FETCH AVAILABLE LOCATIONS
===================================== */

async function loadLocations() {

    villageInput.disabled = true;
    riverInput.disabled = true;
    loginButton.disabled = true;

    loadingState = "loading";

    updateLanguage();

    try {

        const response = await fetch(
            `${API_BASE}/locations`
        );

        if (!response.ok) {

            throw new Error(
                `HTTP Error: ${response.status}`
            );

        }

        locationsData = await response.json();

        if (
            !locationsData ||
            Object.keys(locationsData).length === 0
        ) {

            throw new Error("No locations available");

        }

        populateVillages();

        loadingState = "ready";

        villageInput.disabled = false;

        updateLanguage();

    } catch (error) {

        console.error(
            "Location Loading Error:",
            error
        );

        loadingState = "error";

        villageInput.disabled = true;
        riverInput.disabled = true;
        loginButton.disabled = true;

        updateLanguage();

    }

}


/* =====================================
   POPULATE VILLAGE DROPDOWN
===================================== */

function populateVillages() {

    const lang = getLanguage();

    villageInput.replaceChildren(

        new Option(
            lang.villagePlaceholder,
            ""
        )

    );

    Object.keys(locationsData)
        .sort()
        .forEach(village => {

            villageInput.add(

                new Option(
                    village,
                    village
                )

            );

        });

}


/* =====================================
   POPULATE RIVER DROPDOWN
===================================== */

function populateRivers() {

    const lang = getLanguage();

    const selectedVillage =
        villageInput.value;

    riverInput.replaceChildren(

        new Option(
            lang.riverPlaceholder,
            ""
        )

    );

    loginButton.disabled = true;

    if (!selectedVillage) {

        riverInput.disabled = true;

        return;

    }

    const rivers =
        locationsData[selectedVillage] || [];

    rivers.forEach(river => {

        riverInput.add(

            new Option(
                river,
                river
            )

        );

    });

    riverInput.disabled =
        rivers.length === 0;

}


/* =====================================
   CHECK VALID SELECTION
===================================== */

function validateSelection() {

    const village = villageInput.value;

    const river = riverInput.value;

    const validRivers =
        locationsData[village] || [];

    loginButton.disabled =

        !village ||

        !river ||

        !validRivers.includes(river);

}


/* =====================================
   GO TO HOME PAGE
===================================== */

function goToHome() {

    const village =
        villageInput.value;

    const river =
        riverInput.value;

    const selectedLanguage =
        languageSwitcher.value;

    const validRivers =
        locationsData[village] || [];

    if (
        !village ||
        !river ||
        !validRivers.includes(river)
    ) {

        alert(getLanguage().validation);

        return;

    }

    localStorage.setItem(
        "selectedLanguage",
        selectedLanguage
    );

    localStorage.setItem(
        "village",
        village
    );

    localStorage.setItem(
        "river",
        river
    );

    window.location.href =
        "home.html";

}


/* =====================================
   EVENT LISTENERS
===================================== */

languageSwitcher.addEventListener(
    "change",
    updateLanguage
);

villageInput.addEventListener(
    "change",
    populateRivers
);

riverInput.addEventListener(
    "change",
    validateSelection
);


/* =====================================
   INITIALIZE LOGIN PAGE
===================================== */

updateLanguage();

loadLocations();