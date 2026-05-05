import { serve } from "@hono/node-server";
import { issuer } from "@openauthjs/openauth";
import { CodeProvider } from "@openauthjs/openauth/provider/code";
import { PasswordProvider } from "@openauthjs/openauth/provider/password";
import { MemoryStorage } from "@openauthjs/openauth/storage/memory";
import { CodeUI } from "@openauthjs/openauth/ui/code";
import { PasswordUI } from "@openauthjs/openauth/ui/password";
import { subjects } from "../../shared/src/auth.ts";

async function getUser(email: string) {
  console.log(email);
  // Get user from database and return user ID
  return "123";
}

const app = issuer({
  allow: async (input, req) => {
    // Allow all clients
    return true;
  },
  subjects,
  storage: MemoryStorage(),
  providers: {
    password: PasswordProvider(
      PasswordUI({
        sendCode: async (email, code) => {
          console.log(email, code);
        },
        validatePassword: (password) => {
          return password.length < 3
            ? "Password must be at least 3 characters"
            : undefined;
        },
      }),
    ),
    code: CodeProvider(
      CodeUI({
        sendCode: async (email, code) => {
          console.log(email, code);
        },
      }),
    ),
  },
  success: async (ctx, value) => {
    console.log("success reached!!!!");
    if (value.provider === "password") {
      return ctx.subject("user", {
        id: await getUser(value.email),
      });
    }
    if (value.provider === "code") {
      return ctx.subject("user", {
        id: await getUser(value.claims.email),
      });
    }
    throw new Error("Invalid provider");
  },
});

let server: ReturnType<typeof serve> = undefined as any;

const startServer = async () => {
  const options = { ...app, port: 80, hostname: "0.0.0.0" };
  options.get("/health", (ctx) => {
    ctx.status(200);
    return ctx.json({
      message: "ok",
    });
  });
  server = serve(options);
  console.log(options.routes);
};

const shutdownServer = async () => {
  if (server) {
    server.close();
    console.log("Server shut down");
  }
};

export default server;
export { startServer, shutdownServer };
