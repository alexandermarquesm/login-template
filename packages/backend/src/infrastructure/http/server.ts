import { serve } from "bun";
import { log, LOG_PREFIX } from "@login-template/shared";
import { GetWelcomeMessageUseCase } from "../../core/use-cases/GetWelcomeMessage";

const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || "development";

log(`Starting backend server in ${ENV} mode on port ${PORT}`);

const getWelcomeMessageUseCase = new GetWelcomeMessageUseCase();

serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      const message = getWelcomeMessageUseCase.execute();
      return new Response(
        JSON.stringify({
          message: message.content,
          env: ENV,
          logPrefix: LOG_PREFIX,
        }),
        {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        },
      );
    }

    return new Response("Not Found", { status: 404 });
  },
});
