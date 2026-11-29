
import { useState } from "react";
import "./App.css";
import { scholarships } from "./data/scholarship";

function normalizeState(value: string) {
  const state = value.trim().toLowerCase();

  if (["असम", "assam", "অসম"].includes(state)) {
    return "assam";
  }

  return state;
}

function normalizeInstitution(value: string) {
  const institution = value.trim().toLowerCase();

  if (
    institution.includes("government") ||
    institution.includes("सरकारी") ||
    institution.includes("सरकार")
  ) {
    return "government";
  }

  if (
    institution.includes("private") ||
    institution.includes("प्राइवेट") ||
    institution.includes("निजी")
  ) {
    return "private";
  }

  return institution;
}

function normalizeSupport(value: string) {
  const support = value.trim().toLowerCase();

  if (
    support.includes("tuition") ||
    support.includes("ट्यूशन") ||
    support.includes("शुल्क") ||
    support.includes("फीस") ||
    support.includes("फी")
  ) {
    return "tuition fees";
  }

  if (
    support.includes("books") ||
    support.includes("किताब") ||
    support.includes("पुस्तक")
  ) {
    return "books";
  }

  if (
    support.includes("general") ||
    support.includes("सामान्य") ||
    support.includes("शिक्षा") ||
    support.includes("पढ़ाई")
  ) {
    return "general educational expenses";
  }

  return support;
}

