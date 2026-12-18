"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { User, Mail, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

const signUpSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function SignUpPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      // Create account in MongoDB
      const response = await fetch("/api/sign-up", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(result.message || "Signup failed");
        return;
      }

      // Automatically login using NextAuth
      const loginResult = await signIn("credentials", {
        redirect: false,
        identifier: data.email.trim().toLowerCase(),
        password: data.password,
      });

      if (loginResult?.error) {
        toast.error(
          "Account created, but automatic login failed. Please sign in."
        );

        router.push("/sign-in");
        return;
      }

      toast.success("Account created successfully!");

      router.push("/dashboard");
      router.refresh();

    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full py-10">

      {/* Logo Section */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-deepForest p-1.5 rounded-2xl shadow-md flex items-center justify-center">
          <Image
            src="/logo.png"
            alt="True Feedback Logo"
            width={48}
            height={48}
            className="w-12 h-12 object-contain rounded-xl"
          />
        </div>

        <h1 className="text-2xl font-bold text-deepForest leading-tight">
          True <br /> Feedback
        </h1>
      </div>

      {/* 3D Card */}
      <div className="w-full bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-2xl shadow-card-3d border border-[#66745A]/40 p-8">

        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-charcoal mb-2">
            Create Your Account
          </h2>

          <p className="text-mutedOlive text-sm">
            Join True Feedback and share your thoughts anonymously.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Username */}
          <div className="relative">
            <User className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />

            <input
              placeholder="Username"
              autoComplete="username"
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner"
              {...register("username")}
            />

            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message as string}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />

            <input
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner"
              {...register("email")}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message as string}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />

            <input
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner"
              {...register("password")}
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message as string}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-deepForest hover:bg-[#15443A] text-warmIvory font-semibold rounded-xl py-3 transition-all shadow-md mt-4 flex justify-center items-center disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              "Sign Up"
            )}
          </button>

        </form>

        <div className="text-center mt-6 text-sm text-mutedOlive flex items-center justify-center gap-2">
          <span className="h-px w-12 bg-[#66745A]/30"></span>

          Already have an account?{" "}

          <Link
            href="/sign-in"
            className="text-warmBrass font-bold hover:underline"
          >
            Sign In
          </Link>

          <span className="h-px w-12 bg-[#66745A]/30"></span>
        </div>

      </div>
    </div>
  );
}