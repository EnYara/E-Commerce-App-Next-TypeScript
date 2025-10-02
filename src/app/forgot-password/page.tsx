"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { forgotAction } from "@/app/actions/auth";

const schema = z.object({ email: z.string().email("Invalid email")});
type Schema = z.infer<typeof schema>;

export default function ForgotPage(){
  const { register, handleSubmit, formState:{ errors } } = useForm<Schema>({ resolver: zodResolver(schema) });
  const [msg, setMsg] = useState<string|null>(null);
  const [isPending, start] = useTransition();

  const onSubmit = (data: Schema) => {
    start(async () => {
      const fd = new FormData();
      fd.append("email", data.email);
      const res = await forgotAction(fd);
      if (res.error) setMsg(res.error);
      else setMsg("Verification code sent to your email.");
    });
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Forgot Password</h2>
      {msg && <p className="mb-3 text-sm">{msg}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <input {...register("email")} placeholder="Email" className="w-full px-3 py-2 border rounded" />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>
        <button type="submit" disabled={isPending} className="w-full bg-blue-600 text-white py-2 rounded">
          {isPending ? "Sending..." : "Send verification code"}
        </button>
      </form>
    </div>
  );
}
