import React from "react";

function AuthLayout({ children }) {
  return (
    <div className="auth-container " >
      <div className="auth-box">
        <h2 className="logo">WhatsApp</h2>
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;