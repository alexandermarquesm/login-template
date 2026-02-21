import { PrismaUserRepository } from "./infrastructure/database/PrismaUserRepository";
import { PrismaClient } from "@prisma/client";
import { BunJwtService } from "./infrastructure/security/BunJwtService";
import { GoogleOAuthProvider } from "./infrastructure/oauth/GoogleOAuthProvider";
import { GithubOAuthProvider } from "./infrastructure/oauth/GithubOAuthProvider";
import { OAuthLoginUseCase } from "./usecases/OAuthLoginUseCase";
import { OAuthController } from "./presentation/controllers/OAuthController";
import type { OAuthProviderService } from "./domain/services/OAuthProviderService";
import type { OAuthProvider } from "@login-template/shared";

// 1. Config Environment
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// 2. Initialize Infrastructure
const prisma = new PrismaClient();
const userRepository = new PrismaUserRepository(prisma);
const jwtService = new BunJwtService(JWT_SECRET, JWT_EXPIRES_IN);

const providerServices = new Map<OAuthProvider, OAuthProviderService>();

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providerServices.set(
    "google",
    new GoogleOAuthProvider(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_CALLBACK_URL ||
        `http://localhost:${PORT}/api/auth/google/callback`,
    ),
  );
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providerServices.set(
    "github",
    new GithubOAuthProvider(
      process.env.GITHUB_CLIENT_ID,
      process.env.GITHUB_CLIENT_SECRET,
      process.env.GITHUB_CALLBACK_URL ||
        `http://localhost:${PORT}/api/auth/github/callback`,
    ),
  );
}

// 3. Initialize Use Cases & Controllers
const loginUseCase = new OAuthLoginUseCase(
  userRepository,
  providerServices,
  jwtService,
);
const oauthController = new OAuthController(
  loginUseCase,
  providerServices,
  FRONTEND_URL,
);

// 4. Start Server
Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    // CORS preflight
    if (req.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": FRONTEND_URL,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }

    const defaultHeaders = {
      "Access-Control-Allow-Origin": FRONTEND_URL,
    };

    // Route: GET /api/auth/:provider
    const authStartMatch = url.pathname.match(/^\/api\/auth\/(google|github)$/);
    if (authStartMatch && req.method === "GET") {
      const provider = authStartMatch[1] as OAuthProvider;
      // In production, generate a secure random state and store it in a cookie/session
      const state = "random_state_example";

      const authUrl = oauthController.getAuthUrl(provider, state);
      if (authUrl) {
        return Response.redirect(authUrl, 302);
      } else {
        return new Response(
          `Provider ${provider} is not configured on the backend.`,
          { status: 400, headers: defaultHeaders },
        );
      }
    }

    // Route: GET /api/auth/:provider/callback
    const authCallbackMatch = url.pathname.match(
      /^\/api\/auth\/(google|github)\/callback$/,
    );
    if (authCallbackMatch && req.method === "GET") {
      const provider = authCallbackMatch[1] as OAuthProvider;
      const code = url.searchParams.get("code");

      if (!code) {
        return new Response("Missing code parameter", {
          status: 400,
          headers: defaultHeaders,
        });
      }

      const result = await oauthController.handleCallback(provider, code);
      if (result) {
        return Response.redirect(result.redirectUrl, 302);
      }
      return new Response("Callback failed", {
        status: 500,
        headers: defaultHeaders,
      });
    }

    return new Response("Not Found", { status: 404, headers: defaultHeaders });
  },
});

console.log(`Backend server listening on port ${PORT}`);
