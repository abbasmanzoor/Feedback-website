import Link from "next/link";
import { Shield, Mail, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative flex flex-col overflow-hidden font-sans">
      
      {/* 🌟 BACKGROUND IMAGE 🌟 */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }} // Agar image .jpg hai toh .jpg kar lein
      ></div>
      
      {/* Overlay taake text clear parha jaye */}
      {/* <div className="absolute inset-0 z-0 bg-warmIvory/85 backdrop-blur-[1px]"></div> */}

      {/* --- NAVBAR --- */}
      <nav className="bg-deepForest text-warmIvory px-6 md:px-12 py-4 flex justify-between items-center shadow-lg relative z-10">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-warmBrass" />
          <h1 className="text-xl font-bold tracking-wide">True Feedback</h1>
        </div>
        <Link 
          href="/sign-in" 
          className="border border-warmBrass text-warmBrass px-5 py-1.5 rounded-md hover:bg-warmBrass hover:text-deepForest transition-all text-sm font-semibold"
        >
          Login
        </Link>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center relative z-10 py-16">
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-charcoal mb-6 leading-tight max-w-4xl tracking-tight">
          Dive into the World of <br /> Anonymous Feedback
        </h1>
        
        <p className="text-mutedOlive mb-12 text-base md:text-lg max-w-2xl font-medium">
          True Feedback — Where your identity remains a secret, and every message carries the weight of genuine candor.
        </p>

        {/* --- 3D SAMPLE CARD --- */}
        <div className="w-full max-w-lg bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] p-8 rounded-2xl shadow-card-3d border border-[#66745A]/40 relative">
          <div className="flex justify-between items-center mb-6 border-b border-[#66745A]/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#66745A]/10 p-2 rounded-lg">
                <Mail className="w-5 h-5 text-mutedOlive" />
              </div>
              <h3 className="font-bold text-charcoal text-lg">Message from SecretAdmirer</h3>
            </div>
            <span className="text-xs text-mutedOlive font-medium">2 mins ago</span>
          </div>
          <p className="text-charcoal text-left text-lg italic">
            "I really liked your recent post!"
          </p>
        </div>

        {/* --- CTA BUTTON --- */}
        <Link href="/sign-up" className="mt-12">
          <button className="bg-deepForest hover:bg-[#15443A] text-warmIvory px-8 py-3.5 rounded-xl font-bold text-lg shadow-[0_10px_20px_-10px_rgba(18,60,50,0.5)] flex items-center gap-2 transition-transform hover:-translate-y-1">
            Create Your Account
            <ArrowRight className="w-5 h-5" />
          </button>
        </Link>
      </main>

      {/* --- FOOTER --- */}
      <footer className="text-center py-6 text-sm text-mutedOlive font-medium relative z-10 bg-white/30 backdrop-blur-sm">
        © 2026 True Feedback. Built for honest, private conversations.
      </footer>
    </div>
  );
}