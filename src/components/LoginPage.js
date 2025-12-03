import React, { useState } from "react";

const LoginPage = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState("student");
  const [studentUsername, setStudentUsername] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [parentUsername, setParentUsername] = useState("");
  const [parentPassword, setParentPassword] = useState("");

  const handleStudentLogin = (e) => {
    e.preventDefault();
    if (studentUsername && studentPassword) {
      onLogin("student", studentUsername);
    }
  };

  const handleParentLogin = (e) => {
    e.preventDefault();
    if (parentUsername && parentPassword) {
      onLogin("parent", parentUsername, "Child");
    }
  };

  return (
    <div className="container">
      <div className="login-container">
        <div className="header">
          <h1>🏥 HealthMate</h1>
          <p>Student Health Monitoring Dashboard</p>
        </div>

        <div id="loginForm" className="login-form-container">
          <div className="form-tabs">
            <button
              className={`tab-btn ${activeTab === "student" ? "active" : ""}`}
              onClick={() => setActiveTab("student")}
            >
              👨‍🎓 Student
            </button>
            <button
              className={`tab-btn ${activeTab === "parent" ? "active" : ""}`}
              onClick={() => setActiveTab("parent")}
            >
              👨‍👩‍👧‍👦 Parent
            </button>
          </div>

          {activeTab === "student" && (
            <div className="tab-content active">
              <h2>Student Login</h2>
              <form onSubmit={handleStudentLogin}>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    placeholder="Enter any username"
                    value={studentUsername}
                    onChange={(e) => setStudentUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="Enter any password"
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-student">
                  Login as Student
                </button>
              </form>
              <p style={{ marginTop: "15px", fontSize: "13px", color: "#666" }}>
                No restrictions - Enter any username and password
              </p>
            </div>
          )}

          {activeTab === "parent" && (
            <div className="tab-content active">
              <h2>Parent Login</h2>
              <form onSubmit={handleParentLogin}>
                <div className="form-group">
                  <label>Parent ID</label>
                  <input
                    type="text"
                    placeholder="Enter any parent username"
                    value={parentUsername}
                    onChange={(e) => setParentUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="Enter any password"
                    value={parentPassword}
                    onChange={(e) => setParentPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-parent">
                  Login as Parent
                </button>
              </form>
              <p style={{ marginTop: "15px", fontSize: "13px", color: "#666" }}>
                No restrictions - Enter any username and password
              </p>
            </div>
          )}
        </div>

        <div className="footer">
          <p>© 2025 HealthMate. Monitoring student wellness.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
