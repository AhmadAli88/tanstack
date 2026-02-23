import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const BASE_URL = "https://dummyjson.com/auth";

// ─── Schemas ────────────────────────────────────────────────────────────────

const LoginInput = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

const GetMeInput = z.object({
  token: z.string().min(1),
});

// ─── Server Functions ────────────────────────────────────────────────────────

/**
 * POST /auth/login
 * Authenticates a user and returns user data with access/refresh tokens.
 */
export const loginFn = createServerFn({ method: "POST" }).handler(
  async (ctx: { data: { username: string; password: string } }) => {
    const { username, password } = LoginInput.parse(ctx.data);

    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message ?? "Invalid credentials");
    }

    return json as {
      id: number;
      username: string;
      email: string;
      firstName: string;
      lastName: string;
      gender: string;
      image: string;
      accessToken: string;
      refreshToken: string;
    };
  }
);

/**
 * GET /auth/me
 * Returns the authenticated user's profile using a Bearer token.
 */
export const getMeFn = createServerFn({ method: "GET" }).handler(
  async (ctx: { data: { token: string } }) => {
    const { token } = GetMeInput.parse(ctx.data);

    const res = await fetch(`${BASE_URL}/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message ?? "Unauthorized");
    }

    return json as {
      id: number;
      username: string;
      email: string;
      firstName: string;
      lastName: string;
      gender: string;
      image: string;
    };
  }
);
