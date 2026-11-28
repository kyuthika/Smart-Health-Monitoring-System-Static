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

        healthAlerts: "Health Alerts",

        cropTitle: "Crop Recommendation",

        cropText:
            "Recommended crops based on current water quality:",

        possibleCrops:
            "Possible crops that could be grown:",

        suitable:
            "✅ Water quality is classified as SUITABLE for farming in the dataset.",

        moderateSuitable:
            "⚠ Water quality is MODERATE. The following crops may be grown after suitable water treatment and irrigation quality testing.",

        notSuitable:
            "❌ Water quality is NOT SUITABLE for farming.",

        diseaseText: "Possible Diseases",

        noCrop: "No Crop Recommendation Available",

        safe: "SAFE",
        moderate: "MODERATE",
        unsafe: "UNSAFE",
        unknown: "STATUS UNAVAILABLE",

        backendError: "Backend Connection Failed"
    },

    hi: {
        title: "स्मार्ट स्वास्थ्य निगरानी प्रणाली",
        home: "होम",
        graphs: "ग्राफ",
        alerts: "अलर्ट",
        diseases: "रोग",

        healthAlerts: "स्वास्थ्य चेतावनी",

        cropTitle: "फसल सिफारिश",

        cropText:
            "वर्तमान जल गुणवत्ता के आधार पर अनुशंसित फसलें:",

        possibleCrops:
            "उगाई जा सकने वाली संभावित फसलें:",

        suitable:
            "✅ डेटा के अनुसार पानी खेती के लिए उपयुक्त है।",

        moderateSuitable:
            "⚠ पानी की गुणवत्ता मध्यम है। उचित जल उपचार और सिंचाई जल परीक्षण के बाद निम्नलिखित फसलें उगाई जा सकती हैं।",

        notSuitable:
            "❌ पानी खेती के लिए उपयुक्त नहीं है।",

        diseaseText: "संभावित रोग",

        noCrop: "कोई फसल सिफारिश उपलब्ध नहीं",

        safe: "सुरक्षित",
        moderate: "मध्यम",
        unsafe: "असुरक्षित",
        unknown: "स्थिति उपलब्ध नहीं",

        backendError: "बैकएंड कनेक्शन विफल"
    },

    kn: {
        title: "ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",
        home: "ಮುಖಪುಟ",
        graphs: "ಗ್ರಾಫ್",
        alerts: "ಎಚ್ಚರಿಕೆ",
        diseases: "ರೋಗಗಳು",

        healthAlerts: "ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳು",

        cropTitle: "ಬೆಳೆ ಶಿಫಾರಸು",

        cropText:
            "ಪ್ರಸ್ತುತ ನೀರಿನ ಗುಣಮಟ್ಟದ ಆಧಾರದ ಮೇಲೆ ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು:",

        possibleCrops:
            "ಬೆಳೆಯಬಹುದಾದ ಸಂಭಾವ್ಯ ಬೆಳೆಗಳು:",

        suitable:
            "✅ ದತ್ತಾಂಶದ ಪ್ರಕಾರ ನೀರು ಕೃಷಿಗೆ ಸೂಕ್ತವಾಗಿದೆ.",

        moderateSuitable:
            "⚠ ನೀರಿನ ಗುಣಮಟ್ಟ ಮಧ್ಯಮವಾಗಿದೆ. ಸೂಕ್ತ ನೀರಿನ ಶುದ್ಧೀಕರಣ ಮತ್ತು ನೀರಾವರಿ ನೀರಿನ ಪರೀಕ್ಷೆಯ ನಂತರ ಈ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯಬಹುದು.",

        notSuitable:
            "❌ ನೀರು ಕೃಷಿಗೆ ಸೂಕ್ತವಲ್ಲ.",

        diseaseText: "ಸಂಭಾವ್ಯ ರೋಗಗಳು",

        noCrop: "ಬೆಳೆ ಶಿಫಾರಸು ಲಭ್ಯವಿಲ್ಲ",

        safe: "ಸುರಕ್ಷಿತ",
        moderate: "ಮಧ್ಯಮ",
        unsafe: "ಅಸುರಕ್ಷಿತ",
        unknown: "ಸ್ಥಿತಿ ಲಭ್ಯವಿಲ್ಲ",

        backendError: "ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ"
    },

    ta: {
        title: "ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",
        home: "முகப்பு",
        graphs: "வரைபடங்கள்",
        alerts: "எச்சரிக்கை",
        diseases: "நோய்கள்",

        healthAlerts: "சுகாதார எச்சரிக்கைகள்",

        cropTitle: "பயிர் பரிந்துரை",

        cropText:
            "தற்போதைய நீர் தரத்தின் அடிப்படையில் பரிந்துரைக்கப்பட்ட பயிர்கள்:",

        possibleCrops:
            "வளர்க்கக்கூடிய சாத்தியமான பயிர்கள்:",

        suitable:
            "✅ தரவுகளின்படி இந்த நீர் விவசாயத்திற்கு ஏற்றது.",

        moderateSuitable:
            "⚠ நீரின் தரம் மிதமாக உள்ளது. முறையான நீர் சுத்திகரிப்பு மற்றும் பாசன நீர் பரிசோதனைக்குப் பிறகு இந்த பயிர்களை வளர்க்கலாம்.",

        notSuitable:
            "❌ இந்த நீர் விவசாயத்திற்கு ஏற்றதல்ல.",

        diseaseText: "சாத்தியமான நோய்கள்",

        noCrop: "பயிர் பரிந்துரை கிடைக்கவில்லை",

        safe: "பாதுகாப்பானது",
        moderate: "மிதமானது",
        unsafe: "பாதுகாப்பற்றது",
        unknown: "நிலை கிடைக்கவில்லை",

        backendError: "பேக்கெண்ட் இணைப்பு தோல்வி"
    },

    te: {
        title: "స్మార్ట్ హెల్త్ మానిటరింగ్ సిస్టమ్",
        home: "హోమ్",
        graphs: "గ్రాఫ్‌లు",
        alerts: "అలర్ట్స్",
        diseases: "వ్యాధులు",

        healthAlerts: "ఆరోగ్య హెచ్చరికలు",

        cropTitle: "పంట సిఫార్సు",

        cropText:
            "ప్రస్తుత నీటి నాణ్యత ఆధారంగా సిఫార్సు చేసిన పంటలు:",

        possibleCrops:
            "పండించగల సాధ్యమైన పంటలు:",

        suitable:
            "✅ డేటా ప్రకారం ఈ నీరు వ్యవసాయానికి అనుకూలంగా ఉంది.",

        moderateSuitable:
            "⚠ నీటి నాణ్యత మధ్యస్థంగా ఉంది. సరైన నీటి శుద్ధి మరియు సాగునీటి పరీక్షల తర్వాత ఈ పంటలను పండించవచ్చు.",

        notSuitable:
            "❌ ఈ నీరు వ్యవసాయానికి అనుకూలం కాదు.",

        diseaseText: "సంభావ్య వ్యాధులు",

        noCrop: "పంట సిఫార్సు అందుబాటులో లేదు",

        safe: "సురక్షితం",
        moderate: "మధ్యస్థం",
        unsafe: "సురక్షితం కాదు",
        unknown: "స్థితి అందుబాటులో లేదు",

        backendError: "బ్యాకెండ్ కనెక్షన్ విఫలమైంది"
    }

};


