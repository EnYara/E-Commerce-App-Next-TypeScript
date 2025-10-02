"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { resetPasswordAction } from "@/app/actions/auth";

const schema = z.object({
  newPassword: z.string().min(6),
  confirmPassword: z.string().min(6)
}).refine(data => data.newPassword === data.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

type Schema = z.infer<typeof schema>;

export default function ResetPasswordPage(){
  const search = useSearchParams();
  const email = search.get("email") || "";
  const code = search.get("code") || "";

  const { register, handleSubmit, formState:{ errors } } = useForm<Schema>({
    resolver: zodResolver(schema)
  });

  const [msg, setMsg] = useState<string|null>(null);
  const [isPending, start] = useTransition();
  const router = useRouter();

  const onSubmit = (data: Schema) => {
    start(async () => {
      const fd = new FormData();
      fd.append("email", email);
      fd.append("code", code);
      fd.append("newPassword", data.newPassword);
      const res = await resetPasswordAction(fd);
      if (res.error) setMsg(res.error);
      else {
        setMsg("Password reset successfully.");
        setTimeout(()=> router.push("/login"), 1200);
      }
    });
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Reset Password</h2>
      {msg && <p className="mb-3 text-sm">{msg}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input type="password" {...register("newPassword")} placeholder="New password" className="w-full px-3 py-2 border rounded" />
        {errors.newPassword && <p className="text-red-500 text-sm">{errors.newPassword.message}</p>}
        <input type="password" {...register("confirmPassword")} placeholder="Confirm password" className="w-full px-3 py-2 border rounded" />
        {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
        <button type="submit" disabled={isPending} className="w-full bg-blue-600 text-white py-2 rounded">
          {isPending ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
