
import React, { useEffect, useRef, useState } from "react";
import {
  Heart, House, Languages, LockKeyhole, MapPin, Menu, Mic,
  Phone, Plus, Shield, ShieldCheck, UserRound, Volume2,
  VolumeX, X, ContactRound
} from "lucide-react";

type Screen = "home" | "guardian" | "safety" | "profile";

type TrustedContact = {
  name: string;
  phone: string;
};

type ChatMessage = {
  role: "saathi" | "you";
  text: string;
};

const translations: Record<string, Record<string, string>> = {
  English: {
    home: "Home", guardian: "Guardian Call", safety: "Safety",
    profile: "Profile", welcome: "You are not alone.",
    subtitle: "A voice that stays. A network that responds.",
    start: "Start Guardian Call", explore: "Explore safety features",
    guardianTitle: "Your Guardian Call",
    guardianDesc: "A calm, supportive companion when you need someone beside you.",
    startCall: "Start conversation", stopCall: "End conversation",
    silent: "Silent Mode", contacts: "Trusted Contacts",
    language: "Language", voice: "Voice preferences",
    location: "Location sharing", privacy: "Your privacy matters",
    emergency: "Emergency assistance", contactAdd: "Add trusted contact",
    choose: "Choose from Contacts", save: "Save contact",
    name: "Full name", phone: "Phone number",
    preview: "Preview voice", journey: "Journey check-in",
    sos: "Emergency help",
    silentDesc: "Use discreet touch controls when speaking is unsafe.",
    help: "If you are in immediate danger, contact emergency services.",
  },
  Hindi: {
    home: "होम", guardian: "गार्डियन कॉल", safety: "सुरक्षा",
    profile: "प्रोफ़ाइल", welcome: "आप अकेली नहीं हैं।",
    subtitle: "एक आवाज़ जो साथ रहे। एक नेटवर्क जो मदद करे।",
    start: "गार्डियन कॉल शुरू करें", explore: "सुरक्षा सुविधाएँ देखें",
    guardianTitle: "आपकी गार्डियन कॉल",
    guardianDesc: "जब आपको किसी के साथ की ज़रूरत हो, एक शांत और सहायक साथी।",
    startCall: "बातचीत शुरू करें", stopCall: "बातचीत समाप्त करें",
    silent: "साइलेंट मोड", contacts: "विश्वसनीय संपर्क",
    language: "भाषा", voice: "आवाज़ की पसंद",
    location: "लोकेशन साझा करें", privacy: "आपकी गोपनीयता महत्वपूर्ण है",
    emergency: "आपातकालीन सहायता", contactAdd: "विश्वसनीय संपर्क जोड़ें",
    choose: "संपर्क सूची से चुनें", save: "संपर्क सेव करें",
    name: "पूरा नाम", phone: "फ़ोन नंबर",
    preview: "आवाज़ सुनें", journey: "यात्रा चेक-इन",
    sos: "आपातकालीन सहायता",
    silentDesc: "जब बोलना सुरक्षित न हो, तब चुपचाप टच कंट्रोल इस्तेमाल करें।",
    help: "तत्काल खतरे में आपातकालीन सेवाओं से संपर्क करें।",
  },
  Kannada: {
    home: "ಮುಖಪುಟ", guardian: "ಗಾರ್ಡಿಯನ್ ಕರೆ", safety: "ಸುರಕ್ಷತೆ",
    profile: "ಪ್ರೊಫೈಲ್", welcome: "ನೀವು ಒಬ್ಬಂಟಿಯಲ್ಲ.",
    subtitle: "ಜೊತೆಯಾಗಿ ಇರುವ ಧ್ವನಿ. ಸಹಾಯ ಮಾಡುವ ಜಾಲ.",
    start: "ಗಾರ್ಡಿಯನ್ ಕರೆ ಪ್ರಾರಂಭಿಸಿ",
    explore: "ಸುರಕ್ಷತಾ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಿ",
    guardianTitle: "ನಿಮ್ಮ ಗಾರ್ಡಿಯನ್ ಕರೆ",
    guardianDesc: "ನಿಮಗೆ ಯಾರಾದರೂ ಜೊತೆಯಾಗಿ ಇರಬೇಕಾದಾಗ ಶಾಂತವಾಗಿ ಸಹಾಯ ಮಾಡುವ ಸಂಗಾತಿ.",
    startCall: "ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ",
    stopCall: "ಸಂಭಾಷಣೆ ಮುಗಿಸಿ",
    silent: "ಸೈಲೆಂಟ್ ಮೋಡ್", contacts: "ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳು",
    language: "ಭಾಷೆ", voice: "ಧ್ವನಿ ಆಯ್ಕೆಗಳು",
    location: "ಸ್ಥಳ ಹಂಚಿಕೆ", privacy: "ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಮುಖ್ಯ",
    emergency: "ತುರ್ತು ಸಹಾಯ", contactAdd: "ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕ ಸೇರಿಸಿ",
    choose: "ಸಂಪರ್ಕಗಳಿಂದ ಆಯ್ಕೆಮಾಡಿ", save: "ಸಂಪರ್ಕ ಉಳಿಸಿ",
    name: "ಪೂರ್ಣ ಹೆಸರು", phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    preview: "ಧ್ವನಿ ಕೇಳಿ", journey: "ಪ್ರಯಾಣ ಪರಿಶೀಲನೆ",
    sos: "ತುರ್ತು ಸಹಾಯ",
    silentDesc: "ಮಾತನಾಡಲು ಸುರಕ್ಷಿತವಿಲ್ಲದಾಗ ರಹಸ್ಯವಾಗಿ ಟಚ್ ನಿಯಂತ್ರಣ ಬಳಸಿ.",
    help: "ತಕ್ಷಣದ ಅಪಾಯವಿದ್ದರೆ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
};

const languages = [
  "English", "Hindi", "Kannada", "Assamese", "Bengali", "Bodo",
  "Dogri", "Gujarati", "Kashmiri", "Konkani", "Maithili",
  "Malayalam", "Manipuri", "Marathi", "Nepali", "Odia",
  "Punjabi", "Sanskrit", "Santali", "Sindhi", "Tamil",
  "Telugu", "Urdu",
];

const styles = `
.page-screen{min-height:65vh;padding:65px 10%;background:#f7faf6}
.screen-heading{font-family:'Playfair Display',serif;font-size:43px;color:#263d31;margin:14px 0}
.screen-description{font-size:13px;color:#819086;line-height:1.8;max-width:560px}
.screen-card{background:white;border:1px solid #e9efe7;border-radius:16px;padding:24px;margin-top:22px;box-shadow:0 10px 30px #345b3e08}
.screen-card h3{font:600 18px 'Playfair Display';color:#3b5645}
.field{display:flex;flex-direction:column;gap:7px;margin:13px 0}
.field label{font-size:11px;color:#64776a}
.field input,.field select{padding:12px;border:1px solid #dce7dc;border-radius:9px;background:#fbfdf9;font:12px 'DM Sans';color:#3d5947;width:100%}
.screen-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.screen-actions button{border:0;cursor:pointer}
.contact-item{display:flex;align-items:center;justify-content:space-between;padding:13px 0;border-bottom:1px solid #edf1eb;font-size:12px;color:#526b59;gap:10px}
.silent-box{background:#eff5ed;border-radius:14px;padding:20px;margin-top:18px}
.silent-box button{background:white;border:1px solid #dce8dc;border-radius:10px;padding:14px;color:#4c6b54;cursor:pointer;font:600 11px 'DM Sans'}
.nav button{border:0;background:none;cursor:pointer;font:13px 'DM Sans';color:#65776c}
.nav button.active{color:#2d6548;font-weight:700}
.bottom-nav{display:none}
.chat-window{display:flex;flex-direction:column;gap:10px;max-height:300px;overflow-y:auto;padding:12px 0}
.bubble{padding:12px 15px;border-radius:13px;max-width:85%;font-size:13px;line-height:1.6}
.bubble.saathi{align-self:flex-start;background:#eff5ed;color:#405d49}
.bubble.you{align-self:flex-end;background:#52765d;color:white}
.chat-compose{display:flex;gap:8px;margin-top:12px}
.chat-compose input{flex:1;min-width:0;padding:12px;border:1px solid #dce7dc;border-radius:9px;font:13px 'DM Sans'}
.chat-compose button{border:0;border-radius:9px;padding:10px 18px;background:#547d65;color:white;cursor:pointer}
.voice-status{font-size:12px;color:#718477;margin-top:12px}
@media(max-width:800px){.page-screen{padding:45px 7%}.screen-heading{font-size:35px}.bottom-nav{display:flex;position:sticky;bottom:0;background:#fbfdf9;border-top:1px solid #e8eee6;justify-content:space-around;padding:12px 5%;z-index:10}.bottom-nav button{border:0;background:none;color:#64776a;font:10px 'DM Sans';display:grid;justify-items:center;gap:5px}.nav button{display:block}}
`;

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [language, setLanguage] = useState("English");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState("");
  const [calling, setCalling] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState("");

  const recognitionRef = useRef<any>(null);
  const callSessionRef = useRef(false);
  const [silent, setSilent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contacts, setContacts] = useState<TrustedContact[]>([]);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [message, setMessage] = useState("");
  const [voiceStatus, setVoiceStatus] = useState("Checking available voices...");

  const t = translations[language] || translations.English;

  // Load voices installed in the browser or operating system.

  // Load available browser voices.
  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setVoiceStatus("Speech playback is not supported.");
      return;
    }

    const synth = window.speechSynthesis;

    const loadVoices = () => {
      const available = synth.getVoices();
      setVoices(available);

      if (available.length > 0) {
        setVoiceName(current =>
          current && available.some(v => v.name === current)
            ? current
            : available[0].name
        );
        setVoiceStatus(`${available.length} device voices available.`);
      } else {
        setVoiceStatus("No device voices detected. Check Windows speech settings.");
      }
    };

    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);

    return () => {
      synth.removeEventListener("voiceschanged", loadVoices);
      synth.cancel();
    };
  }, []);

  function getSpeechLanguage() {
    const languages: Record<string, string> = {
      English: "en-IN",
      Hindi: "hi-IN",
      Kannada: "kn-IN",
      Bengali: "bn-IN",
      Gujarati: "gu-IN",
      Marathi: "mr-IN",
      Tamil: "ta-IN",
      Telugu: "te-IN",
      Malayalam: "ml-IN",
      Punjabi: "pa-IN",
      Urdu: "ur-IN"
    };

    return languages[language] || "en-IN";
  }

  function startListening() {
    if (!callSessionRef.current || silent) return;

    const recognition = recognitionRef.current;

    if (!recognition) {
      setMicError("Speech recognition is unavailable. Try Google Chrome.");
      return;
    }

    try {
      recognition.start();
      setListening(true);
      setMicError("");
      setVoiceStatus("Listening. You can speak now.");
    } catch {
      setMicError("Microphone is starting or already active. Please wait.");
    }
  }

  function speak(text: string, onFinished?: () => void) {
    if (silent || !("speechSynthesis" in window)) {
      setVoiceStatus("Voice playback is unavailable or Silent Mode is active.");
      onFinished?.();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const selected = synth.getVoices().find(v => v.name === voiceName);

    utterance.lang = selected?.lang || getSpeechLanguage();
    if (selected) utterance.voice = selected;

    utterance.volume = 1;
    utterance.rate = 0.95;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setVoiceStatus("SAATHI is speaking...");
    };

    utterance.onend = () => {
      setVoiceStatus("SAATHI finished speaking.");
      onFinished?.();
    };

    utterance.onerror = event => {
      setVoiceStatus(`Voice playback error: ${event.error}`);
      onFinished?.();
    };

    synth.speak(utterance);
  }

  function getGuardianReply(text: string) {
    const lower = text.toLowerCase();

    if (/danger|unsafe|scared|afraid|follow|hurt|help|threat/.test(lower)) {
      return "I'm listening. Your safety comes first. Are you able to move somewhere safer or near other people? If you are in immediate danger in India, call 112 when safe.";
    }

    if (/can't speak|cannot speak|silent|quiet/.test(lower)) {
      return "That's okay. You don't have to speak. You can use the discreet safety options or contact emergency support when it is safe.";
    }

    if (/safe|okay|fine|good/.test(lower)) {
      return "I'm glad you told me. Would you like to tell me what happened, or would you prefer a quiet check-in?";
    }

    if (/home|house|reached/.test(lower)) {
      return "Are you safely inside your home now? Take your time. I'm here to listen.";
    }

    return "Thank you for sharing that with me. I'm listening. Can you tell me a little more about what is happening?";
  }

  function handleRecognizedSpeech(text: string) {
    if (!callSessionRef.current || !text.trim()) return;

    const reply = getGuardianReply(text);

    setChatMessages(previous => [
      ...previous,
      { role: "you", text },
      { role: "saathi", text: reply }
    ]);

    speak(reply, () => {
      if (callSessionRef.current && !silent) {
        startListening();
      }
    });
  }

  function startCall() {
    if (silent) {
      setVoiceStatus("Turn off Silent Mode before starting.");
      return;
    }

    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setMicError("Speech recognition is not supported. Please use Google Chrome.");
      setVoiceStatus("Microphone conversation is unavailable in this browser.");
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = getSpeechLanguage();

    recognition.onresult = (event: any) => {
      setListening(false);
      const transcript = event.results[0][0].transcript;
      handleRecognizedSpeech(transcript);
    };

    recognition.onerror = (event: any) => {
      setListening(false);
      setMicError(`Microphone error: ${event.error}. Check microphone permission.`);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    callSessionRef.current = true;

    setCalling(true);
    setMicError("");

    const greeting =
      "Hello. I'm here with you. You don't need to explain everything. Can you hear me? Are you able to speak safely right now?";

    setChatMessages([{ role: "saathi", text: greeting }]);

    speak(greeting, () => {
      if (callSessionRef.current && !silent) {
        startListening();
      }
    });
  }

  function stopCall() {
    callSessionRef.current = false;

    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition may already have stopped.
    }

    recognitionRef.current = null;
    window.speechSynthesis?.cancel();

    setCalling(false);
    setListening(false);
    setMicError("");
    setVoiceStatus("Guardian Call ended.");
  }

 

  function addContact() {
    if (!contactName.trim() || !contactPhone.trim()) {
      setMessage("Please enter both the contact name and phone number.");
      return;
    }

    setContacts(previous => [
      ...previous,
      { name: contactName.trim(), phone: contactPhone.trim() },
    ]);

    setContactName("");
    setContactPhone("");
    setMessage("Contact added to this demonstration.");
  }

  async function chooseContact() {
    type ContactResult = { name?: string[]; tel?: string[] };
    type ContactNavigator = Navigator & {
      contacts?: {
        select: (
          properties: string[],
          options?: { multiple?: boolean }
        ) => Promise<ContactResult[]>;
      };
    };

    const contactNavigator = navigator as ContactNavigator;

    if (!contactNavigator.contacts) {
      setMessage("Contact picker is not supported here. Please enter the name and number manually.");
      return;
    }

    try {
      const result = await contactNavigator.contacts.select(
        ["name", "tel"],
        { multiple: false }
      );

      if (result[0]) {
        setContactName(result[0].name?.[0] || "");
        setContactPhone(result[0].tel?.[0] || "");
        setMessage("Contact details selected. Please save to add them.");
      }
    } catch {
      setMessage("Contact selection cancelled or unavailable. You can enter the details manually.");
    }
  }

  function shareLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Location is not supported by this browser.");
      return;
    }

    setLocationMessage("Requesting your permission...");

    navigator.geolocation.getCurrentPosition(
      position => setLocationMessage(
        `Location permission granted. Latitude: ${position.coords.latitude.toFixed(4)}, longitude: ${position.coords.longitude.toFixed(4)}. This demo does not transmit your location.`
      ),
      () => setLocationMessage(
        "Location permission was not granted or location is unavailable."
      )
    );
  }

  function goTo(next: Screen) {
    setScreen(next);
    setMenuOpen(false);
    setMessage("");
  }

  const navItems: {
    id: Screen;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: "home", label: t.home, icon: <House size={16} /> },
    { id: "guardian", label: t.guardian, icon: <Mic size={16} /> },
    { id: "safety", label: t.safety, icon: <ShieldCheck size={16} /> },
    { id: "profile", label: t.profile, icon: <UserRound size={16} /> },
  ];

  return (
    <div className="app">
      <style>{styles}</style>

      <header className="topbar">
        <button
          className="brand"
          onClick={() => goTo("home")}
          style={{ border: 0, background: "none", cursor: "pointer" }}
        >
          <span className="brandmark"><Heart size={20} /></span>
          <span>SAATHI<small>A VOICE THAT STAYS</small></span>
        </button>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          {navItems.map(item => (
            <button
              key={item.id}
              className={screen === item.id ? "active" : ""}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <div className="lang">
            <Languages size={14} />
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Choose language"
            >
              {languages.map(lang => <option key={lang}>{lang}</option>)}
            </select>
          </div>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {screen === "home" && (
        <>
          <section className="hero">
            <div>
              <div className="eyebrow">
                <span className="pulse" /> YOUR SAFETY, YOUR CHOICE
              </div>

              <h1>
                {t.welcome.split(" ").slice(0, -1).join(" ")}{" "}
                <em>{t.welcome.split(" ").slice(-1)}</em>
              </h1>

              <p className="lead">{t.subtitle}</p>

              <div className="hero-buttons">
                <button className="btn primary" onClick={() => goTo("guardian")}>
                  <Mic size={16} /> {t.start}
                </button>
                <button className="btn secondary" onClick={() => goTo("safety")}>
                  <Shield size={16} /> {t.explore}
                </button>
              </div>

              <div className="trust-line">
                <LockKeyhole size={13} /> Your choices. Your privacy. Your control.
              </div>
            </div>

            <div className="hero-art">
              <div className="orbit" />
              <div className="orbit orbit-two" />
              <div className="hero-card">
                <div className="avatar"><Heart size={28} /></div>
                <div className="hello">I'm here with you.</div>
                <div className="subhello">A supportive voice, when you need it</div>
                <div className="soundwave">
                  {Array.from({ length: 15 }, (_, i) => <i key={i} />)}
                </div>
                <div className="safe-pill"><span /> HERE FOR YOU</div>
              </div>
              <div className="floating-note">
                <ShieldCheck size={15} /> Safety on your terms
              </div>
            </div>
          </section>

          <section className="quick-grid">
            {[
              { icon: <Mic />, title: t.guardian, desc: "A supportive voice", color: "green", to: "guardian" as Screen },
              { icon: <ShieldCheck />, title: t.silent, desc: "Discreet support", color: "peach", to: "safety" as Screen },
              { icon: <ContactRound />, title: t.contacts, desc: "People you trust", color: "blue", to: "profile" as Screen },
              { icon: <Languages />, title: t.language, desc: "Your preferred language", color: "lilac", to: "profile" as Screen },
            ].map(item => (
              <button
                key={item.title}
                className="quick-card"
                onClick={() => goTo(item.to)}
                style={{ textAlign: "left", cursor: "pointer" }}
              >
                <span className={`quick-icon ${item.color}`}>{item.icon}</span>
                <b>{item.title}</b>
                <small>{item.desc}</small>
              </button>
            ))}
          </section>

          <section className="section centered">
            <div className="eyebrow">SUPPORT THAT STAYS WITH YOU</div>
            <h2>Help should be <em>within reach.</em></h2>
            <p className="screen-description">
              Explore discreet support, trusted contacts and emergency resources designed around your choices.
            </p>

            <div className="support-grid">
              <div className="support-card">
                <span className="quick-icon green"><ShieldCheck /></span>
                <h3>Discreet assistance</h3>
                <p>Explore silent touch controls when speaking is not safe.</p>
                <button className="btn secondary" onClick={() => goTo("safety")}>Explore safety</button>
              </div>

              <div className="support-card">
                <span className="quick-icon peach"><Heart /></span>
                <h3>People you trust</h3>
                <p>Set up the contacts you may want to reach.</p>
                <button className="btn secondary" onClick={() => goTo("profile")}>Manage contacts</button>
              </div>

              <div className="support-card">
                <span className="quick-icon blue"><Phone /></span>
                <h3>Emergency resources</h3>
                <p>Keep India's emergency support numbers accessible.</p>
                <a className="btn secondary" href="tel:112">Call 112</a>
              </div>
            </div>
          </section>
        </>
      )}

      {screen === "guardian" && (
        <main className="page-screen">
          <div className="eyebrow"><span className="pulse" /> PERSONAL SUPPORT</div>
          <h1 className="screen-heading">{t.guardianTitle}</h1>
          <p className="screen-description">{t.guardianDesc}</p>

          <div className="screen-card" style={{ maxWidth: 720 }}>
            <div className="panel-head">
              <b>
                <span className="mini-shield"><Heart size={17} /></span>
                SAATHI GUARDIAN
              </b>
              <span className="live-tag">{calling ? "DEMO ACTIVE" : "READY"}</span>
            </div>

            <div className="chat-window" aria-live="polite">
              {chatMessages.length === 0 ? (
                <div className="bubble saathi">
                  Hello! I'm here with you. You can talk to me or type a message. Are you somewhere safe right now?
                </div>
              ) : (
                chatMessages.map((item, index) => (
                  <div
                    key={`${item.role}-${index}`}
                    className={`bubble ${item.role}`}
                  >
                    {item.text}
                  </div>
                ))
              )}
            </div>


{calling && (
  <div className="voice-controls">
    <div className="mic-indicator">
      <Mic size={25} />
      <b>{listening ? "Listening to you..." : "SAATHI is speaking or waiting"}</b>
      <p>
        {listening
          ? "Speak naturally. SAATHI is listening."
          : "Your conversation will continue automatically."}
      </p>
    </div>

    <button
      className="btn secondary"
      onClick={() => {
        if (listening) {
          recognitionRef.current?.stop();
          setListening(false);
          setVoiceStatus("Microphone paused.");
        } else {
          startListening();
        }
      }}
    >
      <Mic size={16} />
      {listening ? "Pause microphone" : "Resume microphone"}
    </button>

    {micError && (
      <p className="voice-status" role="alert">{micError}</p>
    )}
  </div>
)}


            <div className="field">
              <label>VOICE</label>
              <select
                value={voiceName}
                onChange={e => setVoiceName(e.target.value)}
              >
                {voices.length === 0 && <option value="">No device voices detected</option>}
                {voices.map(v => (
                  <option key={`${v.name}-${v.lang}`} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>

            <div className="screen-actions">
              <button
                className="btn secondary"
                onClick={() => speak("Hello. I'm here with you. Take your time. You are in control.")}
                disabled={silent}
              >
                <Volume2 size={15} /> {t.preview}
              </button>

              {!calling ? (
                <button className="btn primary" onClick={startCall}>
                  <Mic size={15} /> {t.startCall}
                </button>
              ) : (
                <button className="btn secondary" onClick={stopCall}>
                  <X size={15} /> {t.stopCall}
                </button>
              )}
            </div>

            <p className="voice-status" role="status">{voiceStatus}</p>

            <div className="silent-box">
              <b>{t.silent}</b>
              <p className="screen-description">{t.silentDesc}</p>

              <button
                onClick={() => {
                  const next = !silent;
                  setSilent(next);
                  if (next) {
                    window.speechSynthesis?.cancel();
                    setVoiceStatus("Silent Mode enabled. Voice playback stopped.");
                  } else {
                    setVoiceStatus("Silent Mode disabled. Voice is ready.");
                  }
                }}
              >
                {silent ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {silent ? " Turn off Silent Mode" : " Turn on Silent Mode"}
              </button>

              {silent && (
                <p className="screen-description">
                  Silent Mode is active. Use the touch options on the Safety screen.
                </p>
              )}
            </div>
          </div>

          <p className="fine">
            Voice playback uses voices installed in your browser or device.
            This is a guided prototype conversation, not a live AI or emergency service.
          </p>
        </main>
      )}

      {screen === "safety" && (
        <main className="page-screen">
          <div className="eyebrow"><span className="pulse" /> YOUR SAFETY, YOUR CHOICE</div>
          <h1 className="screen-heading">Your safety space.</h1>
          <p className="screen-description">
            Access discreet actions, location permission and emergency resources.
          </p>

          <div className="screen-card">
            <h3><VolumeX size={18} /> {t.silent}</h3>
            <p className="screen-description">{t.silentDesc}</p>

            <div className="silent-box">
              <p className="screen-description">
                Choose a discreet action to demonstrate the experience:
              </p>

              <div className="screen-actions">
                <button onClick={() => setMessage("Discreet help request selected. No alert has been sent.")}>
                  Request help discreetly
                </button>
                <button onClick={() => {
                  setSilent(true);
                  window.speechSynthesis?.cancel();
                  setVoiceStatus("Silent Mode enabled.");
                  setMessage("Silent interaction enabled. No sound will play.");
                }}>
                  Enable silent interaction
                </button>
                <button onClick={() => setMessage("You selected the safe check-in demonstration.")}>
                  I'm safe check-in
                </button>
              </div>
            </div>

            {message && <p className="location-result">{message}</p>}
          </div>

          <div className="screen-card">
            <h3><MapPin size={18} /> {t.location}</h3>
            <p className="screen-description">
              You decide whether to allow the browser to access your current location.
            </p>
            <button className="btn secondary" onClick={shareLocation}>
              <MapPin size={15} /> Request location permission
            </button>
            {locationMessage && <p className="location-result">{locationMessage}</p>}
          </div>

          <div className="screen-card">
            <h3><Phone size={18} /> {t.emergency}</h3>
            <p className="screen-description">{t.help}</p>
            <div className="screen-actions">
              <a className="btn primary" href="tel:112"><Phone size={15} /> 112 Emergency</a>
              <a className="btn secondary" href="tel:181"><Heart size={15} /> 181 Women Helpline</a>
            </div>
          </div>

          <p className="fine">
            This prototype does not dispatch emergency alerts, continuously monitor your location or contact emergency services automatically.
          </p>
        </main>
      )}

      {screen === "profile" && (
        <main className="page-screen">
          <div className="eyebrow"><span className="pulse" /> YOUR PERSONAL SETTINGS</div>
          <h1 className="screen-heading">Your preferences.</h1>
          <p className="screen-description">
            Set up SAATHI in a way that feels comfortable and safe for you.
          </p>

          <div className="screen-card">
            <h3><Languages size={18} /> {t.language}</h3>
            <div className="field">
              <label>CHOOSE YOUR INTERFACE LANGUAGE</label>
              <select value={language} onChange={e => setLanguage(e.target.value)}>
                {languages.map(lang => <option key={lang}>{lang}</option>)}
              </select>
            </div>
            <p className="fine">
              English, Hindi and Kannada interface translations are included.
              Other listed languages are selectable but their translations are not yet implemented.
            </p>
          </div>

          <div className="screen-card">
            <h3><Volume2 size={18} /> {t.voice}</h3>
            <div className="field">
              <label>AVAILABLE DEVICE VOICES</label>
              <select value={voiceName} onChange={e => setVoiceName(e.target.value)}>
                {voices.length === 0 && <option value="">No voices detected</option>}
                {voices.map(v => (
                  <option key={`${v.name}-${v.lang}`} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn secondary"
              onClick={() => speak("Hello. I'm here with you. You are in control. How can I support you?")}
              disabled={silent}
            >
              <Volume2 size={15} /> {t.preview}
            </button>
            <p className="fine">
              The available voice choices depend on your operating system,
              installed voices and browser. This is device text-to-speech,
              not a human voice recording.
            </p>
          </div>

          <div className="screen-card">
            <h3><ContactRound size={18} /> {t.contacts}</h3>
            <p className="screen-description">
              Add people you trust. Contact details stay in this browser session in the current prototype.
            </p>

            <div className="field">
              <label>{t.name}</label>
              <input
                value={contactName}
                onChange={e => setContactName(e.target.value)}
                placeholder="Enter contact name"
              />
            </div>

            <div className="field">
              <label>{t.phone}</label>
              <input
                type="tel"
                value={contactPhone}
                onChange={e => setContactPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className="screen-actions">
              <button className="btn secondary" onClick={chooseContact}>
                <ContactRound size={15} /> {t.choose}
              </button>
              <button className="btn primary" onClick={addContact}>
                <Plus size={15} /> {t.save}
              </button>
            </div>

            {contacts.map((contact, index) => (
              <div className="contact-item" key={`${contact.phone}-${index}`}>
                <span>
                  <b>{contact.name}</b><br />
                  <small>{contact.phone}</small>
                </span>
                <button
                  className="text-btn"
                  onClick={() => setContacts(old => old.filter((_, i) => i !== index))}
                >
                  Remove
                </button>
              </div>
            ))}

            {message && <p className="location-result">{message}</p>}
          </div>

          <div className="screen-card">
            <h3><LockKeyhole size={18} /> {t.privacy}</h3>
            <p className="screen-description">
              Your safety information should remain under your control.
              This prototype stores added contacts only in the current page
              session and does not send them to a server.
            </p>
          </div>
        </main>
      )}

      <div className="bottom-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => goTo(item.id)}
            style={{ color: screen === item.id ? "#386c4d" : undefined }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      <footer>
        <div className="brand">
          <span className="brandmark"><Heart size={17} /></span>
          <span>SAATHI<small>A VOICE THAT STAYS</small></span>
        </div>
        <span>Support. Safety. Your choice.</span>
        <span className="api-state">
          <span className="status-dot" /> Prototype interface
        </span>
      </footer>
    </div>
  );
}

export default App;
