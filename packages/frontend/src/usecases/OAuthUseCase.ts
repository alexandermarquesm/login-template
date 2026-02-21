import type { OAuthProvider } from "@login-template/shared";
import type { AuthApi } from "../infrastructure/AuthApi";
import type { User } from "../domain/User";

export class OAuthUseCase {
  constructor(private authApi: AuthApi) {}

  public loginWithProvider(provider: OAuthProvider): void {
    const url = this.authApi.getOAuthUrl(provider);
    window.location.href = url; // Standard redirect
  }

  public handleCallback(
    urlSearch: string,
  ): { user: User; token: string } | null {
    return this.authApi.parseCallbackUrl(urlSearch);
  }

  public logout(): void {
    this.authApi.logout();
  }

  public getCurrentUser(): User | null {
    return this.authApi.getStoredUser();
  }

  public isAuthenticated(): boolean {
    return !!this.authApi.getStoredToken();
  }
}
