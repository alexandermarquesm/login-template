import React from "react";
import { OAuthButtons } from "../components/OAuthButtons";

export const LoginPage: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  const error = params.get("error");

  return (
    <div className="login-page-wrapper">
      <div className="login-card glass-panel">
        <div className="login-header">
          <div className="logo-placeholder"></div>
          <h1>Welcome Back</h1>
          <p>Log in to your account to continue</p>
        </div>

        {error && (
          <div className="login-error" style={{ color: "#ef4444", background: "rgba(239, 68, 68, 0.1)", padding: "10px", borderRadius: "8px", margin: "10px 20px", textAlign: "center", fontSize: "0.9rem" }}>
            {error}
          </div>
        )}

        <div className="login-body">
          <OAuthButtons />
        </div>

        <div className="login-footer">
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>
    </div>
  );
};
