import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen relative flex flex-col font-sans overflow-hidden">
      
      {/* 🌟 BACKGROUND IMAGE 🌟 */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }}
      ></div>

      {/* Navbar */}
      <nav className="bg-deepForest text-warmIvory px-6 md:px-12 py-4 flex justify-between items-center shadow-md relative z-10">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="True Feedback Logo"
            width={36}
            height={36}
            className="w-9 h-9 object-contain drop-shadow-md"
          />
          <h1 className="text-xl font-bold tracking-wide">True Feedback</h1>
        </div>

        <Link
          href="/sign-in"
          className="bg-transparent hover:bg-warmIvory/10 text-warmBrass border border-warmBrass/50 px-5 py-1.5 rounded-md transition-all text-sm font-medium"
        >
          Login
        </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16 relative z-10 max-w-4xl mx-auto w-full">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-charcoal tracking-tight leading-tight mb-6">
          Dive into the World of <br className="hidden md:block" /> Anonymous Feedback
        </h1>

        {/* Subheading */}
        <p className="text-mutedOlive text-base md:text-lg font-medium max-w-2xl mb-12 leading-relaxed">
          True Feedback — Where your identity remains a secret, and every message carries the weight of genuine candor.
        </p>

        {/* Sample Message Card (3D style) */}
        <div className="w-full max-w-lg bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-2xl shadow-card-3d border border-[#66745A]/40 p-6 mb-12 text-left">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#66745A]/15 p-2.5 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-deepForest" />
              </div>
              <span className="font-bold text-charcoal text-base md:text-lg">
                Message from SecretAdmirer
              </span>
            </div>
            <span className="text-xs text-mutedOlive font-medium">
              2 mins ago
            </span>
          </div>

          <div className="border-t border-[#66745A]/20 pt-4">
            <p className="text-charcoal italic font-medium text-base md:text-lg">
              &ldquo;I really liked your recent post!&rdquo;
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/sign-up"
          className="bg-deepForest hover:bg-[#15443A] text-warmIvory font-bold px-8 py-4 rounded-xl shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-2 text-base md:text-lg"
        >
          Create Your Account
          <ArrowRight className="w-5 h-5" />
        </Link>

      </main>
    </div>
  );
}