const lang =
    translations[selectedLanguage] || translations.en;


/* UPDATE PAGE TEXT */

document.getElementById("mainTitle").innerText =
    lang.title;

document.getElementById("homeText").innerText =
    lang.home;

document.getElementById("graphText").innerText =
    lang.graphs;

document.getElementById("alertText").innerText =
    lang.alerts;

document.getElementById("diseaseText").innerText =
    lang.diseases;

document.getElementById("healthAlertTitle").innerText =
    lang.healthAlerts;

document.getElementById("cropTitle").innerText =
    lang.cropTitle;


/* GET HTML ELEMENTS */

const alertContainer =
    document.getElementById("alertContainer");

const cropStatus =
    document.getElementById("cropStatus");

const cropText =
    document.getElementById("cropText");

const cropList =
    document.getElementById("cropList");


/* INITIAL STATE */

cropList.innerHTML = "";

cropList.style.display = "none";

cropText.style.display = "none";

cropStatus.innerText = lang.unknown;


/* CROP TRANSLATIONS */

const cropTranslations = {

    hi: {
        rice: "चावल",
        wheat: "गेहूं",
        sugarcane: "गन्ना",
        cotton: "कपास",
        maize: "मक्का",
        groundnut: "मूंगफली"
    },

    kn: {
        rice: "ಅಕ್ಕಿ",
        wheat: "ಗೋಧಿ",
        sugarcane: "ಕಬ್ಬು",
        cotton: "ಹತ್ತಿ",
        maize: "ಮೆಕ್ಕೆಜೋಳ",
        groundnut: "ಕಡಲೆಕಾಯಿ"
    },

    ta: {
        rice: "அரிசி",
        wheat: "கோதுமை",
        sugarcane: "கரும்பு",
        cotton: "பருத்தி",
        maize: "மக்காச்சோளம்",
        groundnut: "வேர்க்கடலை"
    },

    te: {
        rice: "బియ్యం",
        wheat: "గోధుమ",
        sugarcane: "చెరకు",
        cotton: "పత్తి",
        maize: "మొక్కజొన్న",
        groundnut: "వేరుశెనగ"
    }

};


/* STATUS COLOURS */

const statusColors = {

    safe: {
        background: "#e8f7ed",
        border: "#16a34a",
        text: "#166534"
    },

    moderate: {
        background: "#eff6ff",
        border: "#2563eb",
        text: "#1e40af"
    },

    unsafe: {
        background: "#fef2f2",
        border: "#dc2626",
        text: "#991b1b"
    },

    unknown: {
        background: "#f1f5f9",
        border: "#64748b",
        text: "#475569"
    }

};


/* APPLY STATUS COLOUR */

