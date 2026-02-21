import type { OAuthProvider } from "@login-template/shared";
import type { User } from "../domain/User";

export interface AuthApi {
  getOAuthUrl(provider: OAuthProvider): string;
  // No need to implement login here, as it's a redirect flow handled by the browser
  // We just need a way to parse the token/user from the URL callback

  parseCallbackUrl(urlSearch: string): { user: User; token: string } | null;
  logout(): void;
  getStoredUser(): User | null;
  getStoredToken(): string | null;
}
