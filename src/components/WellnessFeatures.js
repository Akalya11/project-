import React, { useState, useEffect } from "react";

const WellnessFeatures = ({ studentData }) => {
  const [activeGame, setActiveGame] = useState(null);
  const [breathingPhase, setBreathingPhase] = useState("inhale");
  const [breathCount, setBreathCount] = useState(0);
  const [stepChallenge, setStepChallenge] = useState({
    current: 0,
    goal: 10000,
  });
  const [sleepQuizScore, setSleepQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showTimetable, setShowTimetable] = useState(false);
  const [mood, setMood] = useState(3);
  const [dailySteps, setDailySteps] = useState(5000);
  const [screenTime, setScreenTime] = useState(4);

  // Calculate Daily Wellness Score
  const calculateWellnessScore = () => {
    let score = 0;

    // Sleep (0-25 points)
    const sleepHours = studentData?.sleepHours || 0;
    if (sleepHours >= 8) score += 25;
    else if (sleepHours >= 7) score += 20;
    else if (sleepHours >= 6) score += 15;
    else score += 10;

    // Hydration (0-20 points)
    const waterIntake = studentData?.waterIntake || 0;
    if (waterIntake >= 8) score += 20;
    else if (waterIntake >= 6) score += 15;
    else if (waterIntake >= 4) score += 10;
    else score += 5;

    // Steps (0-20 points)
    if (dailySteps >= 10000) score += 20;
    else if (dailySteps >= 7000) score += 15;
    else if (dailySteps >= 5000) score += 10;
    else score += 5;

    // Screen time (0-15 points) - less is better
    if (screenTime <= 2) score += 15;
    else if (screenTime <= 4) score += 10;
    else if (screenTime <= 6) score += 5;
    else score += 2;

    // Mood (0-10 points)
    score += mood * 2;

    // Heart rate (0-10 points)
    const heartRate = studentData?.heartRate || 80;
    const age = studentData?.age || 12;
    const normalHR = 90 - (age - 7) * 2;
    if (Math.abs(heartRate - normalHR) <= 10) score += 10;
    else if (Math.abs(heartRate - normalHR) <= 20) score += 5;
    else score += 2;

    return Math.min(100, Math.round(score));
  };

  const wellnessScore = calculateWellnessScore();

  const getScoreCategory = (score) => {
    if (score >= 80)
      return { text: "Excellent", color: "#22c55e", emoji: "🌟" };
    if (score >= 60) return { text: "Good", color: "#3b82f6", emoji: "😊" };
    if (score >= 40)
      return { text: "Needs Improvement", color: "#f59e0b", emoji: "⚠️" };
    return { text: "Warning", color: "#ef4444", emoji: "🚨" };
  };

  const category = getScoreCategory(wellnessScore);

  // Enhanced Health Status
  const getEnhancedHealthStatus = () => {
    const issues = [];

    if (studentData?.bmi < 15 || studentData?.bmi > 22) issues.push("BMI");
    if (studentData?.sleepHours < 8) issues.push("Sleep");
    if (studentData?.waterIntake < 6) issues.push("Hydration");
    if (studentData?.bloodPressure?.systolic > 120) issues.push("BP");
    if (wellnessScore < 40) issues.push("Wellness");

    if (issues.length === 0)
      return { status: "Normal", color: "#22c55e", emoji: "✅" };
    if (issues.length <= 2)
      return { status: "Warning", color: "#f59e0b", emoji: "⚠️" };
    return { status: "Critical", color: "#ef4444", emoji: "🚨" };
  };

  const healthStatus = getEnhancedHealthStatus();

  // Breathing Game
  useEffect(() => {
    if (activeGame === "breathing") {
      const interval = setInterval(() => {
        setBreathingPhase((prev) => {
          if (prev === "inhale") {
            return "hold";
          } else if (prev === "hold") {
            return "exhale";
          } else {
            setBreathCount((c) => c + 1);
            return "inhale";
          }
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [activeGame]);

  // Sleep Quiz Questions
  const sleepQuiz = [
    {
      question: "How many hours should a 12-year-old sleep?",
      options: ["6-7 hours", "8-10 hours", "11-12 hours", "5-6 hours"],
      correct: 1,
    },
    {
      question: "What's the best time to avoid screens before bed?",
      options: ["30 minutes", "1 hour", "2 hours", "Right before sleep"],
      correct: 1,
    },
    {
      question: "Which helps you sleep better?",
      options: [
        "Bright lights",
        "Heavy meal",
        "Cool room",
        "Exercise before bed",
      ],
      correct: 2,
    },
    {
      question: "What should you avoid before bedtime?",
      options: ["Reading", "Warm milk", "Caffeinated drinks", "Relaxing music"],
      correct: 2,
    },
  ];

  // School Timetable
  const schoolTimetable = [
    {
      time: "06:30 AM",
      activity: "Wake Up",
      icon: "☀️",
      recommendation: "Get 8-10 hours of sleep",
    },
    {
      time: "07:30 AM",
      activity: "Breakfast",
      icon: "🍳",
      recommendation: "Healthy breakfast boosts focus",
    },
    {
      time: "08:00 AM",
      activity: "School Starts",
      icon: "🎒",
      recommendation: "Stay hydrated throughout day",
    },
    {
      time: "10:30 AM",
      activity: "Break Time",
      icon: "☕",
      recommendation: "Drink water, stretch your legs",
    },
    {
      time: "01:00 PM",
      activity: "Lunch Break",
      icon: "🍱",
      recommendation: "Balanced meal with protein",
    },
    {
      time: "03:30 PM",
      activity: "School Ends",
      icon: "🏫",
      recommendation: "Physical activity time",
    },
    {
      time: "05:00 PM",
      activity: "Study Time",
      icon: "📚",
      recommendation: "Take 10-min breaks every hour",
    },
    {
      time: "07:00 PM",
      activity: "Dinner",
      icon: "🍽️",
      recommendation: "Light dinner 2 hours before sleep",
    },
    {
      time: "09:00 PM",
      activity: "Wind Down",
      icon: "🌙",
      recommendation: "No screens, relaxing activities",
    },
    {
      time: "10:00 PM",
      activity: "Bedtime",
      icon: "😴",
      recommendation: "Consistent sleep schedule",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* Wellness Score Card */}
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "20px",
          padding: "30px",
          color: "white",
          marginBottom: "30px",
          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
        }}
      >
        <h2 style={{ margin: "0 0 20px 0", fontSize: "24px" }}>
          📊 Daily Wellness Score
        </h2>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontSize: "80px",
              fontWeight: "bold",
              textShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            {wellnessScore}
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <div style={{ fontSize: "32px", marginBottom: "10px" }}>
              {category.emoji} {category.text}
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.2)",
                borderRadius: "10px",
                height: "20px",
                overflow: "hidden",
                marginBottom: "15px",
              }}
            >
              <div
                style={{
                  background: "white",
                  height: "100%",
                  width: `${wellnessScore}%`,
                  transition: "width 1s ease",
                }}
              />
            </div>
            <div style={{ fontSize: "14px", opacity: 0.9 }}>
              Based on: Sleep, Hydration, Steps, Screen Time, Mood & Heart Rate
            </div>
          </div>
        </div>
      </div>

      {/* Health Status Banner */}
      <div
        style={{
          background: healthStatus.color,
          color: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "30px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ fontSize: "40px" }}>{healthStatus.emoji}</div>
        <div>
          <h3 style={{ margin: 0, fontSize: "24px" }}>
            Health Status: {healthStatus.status}
          </h3>
          <p style={{ margin: "5px 0 0 0", fontSize: "14px", opacity: 0.9 }}>
            {healthStatus.status === "Normal"
              ? "Great job! Keep up the healthy habits!"
              : healthStatus.status === "Warning"
              ? "Some areas need attention. Check recommendations below."
              : "Please consult a doctor and follow health recommendations."}
          </p>
        </div>
      </div>

      {/* Daily Metrics Quick View */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>
            💧 Hydration
          </div>
          <div
            style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}
          >
            {studentData?.waterIntake || 0}/8 glasses
          </div>
        </div>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>
            😴 Sleep
          </div>
          <div
            style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}
          >
            {studentData?.sleepHours || 0}h
          </div>
        </div>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>
            🚶 Steps
          </div>
          <div
            style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}
          >
            {dailySteps.toLocaleString()}
          </div>
        </div>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>
            📱 Screen Time
          </div>
          <div
            style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}
          >
            {screenTime}h
          </div>
        </div>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>
            😊 Mood
          </div>
          <div style={{ fontSize: "24px" }}>{"⭐".repeat(mood)}</div>
        </div>
      </div>

      {/* Mini Games Section */}
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ color: "#667eea", marginBottom: "20px" }}>
          🎮 Wellness Mini Games
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {/* Breathing Game */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.3s",
            }}
            onClick={() => setActiveGame("breathing")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🫁</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
              Breathing Exercise
            </h3>
            <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>
              Calm your mind with guided breathing
            </p>
          </div>

          {/* Step Challenge */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.3s",
            }}
            onClick={() => setActiveGame("steps")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>👟</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
              Step Challenge
            </h3>
            <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>
              Track and achieve your daily step goal
            </p>
          </div>

          {/* Sleep Quiz */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.3s",
            }}
            onClick={() => setActiveGame("quiz")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🧠</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
              Sleep Hygiene Quiz
            </h3>
            <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>
              Test your knowledge about healthy sleep
            </p>
          </div>
        </div>
      </div>

      {/* School Timetable */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ color: "#667eea", margin: 0 }}>
            📅 My School Timetable & Health Tips
          </h2>
          <button
            onClick={() => setShowTimetable(!showTimetable)}
            style={{
              padding: "10px 20px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            {showTimetable ? "Hide" : "Show"} Timetable
          </button>
        </div>

        {showTimetable && (
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            {schoolTimetable.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "15px",
                  borderBottom:
                    index < schoolTimetable.length - 1
                      ? "1px solid #f0f0f0"
                      : "none",
                  gap: "20px",
                }}
              >
                <div style={{ fontSize: "32px", minWidth: "50px" }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "5px",
                    }}
                  >
                    <span
                      style={{
                        fontWeight: "600",
                        color: "#333",
                        fontSize: "16px",
                      }}
                    >
                      {item.activity}
                    </span>
                    <span
                      style={{
                        color: "#667eea",
                        fontSize: "14px",
                        fontWeight: "600",
                      }}
                    >
                      {item.time}
                    </span>
                  </div>
                  <div style={{ color: "#666", fontSize: "13px" }}>
                    💡 {item.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Game Modals */}
      {activeGame && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10000,
          }}
          onClick={() => setActiveGame(null)}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "40px",
              maxWidth: "600px",
              width: "90%",
              maxHeight: "80vh",
              overflow: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Breathing Game */}
            {activeGame === "breathing" && (
              <div style={{ textAlign: "center" }}>
                <h2 style={{ color: "#667eea", marginBottom: "30px" }}>
                  🫁 Breathing Exercise
                </h2>
                <div
                  style={{
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                    background:
                      breathingPhase === "inhale"
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : breathingPhase === "hold"
                        ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                        : "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                    margin: "0 auto 30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "bold",
                    transform:
                      breathingPhase === "inhale" ? "scale(1.3)" : "scale(1)",
                    transition: "all 4s ease",
                    boxShadow: "0 10px 40px rgba(102, 126, 234, 0.3)",
                  }}
                >
                  {breathingPhase === "inhale"
                    ? "Breathe In"
                    : breathingPhase === "hold"
                    ? "Hold"
                    : "Breathe Out"}
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    color: "#666",
                    marginBottom: "20px",
                  }}
                >
                  Cycles completed: {breathCount}
                </div>
                <p
                  style={{ color: "#666", fontSize: "14px", lineHeight: "1.6" }}
                >
                  Follow the circle's movement. Breathe in as it grows, hold,
                  then breathe out as it shrinks. Practice for 5 minutes daily
                  to reduce stress and improve focus.
                </p>
                <button
                  onClick={() => setActiveGame(null)}
                  style={{
                    marginTop: "20px",
                    padding: "12px 30px",
                    background: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "25px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "600",
                  }}
                >
                  Close
                </button>
              </div>
            )}

            {/* Step Challenge */}
            {activeGame === "steps" && (
              <div>
                <h2 style={{ color: "#667eea", marginBottom: "20px" }}>
                  👟 Step Challenge
                </h2>
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    borderRadius: "15px",
                    padding: "30px",
                    color: "white",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "48px",
                      fontWeight: "bold",
                      marginBottom: "10px",
                    }}
                  >
                    {stepChallenge.current.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "18px", opacity: 0.9 }}>
                    Goal: {stepChallenge.goal.toLocaleString()} steps
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.3)",
                      borderRadius: "10px",
                      height: "20px",
                      marginTop: "15px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        background: "white",
                        height: "100%",
                        width: `${
                          (stepChallenge.current / stepChallenge.goal) * 100
                        }%`,
                        transition: "width 0.5s ease",
                      }}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ color: "#333", marginBottom: "10px" }}>
                    Today's Progress:
                  </h3>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "14px",
                      lineHeight: "1.6",
                    }}
                  >
                    {stepChallenge.current >= stepChallenge.goal
                      ? "🎉 Congratulations! You achieved your goal!"
                      : `Keep going! ${(
                          stepChallenge.goal - stepChallenge.current
                        ).toLocaleString()} steps to go!`}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() =>
                      setStepChallenge((prev) => ({
                        ...prev,
                        current: Math.min(prev.current + 1000, prev.goal),
                      }))
                    }
                    style={{
                      flex: 1,
                      padding: "12px",
                      background: "#667eea",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    + 1000 Steps
                  </button>
                  <button
                    onClick={() => setActiveGame(null)}
                    style={{
                      flex: 1,
                      padding: "12px",
                      background: "#f0f0f0",
                      color: "#333",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Sleep Quiz */}
            {activeGame === "quiz" && (
              <div>
                <h2 style={{ color: "#667eea", marginBottom: "20px" }}>
                  🧠 Sleep Hygiene Quiz
                </h2>
                {sleepQuiz.map((q, qIndex) => (
                  <div key={qIndex} style={{ marginBottom: "25px" }}>
                    <h3
                      style={{
                        color: "#333",
                        fontSize: "16px",
                        marginBottom: "15px",
                      }}
                    >
                      {qIndex + 1}. {q.question}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      {q.options.map((option, oIndex) => (
                        <button
                          key={oIndex}
                          onClick={() => {
                            setQuizAnswers({
                              ...quizAnswers,
                              [qIndex]: oIndex,
                            });
                            if (oIndex === q.correct) {
                              setSleepQuizScore((prev) => prev + 1);
                            }
                          }}
                          style={{
                            padding: "12px",
                            borderRadius: "8px",
                            border:
                              quizAnswers[qIndex] === oIndex
                                ? oIndex === q.correct
                                  ? "2px solid #22c55e"
                                  : "2px solid #ef4444"
                                : "2px solid #e0e0e0",
                            background:
                              quizAnswers[qIndex] === oIndex
                                ? oIndex === q.correct
                                  ? "#d4f8e8"
                                  : "#fee2e2"
                                : "white",
                            cursor: "pointer",
                            textAlign: "left",
                            fontSize: "14px",
                            transition: "all 0.3s",
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {Object.keys(quizAnswers).length === sleepQuiz.length && (
                  <div
                    style={{
                      background: "#d4f8e8",
                      padding: "20px",
                      borderRadius: "10px",
                      marginTop: "20px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        color: "#22c55e",
                        marginBottom: "10px",
                      }}
                    >
                      Quiz Complete!
                    </div>
                    <div style={{ color: "#666", fontSize: "16px" }}>
                      You scored {sleepQuizScore} out of {sleepQuiz.length}
                    </div>
                  </div>
                )}
                <button
                  onClick={() => {
                    setActiveGame(null);
                    setQuizAnswers({});
                    setSleepQuizScore(0);
                  }}
                  style={{
                    marginTop: "20px",
                    padding: "12px 30px",
                    background: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "25px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "600",
                    width: "100%",
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WellnessFeatures;
