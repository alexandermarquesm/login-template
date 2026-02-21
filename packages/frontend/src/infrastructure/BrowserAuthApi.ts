import type { AuthApi } from "./AuthApi";
import type { OAuthProvider } from "@login-template/shared";
import type { User } from "../domain/User";

const STORAGE_KEY_TOKEN = "auth_token";
const STORAGE_KEY_USER = "auth_user";

export class BrowserAuthApi implements AuthApi {
  constructor(private readonly backendUrl: string) {}

  getOAuthUrl(provider: OAuthProvider): string {
    // We hit our backend, which in turn redirects to Google/Github
    return `${this.backendUrl}/api/auth/${provider}`;
  }

  parseCallbackUrl(urlSearch: string): { user: User; token: string } | null {
    const params = new URLSearchParams(urlSearch);
    const token = params.get("token");
    const userStr = params.get("user");

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as User;
        // Save to LocalStorage immediately
        localStorage.setItem(STORAGE_KEY_TOKEN, token);
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
        return { user, token };
      } catch (e) {
        console.error("Failed to parse user from query string", e);
        return null;
      }
    }

    return null;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
  }

  getStoredUser(): User | null {
    const userStr = localStorage.getItem(STORAGE_KEY_USER);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  }

  getStoredToken(): string | null {
    return localStorage.getItem(STORAGE_KEY_TOKEN);
  }
}
