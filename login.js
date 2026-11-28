const translations = {

    en: {

        loginTitle:
            "Smart Health Monitoring System For Water Quality Assessment",

        village:
            "Village Name",

        villagePlaceholder:
            "Enter Village Name",

        river:
            "River Flowing Through Region",

        riverPlaceholder:
            "Enter River Name",

        language:
            "Choose Language",

        button:
            "Enter Home Page"
    },

    hi: {

        loginTitle:
            "जल गुणवत्ता मूल्यांकन हेतु स्मार्ट स्वास्थ्य निगरानी प्रणाली",

        village:
            "गांव का नाम",

        villagePlaceholder:
            "गांव का नाम दर्ज करें",

        river:
            "क्षेत्र से बहने वाली नदी",

        riverPlaceholder:
            "नदी का नाम दर्ज करें",

        language:
            "भाषा चुनें",

        button:
            "होम पेज में प्रवेश करें"
    },

    kn: {

        loginTitle:
            "ನೀರಿನ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನಕ್ಕಾಗಿ ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",

        village:
            "ಗ್ರಾಮದ ಹೆಸರು",

        villagePlaceholder:
            "ಗ್ರಾಮದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",

        river:
            "ಪ್ರದೇಶದ ಮೂಲಕ ಹರಿಯುವ ನದಿ",

        riverPlaceholder:
            "ನದಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",

        language:
            "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        button:
            "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ"
    },

    ta: {

        loginTitle:
            "நீர் தர மதிப்பீட்டிற்கான ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",

        village:
            "கிராமத்தின் பெயர்",

        villagePlaceholder:
            "கிராமத்தின் பெயரை உள்ளிடவும்",

        river:
            "பகுதியில் ஓடும் நதி",

        riverPlaceholder:
            "நதியின் பெயரை உள்ளிடவும்",

        language:
            "மொழியை தேர்ந்தெடுக்கவும்",

        button:
            "முகப்பு பக்கத்திற்கு செல்லவும்"
    },

    te: {

        loginTitle:
            "నీటి నాణ్యత అంచనా కోసం స్మార్ట్ హెల్త్ మానిటరింగ్ సిస్టమ్",

        village:
            "గ్రామం పేరు",

        villagePlaceholder:
            "గ్రామం పేరును నమోదు చేయండి",

        river:
            "ప్రాంతం గుండా ప్రవహించే నది",

        riverPlaceholder:
            "నది పేరును నమోదు చేయండి",

        language:
            "భాషను ఎంచుకోండి",

        button:
            "హోమ్ పేజీకి వెళ్లండి"
    }
};


/* LANGUAGE CHANGE */

const languageSwitcher =
    document.getElementById(
        "languageSwitcher"
    );

languageSwitcher.addEventListener(
    "change",
    updateLanguage
);

function updateLanguage() {

    const selectedLanguage =
        languageSwitcher.value;

    localStorage.setItem(
        "selectedLanguage",
        selectedLanguage
    );

    const lang =
        translations[selectedLanguage];

    document.getElementById(
        "loginTitle"
    ).innerText =
        lang.loginTitle;

    document.getElementById(
        "villageLabel"
    ).innerText =
        lang.village;

    document.getElementById(
        "villageInput"
    ).placeholder =
        lang.villagePlaceholder;

    document.getElementById(
        "riverLabel"
    ).innerText =
        lang.river;

    document.getElementById(
        "riverInput"
    ).placeholder =
        lang.riverPlaceholder;

    document.getElementById(
        "languageLabel"
    ).innerText =
        lang.language;

    document.querySelector(
        ".login-btn"
    ).innerText =
        lang.button;
}


/* LOAD SAVED LANGUAGE */

const savedLanguage =
    localStorage.getItem(
        "selectedLanguage"
    ) || "en";

languageSwitcher.value =
    savedLanguage;

updateLanguage();


/* GO TO HOME */

function goToHome() {

    const selectedLanguage =
        document.getElementById(
            "languageSwitcher"
        ).value;

    const village =
        document.getElementById(
            "villageInput"
        ).value;

    const river =
        document.getElementById(
            "riverInput"
        ).value;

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
        "index.html";
}

