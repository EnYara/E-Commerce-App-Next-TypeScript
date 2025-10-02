"use server";

import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  rePassword: z.string().min(6),
  phone: z.string().min(8),
}).refine(data => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"]
});

const forgotSchema = z.object({
  email: z.string().email()
});

const verifySchema = z.object({
  email: z.string().email(),
  code: z.string().min(3)
});

const resetSchema = z.object({
  email: z.string().email(),
  code: z.string().min(3),
  newPassword: z.string().min(6)
});

const API_ROOT = "https://ecommerce.routemisr.com/api/v1";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) return { error: parsed.error.issues.map(i => i.message).join(", ") };

  try {
    const res = await fetch(`${API_ROOT}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return { error: "Invalid credentials" };
    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    console.error(err);
    return { error: "Server error" };
  }
}

export async function registerAction(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const rePassword = String(formData.get("rePassword") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const parsed = registerSchema.safeParse({ name, email, password, rePassword, phone });
  if (!parsed.success) return { error: parsed.error.issues.map(i => i.message).join(", ") };

  try {
    const res = await fetch(`${API_ROOT}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, rePassword, phone }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(()=> "Registration failed");
      return { error: errText };
    }
    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    console.error(err);
    return { error: "Server error" };
  }
}

export async function forgotAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const parsed = forgotSchema.safeParse({ email });
  if (!parsed.success) return { error: parsed.error.issues.map(i=>i.message).join(", ") };

  try {
    // API should send code to email and return success
    const res = await fetch(`${API_ROOT}/auth/forgotPasswords`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(()=> "Failed to send code");
      return { error: txt };
    }
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Server error" };
  }
}

export async function verifyCodeAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const code = String(formData.get("code") ?? "");
  const parsed = verifySchema.safeParse({ email, code });
  if (!parsed.success) return { error: parsed.error.issues.map(i=>i.message).join(", ") };

  try {
    const res = await fetch(`${API_ROOT}/auth/verifyResetCode`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(()=> "Invalid code");
      return { error: txt };
    }
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Server error" };
  }
}

export async function resetPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const code = String(formData.get("code") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const parsed = resetSchema.safeParse({ email, code, newPassword });
  if (!parsed.success) return { error: parsed.error.issues.map(i=>i.message).join(", ") };

  try {
    const res = await fetch(`${API_ROOT}/auth/resetPassword`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code, newPassword }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(()=> "Password reset failed");
      return { error: txt };
    }
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Server error" };
  }
}