function App() {
  const [language, setLanguage] = useState("English");
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [conversation, setConversation] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [studentProfile, setStudentProfile] = useState({
  classLevel: "",
  state: "",
  institution: "",
  support: ""
  });
const isHindi = language === "हिन्दी";

function speakText(text: string) {
  if (!("speechSynthesis" in window)) {
    setVoiceStatus("Spoken responses are not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = isHindi ? "hi-IN" : "en-IN";
  utterance.rate = 0.9;

  window.speechSynthesis.speak(utterance);
}



function startListening() {
  const browserWindow = window as any;

  const SpeechRecognition =
    browserWindow.SpeechRecognition ||
    browserWindow.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    setVoiceStatus(
      "Speech recognition is unavailable. Please type your message."
    );
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang =
    language === "हिन्दी" ? "hi-IN" :
    language === "অসমীয়া" ? "as-IN" :
    "en-IN";

  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    setIsListening(true);
    setVoiceStatus("Listening... Speak now.");
  };

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    setMessage(transcript);
    setVoiceStatus("Speech recognised. Review your message before sending.");
  };

  recognition.onerror = (event: any) => {
    setVoiceStatus(
      "Microphone error: " + event.error +
      ". You can type your message instead."
    );
  };

  recognition.onend = () => {
    setIsListening(false);
  };

  try {
    recognition.start();
  } catch {
    setIsListening(false);
    setVoiceStatus("Could not start the microphone. Please try again.");
  }
}

const matchedScholarships = scholarships.filter((scholarship) => {
  const studentClass =
    studentProfile.classLevel.match(/\d+/)?.[0] ||
    studentProfile.classLevel.trim();

  const studentState = studentProfile.state.trim().toLowerCase();
  const studentInstitution = studentProfile.institution.trim().toLowerCase();
  const studentSupport = studentProfile.support.trim().toLowerCase();

  const stateMatches =
    scholarship.state.toLowerCase() === studentState ||
    scholarship.state.toLowerCase() === "all india";

  const classMatches = scholarship.classes.includes(studentClass);

  const institutionMatches = scholarship.institutions.some(
    (institution) => institution.toLowerCase() === studentInstitution
  );

  const supportMatches = scholarship.support.some(
    (support) =>
      support.toLowerCase().includes(studentSupport) ||
      studentSupport.includes(support.toLowerCase())
  );

  return (
    stateMatches &&
    classMatches &&
    institutionMatches &&
    supportMatches
  );
});


  

function sendMessage() {
  const answer = message.trim();

  if (!answer) return;

  let response = "";

  
if (step === 0) {
  response = isHindi
    ? "धन्यवाद! आप अभी किस कक्षा या कोर्स में पढ़ रहे हैं?"
    : "Thanks for sharing! Which class or course are you currently studying in?";
} else if (step === 1) {
  setStudentProfile((previous) => ({
    ...previous,
    classLevel: answer
  }));

  response = isHindi
    ? "समझ गया! आप किस राज्य में पढ़ाई कर रहे हैं?"
    : "Got it! Which state do you currently study in?";
} else if (step === 2) {
  setStudentProfile((previous) => ({
    ...previous,
    state: answer
  }));

  response = isHindi
    ? "धन्यवाद! आपका संस्थान सरकारी है या निजी?"
    : "Thanks! Is your institution government or private?";
} else if (step === 3) {
  setStudentProfile((previous) => ({
    ...previous,
    institution: answer
  }));

  response = isHindi
    ? "आपको किस तरह की शैक्षिक आर्थिक सहायता चाहिए? उदाहरण के लिए, पढ़ाई की फीस, किताबें या अन्य शिक्षा खर्च।"
    : "What kind of educational financial support are you looking for? For example, tuition fees, books or general educational expenses.";
} else if (step === 4) {
  setStudentProfile((previous) => ({
    ...previous,
    support: answer
  }));

  response = isHindi
    ? "धन्यवाद! आपकी बुनियादी छात्र जानकारी मिल गई है। अब हम आपके लिए उपयुक्त शैक्षिक अवसर खोज सकते हैं।"
    : "Thank you! Your basic student profile has been collected. We can now explore relevant educational opportunities.";
} else {
  response = isHindi
    ? "आपकी जानकारी मिल गई है। अब आप उपलब्ध उदाहरण छात्रवृत्तियाँ देख सकते हैं।"
    : "Your profile has been collected. You can now explore the demonstration opportunities.";
}

speakText(response);
  setConversation((previous) => [
    ...previous,
    "You: " + answer,
    "VOICEBRIDGE: " + response
  ]);

  setMessage("");

  setStep((previous) => Math.min(previous + 1, 5));
}


  return (
    <main className="app">
      <nav className="navbar">
        <h2>VOICE<span>BRIDGE</span></h2>
        <span className="nav-tag">ACCESS STARTS WITH A VOICE</span>
      </nav>

      <section className="hero">
        <div className="eyebrow">
  {isHindi
    ? "आपकी आवाज़। आपके अवसर। आपकी पहुँच।"
    : "YOUR VOICE. YOUR OPPORTUNITIES. YOUR ACCESS."}
</div>

        <h1>
         {isHindi ? (
  <>अवसर अब आपकी पहुँच में हैं।</>
) : (
  <>
    Opportunities are closer
    <br />
    than you think.
  </>
)}
        </h1>

        <p className="intro">
          Discover scholarships and educational support through
          a simple conversation in your language.
        </p>

        <div className="conversation-card">
          <div className="card-header">
            <div>
              <span className="online-dot"></span>
              VOICEBRIDGE ASSISTANT
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>हिन्दी</option>
              <option>অসমীয়া</option>
            </select>
          </div>

          <div className="chat-area">
            {conversation.length === 0 ? (
              <div className="welcome-message">
                <div className="bot-icon">V</div>
                <div>
                  <strong>
                  {isHindi
                 ? "नमस्ते! VOICEBRIDGE में आपका स्वागत है।"
                  : "Namaste! Welcome to VOICEBRIDGE."}
                  </strong>
                  <p>
                  {isHindi
                  ? "अपनी पढ़ाई और ज़रूरी आर्थिक सहायता के बारे में बताइए।"
                 : "Tell me about your education and what kind of financial support you are looking for."}
                </p>
                </div>
              </div>
            ) : (
              conversation.map((item, index) => (
                <div className="chat-message" key={index}>
                  {item}
                </div>
              ))
            )}
          </div>

          <div className="input-area">
            <input
              type="text"
              placeholder={
               isHindi
               ? "अपना संदेश यहाँ लिखें..."
               : "Tell us what you're looking for..."
              }
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button
            className="mic-button"
            onClick={startListening}
            disabled={isListening}
            title="Speak your message"
            >
           {isListening ? "🔴" : "🎙️"}
            </button>

           <button className="send-button" onClick={sendMessage}>
            {isHindi ? "भेजें →" : "Send →"}
          </button>
          </div>

          <p className="privacy-note">
  {voiceStatus ||
    "Speak or type your message. You can review it before sending."}
</p>
        </div>
      </section>

{step >= 5 && (
  <section className="profile-card">
    <h2>{isHindi ? "आपकी छात्र जानकारी" : "Your Student Profile"}</h2>
    <p>Here is a summary of the information you shared.</p>

    <div className="profile-row">
      <strong>{isHindi ? "कक्षा / कोर्स" : "Class / Course"}</strong>
      <span>{studentProfile.classLevel}</span>
    </div>

    <div className="profile-row">
      <strong>{isHindi ? "राज्य" : "State"}</strong>
      <span>{studentProfile.state}</span>
    </div>

    <div className="profile-row">
      <strong>{isHindi ? "संस्थान" : "Institution"}</strong>
      <span>{studentProfile.institution}</span>
    </div>

    <div className="profile-row">
      <strong>{isHindi ? "आवश्यक सहायता" : "Support needed"}</strong>
      <span>{studentProfile.support}</span>
    </div>
  </section>
)}

{step >= 5 && (
  <section className="scholarship-section">
   <h2>{isHindi ? "आपके लिए अवसर" : "Opportunities for you"}</h2>

    <p className="section-description">
      These demonstration records match the details in your student profile.
    </p>

   
{matchedScholarships.length > 0 ? (
  <div className="scholarship-list">
    {matchedScholarships.map((scholarship) => (
      <div className="scholarship-card" key={scholarship.id}>
        <span className="demo-label">
          {isHindi ? "केवल उदाहरण" : "DEMONSTRATION ONLY"}
        </span>

        <h3>
          {isHindi
            ? "शिक्षा सहायता नमूना A"
            : scholarship.title}
        </h3>

        <p>
          {isHindi
            ? "ट्यूशन फीस के खर्च में सहायता चाहने वाले विद्यार्थियों के लिए एक उदाहरण।"
            : scholarship.description}
        </p>

        <div className="match-details">
          <strong>
            {isHindi ? "यह क्यों मेल खाता है:" : "Why this matched:"}
          </strong>

          <ul>
            <li>{isHindi ? "राज्य:" : "State:"} {studentProfile.state}</li>
            <li>{isHindi ? "कक्षा:" : "Class:"} {studentProfile.classLevel}</li>
            <li>{isHindi ? "संस्थान:" : "Institution:"} {studentProfile.institution}</li>
            <li>{isHindi ? "आवश्यक सहायता:" : "Support:"} {studentProfile.support}</li>
          </ul>
        </div>

        <p className="demo-warning">
          {isHindi
            ? "केवल प्रदर्शन के लिए। यह वास्तविक छात्रवृत्ति नहीं है।"
            : scholarship.eligibilityNote}
        </p>
      </div>
    ))}
  </div>
) : (
  <div className="no-matches">
    <h3>
      {isHindi
        ? "कोई मेल खाने वाला उदाहरण नहीं मिला"
        : "No matching demonstration records found"}
    </h3>

    <p>
      {isHindi
        ? "अपने जवाब जाँचें या कोई दूसरा उदाहरण आज़माएँ। इसका अर्थ यह नहीं है कि आप वास्तविक छात्रवृत्ति के लिए अयोग्य हैं।"
        : "Try checking your answers or using a different sample profile. This does not mean you are ineligible for real scholarships."}
    </p>
  </div>
)}
 
  </section>
)}

      <footer>
        <span>VOICEBRIDGE © 2026</span>
        <span>Making opportunities more accessible.</span>
      </footer>
    </main>
  );
}
export default App;
