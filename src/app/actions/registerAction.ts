"use server";

import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rePassword: z.string().min(6, "Confirm password must be at least 6 characters"),
  phone: z.string().min(10, "Phone number must be valid"),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});

export async function registerAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const rePassword = formData.get("rePassword") as string;
  const phone = formData.get("phone") as string;

  const parsed = registerSchema.safeParse({ name, email, password, rePassword, phone });

  if (!parsed.success) {
    return { error: parsed.error.issues.map((e) => e.message).join(", ") };
  }

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, rePassword, phone }),
    });

    if (!res.ok) {
      return { error: "Registration failed" };
    }

    const data = await res.json();
    return { success: true, user: data.user, token: data.token };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong" };
  }
}
