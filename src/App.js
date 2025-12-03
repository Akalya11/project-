import React, { useState, useEffect } from "react";
import "./styles.css";
import LoginPage from "./components/LoginPage";
import StudentDashboard from "./components/StudentDashboard";
import ParentDashboard from "./components/ParentDashboard";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    if (currentPage === "login") {
      document.body.classList.add("login-page");
    } else {
      document.body.classList.remove("login-page");
    }
  }, [currentPage]);

  const handleLogin = (userType, username, childName = null) => {
    setUserInfo({ userType, username, childName });
    if (userType === "student") {
      setCurrentPage("student");
    } else if (userType === "parent") {
      setCurrentPage("parent");
    }
  };

  const handleLogout = () => {
    setCurrentPage("login");
    setUserInfo(null);
  };

  return (
    <div className="App">
      {currentPage === "login" && <LoginPage onLogin={handleLogin} />}
      {currentPage === "student" && (
        <StudentDashboard onLogout={handleLogout} userInfo={userInfo} />
      )}
      {currentPage === "parent" && (
        <ParentDashboard onLogout={handleLogout} userInfo={userInfo} />
      )}
    </div>
  );
}

export default App;