function applyStatusColor(element, status) {

    const colors =
        statusColors[status] || statusColors.unknown;

    element.style.setProperty(
        "background-color",
        colors.background,
        "important"
    );

    element.style.setProperty(
        "border-left",
        "5px solid " + colors.border,
        "important"
    );

    element.style.setProperty(
        "color",
        colors.text,
        "important"
    );

    element.style.fontWeight = "bold";

}

applyStatusColor(cropStatus, "unknown");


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

    alertContainer.innerHTML = "";

    cropList.innerHTML = "";


    /* GET WATER STATUS */

    let status =
        String(data.Water_Status || "")
        .toLowerCase()
        .trim();

    if (status === "contaminated") {

        status = "unsafe";

    }

    if (!["safe", "moderate", "unsafe"].includes(status)) {

        status = "unknown";

    }

    console.log("Water Status:", status);


    /* TRANSLATE STATUS */

    const translatedStatus =
        lang[status] || lang.unknown;


    /* CREATE HEALTH STATUS BOX */

    const statusDiv =
        document.createElement("div");

    statusDiv.classList.add("alert-box");


    if (status === "safe") {

        statusDiv.classList.add("safe");

        statusDiv.innerText =
            "✅ " + translatedStatus;

    }

    else if (status === "moderate") {

        statusDiv.classList.add("warning");

        statusDiv.innerText =
            "⚠ " + translatedStatus;

    }

    else if (status === "unsafe") {

        statusDiv.classList.add("danger");

        statusDiv.innerText =
            "❌ " + translatedStatus;

    }

    else {

        statusDiv.innerText =
            translatedStatus;

    }


    applyStatusColor(statusDiv, status);

    alertContainer.appendChild(statusDiv);


    /* DISEASE ALERT */

    if (data.Diseases) {

        const diseaseDiv =
            document.createElement("div");

        diseaseDiv.classList.add(
            "alert-box",
            "warning"
        );

        diseaseDiv.innerText =
            lang.diseaseText +
            ": " +
            data.Diseases;

        alertContainer.appendChild(diseaseDiv);

    }


    /* RESET CROP SECTION */

    cropList.innerHTML = "";

    cropList.style.display = "none";

    cropText.style.display = "none";


    /* SAFE WATER - GREEN */

    if (status === "safe") {

        cropStatus.className =
            "crop-status safe";

        cropStatus.innerText =
            lang.suitable;

        cropText.innerText =
            lang.cropText;

        cropText.style.display = "block";

        cropList.style.display = "block";

        applyStatusColor(cropStatus, "safe");

    }


    /* MODERATE WATER - BLUE */

    else if (status === "moderate") {

        cropStatus.className =
            "crop-status moderate";

        cropStatus.innerText =
            lang.moderateSuitable;

        cropText.innerText =
            lang.possibleCrops;

        cropText.style.display = "block";

        cropList.style.display = "block";

        applyStatusColor(cropStatus, "moderate");

    }


    /* UNSAFE WATER - RED */

    else if (status === "unsafe") {

        cropStatus.className =
            "crop-status danger";

        cropStatus.innerText =
            lang.notSuitable;

        cropText.style.display = "none";

        cropList.innerHTML = "";

        cropList.style.display = "none";

        applyStatusColor(cropStatus, "unsafe");


        /* STOP - DO NOT DISPLAY ANY CROPS */

        return;

    }


    /* UNKNOWN WATER STATUS */

    else {

        cropStatus.className =
            "crop-status";

        cropStatus.innerText =
            lang.unknown;

        cropText.style.display = "none";

        cropList.style.display = "none";

        applyStatusColor(cropStatus, "unknown");

        return;

    }


    /* DISPLAY CROPS ONLY FOR SAFE AND MODERATE */

    const crops =
        String(data.Crop_Recommendation || "")
        .split(",")
        .map(crop => crop.trim())
        .filter(crop => {

            const value = crop.toLowerCase();

            return (
                value !== "" &&
                value !== "none" &&
                value !== "nan" &&
                value !== "null" &&
                value !== "n/a" &&
                value !== "no crops" &&
                value !== "not suitable" &&
                value !== "no crop recommendation available"
            );

        });


    /* CHECK IF CROPS ARE AVAILABLE */

    if (crops.length === 0) {

        cropText.style.display = "none";

        const li =
            document.createElement("li");

        li.innerText =
            lang.noCrop;

        cropList.appendChild(li);

        return;

    }


    /* DISPLAY TRANSLATED CROPS */

    crops.forEach(crop => {

        const translatedCrop =
            cropTranslations[selectedLanguage]?.[
                crop.toLowerCase()
            ] || crop;

        const li =
            document.createElement("li");

        li.innerText =
            "🌱 " + translatedCrop;

        cropList.appendChild(li);

    });

})


/* HANDLE BACKEND ERRORS */

.catch(error => {

    console.error(
        "Backend Connection Failed:",
        error
    );

    alertContainer.innerHTML = "";

    cropStatus.innerText =
        lang.backendError;

    cropText.style.display = "none";

    cropList.innerHTML = "";

    cropList.style.display = "none";

    applyStatusColor(cropStatus, "unknown");

});