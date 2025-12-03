import React, { useState, useEffect } from "react";
import {
  parentsData,
  getParentChildren,
  getHealthStatus,
  generateRecommendations,
} from "../data.js";
import VideoConsultation from "./VideoConsultation";

const ParentDashboard = ({ onLogout, userInfo }) => {
  const [selectedParentId, setSelectedParentId] = useState("");
  const [children, setChildren] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");
  const [activeTab, setActiveTab] = useState("consultation");

  useEffect(() => {
    if (selectedParentId) {
      loadParentChildren();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedParentId]);

  const loadParentChildren = () => {
    const parentId = parseInt(selectedParentId);
    if (!parentId) {
      setChildren([]);
      return;
    }

    const childrenData = getParentChildren(parentId);
    setChildren(childrenData);
  };

  const getNextCheckupDate = (lastCheckupDate) => {
    const lastDate = new Date(lastCheckupDate);
    const nextDate = new Date(lastDate);
    nextDate.setMonth(nextDate.getMonth() + 3);

    return nextDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const printReport = (childName) => {
    window.print();
  };

  return (
    <div>
      <div className="navbar">
        <div className="nav-content">
          <h2>🏥 HealthMate - Parent Dashboard</h2>
          <button className="btn btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="container">
        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "30px",
            borderBottom: "2px solid #f0f0f0",
            paddingBottom: "10px",
          }}
        >
          <button
            onClick={() => setActiveTab("consultation")}
            style={{
              padding: "12px 30px",
              border: "none",
              borderRadius: "8px 8px 0 0",
              backgroundColor:
                activeTab === "consultation" ? "#667eea" : "transparent",
              color: activeTab === "consultation" ? "white" : "#667eea",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s",
              borderBottom:
                activeTab === "consultation" ? "none" : "2px solid transparent",
            }}
          >
            📹 Video Consultation
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            style={{
              padding: "12px 30px",
              border: "none",
              borderRadius: "8px 8px 0 0",
              backgroundColor:
                activeTab === "reports" ? "#667eea" : "transparent",
              color: activeTab === "reports" ? "white" : "#667eea",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s",
              borderBottom:
                activeTab === "reports" ? "none" : "2px solid transparent",
            }}
          >
            📊 Health Reports
          </button>
        </div>

        {/* Video Consultation Tab */}
        {activeTab === "consultation" && (
          <VideoConsultation
            childData={children[0]}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        )}

        {/* Health Reports Tab */}
        {activeTab === "reports" && (
          <>
            <div className="dashboard-header">
              <h1>Your Children's Health Reports</h1>
              <p>Detailed health metrics and personalized recommendations</p>
            </div>

            <div className="filter-section">
              <label htmlFor="parentSelect">Select Parent:</label>
              <select
                id="parentSelect"
                value={selectedParentId}
                onChange={(e) => setSelectedParentId(e.target.value)}
              >
                <option value="">-- Select a Parent --</option>
                {parentsData.map((parent) => (
                  <option key={parent.id} value={parent.id}>
                    {parent.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="children-container">
              {!selectedParentId && (
                <p
                  style={{
                    textAlign: "center",
                    color: "#666",
                    padding: "40px",
                  }}
                >
                  Please select a parent to view their children's health
                  reports.
                </p>
              )}

              {selectedParentId && children.length === 0 && (
                <p
                  style={{
                    textAlign: "center",
                    color: "#666",
                    padding: "40px",
                  }}
                >
                  No children found for this parent.
                </p>
              )}

              {children.map((child) => {
                const healthStatus = getHealthStatus(child);
                const statusClass = `status-${healthStatus}`;
                const statusText =
                  healthStatus === "critical"
                    ? "Needs Attention"
                    : healthStatus === "warning"
                    ? "Monitor"
                    : "Healthy";

                const recommendations = generateRecommendations(child);

                return (
                  <div key={child.id} className="child-report">
                    <div className="child-report-header">
                      <div className="child-avatar">{child.name.charAt(0)}</div>
                      <div className="child-basic-info">
                        <h2>{child.name}</h2>
                        <p>
                          Age: {child.age} years | Grade: {child.grade} |
                          Status:{" "}
                          <span className={`status-badge ${statusClass}`}>
                            {statusText}
                          </span>
                        </p>
                        <p style={{ color: "#999", fontSize: "0.9em" }}>
                          Last Checkup: {child.lastCheckup}
                        </p>
                      </div>
                    </div>

                    <h3 style={{ color: "#667eea", marginBottom: "15px" }}>
                      📊 Health Metrics Overview
                    </h3>
                    <div className="health-metrics-grid">
                      <div className="metric-card">
                        <h4>Blood Pressure</h4>
                        <div className="value">
                          {child.bloodPressure.systolic}/
                          {child.bloodPressure.diastolic}
                        </div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>mmHg</p>
                      </div>
                      <div className="metric-card">
                        <h4>Sleep Hours</h4>
                        <div className="value">{child.sleepHours}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>
                          hours/day
                        </p>
                      </div>
                      <div className="metric-card">
                        <h4>Water Intake</h4>
                        <div className="value">{child.waterIntake}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>
                          glasses/day
                        </p>
                      </div>
                      <div className="metric-card">
                        <h4>BMI</h4>
                        <div className="value">{child.bmi}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>
                          kg/m²
                        </p>
                      </div>
                      <div className="metric-card">
                        <h4>Heart Rate</h4>
                        <div className="value">{child.heartRate}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>bpm</p>
                      </div>
                      <div className="metric-card">
                        <h4>Weight</h4>
                        <div className="value">{child.weight}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>kg</p>
                      </div>
                      <div className="metric-card">
                        <h4>Height</h4>
                        <div className="value">{child.height}</div>
                        <p style={{ fontSize: "0.8em", color: "#999" }}>cm</p>
                      </div>
                    </div>

                    <div className="recommendations">
                      <h3>💡 Personalized Health Recommendations</h3>
                      <p
                        style={{
                          color: "#666",
                          marginBottom: "15px",
                          fontSize: "0.95em",
                        }}
                      >
                        Based on {child.name}'s current health metrics, here are
                        some recommendations to improve their overall wellness:
                      </p>
                      <ul className="recommendation-list">
                        {recommendations.map((rec, index) => (
                          <li key={index}>
                            <span
                              style={{ fontSize: "1.2em", marginRight: "10px" }}
                            >
                              {rec.icon}
                            </span>
                            <span>{rec.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {child.age <= 15 && (
                      <div
                        style={{
                          background: "#fff3cd",
                          padding: "15px",
                          borderRadius: "10px",
                          marginTop: "20px",
                          borderLeft: "4px solid #ffc107",
                        }}
                      >
                        <h4 style={{ color: "#856404", marginBottom: "10px" }}>
                          ⚠️ Special Attention for Young Students
                        </h4>
                        <p style={{ color: "#856404", fontSize: "0.95em" }}>
                          As {child.name} is {child.age} years old, it's crucial
                          to monitor their development closely. Ensure regular
                          health checkups, encourage healthy eating habits, and
                          promote physical activity. Limit screen time and
                          ensure adequate sleep for proper growth and
                          development.
                        </p>
                      </div>
                    )}

                    <div
                      style={{
                        marginTop: "20px",
                        paddingTop: "20px",
                        borderTop: "2px solid #f0f0f0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <p style={{ color: "#999", fontSize: "0.9em" }}>
                        <strong>Next Checkup Recommended:</strong>{" "}
                        {getNextCheckupDate(child.lastCheckup)}
                      </p>
                      <button
                        className="btn btn-parent"
                        onClick={() => printReport(child.name)}
                      >
                        🖨️ Print Report
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ParentDashboard;
