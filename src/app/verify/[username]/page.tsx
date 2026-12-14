"use client";

import { useState, Suspense, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2, Shield, Key } from "lucide-react";
import { toast } from "sonner";

function VerifyForm() {
  const params = useParams();
  const router = useRouter();
  const username = decodeURIComponent(params.username as string);

  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setIsVerifying(true);
    try {
      const response = await fetch("/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, code }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
        setTimeout(() => {
          router.push("/sign-in"); // Verify hone ke baad login page par bhej dein
        }, 1500);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* 🌟 3D CARD 🌟 */}
      <div className="bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-2xl shadow-card-3d border border-[#66745A]/40 p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-charcoal mb-2">Verify Your Account</h2>
          <p className="text-mutedOlive text-sm">
            We sent a 6-digit verification code to your email. Please enter it below.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="relative">
            <Key className="absolute left-4 top-3.5 h-5 w-5 text-warmBrass" />
            <input
              type="text"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              maxLength={6}
              className="w-full bg-warmIvory border border-[#66745A]/30 text-charcoal text-center text-xl tracking-widest rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner font-bold"
            />
          </div>
          
          <button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-deepForest hover:bg-[#15443A] text-warmIvory font-semibold rounded-xl py-3 transition-all shadow-md flex justify-center items-center"
          >
            {isVerifying ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Verifying...
              </>
            ) : (
              "Verify Account"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center font-sans p-4 overflow-hidden">
      
      {/* 🌟 BACKGROUND IMAGE (Same as Auth pages) 🌟 */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }} 
      ></div>
      {/* <div className="absolute inset-0 z-0 bg-warmIvory/40 backdrop-blur-[2px]"></div> */}

      {/* Logo Section */}
      <div className="absolute top-8 flex items-center gap-2 z-10">
        <div className="bg-deepForest p-2 rounded-xl">
          <Shield className="w-6 h-6 text-warmBrass" />
        </div>
        <h1 className="text-xl font-bold text-deepForest leading-tight">
          True <br /> Feedback
        </h1>
      </div>

      <div className="relative z-10 w-full flex justify-center mt-12">
        <Suspense fallback={
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-deepForest" />
          </div>
        }>
          <VerifyForm />
        </Suspense>
      </div>
    </div>
  );
}