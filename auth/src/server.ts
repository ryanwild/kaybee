import { issuer } from "@openauthjs/openauth";
import { MemoryStorage } from "@openauthjs/openauth/storage/memory";
import { PasswordUI } from "@openauthjs/openauth/ui/password";
import { serve } from "@hono/node-server";
import { subjects } from "./subjects.ts";
import { PasswordProvider } from "@openauthjs/openauth/provider/password";
import { AUTH_PORT, AUTH_HOST } from "../../shared/src/environment.ts";
import { CodeUI } from "@openauthjs/openauth/ui/code";
import { CodeProvider } from "@openauthjs/openauth/provider/code";

// register
// http://127.0.0.1:8181/password/register?redirect_uri=http://127.0.0.1:8181/password/authorize

// login
// http://127.0.0.1:8181/password/authorize

/*
auth-1        | UnknownStateError: The browser was in an unknown state. This could be because certain cookies expired or the browser was switched in the middle of an authentication flow.
auth-1        |     at getAuthorization (file:///workspace/node_modules/@openauthjs/openauth/dist/esm/issuer.js:151:13)
auth-1        |     at async Object.subject (file:///workspace/node_modules/@openauthjs/openauth/dist/esm/issuer.js:69:33)
auth-1        | --> POST /password/register?redirect_uri=http://127.0.0.1:8181/password/login 400 3ms

*/

const storage = MemoryStorage({
  persist: "./dev-storage.json",
});

async function getUser(email: string) {
  // Get user from database
  // Return user ID
  // const user = await storage.get();
  // console.log("getUser", email, user);
  // if (user && user[0]) {
  //   console.log(">>>>>>>>>.User not found");
  //   return user[0];
  // }
  return "123";
}

const app = issuer({
  subjects,
  storage,
  async allow(input, req) {
    // Allow all clients
    console.log(">>>>>>>>>>>>", input, req.headers.get("x-forward-for"));
    return true;
  },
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
        copy: {
          code_info: "We'll send a pin code to your email",
        },
        sendCode: async (claims, code) => console.log(claims.email, code),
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
    throw new Error("Invalid provider");
  },
});

let server: ReturnType<typeof serve> = undefined as any;

const startServer = async () => {
  // await server.listen(3000, "localhost", () => {
  //   console.log("listen called")
  // })
  // http://localhost:3000/authorize
  //
  // console.log(server)

  const port = AUTH_PORT ? parseInt(AUTH_PORT) : undefined;
  const hostname = AUTH_HOST || "127.0.0.1";
  const options = { ...app, port, hostname };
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
