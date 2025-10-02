"use client";

import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { resetPasswordAction } from "@/app/actions/auth";

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("token", token);
      formData.append("newPassword", newPassword);

      const res = await resetPasswordAction(formData);
      if (res.error) {
        setMessage(res.error);
      } else {
        setMessage("Password reset successful ✅");
        window.location.href = "/login";
      }
    });
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6  text-gray-500 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Reset Password</h1>
      {message && <p className="mb-4 text-center text-red-500">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg"
        />
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {isPending ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
