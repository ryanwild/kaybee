"use server";

import { redirect } from "next/navigation";
import { headers as getHeaders, cookies as getCookies } from "next/headers";
import { subjects } from "../../shared/src/auth";
import { client, setTokens } from "./auth";
import environment from "../../shared/src/environment";
import { domain, message } from "valibot";

export type ErrorResponse = {
  message: string;
};

export async function auth() {
  const cookies = await getCookies();
  const accessToken = cookies.get("access_token");
  const refreshToken = cookies.get("refresh_token");

  if (!accessToken) {
    return false;
  }

  const verified = await client.verify(subjects, accessToken.value, {
    refresh: refreshToken?.value,
  });

  if (verified.err) {
    return false;
  }
  if (verified.tokens) {
    await setTokens(verified.tokens.access, verified.tokens.refresh);
  }

  return verified.subject;
}

export type SignUpFormState = {
  status: "error" | "success";
  message: string;
};

export async function signUp(_initialState: unknown, formData: FormData) {
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const { DOMAIN: domain } = environment();
  let response: null | Response = null;
  let nextState: SignUpFormState = {
    status: "error",
    message: "Could not Sign Up",
  };
  try {
    response = await fetch(`https://${domain}/auth/api/auth/register`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        username,
      }),
    });
    if (!response.ok) {
      console.error(response.status, response.statusText);
      if (response.status === 409) {
        const headers = await getHeaders();
        const IP = headers.get("x-forwarded-for");
        console.error("Attempted to Sign Up existing user, from IP:", IP);
      }
      const { message } = (await response.json()) || "Error signing up";
      nextState = {
        status: "error",
        message,
      };
      return nextState;
    }
    const content = await response.json();
    if (response.ok && content.status == "success") {
      console.log(content);
    }
  } catch (err) {
    console.error(err);
  }
  if (response && response.ok) {
    redirect("/login");
  }
  return nextState;
}

export async function login() {}
// export async function login() {
//   const cookies = await getCookies();
//   const accessToken = cookies.get("access_token");
//   const refreshToken = cookies.get("refresh_token");
//   const headers = await getHeaders();
//   console.log("........... host:", headers.get("host"));
//   // const host = headers.get("host");
//   const host = "kaybee.local";
//   const protocol = host?.includes("localhost") ? "http" : "https";
//
//   if (accessToken) {
//     const verified = await client.verify(subjects, accessToken.value, {
//       refresh: refreshToken?.value,
//     });
//     if (!verified.err && verified.tokens) {
//       await setTokens(verified.tokens.access, verified.tokens.refresh);
//       redirect("/");
//     }
//   }
//
//   const { url } = await client.authorize(
//     `${protocol}://${host}/api/callback`,
//     "code",
//   );
//   console.log(">>>>>>>>> url:", url);
//   redirect(url);
// }

export async function logout() {
  const cookies = await getCookies();
  cookies.delete("access_token");
  cookies.delete("refresh_token");

  redirect("/");
}
