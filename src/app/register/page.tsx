"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { registerAction } from "../actions/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({ resolver: zodResolver(registerSchema) });

  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { login } = useAuth();

  const onSubmit = () => {
    startTransition(async () => {
      const res = await registerAction(new FormData(document.querySelector("form")!));

      if ("error" in res) {
        setMessage(res.error);
      } else if (res.success && res.user && res.token) {
        setMessage("Registration successful 🎉");
        login({ user: res.user, token: res.token });
        router.push("/");
      }
    });
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6  text-gray-500 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

      {message && <p className="mb-4 text-center text-red-500">{message}</p>}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            {...register("name")}
            className="w-full px-3 py-2 border rounded-lg"
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full px-3 py-2 border rounded-lg"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            {...register("password")}
            className="w-full px-3 py-2 border rounded-lg"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          {isPending ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
