import React, { useEffect, useState } from "react";
import { LoginPage } from "./presentation/pages/LoginPage";
import { OAuthCallbackPage } from "./presentation/pages/OAuthCallbackPage";
import { OAuthUseCase } from "./usecases/OAuthUseCase";
import { BrowserAuthApi } from "./infrastructure/BrowserAuthApi";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const authApi = new BrowserAuthApi(API_URL);
const oauthUseCase = new OAuthUseCase(authApi);

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simple router listener
    const onLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", onLocationChange);
    setIsAuthenticated(oauthUseCase.isAuthenticated());

    return () => window.removeEventListener("popstate", onLocationChange);
  }, []);

  // Simple Router Logic
  if (currentPath === "/auth/callback") {
    return (
      <div className="app-container">
        <OAuthCallbackPage />
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    const user = oauthUseCase.getCurrentUser();
    return (
      <div className="app-container">
        <div className="dashboard-card glass-panel">
          <h2>Dashboard</h2>
          {user && (
            <div className="user-profile">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="avatar" />
              ) : (
                <div
                  className="avatar"
                  style={{
                    background: "#3b82f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <h3>{user.name}</h3>
                <p style={{ color: "var(--text-muted)" }}>{user.email}</p>
                <p
                  style={{
                    fontSize: "0.8rem",
                    marginTop: "0.5rem",
                    opacity: 0.7,
                  }}
                >
                  Logged in via {user.provider}
                </p>
              </div>
            </div>
          )}
          <button
            className="logout-btn"
            onClick={() => {
              oauthUseCase.logout();
              window.location.reload();
            }}
          >
            Logout
          </button>
        </div>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>
      </div>
    );
  }

  // Default to Login
  return <LoginPage />;
}

export default App;
