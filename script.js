/* GET SAVED LANGUAGE */

const selectedLanguage =
    localStorage.getItem("selectedLanguage") || "en";

/* TRANSLATIONS */

const translations = {

    en: {
        title: "Smart Health Monitoring System",
        home: "Home",
        graphs: "Graphs",
        alerts: "Alerts",
        diseases: "Diseases",
        logout: "Logout",
        ph: "pH",
        turbidity: "Turbidity",
        oxygen: "Dissolved Oxygen",
        bod: "BOD",
        cod: "COD",
        nitrate: "Nitrate",
        phosphate: "Phosphate",
        metals: "Heavy Metals",
        temp: "Temperature",
        status: "Contamination Status",
        safe: "SAFE",
        moderate: "MODERATE",
        unsafe: "UNSAFE",
        unknown: "UNAVAILABLE",
        backendError: "Backend Connection Failed"
    },

    hi: {
        title: "स्मार्ट स्वास्थ्य निगरानी प्रणाली",
        home: "होम",
        graphs: "ग्राफ",
        alerts: "अलर्ट",
        diseases: "बीमारियाँ",
        logout: "लॉगआउट",
        ph: "पीएच",
        turbidity: "गंदलापन",
        oxygen: "घुलित ऑक्सीजन",
        bod: "बीओडी",
        cod: "सीओडी",
        nitrate: "नाइट्रेट",
        phosphate: "फॉस्फेट",
        metals: "भारी धातुएँ",
        temp: "तापमान",
        status: "जल गुणवत्ता स्थिति",
        safe: "सुरक्षित",
        moderate: "मध्यम",
        unsafe: "असुरक्षित",
        unknown: "अनुपलब्ध",
        backendError: "बैकएंड कनेक्शन विफल"
    },

    kn: {
        title: "ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",
        home: "ಮುಖಪುಟ",
        graphs: "ಗ್ರಾಫ್‌ಗಳು",
        alerts: "ಅಲರ್ಟ್‌ಗಳು",
        diseases: "ರೋಗಗಳು",
        logout: "ಲಾಗ್ ಔಟ್",
        ph: "ಪಿಹೆಚ್",
        turbidity: "ಮಸುಕುದರ್ಜೆ",
        oxygen: "ಕರಗಿದ ಆಮ್ಲಜನಕ",
        bod: "ಬಿಒಡಿ",
        cod: "ಸಿಒಡಿ",
        nitrate: "ನೈಟ್ರೇಟ್",
        phosphate: "ಫಾಸ್ಫೇಟ್",
        metals: "ಭಾರವಾದ ಲೋಹಗಳು",
        temp: "ತಾಪಮಾನ",
        status: "ನೀರಿನ ಗುಣಮಟ್ಟ ಸ್ಥಿತಿ",
        safe: "ಸುರಕ್ಷಿತ",
        moderate: "ಮಧ್ಯಮ",
        unsafe: "ಅಸುರಕ್ಷಿತ",
        unknown: "ಲಭ್ಯವಿಲ್ಲ",
        backendError: "ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ"
    },

    ta: {
        title: "ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",
        home: "முகப்பு",
        graphs: "வரைபடங்கள்",
        alerts: "எச்சரிக்கைகள்",
        diseases: "நோய்கள்",
        logout: "வெளியேறு",
        ph: "பிஎச்",
        turbidity: "மங்கல்",
        oxygen: "கரைந்த ஆக்சிஜன்",
        bod: "பிஓடி",
        cod: "சிஓடி",
        nitrate: "நைட்ரேட்",
        phosphate: "பாஸ்பேட்",
        metals: "கனிம உலோகங்கள்",
        temp: "வெப்பநிலை",
        status: "நீர் தர நிலை",
        safe: "பாதுகாப்பானது",
        moderate: "மிதமானது",
        unsafe: "பாதுகாப்பற்றது",
        unknown: "கிடைக்கவில்லை",
        backendError: "பேக்கெண்ட் இணைப்பு தோல்வி"
    },

    te: {
        title: "స్మార్ట్ ఆరోగ్య పర్యవేక్షణ వ్యవస్థ",
        home: "హోమ్",
        graphs: "గ్రాఫ్‌లు",
        alerts: "అలర్ట్‌లు",
        diseases: "వ్యాధులు",
        logout: "లాగౌట్",
        ph: "పీహెచ్",
        turbidity: "మసకదనం",
        oxygen: "కరిగిన ఆక్సిజన్",
        bod: "బీఓడీ",
        cod: "సీఓడీ",
        nitrate: "నైట్రేట్",
        phosphate: "ఫాస్ఫేట్",
        metals: "భారీ లోహాలు",
        temp: "ఉష్ణోగ్రత",
        status: "నీటి నాణ్యత స్థితి",
        safe: "సురక్షితం",
        moderate: "మధ్యస్థం",
        unsafe: "అసురక్షితం",
        unknown: "అందుబాటులో లేదు",
        backendError: "బ్యాకెండ్ కనెక్షన్ విఫలమైంది"
    }
};

