// Get elements
const startBtn = document.getElementById("startBtn");
const status = document.getElementById("status");
const userText = document.getElementById("userText");
const aiText = document.getElementById("aiText");

// Browser Speech Recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition not supported. Use Google Chrome.");
}

const recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US";

// Start listening
startBtn.addEventListener("click", () => {
  recognition.start();
  status.innerText = "Listening...";
});

// Detect spoken language
function detectLanguage(text) {

  // Kannada characters
  if (/[\u0C80-\u0CFF]/.test(text)) {
    return "kn-IN";
  }

  // Hindi characters
  if (/[\u0900-\u097F]/.test(text)) {
    return "hi-IN";
  }

  // Default English
  return "en-US";
}

// When speech detected
recognition.onresult = function (event) {

  const transcript = event.results[0][0].transcript;
  userText.innerText = transcript;

  const language = detectLanguage(transcript);

  generateReply(transcript.toLowerCase(), language);
};

recognition.onend = function () {
  status.innerText = "Click the button and speak";
};

// Reply generator
function generateReply(message, lang) {

  let reply = "";

  // English responses
  if (lang === "en-US") {
    if (message.includes("hello"))
      reply = "Hello! How can I help you?";
    else if (message.includes("time"))
      reply = "The time is " + new Date().toLocaleTimeString();
    else if (message.includes("date"))
      reply = "Today is " + new Date().toDateString();
    else
      reply = "Sorry, I did not understand.";
  }

  // Kannada response
  else if (lang === "kn-IN") {
    reply = "ನಮಸ್ಕಾರ. ನಾನು ನಿಮ್ಮ ಧ್ವನಿ ಸಹಾಯಕ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?";
  }

  // Hindi response
  else if (lang === "hi-IN") {
    reply = "नमस्ते। मैं आपका वॉइस असिस्टेंट हूँ। मैं आपकी कैसे मदद कर सकता हूँ?";
  }

  aiText.innerText = reply;

  speak(reply, lang);
}

// Speak output
function speak(text, lang) {

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = lang;
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.cancel(); // prevents overlap
  window.speechSynthesis.speak(speech);
}