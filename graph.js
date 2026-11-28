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

        graphHeading: "Water Quality Graph",
        graphLabel: "Water Quality Values",
        xAxisTitle: "Water Quality Parameters",
        yAxisTitle: "Measured Values",

        labels: [
            "pH",
            "Turbidity",
            "Dissolved Oxygen",
            "BOD",
            "COD",
            "Nitrate",
            "Phosphate",
            "Heavy Metals",
            "Temperature"
        ],

        backendError:
            "Graph Backend Failed. Check whether your backend is running."
    },

    hi: {
        title: "स्मार्ट स्वास्थ्य निगरानी प्रणाली",
        home: "होम",
        graphs: "ग्राफ",
        alerts: "अलर्ट",
        diseases: "रोग",

        graphHeading: "जल गुणवत्ता ग्राफ",
        graphLabel: "जल गुणवत्ता मान",
        xAxisTitle: "जल गुणवत्ता पैरामीटर",
        yAxisTitle: "मापे गए मान",

        labels: [
            "पीएच",
            "गंदलापन",
            "घुलित ऑक्सीजन",
            "बीओडी",
            "सीओडी",
            "नाइट्रेट",
            "फॉस्फेट",
            "भारी धातुएँ",
            "तापमान"
        ],

        backendError:
            "बैकएंड कनेक्शन विफल। कृपया बैकएंड की जाँच करें।"
    },

    kn: {
        title: "ಸ್ಮಾರ್ಟ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",
        home: "ಮುಖಪುಟ",
        graphs: "ಗ್ರಾಫ್",
        alerts: "ಎಚ್ಚರಿಕೆ",
        diseases: "ರೋಗಗಳು",

        graphHeading: "ನೀರಿನ ಗುಣಮಟ್ಟ ಗ್ರಾಫ್",
        graphLabel: "ನೀರಿನ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಗಳು",
        xAxisTitle: "ನೀರಿನ ಗುಣಮಟ್ಟದ ಮಾನದಂಡಗಳು",
        yAxisTitle: "ಅಳತೆ ಮಾಡಿದ ಮೌಲ್ಯಗಳು",

        labels: [
            "ಪಿಹೆಚ್",
            "ಮಸುಕುದರ್ಜೆ",
            "ಕರಗಿದ ಆಮ್ಲಜನಕ",
            "ಬಿಒಡಿ",
            "ಸಿಒಡಿ",
            "ನೈಟ್ರೇಟ್",
            "ಫಾಸ್ಫೇಟ್",
            "ಭಾರವಾದ ಲೋಹಗಳು",
            "ತಾಪಮಾನ"
        ],

        backendError:
            "ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲಿಸಿ."
    },

    ta: {
        title: "ஸ்மார்ட் சுகாதார கண்காணிப்பு அமைப்பு",
        home: "முகப்பு",
        graphs: "வரைபடங்கள்",
        alerts: "எச்சரிக்கை",
        diseases: "நோய்கள்",

        graphHeading: "நீர் தர வரைபடம்",
        graphLabel: "நீர் தர மதிப்புகள்",
        xAxisTitle: "நீர் தர அளவுருக்கள்",
        yAxisTitle: "அளவிடப்பட்ட மதிப்புகள்",

        labels: [
            "பிஎச்",
            "கலங்கல்",
            "கரைந்த ஆக்சிஜன்",
            "பிஓடி",
            "சிஓடி",
            "நைட்ரேட்",
            "பாஸ்பேட்",
            "கன உலோகங்கள்",
            "வெப்பநிலை"
        ],

        backendError:
            "பேக்கெண்ட் இணைப்பு தோல்வி. தயவுசெய்து சரிபார்க்கவும்."
    },

    te: {
        title: "స్మార్ట్ హెల్త్ మానిటరింగ్ సిస్టమ్",
        home: "హోమ్",
        graphs: "గ్రాఫ్‌లు",
        alerts: "అలర్ట్స్",
        diseases: "వ్యాధులు",

        graphHeading: "నీటి నాణ్యత గ్రాఫ్",
        graphLabel: "నీటి నాణ్యత విలువలు",
        xAxisTitle: "నీటి నాణ్యత పారామితులు",
        yAxisTitle: "కొలిచిన విలువలు",

        labels: [
            "పీహెచ్",
            "మసకదనం",
            "కరిగిన ఆక్సిజన్",
            "బీఓడీ",
            "సీఓడీ",
            "నైట్రేట్",
            "ఫాస్ఫేట్",
            "భారీ లోహాలు",
            "ఉష్ణోగ్రత"
        ],

        backendError:
            "బ్యాకెండ్ కనెక్షన్ విఫలమైంది. దయచేసి తనిఖీ చేయండి."
    }

};


