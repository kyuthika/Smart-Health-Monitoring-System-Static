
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
        diseaseHeading: "Water Borne Diseases"
    },

    hi: {
        title: "स्मार्ट स्वास्थ्य निगरानी प्रणाली",
        home: "होम",
        graphs: "ग्राफ",
        alerts: "अलर्ट",
        diseases: "रोग",
        diseaseHeading: "जल जनित रोग"
    },

    kn: {
        title: "ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",
        home: "ಮುಖಪುಟ",
        graphs: "ಗ್ರಾಫ್",
        alerts: "ಎಚ್ಚರಿಕೆ",
        diseases: "ರೋಗಗಳು",
        diseaseHeading: "ನೀರಿನಿಂದ ಹರಡುವ ರೋಗಗಳು"
    },

    ta: {
        title: "ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",
        home: "முகப்பு",
        graphs: "வரைபடங்கள்",
        alerts: "எச்சரிக்கை",
        diseases: "நோய்கள்",
        diseaseHeading: "நீர்வழி நோய்கள்"
    },

    te: {
        title: "స్మార్ట్ హెల్త్ మానిటరింగ్ సిస్టమ్",
        home: "హోమ్",
        graphs: "గ్రాఫ్‌లు",
        alerts: "అలర్ట్స్",
        diseases: "వ్యాధులు",
        diseaseHeading: "నీటి ద్వారా వ్యాపించే వ్యాధులు"
    }
};

const lang = translations[selectedLanguage] || translations.en;

/* UPDATE PAGE TEXT */
document.getElementById("title").innerText = lang.title;
document.getElementById("homeText").innerText = lang.home;
document.getElementById("graphText").innerText = lang.graphs;
document.getElementById("alertText").innerText = lang.alerts;
document.getElementById("diseaseText").innerText = lang.diseases;
document.getElementById("diseaseHeading").innerText = lang.diseaseHeading;

/* GET SAVED VILLAGE AND RIVER */
const village = localStorage.getItem("village");
const river = localStorage.getItem("river");

/* DISEASE TRANSLATIONS */
const diseaseTranslations = {
    hi: {
        "Cholera": "हैजा",
        "Typhoid": "टाइफाइड",
        "Diarrhea": "दस्त",
        "Dysentery": "पेचिश",
        "Hepatitis": "हेपेटाइटिस",
        "Hepatitis A": "हेपेटाइटिस",
        "Skin Infection": "त्वचा संक्रमण",
        "Dengue": "डेंगू"
    },

    kn: {
        "Cholera": "ಕಾಲರಾ",
        "Typhoid": "ಟೈಫಾಯ್ಡ್",
        "Diarrhea": "ಅತಿಸಾರ",
        "Dysentery": "ಅಮೀಬಿಕ್ ಜಲಬಾಧೆ",
        "Hepatitis": "ಹೆಪಟೈಟಿಸ್",
        "Hepatitis A": "ಹೆಪಟೈಟಿಸ್",
        "Skin Infection": "ಚರ್ಮದ ಸೋಂಕು",
        "Dengue": "ಡೆಂಗ್ಯೂ"
    },

    ta: {
        "Cholera": "காலரா",
        "Typhoid": "டைபாய்டு",
        "Diarrhea": "வயிற்றுப்போக்கு",
        "Dysentery": "அமீபிக் வயிற்றுப்போக்கு",
        "Hepatitis": "ஹெபடைட்டிஸ்",
        "Hepatitis A": "ஹெபடைட்டிஸ்",
        "Skin Infection": "தோல் தொற்று",
        "Dengue": "டெங்கு"
    },

    te: {
        "Cholera": "కాలరా",
        "Typhoid": "టైఫాయిడ్",
        "Diarrhea": "అతిసారం",
        "Dysentery": "డిసెంటరీ",
        "Hepatitis": "హెపటైటిస్",
        "Hepatitis A": "హెపటైటిస్",
        "Skin Infection": "చర్మ సంక్రమణ",
        "Dengue": "డెంగ్యూ"
    }
};

/* FETCH DISEASE DATA */
fetch(
    `https://smart-health-monitoring-system-static.onrender.com/water-data?village=${encodeURIComponent(village)}&river=${encodeURIComponent(river)}`
)
.then(response => {
    if (!response.ok) {
        throw new Error("Backend returned status " + response.status);
    }
    return response.json();
})
.then(data => {

    const diseaseContainer =
        document.getElementById("diseaseContainer");

    if (!diseaseContainer) {
        throw new Error("Disease container not found");
    }

    diseaseContainer.innerHTML = "";

    if (!data.Diseases) {
        diseaseContainer.innerText = "No disease information available.";
        return;
    }

    const diseases = data.Diseases.split(",");

    diseases.forEach(disease => {

        disease = disease.trim();

        const translatedDisease =
            diseaseTranslations[selectedLanguage]?.[disease] || disease;

        const div = document.createElement("div");

        div.classList.add("alert-box");
        div.classList.add("warning");

        /* WARNING SYMBOL */
        div.innerText = "⚠ " + translatedDisease;

        diseaseContainer.appendChild(div);
    });

})
.catch(error => {
    console.error("Disease loading failed:", error);
    alert("Disease Backend Failed. Check whether your backend is running.");
});


