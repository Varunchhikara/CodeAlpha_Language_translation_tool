// ===============================
// TRANSLATE FUNCTION
// ===============================
async function translateText() {
    const inputText = document.getElementById("inputText").value.trim();
    const sourceLang = document.getElementById("sourceLang").value;
    const targetLang = document.getElementById("targetLang").value;
    const outputText = document.getElementById("outputText");

    if (!inputText) {
        alert("Please enter text to translate.");
        return;
    }

    // Show user feedback
    outputText.value = "Translating...";

    try {
        // Use MyMemory Translation API (works in browser)
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      inputText
    )}&langpair=${sourceLang}|${targetLang}`;

        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText || "Translation failed.";
    } catch (error) {
        console.error(error);
        outputText.value = "Error: Unable to translate text.";
    }
}

// ===============================
// COPY TO CLIPBOARD
// ===============================
function copyText() {
    const outputText = document.getElementById("outputText");
    if (!outputText.value) return;

    navigator.clipboard.writeText(outputText.value);
    alert("Text copied to clipboard!");
}

// ===============================
// TEXT-TO-SPEECH
// ===============================
function speakText() {
    const text = document.getElementById("outputText").value;
    if (!text) {
        alert("No text to speak.");
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    let voices = window.speechSynthesis.getVoices();

    // Attempt to find Hindi voice if target language is Hindi
    let selectedVoice = null;
    const targetLang = document.getElementById("targetLang").value;

    if (targetLang === "hi") {
        selectedVoice = voices.find(
            voice => voice.lang === "hi-IN" || voice.lang.startsWith("hi")
        );
    }

    // If no Hindi voice or other language, fallback to English
    if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.lang.startsWith("en"));
    }

    if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
    }

    // Configure speech
    utterance.rate = 1; // normal speed
    utterance.pitch = 1; // normal pitch
    utterance.volume = 1; // max volume

    window.speechSynthesis.speak(utterance);
}

// ===============================
// ENSURE VOICES LOAD (IMPORTANT)
// ===============================
if (typeof speechSynthesis !== "undefined") {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}