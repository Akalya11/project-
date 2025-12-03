import React, { useState, useEffect, useCallback } from "react";
import Papa from "papaparse";
import { getHealthStatus } from "../data.js";
import WellnessFeatures from "./WellnessFeatures";

const StudentDashboard = ({ onLogout, userInfo }) => {
  const [allStudents, setAllStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [displayedCount, setDisplayedCount] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeView, setActiveView] = useState("wellness");

  const loadMoreIncrement = 20;
  const DATASET_URL = "/student_health_dataset.csv";

  const generateAdditionalStudents = (existingStudents) => {
    const firstNames = [
      "Emily",
      "Jacob",
      "Madison",
      "Michael",
      "Abigail",
      "Joshua",
      "Ashley",
      "Christopher",
      "Samantha",
      "Matthew",
      "Sarah",
      "Andrew",
      "Jessica",
      "Daniel",
      "Elizabeth",
      "Joseph",
      "Taylor",
      "Ryan",
      "Hannah",
      "Nicholas",
      "Alexis",
      "Tyler",
      "Rachel",
      "Brandon",
      "Lauren",
      "Zachary",
      "Victoria",
      "Justin",
      "Kayla",
      "William",
      "Brianna",
      "David",
      "Natalie",
      "Alexander",
      "Jessica",
      "Jonathan",
      "Stephanie",
      "Kevin",
      "Megan",
      "Austin",
      "Jennifer",
      "Evan",
      "Nicole",
      "Christian",
      "Amber",
      "Gabriel",
      "Courtney",
      "Jose",
      "Danielle",
      "Anthony",
      "Heather",
      "Thomas",
      "Kimberly",
      "Kyle",
      "Michelle",
      "Nathan",
      "Amanda",
      "Dylan",
      "Melissa",
      "Jordan",
      "Rebecca",
      "Robert",
      "Laura",
      "Aaron",
      "Tiffany",
      "Brian",
      "Christina",
      "Cameron",
      "Maria",
      "Sean",
      "Brittany",
      "Richard",
      "Katherine",
      "Eric",
      "Angela",
      "Timothy",
      "Amy",
      "Caleb",
      "Shannon",
      "Mark",
      "Jasmine",
      "Adam",
      "Erica",
      "Patrick",
      "Destiny",
      "Charles",
      "Lindsey",
      "Jason",
      "Morgan",
      "Nathaniel",
      "Kelsey",
      "Steven",
      "Allison",
      "Cody",
      "Kristin",
      "Ian",
    ];

    const lastNames = [
      "Williams",
      "Jones",
      "Taylor",
      "Moore",
      "Jackson",
      "Martin",
      "Thompson",
      "Garcia",
      "Martinez",
      "Robinson",
      "Clark",
      "Rodriguez",
      "Lewis",
      "Walker",
      "Hall",
      "Allen",
      "Young",
      "Hernandez",
      "King",
      "Wright",
      "Lopez",
      "Hill",
      "Scott",
      "Green",
      "Adams",
      "Baker",
      "Gonzalez",
      "Nelson",
      "Carter",
      "Mitchell",
      "Perez",
      "Roberts",
      "Turner",
      "Phillips",
      "Campbell",
      "Parker",
      "Evans",
      "Edwards",
      "Collins",
      "Stewart",
      "Sanchez",
      "Morris",
      "Rogers",
      "Reed",
      "Cook",
      "Morgan",
      "Bell",
      "Murphy",
      "Bailey",
      "Rivera",
      "Cooper",
      "Richardson",
      "Cox",
      "Howard",
      "Ward",
      "Torres",
      "Peterson",
      "Gray",
      "Ramirez",
      "James",
      "Watson",
      "Brooks",
      "Kelly",
      "Sanders",
    ];

    const additionalStudents = [];
    const startId = existingStudents.length + 1;

    for (let i = 0; i < 200; i++) {
      const age = Math.floor(Math.random() * 9) + 7;
      const grade = age - 5;
      const weight = 20 + (age - 7) * 5 + Math.floor(Math.random() * 13) - 5;
      const height = 120 + (age - 7) * 6 + Math.floor(Math.random() * 15) - 5;
      const bmi = parseFloat((weight / Math.pow(height / 100, 2)).toFixed(1));

      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

      const systolic = 95 + age + Math.floor(Math.random() * 15) - 5;
      const diastolic =
        60 + Math.floor(age / 2) + Math.floor(Math.random() * 11) - 3;

      const sleepHours = parseFloat(
        (age <= 10 ? 8 + Math.random() * 3 : 6.5 + Math.random() * 3).toFixed(1)
      );
      const waterIntake = Math.floor(Math.random() * 7) + 3;
      const heartRate = 90 - (age - 7) * 2 + Math.floor(Math.random() * 16) - 8;

      const daysAgo = Math.floor(Math.random() * 90) + 1;
      const lastCheckupDate = new Date();
      lastCheckupDate.setDate(lastCheckupDate.getDate() - daysAgo);
      const lastCheckup = lastCheckupDate.toISOString().split("T")[0];

      additionalStudents.push({
        id: startId + i,
        name: `${firstName} ${lastName}`,
        age: age,
        grade: grade,
        parentId: Math.floor(Math.random() * 20) + 1,
        bloodPressure: {
          systolic: systolic,
          diastolic: diastolic,
        },
        sleepHours: sleepHours,
        waterIntake: waterIntake,
        bmi: bmi,
        heartRate: heartRate,
        weight: weight,
        height: height,
        lastCheckup: lastCheckup,
      });
    }

    return [...existingStudents, ...additionalStudents];
  };

  const loadStudentDataFromCSV = useCallback(() => {
    fetch(DATASET_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("CSV file not found");
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            const students = results.data.map((row) => ({
              id: row.id,
              name: row.name,
              age: row.age,
              grade: row.grade,
              parentId: row.parent_id,
              bloodPressure: {
                systolic: row.systolic_bp,
                diastolic: row.diastolic_bp,
              },
              sleepHours: row.sleep_hours,
              waterIntake: row.water_intake_glasses,
              bmi: row.bmi,
              heartRate: row.heart_rate_bpm,
              weight: row.weight_kg,
              height: row.height_cm,
              lastCheckup: row.last_checkup,
            }));

            console.log(
              `Loaded ${students.length} students from CSV. Generating 200 more...`
            );
            const allData = generateAdditionalStudents(students);
            console.log("Total students (CSV + Generated): " + allData.length);
            setAllStudents(allData);
          },
          error: (error) => {
            console.error("Error parsing CSV:", error);
          },
        });
      })
      .catch((error) => {
        console.error("Error loading CSV:", error);
      });
  }, [DATASET_URL]);

  const filterStudents = useCallback(() => {
    const filtered = allStudents.filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStudents(filtered);
    setDisplayedCount(20);
  }, [allStudents, searchTerm]);

  useEffect(() => {
    loadStudentDataFromCSV();
  }, [loadStudentDataFromCSV]);

  useEffect(() => {
    filterStudents();
  }, [filterStudents]);

  const loadMoreStudents = () => {
    setDisplayedCount((prev) => prev + loadMoreIncrement);
  };

  const showStudentDetails = (studentId) => {
    const student = allStudents.find((s) => s.id === studentId);
    setSelectedStudent(student);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStudent(null);
  };

  const studentsToShow = filteredStudents.slice(0, displayedCount);

  return (
    <div>
      <div className="navbar">
        <div className="nav-content">
          <h2>🏥 HealthMate - Student Dashboard</h2>
          <button className="btn btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div
        className="container"
        style={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #e8f4f8 100%)",
          minHeight: "calc(100vh - 80px)",
          paddingTop: "30px",
          paddingBottom: "30px",
        }}
      >
        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "30px",
            borderBottom: "3px solid #e0e7ff",
            paddingBottom: "0",
            backgroundColor: "white",
            borderRadius: "12px 12px 0 0",
            padding: "10px 20px 0 20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <button
            onClick={() => setActiveView("wellness")}
            style={{
              padding: "15px 35px",
              border: "none",
              borderRadius: "12px 12px 0 0",
              background:
                activeView === "wellness"
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : "transparent",
              color: activeView === "wellness" ? "white" : "#667eea",
              fontSize: "17px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow:
                activeView === "wellness"
                  ? "0 4px 15px rgba(102, 126, 234, 0.4)"
                  : "none",
              transform:
                activeView === "wellness" ? "translateY(-2px)" : "none",
              borderBottom:
                activeView === "wellness"
                  ? "3px solid #667eea"
                  : "3px solid transparent",
            }}
            onMouseEnter={(e) => {
              if (activeView !== "wellness") {
                e.target.style.backgroundColor = "#f0f4ff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeView !== "wellness") {
                e.target.style.backgroundColor = "transparent";
              }
            }}
          >
            🌟 My Wellness Dashboard
          </button>
          <button
            onClick={() => setActiveView("records")}
            style={{
              padding: "15px 35px",
              border: "none",
              borderRadius: "12px 12px 0 0",
              background:
                activeView === "records"
                  ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                  : "transparent",
              color: activeView === "records" ? "white" : "#f5576c",
              fontSize: "17px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow:
                activeView === "records"
                  ? "0 4px 15px rgba(245, 87, 108, 0.4)"
                  : "none",
              transform: activeView === "records" ? "translateY(-2px)" : "none",
              borderBottom:
                activeView === "records"
                  ? "3px solid #f5576c"
                  : "3px solid transparent",
            }}
            onMouseEnter={(e) => {
              if (activeView !== "records") {
                e.target.style.backgroundColor = "#fff5f7";
              }
            }}
            onMouseLeave={(e) => {
              if (activeView !== "records") {
                e.target.style.backgroundColor = "transparent";
              }
            }}
          >
            📊 All Students Records
          </button>
        </div>

        {/* Wellness Dashboard View */}
        {activeView === "wellness" && (
          <WellnessFeatures studentData={selectedStudent || allStudents[0]} />
        )}

        {/* Student Records View */}
        {activeView === "records" && (
          <>
            <div className="dashboard-header">
              <h1>Student Health Records</h1>
              <p>View all students and their key health metrics</p>
              <div style={{ marginTop: "15px" }}>
                <a
                  href={DATASET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    display: "inline-block",
                    padding: "10px 20px",
                    background: "#667eea",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "5px",
                    fontSize: "14px",
                    marginRight: "10px",
                  }}
                >
                  📊 Open Dataset in Excel
                </a>
                <a
                  href={DATASET_URL}
                  download
                  className="btn"
                  style={{
                    display: "inline-block",
                    padding: "10px 20px",
                    background: "#764ba2",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "5px",
                    fontSize: "14px",
                  }}
                >
                  📥 Download Dataset (CSV)
                </a>
              </div>
            </div>

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search by student name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="students-grid">
              {studentsToShow.length === 0 ? (
                <p
                  style={{
                    textAlign: "center",
                    color: "#666",
                    padding: "40px",
                  }}
                >
                  No students found.
                </p>
              ) : (
                <>
                  {studentsToShow.map((student) => {
                    const healthStatus = getHealthStatus(student);
                    const statusClass = `status-${healthStatus}`;
                    const statusText =
                      healthStatus === "critical"
                        ? "Needs Attention"
                        : healthStatus === "warning"
                        ? "Monitor"
                        : "Healthy";

                    return (
                      <div
                        key={student.id}
                        className="student-card"
                        onClick={() => showStudentDetails(student.id)}
                      >
                        <div className="student-header">
                          <div className="student-avatar">
                            {student.name.charAt(0)}
                          </div>
                          <div className="student-info">
                            <h3>{student.name}</h3>
                            <p>
                              Age: {student.age} | Grade: {student.grade}
                            </p>
                          </div>
                        </div>
                        <div className="metrics">
                          <div className="metric-row">
                            <span className="metric-label">
                              <span style={{ marginRight: "6px" }}>❤️</span>
                              Heart Rate:
                            </span>
                            <span className="metric-value">
                              {student.heartRate} bpm
                            </span>
                          </div>
                          <div className="metric-row">
                            <span className="metric-label">
                              <span style={{ marginRight: "6px" }}>🫁</span>
                              Respiratory Rate:
                            </span>
                            <span className="metric-value">
                              {Math.floor(student.heartRate / 4.5)} breaths/min
                            </span>
                          </div>
                          <div className="metric-row">
                            <span className="metric-label">
                              <span style={{ marginRight: "6px" }}>😊</span>
                              Emotion/Mood:
                            </span>
                            <span className="metric-value">
                              {student.bmi < 18.5
                                ? "Concerned"
                                : student.sleepHours < 7
                                ? "Tired"
                                : student.waterIntake < 6
                                ? "Neutral"
                                : "Happy"}
                            </span>
                          </div>
                          <div className="metric-row">
                            <span className="metric-label">
                              <span style={{ marginRight: "6px" }}>🚶</span>
                              Step Count:
                            </span>
                            <span className="metric-value">
                              {Math.floor(Math.random() * 5000) + 5000} steps
                            </span>
                          </div>
                        </div>
                        <span className={`status-badge ${statusClass}`}>
                          {statusText}
                        </span>
                      </div>
                    );
                  })}

                  {displayedCount < filteredStudents.length && (
                    <div
                      style={{
                        textAlign: "center",
                        margin: "30px 0",
                        gridColumn: "1 / -1",
                      }}
                    >
                      <button
                        className="btn btn-student"
                        style={{ padding: "15px 40px", fontSize: "16px" }}
                        onClick={loadMoreStudents}
                      >
                        Load More ({filteredStudents.length - displayedCount}{" "}
                        remaining)
                      </button>
                    </div>
                  )}

                  {displayedCount >= filteredStudents.length &&
                    filteredStudents.length > 20 && (
                      <div
                        style={{
                          textAlign: "center",
                          margin: "20px 0",
                          color: "#667eea",
                          fontWeight: "bold",
                          gridColumn: "1 / -1",
                        }}
                      >
                        All {filteredStudents.length} students displayed
                      </div>
                    )}
                </>
              )}
            </div>
          </>
        )}
      </div>

      {showModal && selectedStudent && (
        <div
          className="modal"
          style={{ display: "block" }}
          onClick={closeModal}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <div className="modal-header">
              <div className="student-avatar">
                {selectedStudent.name.charAt(0)}
              </div>
              <div style={{ flex: 1, marginLeft: "20px" }}>
                <h2>{selectedStudent.name}</h2>
                <p>
                  Age: {selectedStudent.age} years | Grade:{" "}
                  {selectedStudent.grade}
                </p>
                <span
                  className={`status-badge status-${getHealthStatus(
                    selectedStudent
                  )}`}
                >
                  {getHealthStatus(selectedStudent) === "critical"
                    ? "Needs Attention"
                    : getHealthStatus(selectedStudent) === "warning"
                    ? "Monitor"
                    : "Healthy"}
                </span>
              </div>
            </div>
            <div className="modal-body">
              <h3 style={{ marginBottom: "15px", color: "#667eea" }}>
                📊 Health Metrics
              </h3>
              <div className="metrics">
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>❤️</span>
                    Heart Rate:
                  </span>
                  <span className="metric-value">
                    {selectedStudent.heartRate} bpm
                  </span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>🫁</span>
                    Respiratory Rate:
                  </span>
                  <span className="metric-value">
                    {Math.floor(selectedStudent.heartRate / 4.5)} breaths/min
                  </span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>💆</span>
                    Stress Level:
                  </span>
                  <span className="metric-value">
                    {selectedStudent.heartRate > 85
                      ? "High"
                      : selectedStudent.heartRate > 75
                      ? "Medium"
                      : "Low"}
                  </span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>😊</span>
                    Emotion/Mood:
                  </span>
                  <span className="metric-value">
                    {selectedStudent.bmi < 18.5
                      ? "Concerned"
                      : selectedStudent.sleepHours < 7
                      ? "Tired"
                      : selectedStudent.waterIntake < 6
                      ? "Neutral"
                      : "Happy"}
                  </span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>👁️</span>
                    Eye Fatigue:
                  </span>
                  <span className="metric-value">
                    {selectedStudent.sleepHours < 7 ? "Moderate" : "Low"}
                  </span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">
                    <span style={{ marginRight: "8px" }}>🚶</span>
                    Step Count:
                  </span>
                  <span className="metric-value">
                    {Math.floor(Math.random() * 5000) + 5000} steps
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
