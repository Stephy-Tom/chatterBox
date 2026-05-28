import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Chat from "./components/Chat";
import Slidebar from "./components/Slidebar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import "./App.css";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="app ">
      <Router>
        <Routes>
          {/* Auth Pages */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Chat Page */}
          <Route
            path="/chat" 
            element={
              <div className="chat-page">
                <Slidebar onSelectUser={setSelectedUser} />
                <Chat user={selectedUser} />
             </div>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;