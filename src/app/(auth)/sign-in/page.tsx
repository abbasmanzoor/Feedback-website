"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { User, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

const signInSchema = z.object({
  identifier: z.string().min(1, "Email or Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function SignInPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const result = await signIn("credentials", {
        redirect: false,
        identifier: data.identifier,
        password: data.password,
      });

      if (result?.error) {
        toast.error("Invalid credentials. Please try again.");
      } else {
        toast.success("Logged in successfully!");
        router.push("/dashboard");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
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
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-charcoal mb-2">Welcome Back</h2>
          <p className="text-mutedOlive text-sm">Sign in to view your anonymous messages.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username/Email */}
          <div className="relative">
            <User className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />
            <input
              placeholder="Username or Email"
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner"
              {...register("identifier")}
            />
            {errors.identifier && <p className="text-red-500 text-xs mt-1">{errors.identifier.message as string}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner"
              {...register("password")}
            />
             {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message as string}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-deepForest hover:bg-[#15443A] text-warmIvory font-semibold rounded-xl py-3 transition-all shadow-md mt-2 flex justify-center items-center"
          >
            {isSubmitting ? <Loader2 className="animate-spin h-5 w-5" /> : "Sign In"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-mutedOlive">
          Don't have an account?{" "}
          <Link href="/sign-up" className="text-warmBrass font-bold hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}