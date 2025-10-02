"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { registerAction } from "../actions/registerAction";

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

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: RegisterSchema) => {
  startTransition(async () => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("rePassword", data.rePassword);
    formData.append("phone", data.phone);

    const res = await registerAction(formData);
    if (res.error) {
      setMessage(res.error);
    } else {
      setMessage("Registration successful 🎉");
      localStorage.setItem("token", res.token);
      window.location.href = "/";
    }
  });
};


  return (
    <div className="text-gray-500 max-w-md mx-auto mt-20 p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

      {message && <p className="mb-4 text-center text-red-500">{message}</p>}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input {...register("name")} className="w-full px-3 py-2 border rounded-lg" />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium ">Email</label>
          <input type="email" {...register("email")} className="w-full px-3 py-2 border rounded-lg" />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input type="password" {...register("password")} className="w-full px-3 py-2 border rounded-lg" />
          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Confirm Password</label>
          <input type="password" {...register("rePassword")} className="w-full px-3 py-2 border rounded-lg" />
          {errors.rePassword && <p className="text-sm text-red-500">{errors.rePassword.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input {...register("phone")} className="w-full px-3 py-2 border rounded-lg" />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {isPending ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
