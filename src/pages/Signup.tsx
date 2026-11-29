import { useState } from "react";
import axios from "axios";
import { Bike, UserRound, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";

import { signup } from "../api/signup";
import { useAuthStore } from "../store/authStore";
import type { ILoginResponse } from "../types/auth";

const Signup = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignupData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signup,

    onSuccess: async (data: ILoginResponse) => {
      try {
        setApiError("");

        // ورود خودکار بعد از ثبت‌نام
        await login({
          email: data.user.email,
          password: "",
        });

        navigate("/", { replace: true });
      } catch {
        // اگر API ثبت‌نام توکن داده باشد،
        // می‌توانیم از آن برای ورود استفاده کنیم.
        setApiError(
          "Your account was created, but automatic login failed. Please sign in.",
        );
        navigate("/login");
      }
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        setApiError(
          error.response?.data?.message ||
            "Registration failed. Please try again.",
        );
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    },
  });

  const onSubmit = (data: ISignupData) => {
    setApiError("");
    mutate(data);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FAF8F3]">
      {/* Left panel */}
      <section className="relative hidden lg:flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src="/vegetables.jpeg"
          alt="Fresh vegetables"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#062D1B]/80" />

        <div className="relative z-10 px-10 text-center">
          <h1 className="text-4xl xl:text-5xl font-bold text-white">
            Welcome to InstantMart
          </h1>

          <p className="mx-auto mt-5 max-w-md font-serif text-xl leading-relaxed text-[#bbb5a9]">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </section>

      {/* Right panel */}
      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12 lg:px-16">
        <div className="w-full max-w-[492px]">
          {/* Logo */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <Bike size={34} strokeWidth={2.2} className="text-[#173A29]" />

            <span className="text-2xl font-bold text-[#173A29]">
              InstantMart
            </span>
          </div>

          {/* Heading */}
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-[#102C20] sm:text-3xl">
              Sign up for an account
            </h2>

            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#FF6B00] hover:text-[#D95700]"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#172D23]"
              >
                Name
              </label>

              <div className="flex h-[50px] items-center gap-4 rounded-xl border border-[#DDE0E5] bg-white px-4 focus-within:border-[#173A29] focus-within:ring-2 focus-within:ring-[#173A29]/10">
                <UserRound size={19} className="shrink-0 text-slate-500" />

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                  className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#172D23]"
              >
                Email Address
              </label>

              <div className="flex h-[50px] items-center gap-4 rounded-xl border border-[#DDE0E5] bg-white px-4 focus-within:border-[#173A29] focus-within:ring-2 focus-within:ring-[#173A29]/10">
                <Mail size={19} className="shrink-0 text-slate-500" />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                  className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#172D23]"
              >
                Password
              </label>

              <div className="flex h-[50px] items-center gap-4 rounded-xl border border-[#DDE0E5] bg-white px-4 focus-within:border-[#173A29] focus-within:ring-2 focus-within:ring-[#173A29]/10">
                <Lock size={19} className="shrink-0 text-slate-500" />

                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                  className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* API Error */}
            {apiError && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {apiError}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="flex h-[54px] w-full items-center justify-center rounded-xl bg-[#06351E] px-4 font-bold text-white transition hover:bg-[#10472C] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Signing up..." : "Sign Up"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Signup;
