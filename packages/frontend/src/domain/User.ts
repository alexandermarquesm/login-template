import type { OAuthProvider } from "@login-template/shared";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  provider: OAuthProvider;
}