const lang =
    translations[selectedLanguage] || translations.en;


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

document.getElementById("graphHeading").innerText =
    lang.graphHeading;


/* GET VILLAGE AND RIVER */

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

    const canvas =
        document.getElementById("waterChart");

    if (!canvas) {

        throw new Error(
            "Canvas element waterChart not found"
        );

    }


    /* DESTROY OLD CHART IF PRESENT */

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {

        existingChart.destroy();

    }


    /* CREATE BAR CHART */

    new Chart(canvas, {

        type: "bar",

        data: {

            /* TRANSLATED X-AXIS PARAMETERS */

            labels: lang.labels,

            datasets: [{

                label: lang.graphLabel,

                /* WATER QUALITY VALUES FROM BACKEND */

                data: [
                    data.pH,
                    data.Turbidity,
                    data.Dissolved_Oxygen,
                    data.BOD,
                    data.COD,
                    data.Nitrate,
                    data.Phosphate,
                    data.Heavy_Metals,
                    data.Temperature
                ],

                backgroundColor: [
                    "#00bfff",
                    "#00e676",
                    "#ffeb3b",
                    "#ff9800",
                    "#ff5252",
                    "#ab47bc",
                    "#26c6da",
                    "#8d6e63",
                    "#66bb6a"
                ],

                borderColor: "#24566b",
                borderWidth: 1,
                borderRadius: 5

            }]

        },


        /* GRAPH OPTIONS */

        options: {

            responsive: true,
            maintainAspectRatio: true,

            plugins: {

                legend: {

                    display: true,

                    labels: {

                        color: "#17324d",

                        font: {
                            size: 13,
                            weight: "bold"
                        }

                    }

                }

            },


            /* AXIS SETTINGS */

            scales: {

                /* X-AXIS */

                x: {

                    title: {

                        display: true,

                        text: lang.xAxisTitle,

                        color: "#17324d",

                        font: {
                            size: 15,
                            weight: "bold"
                        },

                        padding: {
                            top: 10
                        }

                    },

                    ticks: {

                        color: "#17324d",

                        autoSkip: false,

                        maxRotation: 35,
                        minRotation: 0,

                        font: {
                            size: 11,
                            weight: "600"
                        }

                    },

                    grid: {
                        display: false
                    },

                    border: {

                        display: true,

                        color: "#17324d",

                        width: 2

                    }

                },


                /* Y-AXIS */

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: lang.yAxisTitle,

                        color: "#17324d",

                        font: {
                            size: 15,
                            weight: "bold"
                        },

                        padding: {
                            bottom: 10
                        }

                    },

                    ticks: {

                        color: "#17324d",

                        precision: 2

                    },

                    grid: {

                        color: "rgba(23, 50, 77, 0.12)"

                    },

                    border: {

                        display: true,

                        color: "#17324d",

                        width: 2

                    }

                }

            }

        }

    });

})


/* HANDLE BACKEND ERRORS */

.catch(error => {

    console.error(
        "Graph loading failed:",
        error
    );

    alert(lang.backendError);

});
