import React from "react";
import { OAuthButtons } from "../components/OAuthButtons";

export const LoginPage: React.FC = () => {
  return (
    <div className="login-page-wrapper">
      <div className="login-card glass-panel">
        <div className="login-header">
          <div className="logo-placeholder"></div>
          <h1>Welcome Back</h1>
          <p>Log in to your account to continue</p>
        </div>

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
