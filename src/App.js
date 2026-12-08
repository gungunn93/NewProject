
import { useState, useEffect } from "react";

import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import { auth } from "./FireBase/firebase";

import Login from "./pages/Login";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check authentication status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setCheckingAuth(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Logout function
  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Logout Successful");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // Show loading
  if (checkingAuth) {
    return <h2 className="loading">Loading...</h2>;
  }

  // If user is not logged in
  if (!user) {
    return <Login />;
  }

  // If user is logged in
  return (
    <div className="dashboard">

      <h1>Welcome, {user.displayName}!</h1>

      <img
        src={user.photoURL}
        alt="Profile"
        className="profile-picture"
      />

      <p>Email: {user.email}</p>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default App;
