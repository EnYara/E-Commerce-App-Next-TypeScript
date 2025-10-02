"use server";

import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type User = {
  id: string;
  name: string;
  email: string;
};
export type AuthResponse =
  | { success: true; user: User; token: string }
  | { error: string };

export async function loginAction(formData: FormData): Promise<AuthResponse> {
  const email = formData.get("email");
  const password = formData.get("password");

  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) return { error: "Invalid credentials" };

    const data = await res.json();
    return { success: true, user: data.user, token: data.token };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong" };
  }
}

export async function registerAction(formData: FormData): Promise<AuthResponse> {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  const parsed = registerSchema.safeParse({ name, email, password });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) return { error: "Registration failed" };

    const data = await res.json();
    return { success: true, user: data.user, token: data.token };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong" };
  }
}
