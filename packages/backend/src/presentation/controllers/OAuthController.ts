import type { OAuthLoginUseCase } from "../../usecases/OAuthLoginUseCase";
import type { OAuthProviderService } from "../../domain/services/OAuthProviderService";
import type { OAuthProvider } from "@login-template/shared";

export class OAuthController {
  constructor(
    private readonly loginUseCase: OAuthLoginUseCase,
    private readonly providerServices: Map<OAuthProvider, OAuthProviderService>,
    private readonly frontendUrl: string,
  ) {}

  public getAuthUrl(providerName: OAuthProvider, state: string): string | null {
    const service = this.providerServices.get(providerName);
    if (!service) return null;
    return service.getAuthUrl(state);
  }

  public async handleCallback(
    providerName: OAuthProvider,
    code: string,
  ): Promise<{ redirectUrl: string } | null> {
    try {
      const authResult = await this.loginUseCase.execute(providerName, code);
      // In a real app, you might want to set this as an HttpOnly cookie.
      // For this template, we return it in the query string or fragment to the frontend.
      const redirectUrl = new URL(`${this.frontendUrl}/auth/callback`);
      redirectUrl.searchParams.set("token", authResult.token);
      redirectUrl.searchParams.set("user", JSON.stringify(authResult.user));
      return { redirectUrl: redirectUrl.toString() };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "OAuthLoginFailed";
      console.warn(`[OAuth Warning] Hanled failed login attempt for ${providerName}: ${errorMessage}`);
      
      const errorUrl = new URL(`${this.frontendUrl}/login`);
      errorUrl.searchParams.set("error", errorMessage);
      return { redirectUrl: errorUrl.toString() };
    }
  }
}