const lang =
    translations[selectedLanguage] || translations.en;


/* LOGOUT FUNCTION */

const logoutBtn =
    document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.innerText = lang.logout;

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("village");

        localStorage.removeItem("river");

        localStorage.removeItem("selectedLanguage");

        window.location.replace("login.html");

    });

}


/* UPDATE PAGE TEXT */

document.getElementById("title").innerText =
    lang.title;

document.getElementById("homeText").innerText =
    lang.home;

document.getElementById("graphText").innerText =
    lang.graphs;

document.getElementById("alertText").innerText =
    lang.alerts;

document.getElementById("diseaseText").innerText =
    lang.diseases;

document.getElementById("phHead").innerText =
    lang.ph;

document.getElementById("turbidityHead").innerText =
    lang.turbidity;

document.getElementById("oxygenHead").innerText =
    lang.oxygen;

document.getElementById("bodHead").innerText =
    lang.bod;

document.getElementById("codHead").innerText =
    lang.cod;

document.getElementById("nitrateHead").innerText =
    lang.nitrate;

document.getElementById("phosphateHead").innerText =
    lang.phosphate;

document.getElementById("metalsHead").innerText =
    lang.metals;

document.getElementById("tempHead").innerText =
    lang.temp;


/* UPDATE CONTAMINATION STATUS AND COLOUR */

function updateWaterStatus(status) {

    const waterStatus =
        String(status || "").trim().toLowerCase();

    const statusValue =
        document.getElementById("statusValue");

    const recommendation =
        document.getElementById("recommendation");

    let translatedStatus;
    let borderColor;
    let backgroundColor;
    let textColor;


    /* SAFE - GREEN */

    if (waterStatus === "safe") {

        translatedStatus = lang.safe;

        borderColor = "#16a34a";

        backgroundColor = "#e8f7ed";

        textColor = "#166534";

    }


    /* MODERATE - BLUE */

    else if (waterStatus === "moderate") {

        translatedStatus = lang.moderate;

        borderColor = "#2563eb";

        backgroundColor = "#eff6ff";

        textColor = "#1e40af";

    }


    /* UNSAFE - RED */

    else if (
        waterStatus === "unsafe" ||
        waterStatus === "contaminated"
    ) {

        translatedStatus = lang.unsafe;

        borderColor = "#dc2626";

        backgroundColor = "#fef2f2";

        textColor = "#991b1b";

    }


    /* UNKNOWN - GREY */

    else {

        translatedStatus = lang.unknown;

        borderColor = "#64748b";

        backgroundColor = "#f1f5f9";

        textColor = "#475569";

    }


    /* UPDATE STATUS TABLE CELL */

    statusValue.innerText = translatedStatus;

    statusValue.style.color = textColor;

    statusValue.style.backgroundColor =
        backgroundColor;

    statusValue.style.fontWeight = "bold";


    /* UPDATE CONTAMINATION STATUS BOX */

    recommendation.innerText =
        lang.status + ": " + translatedStatus;

    recommendation.style.setProperty(
        "border-left",
        "5px solid " + borderColor,
        "important"
    );

    recommendation.style.setProperty(
        "background-color",
        backgroundColor,
        "important"
    );

    recommendation.style.setProperty(
        "color",
        textColor,
        "important"
    );

    recommendation.style.fontWeight = "bold";

}


/* INITIAL STATUS */

updateWaterStatus("");


/* GET SAVED VILLAGE AND RIVER */

const village =
    localStorage.getItem("village");

const river =
    localStorage.getItem("river");


/* FETCH WATER QUALITY DATA */

fetch(
    `https://smart-health-monitoring-system-static.onrender.com/water-data?village=${encodeURIComponent(village)}&river=${encodeURIComponent(river)}`
)
.then(response => {

    if (!response.ok) {

        throw new Error(
            "Backend returned status " + response.status
        );

    }

    return response.json();

})

.then(data => {

    console.log("Water Quality Data:", data);

    document.getElementById("phValue").innerText =
        data.pH;

    document.getElementById("turbidityValue").innerText =
        data.Turbidity;

    document.getElementById("oxygenValue").innerText =
        data.Dissolved_Oxygen;

    document.getElementById("bodValue").innerText =
        data.BOD;

    document.getElementById("codValue").innerText =
        data.COD;

    document.getElementById("nitrateValue").innerText =
        data.Nitrate;

    document.getElementById("phosphateValue").innerText =
        data.Phosphate;

    document.getElementById("metalsValue").innerText =
        data.Heavy_Metals;

    document.getElementById("tempValue").innerText =
        data.Temperature + "°C";


    /* APPLY DYNAMIC STATUS COLOURS */

    updateWaterStatus(data.Water_Status);

})

.catch(error => {

    console.error(error);

    updateWaterStatus("");

    alert(lang.backendError);

});