"use server";

import { cookies as getCookies, headers as getHeaders } from "next/headers";
import { redirect } from "next/navigation";
import { subjects } from "../../shared/src/auth";
import environment from "../../shared/src/environment";
import { client, setTokens } from "./auth";

import * as v from "valibot";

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
  message?: string;
  retry?: {
    username?: string;
    email?: string;
  };
  validation?: {
    username?: string[];
    email?: string[];
    password?: string[];
  };
};

const SignUpFormSchema = v.object({
  email: v.pipe(
    v.string(),
    v.nonEmpty("Please enter your email"),
    v.email("The email is badly formatted"),
    v.maxLength(200, "Your email is too long"),
  ),
  password: v.pipe(
    v.string(),
    v.nonEmpty("Please enter a valid password"),
    v.regex(/[a-z]/, "Your password must contain a lowercase letter."),
    v.regex(/[A-Z]/, "Your password must contain an uppercase letter."),
    v.regex(/[0-9]/, "Your password must contain a number."),
    v.minLength(12, "Password has too few characters"),
    v.maxLength(300, "Password is too long"),
  ),
  username: v.pipe(
    v.string(),
    v.nonEmpty("Username is required"),
    v.minLength(4, "Username has too few characters"),
    v.maxLength(200, "Username is too long"),
  ),
});

export async function signUp(_initialState: unknown, formData: FormData) {
  let body: string;
  const data = Object.fromEntries(formData);
  const valid = v.safeParse(SignUpFormSchema, {
    email: data?.email,
    password: data?.password,
    username: data?.username,
  });
  const { DOMAIN: domain } = environment();
  let response: null | Response = null;
  let state: SignUpFormState = {
    status: "error",
    message: "Could not sign up",
  };

  if (valid.success) {
    body = JSON.stringify(valid.output);
  } else {
    const validation = v.flatten(valid.issues).nested;
    return {
      ...state,
      validation,
      retry: {
        username: data?.username,
        email: data?.email,
      },
    };
  }

  try {
    response = await fetch(`https://${domain}/auth/api/auth/register`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body,
    });
    state = await response.json();
    if (!response.ok) {
      console.error(response.status, response.statusText);
      if (response.status === 409) {
        const headers = await getHeaders();
        const IP = headers.get("x-forwarded-for");
        console.error("Attempted to Sign Up existing user, from IP:", IP);
      }
      state = {
        ...state,
        status: "error",
      };
      return state;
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
  return state;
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
