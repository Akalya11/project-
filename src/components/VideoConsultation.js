import React, { useState, useRef } from "react";

const VideoConsultation = ({
  childData,
  selectedLanguage,
  onLanguageChange,
}) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedCondition, setSelectedCondition] = useState({});
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [consultation, setConsultation] = useState(null);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  const doctors = [
    {
      id: 1,
      name: "Dr. Priya Ramesh",
      specialty: "Respiratory Care",
      specialization: "Pediatrician • Respiratory Care",
      image: "/d1.jpg",
      available: true,
      responseTime: "Under 2 min response",
    },
    {
      id: 2,
      name: "Dr. Ishwariya Rajesh",
      specialty: "Nutrition & Growth",
      specialization: "Pediatrician • Nutrition & Growth",
      image: "/d2.png",
      available: false,
      responseTime: "May take longer",
    },
    {
      id: 3,
      name: "Dr. Raji",
      specialty: "General Pediatrics",
      specialization: "Pediatrician • General Pediatrics",
      image: "/d3.jpg",
      available: true,
      responseTime: "Under 2 min response",
    },
    {
      id: 4,
      name: "Dr. Anusha Reddy",
      specialty: "Immunology & Vaccines",
      specialization: "Pediatrician • Immunology & Vaccines",
      image: "/d1.jpg",
      available: true,
      responseTime: "Under 2 min response",
    },
    {
      id: 5,
      name: "Dr. Priyanka",
      specialty: "Child Psychology",
      specialization: "Pediatrician • Child Psychology",
      image: "/d2.png",
      available: true,
      responseTime: "Under 2 min response",
    },
    {
      id: 6,
      name: "Dr. Swetha",
      specialty: "Cardiology",
      specialization: "Pediatrician • Cardiology",
      image: "/d1.jpg",
      available: true,
      responseTime: "Under 2 min response",
    },
  ];

  const healthConditions = [
    "Fever & Cold",
    "Cough & Respiratory",
    "Stomach Pain",
    "Skin Issues",
    "Growth Concerns",
    "Nutrition Advice",
    "Vaccination Query",
    "Behavioral Issues",
    "Sleep Problems",
    "General Checkup",
  ];

  const languages = [
    { code: "en-US", name: "English", voice: "Google US English Female" },
    { code: "hi-IN", name: "हिंदी (Hindi)", voice: "Google हिंदी Female" },
    { code: "ta-IN", name: "தமிழ் (Tamil)", voice: "Google தமிழ் Female" },
    { code: "te-IN", name: "తెలుగు (Telugu)", voice: "Google తెలుగు Female" },
    { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", voice: "Google ಕನ್ನಡ Female" },
    {
      code: "ml-IN",
      name: "മലയാളം (Malayalam)",
      voice: "Google മലയാളം Female",
    },
    { code: "bn-IN", name: "বাংলা (Bengali)", voice: "Google বাংলা Female" },
    { code: "mr-IN", name: "मराठी (Marathi)", voice: "Google मराठी Female" },
  ];

  const handleConditionSelect = (doctorId, condition) => {
    setSelectedCondition({ ...selectedCondition, [doctorId]: condition });
  };

  const startVideoCall = async (doctor, isVideo) => {
    setSelectedDoctor(doctor);
    setIsVideoCall(isVideo);
    setShowVideoModal(true);

    if (isVideo) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        alert("Unable to access camera. Please check permissions.");
      }
    }

    // Simulate AI consultation start
    setTimeout(() => {
      startAIConsultation(doctor);
    }, 1000);
  };

  const startAIConsultation = (doctor) => {
    const condition = selectedCondition[doctor.id] || "General Checkup";
    const greeting = getGreetingInLanguage(
      selectedLanguage,
      doctor.name,
      childData?.name
    );

    speakText(greeting);

    // Generate consultation based on child's health data
    const consultationData = generateConsultation(doctor, condition);
    setConsultation(consultationData);

    // Start consultation flow
    setTimeout(() => {
      speakText(consultationData.initialQuestions);
    }, 3000);
  };

  const generateConsultation = (doctor, condition) => {
    const childHealth = childData || {};

    let diagnosis = "";
    let prescription = [];
    let recommendations = [];

    // Analyze child's health metrics
    if (childHealth.bmi < 16) {
      diagnosis = "Underweight - Nutritional support needed";
      prescription.push("Multivitamin supplements (as prescribed)");
      prescription.push("High-protein diet plan");
      recommendations.push("Increase calorie intake with healthy foods");
      recommendations.push("Include protein-rich foods like eggs, dal, paneer");
      recommendations.push("Regular monitoring of weight gain");
    } else if (childHealth.bmi > 22) {
      diagnosis = "Overweight - Exercise and diet modification needed";
      prescription.push("Physical activity plan - 60 min daily");
      prescription.push("Balanced diet with portion control");
      recommendations.push("Reduce junk food and sugary drinks");
      recommendations.push("Include more fruits and vegetables");
      recommendations.push("Outdoor games and sports activities");
    }

    if (childHealth.sleepHours < 8) {
      diagnosis += (diagnosis ? ", " : "") + "Insufficient sleep";
      recommendations.push("Establish fixed bedtime routine");
      recommendations.push("Ensure 8-10 hours of sleep daily");
      recommendations.push("Avoid screens 1 hour before bed");
    }

    if (childHealth.waterIntake < 6) {
      diagnosis += (diagnosis ? ", " : "") + "Low water intake";
      recommendations.push("Drink at least 8 glasses of water daily");
      recommendations.push("Keep water bottle accessible");
    }

    if (childHealth.bloodPressure?.systolic > 115) {
      diagnosis += (diagnosis ? ", " : "") + "Elevated blood pressure";
      prescription.push("Monitor BP regularly");
      prescription.push("Reduce salt intake");
      recommendations.push("Increase physical activity");
      recommendations.push("Stress management techniques");
    }

    // Condition-specific advice
    if (condition.includes("Fever")) {
      prescription.push("Paracetamol 250mg (if temp > 100°F)");
      prescription.push("Plenty of fluids and rest");
      recommendations.push("Monitor temperature every 4 hours");
      recommendations.push("Light, easily digestible food");
    }

    if (condition.includes("Cough")) {
      prescription.push("Honey and warm water");
      prescription.push("Steam inhalation twice daily");
      recommendations.push("Avoid cold foods and drinks");
      recommendations.push("Keep head elevated while sleeping");
    }

    return {
      doctor: doctor.name,
      condition: condition,
      diagnosis: diagnosis || "General health assessment completed",
      prescription:
        prescription.length > 0
          ? prescription
          : ["No medication required currently"],
      recommendations:
        recommendations.length > 0
          ? recommendations
          : [
              "Maintain balanced diet",
              "Regular physical activity",
              "Adequate sleep",
              "Good hygiene practices",
            ],
      initialQuestions: getQuestionsInLanguage(selectedLanguage, condition),
      followUp: "Follow up in 3-5 days or if symptoms worsen",
    };
  };

  const getGreetingInLanguage = (lang, doctorName, childName) => {
    const greetings = {
      "en-US": `Hello! I am ${doctorName}. I will be consulting with you about ${
        childName || "your child"
      }'s health today. Please tell me about the health concern.`,
      "hi-IN": `नमस्ते! मैं ${doctorName} हूं। मैं आज ${
        childName || "आपके बच्चे"
      } के स्वास्थ्य के बारे में परामर्श करूंगी। कृपया मुझे स्वास्थ्य समस्या के बारे में बताएं।`,
      "ta-IN": `வணக்கம்! நான் ${doctorName}. இன்று ${
        childName || "உங்கள் குழந்தையின"
      } ஆரோக்கியம் பற்றி ஆலோசனை செய்வேன். தயவுசெய்து உடல்நலக் கவலையைப் பற்றி சொல்லுங்கள்.`,
      "te-IN": `నమస్కారం! నేను ${doctorName}. నేను ఈరోజు ${
        childName || "మీ పిల్లల"
      } ఆరోగ్యం గురించి సంప్రదిస్తాను. దయచేసి ఆరోగ్య సమస్య గురించి చెప్పండి.`,
      "kn-IN": `ನಮಸ್ಕಾರ! ನಾನು ${doctorName}. ನಾನು ಇಂದು ${
        childName || "ನಿಮ್ಮ ಮಗುವಿನ"
      } ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಸಲಹೆ ನೀಡುತ್ತೇನೆ. ದಯವಿಟ್ಟು ಆರೋಗ್ಯ ಸಮಸ್ಯೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ.`,
      "ml-IN": `നമസ്കാരം! ഞാൻ ${doctorName} ആണ്. ഇന്ന് ${
        childName || "നിങ്ങളുടെ കുട്ടിയുടെ"
      } ആരോഗ്യത്തെക്കുറിച്ച് ഞാൻ കൺസൾട്ട് ചെയ്യും. ആരോഗ്യ പ്രശ്നത്തെക്കുറിച്ച് പറയൂ.`,
      "bn-IN": `নমস্কার! আমি ${doctorName}। আমি আজ ${
        childName || "আপনার সন্তানের"
      } স্বাস্থ্য নিয়ে পরামর্শ করব। স্বাস্থ্য সমস্যা সম্পর্কে বলুন।`,
      "mr-IN": `नमस्कार! मी ${doctorName} आहे. मी आज ${
        childName || "तुमच्या मुलाच्या"
      } आरोग्याबद्दल सल्ला देईन. कृपया आरोग्य समस्येबद्दल सांगा.`,
    };
    return greetings[lang] || greetings["en-US"];
  };

  const getQuestionsInLanguage = (lang, condition) => {
    const questions = {
      "en-US": `Can you describe the symptoms? When did they start? Is there any fever or pain?`,
      "hi-IN": `क्या आप लक्षणों का वर्णन कर सकते हैं? ये कब शुरू हुए? क्या बुखार या दर्द है?`,
      "ta-IN": `அறிகுறிகளை விவரிக்க முடியுமா? எப்போது தொடங்கியது? காய்ச்சல் அல்லது வலி உள்ளதா?`,
      "te-IN": `లక్షణాలను వివరించగలరా? ఎప్పుడు ప్రారంభమైంది? జ్వరం లేదా నొప్పి ఉందా?`,
      "kn-IN": `ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಬಹುದೇ? ಅವು ಯಾವಾಗ ಪ್ರಾರಂಭವಾದವು? ಜ್ವರ ಅಥವಾ ನೋವು ಇದೆಯೇ?`,
      "ml-IN": `ലക്ഷണങ്ങൾ വിവരിക്കാമോ? എപ്പോൾ തുടങ്ങി? പനി അല്ലെങ്കിൽ വേദന ഉണ്ടോ?`,
      "bn-IN": `লক্ষণগুলি বর্ণনা করতে পারেন? কখন শুরু হয়েছিল? জ্বর বা ব্যথা আছে?`,
      "mr-IN": `लक्षणांचे वर्णन करू शकता? ते कधी सुरू झाले? ताप किंवा वेदना आहे का?`,
    };
    return questions[lang] || questions["en-US"];
  };

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage;
      utterance.rate = 0.9;
      utterance.pitch = 1.3; // Higher pitch for female voice

      // Prioritize female voice selection
      const voices = window.speechSynthesis.getVoices();

      // First try: Look for explicit female voices
      let femaleVoice = voices.find(
        (voice) =>
          voice.lang.startsWith(selectedLanguage.split("-")[0]) &&
          (voice.name.toLowerCase().includes("female") ||
            voice.name.toLowerCase().includes("woman") ||
            voice.name.toLowerCase().includes("zira") ||
            voice.name.toLowerCase().includes("samantha"))
      );

      // Second try: Google voices (typically female)
      if (!femaleVoice) {
        femaleVoice = voices.find(
          (voice) =>
            voice.lang.startsWith(selectedLanguage.split("-")[0]) &&
            voice.name.includes("Google")
        );
      }

      // Third try: Any voice matching the language
      if (!femaleVoice) {
        femaleVoice = voices.find((voice) =>
          voice.lang.startsWith(selectedLanguage.split("-")[0])
        );
      }

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onstart = () => setAiSpeaking(true);
      utterance.onend = () => setAiSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } else {
      console.error("Speech synthesis not supported");
    }
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setSelectedDoctor(null);
    setConsultation(null);
    window.speechSynthesis.cancel();

    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
  };

  const getPrescriptionInLanguage = () => {
    if (!consultation) return null;

    const translations = {
      "en-US": {
        title: "Consultation Summary",
        diagnosis: "Diagnosis",
        prescription: "Prescription",
        recommendations: "Recommendations",
        followUp: "Follow-up",
      },
      "hi-IN": {
        title: "परामर्श सारांश",
        diagnosis: "निदान",
        prescription: "नुस्खा",
        recommendations: "सिफारिशें",
        followUp: "अनुवर्ती",
      },
      "ta-IN": {
        title: "ஆலோசனை சுருக்கம்",
        diagnosis: "நோயறிதல்",
        prescription: "மருந்துச்சீட்டு",
        recommendations: "பரிந்துரைகள்",
        followUp: "தொடர்நடவடிக்கை",
      },
      "te-IN": {
        title: "సంప్రదింపు సారాంశం",
        diagnosis: "రోగనిర్ధారణ",
        prescription: "ప్రిస్క్రిప్షన్",
        recommendations: "సిఫార్సులు",
        followUp: "ఫాలో-అప్",
      },
      "kn-IN": {
        title: "ಸಮಾಲೋಚನೆ ಸಾರಾಂಶ",
        diagnosis: "ರೋಗನಿರ್ಣಯ",
        prescription: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್",
        recommendations: "ಶಿಫಾರಸುಗಳು",
        followUp: "ಫಾಲೋ-ಅಪ್",
      },
    };

    return translations[selectedLanguage] || translations["en-US"];
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Header with Language Selector */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              color: "#667eea",
              fontSize: "28px",
              fontWeight: "800",
            }}
          >
            📹 Video Consultation with Pediatricians
          </h2>
          <p
            style={{
              margin: "5px 0 0 0",
              color: "#666",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Connect with specialist doctors for your child's health concerns
          </p>
        </div>
        <div>
          <label
            style={{ marginRight: "10px", color: "#666", fontSize: "14px" }}
          >
            🌐 Language:
          </label>
          <select
            value={selectedLanguage}
            onChange={(e) => onLanguageChange(e.target.value)}
            style={{
              padding: "10px 15px",
              borderRadius: "8px",
              border: "2px solid #667eea",
              fontSize: "14px",
              backgroundColor: "white",
              cursor: "pointer",
              outline: "none",
            }}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "25px",
          marginBottom: "30px",
        }}
      >
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              border: "1px solid #f0f0f0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(102, 126, 234, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";
            }}
          >
            {/* Doctor Image */}
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                overflow: "hidden",
                border: `4px solid ${doctor.available ? "#43e97b" : "#ffc107"}`,
                marginBottom: "15px",
                backgroundColor: "#f0f0f0",
              }}
            >
              <img
                src={doctor.image}
                alt={doctor.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;color:#667eea;background:#f0f0f0">${doctor.name.charAt(
                    3
                  )}</div>`;
                }}
              />
            </div>

            {/* Doctor Info */}
            <h3
              style={{
                margin: "0 0 5px 0",
                color: "#333",
                fontSize: "20px",
                textAlign: "center",
              }}
            >
              {doctor.name}
            </h3>
            <p
              style={{
                margin: "0 0 15px 0",
                color: "#666",
                fontSize: "13px",
                textAlign: "center",
              }}
            >
              {doctor.specialization}
            </p>

            {/* Availability Badge */}
            <span
              style={{
                padding: "6px 20px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600",
                backgroundColor: doctor.available ? "#d4f8e8" : "#fff3cd",
                color: doctor.available ? "#22c55e" : "#f59e0b",
                marginBottom: "15px",
              }}
            >
              {doctor.available ? "Available" : "Busy"}
            </span>

            {/* Condition Selector */}
            <select
              value={selectedCondition[doctor.id] || ""}
              onChange={(e) => handleConditionSelect(doctor.id, e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #e0e0e0",
                backgroundColor: "#f8f8f8",
                fontSize: "14px",
                marginBottom: "15px",
                cursor: "pointer",
                color: selectedCondition[doctor.id] ? "#333" : "#999",
              }}
            >
              <option value="">Select condition...</option>
              {healthConditions.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
                </option>
              ))}
            </select>

            {/* Call Buttons */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                width: "100%",
                marginBottom: "15px",
              }}
            >
              <button
                onClick={() => startVideoCall(doctor, false)}
                disabled={!doctor.available}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: doctor.available ? "white" : "#f5f5f5",
                  color: doctor.available ? "#667eea" : "#ccc",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: doctor.available ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  border: doctor.available
                    ? "2px solid #667eea"
                    : "2px solid #e0e0e0",
                }}
              >
                <span>📞</span> Voice Call
              </button>
              <button
                onClick={() => startVideoCall(doctor, true)}
                disabled={!doctor.available}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                  background: doctor.available
                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    : "#f5f5f5",
                  color: doctor.available ? "white" : "#ccc",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: doctor.available ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span>🎥</span> Video
              </button>
            </div>

            {/* Response Time */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
              }}
            >
              <span style={{ color: doctor.available ? "#22c55e" : "#f59e0b" }}>
                {doctor.available ? "✓" : "⏰"}
              </span>
              <span style={{ color: "#666" }}>{doctor.responseTime}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Video Call Modal */}
      {showVideoModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "20px",
              padding: "30px",
              maxWidth: "900px",
              width: "90%",
              maxHeight: "90vh",
              overflow: "auto",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <div>
                <h2 style={{ margin: 0, color: "#667eea" }}>
                  {isVideoCall ? "🎥" : "📞"} Consultation with{" "}
                  {selectedDoctor?.name}
                </h2>
                <p
                  style={{
                    margin: "5px 0 0 0",
                    color: "#666",
                    fontSize: "14px",
                  }}
                >
                  {selectedDoctor?.specialization}
                </p>
              </div>
              <button
                onClick={closeVideoModal}
                style={{
                  background: "#ff4444",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  fontSize: "20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            </div>

            {/* Video Feed */}
            {isVideoCall && (
              <div style={{ marginBottom: "20px", position: "relative" }}>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  style={{
                    width: "100%",
                    maxHeight: "400px",
                    borderRadius: "15px",
                    backgroundColor: "#000",
                    objectFit: "cover",
                  }}
                />
                {aiSpeaking && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "rgba(102, 126, 234, 0.9)",
                      color: "white",
                      padding: "10px 20px",
                      borderRadius: "25px",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    🎙️ Dr. {selectedDoctor?.name.split(" ")[1]} is speaking...
                  </div>
                )}
              </div>
            )}

            {/* AI Status Indicator */}
            {!isVideoCall && (
              <div
                style={{
                  padding: "40px",
                  textAlign: "center",
                  backgroundColor: "#f8f9ff",
                  borderRadius: "15px",
                  marginBottom: "20px",
                }}
              >
                <div style={{ fontSize: "60px", marginBottom: "10px" }}>
                  {aiSpeaking ? "🎙️" : "👩‍⚕️"}
                </div>
                <p
                  style={{
                    color: "#667eea",
                    fontSize: "18px",
                    fontWeight: "600",
                    margin: 0,
                  }}
                >
                  {aiSpeaking ? "Dr. is speaking..." : "Voice Call in Progress"}
                </p>
              </div>
            )}

            {/* Consultation Summary */}
            {consultation && (
              <div
                style={{
                  backgroundColor: "#f8f9ff",
                  borderRadius: "15px",
                  padding: "25px",
                  marginTop: "20px",
                }}
              >
                <h3 style={{ color: "#667eea", marginTop: 0 }}>
                  {getPrescriptionInLanguage()?.title || "Consultation Summary"}
                </h3>

                <div style={{ marginBottom: "20px" }}>
                  <h4 style={{ color: "#333", marginBottom: "10px" }}>
                    {getPrescriptionInLanguage()?.diagnosis || "Diagnosis"}:
                  </h4>
                  <p style={{ color: "#666", lineHeight: "1.6" }}>
                    {consultation.diagnosis}
                  </p>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <h4 style={{ color: "#333", marginBottom: "10px" }}>
                    {getPrescriptionInLanguage()?.prescription ||
                      "Prescription"}
                    :
                  </h4>
                  <ul style={{ color: "#666", lineHeight: "1.8" }}>
                    {consultation.prescription.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <h4 style={{ color: "#333", marginBottom: "10px" }}>
                    {getPrescriptionInLanguage()?.recommendations ||
                      "Recommendations"}
                    :
                  </h4>
                  <ul style={{ color: "#666", lineHeight: "1.8" }}>
                    {consultation.recommendations.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    backgroundColor: "#fff3cd",
                    padding: "15px",
                    borderRadius: "10px",
                    borderLeft: "4px solid #ffc107",
                  }}
                >
                  <p style={{ margin: 0, color: "#856404", fontSize: "14px" }}>
                    <strong>
                      {getPrescriptionInLanguage()?.followUp || "Follow-up"}:
                    </strong>{" "}
                    {consultation.followUp}
                  </p>
                </div>

                <button
                  onClick={() =>
                    speakText(
                      consultation.diagnosis +
                        ". " +
                        (getPrescriptionInLanguage()?.prescription ||
                          "Prescription") +
                        ": " +
                        consultation.prescription.join(". ") +
                        ". " +
                        (getPrescriptionInLanguage()?.recommendations ||
                          "Recommendations") +
                        ": " +
                        consultation.recommendations.join(". ")
                    )
                  }
                  style={{
                    marginTop: "20px",
                    padding: "12px 30px",
                    backgroundColor: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "25px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  🔊 Read Consultation Aloud
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoConsultation;
