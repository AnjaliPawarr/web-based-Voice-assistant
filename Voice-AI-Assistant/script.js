
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}
window.onload = () => {
    speak("Hello, I am your voice assistant. How can I help you?");
};
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";

function startListening() {
    document.getElementById("status").innerText = "Listening...";
    recognition.start();
}
recognition.onresult = function (event) {
    const command = event.results[0][0].transcript.toLowerCase();
    document.getElementById("status").innerText = command;

    addToHistory(command);

    if (command.includes("whatsapp")) {
        speak("Opening WhatsApp");
        window.open("https://web.whatsapp.com", "_blank");
    }
    else if (command.includes("youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }
    else if (command.includes("google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }
    else if (command.includes("linkedin")) {
        speak("Opening LinkedIn");
        window.open("https://www.linkedin.com", "_blank");
    }

    // ---------- NOTES FEATURE ----------
    else if (command.startsWith("note")) {
        const noteText = command.replace("note", "").trim();
        if (noteText.length > 0) {
            addNote(noteText);
            speak("Note saved");
        } else {
            speak("Please say a note");
        }
    }

    // ---------- TIME ----------
    else if (command.includes("time")) {
        const time = new Date().toLocaleTimeString();
        speak("The time is " + time);
    }

    // ---------- DATE ----------
    else if (command.includes("date")) {
        const date = new Date().toDateString();
        speak("Today's date is " + date);
    }


    else {
        speak("Sorry, I did not understand the command");
    }
};
function addToHistory(text) {
    const historyList = document.getElementById("history");
    const li = document.createElement("li");
    li.textContent = text;
    historyList.prepend(li);
}

function addNote(text) {
    const notesList = document.getElementById("notesList");
    const li = document.createElement("li");
    li.textContent = text;
    notesList.prepend(li);
}

