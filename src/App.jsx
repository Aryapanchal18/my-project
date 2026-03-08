import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/DashBoard/EmployeeDashboard";
import AdminDashboard from "./components/DashBoard/AdminDashboard";
import { AuthContext } from "./context/AuthContext";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const { userData } = useContext(AuthContext);

  // Load user from localStorage on mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userObj = JSON.parse(loggedInUser);
      setUser(userObj.role);
      setLoggedInUserData(userObj.data || null);
    }
  }, []);
 
  // Handle login
  const handleLogin = (email, password) => {
    // Admin credentials
    if (email === "admin@me.com" && password === "123") {
      const adminUser = { role: "admin", data: null };
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
      return;
    }

    // Employee login
    if (userData) {
      const employee = userData.find(
        (e) => e.email === email && e.password === password
      );
      if (employee) {
        const employeeUser = { role: "employee", data: employee };
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem("loggedInUser", JSON.stringify(employeeUser));
        return;
      }
    }

    alert("Invalid Credentials");
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setLoggedInUserData(null);
  };

  return (
    <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user === "admin" ? (
        <AdminDashboard changeUser={handleLogout} />
      ) : user === "employee" ? (
        <EmployeeDashboard changeUser={handleLogout} data={loggedInUserData} />
      ) : null}
    </>
  );
};

export default App;