import "server-only";
import { apiAs } from "./api";
import { saveToken } from "./session";

type Token = { accessToken: string; expiresIn: number };

export async function signUp(displayName: string, email: string, password: string) {
  await apiAs(null, "/api/v1/auth/signup", {
    method: "POST",
    body: JSON.stringify({ displayName, email, password }),
  });
}

// swaps email and password for a token and keeps it in the login cookie
// only call it from a server action, that's where cookies can be set
export async function logIn(email: string, password: string) {
  const { accessToken, expiresIn } = await apiAs<Token>(null, "/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  await saveToken(accessToken, expiresIn);
  return accessToken;
}
