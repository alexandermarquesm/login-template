import React, { useEffect, useState } from "react";
import { OAuthUseCase } from "../../usecases/OAuthUseCase";
import { BrowserAuthApi } from "../../infrastructure/BrowserAuthApi";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const authApi = new BrowserAuthApi(API_URL);
const oauthUseCase = new OAuthUseCase(authApi);

export const OAuthCallbackPage: React.FC = () => {
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );

  const processed = React.useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    // Check if there's an error in URL from backend
    const params = new URLSearchParams(window.location.search);
    if (params.get("error")) {
      setStatus("error");
      // Redirect back to login after delay
      setTimeout(() => (window.location.href = "/"), 3000);
      return;
    }

    const result = oauthUseCase.handleCallback(window.location.search);
    if (result) {
      setStatus("success");
      // Clean up the URL and redirect to dashboard
      window.history.replaceState({}, document.title, "/");
      setTimeout(() => window.location.reload(), 1000); // Reload to simulate going to protected route
    } else {
      setStatus("error");
      setTimeout(() => (window.location.href = "/"), 3000);
    }
  }, []);

  return (
    <div className="callback-page-wrapper glass-panel">
      {status === "loading" && (
        <div className="callback-content">
          <div className="spinner"></div>
          <h2>Completing Authentication...</h2>
          <p>Please wait while we verify your credentials.</p>
        </div>
      )}
      {status === "success" && (
        <div className="callback-content success">
          <div className="success-icon">✓</div>
          <h2>Login Successful!</h2>
          <p>Redirecting you to your dashboard...</p>
        </div>
      )}
      {status === "error" && (
        <div className="callback-content error">
          <div className="error-icon">✕</div>
          <h2>Authentication Failed</h2>
          <p>We couldn't log you in. Redirecting back to login...</p>
        </div>
      )}
    </div>
  );
};
