"use client";

import { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";

const messageSchema = z.object({
  content: z.string().min(10, "Message must be at least 10 characters").max(300, "Message is too long"),
});

type MessageFormValues = z.infer<typeof messageSchema>;

function PublicProfileForm() {
  const params = useParams();
  const username = decodeURIComponent(params.username as string);
  
  const [isSending, setIsSending] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
  });

  const onSubmit = async (data: MessageFormValues) => {
    setIsSending(true);
    try {
      const response = await fetch("/api/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, content: data.content }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Message sent successfully!");
        reset(); 
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  const fetchSuggestions = async () => {
    setIsLoadingSuggestions(true);
    try {
      const response = await fetch("/api/suggest-messages", { method: "POST" });
      const result = await response.json();
      if (result.success) {
        setSuggestions(result.messages);
      } else {
        toast.error("Failed to load suggestions");
      }
    } catch (error) {
      toast.error("Error loading suggestions");
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  return (
    // overflow-hidden hata diya taake page scroll ho sake
    <div className="min-h-screen relative flex flex-col items-center font-sans py-12 px-4">
      
      {/* 🌟 BACKGROUND IMAGE (Fixed taake poori screen par cover ho aur clear dikhe) 🌟 */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }}
      ></div>
      
      {/* Overlay line completely remove kar di hai taake image bright rahe */}

      <div className="w-full max-w-2xl relative z-10 flex flex-col items-center mt-4">
        
        {/* Logo Header */}
        <div className="flex items-center gap-2.5 mb-8 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-sm border border-[#66745A]/20">
          <Image
            src="/logo.png"
            alt="True Feedback Logo"
            width={32}
            height={32}
            className="w-8 h-8 object-contain drop-shadow-sm"
          />
          <h1 className="text-lg font-bold text-deepForest tracking-wide">True Feedback</h1>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-charcoal mb-2 text-center tracking-tight">Public Profile Link</h1>
        <p className="text-mutedOlive font-bold mb-8 text-lg bg-white/40 px-4 py-1 rounded-full backdrop-blur-sm">
          Send Anonymous Message to <span className="text-deepForest">@{username}</span>
        </p>
        
        {/* 🌟 MAIN 3D FORM CARD 🌟 */}
        <div className="bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-2xl shadow-card-3d border border-[#66745A]/40 p-6 md:p-8 w-full mb-8">
          <h2 className="text-sm font-bold text-charcoal mb-3">Your Anonymous Message</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <textarea
                placeholder="Write your honest feedback here..."
                className="w-full min-h-[160px] resize-none bg-warmIvory border border-[#66745A]/30 text-charcoal rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-deepForest/50 shadow-inner text-base"
                {...register("content")}
              />
              {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
            </div>
            
            <div className="flex justify-center pt-2">
              <button 
                type="submit" 
                disabled={isSending} 
                className="bg-deepForest hover:bg-[#15443A] text-warmIvory px-10 py-3.5 rounded-xl font-bold flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-md w-full md:w-auto justify-center"
              >
                {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                Send It
              </button>
            </div>
          </form>
        </div>

        {/* 🌟 AI SUGGESTIONS SECTION 🌟 */}
        <div className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 px-2 gap-4">
            <div>
              <h3 className="font-bold text-charcoal text-xl drop-shadow-sm">Need inspiration?</h3>
              <p className="text-sm font-medium text-mutedOlive mt-1">Click on any suggested question below to fill your message.</p>
            </div>
            <button 
              type="button" 
              onClick={fetchSuggestions} 
              disabled={isLoadingSuggestions}
              className="bg-white/90 hover:bg-white border border-warmBrass/50 text-deepForest px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              {isLoadingSuggestions ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-warmBrass" />}
              Suggest Messages
            </button>
          </div>
          
          <div className="space-y-3">
            {suggestions.length > 0 ? suggestions.map((suggestion, index) => (
              <div 
                key={index} 
                onClick={() => setValue("content", suggestion)}
                className="bg-white/90 hover:bg-white backdrop-blur-sm p-4 rounded-xl cursor-pointer transition-all shadow-sm border border-[#66745A]/20 text-sm text-charcoal font-semibold flex items-center gap-3 group"
              >
                <div className="h-2 w-2 rounded-full bg-warmBrass group-hover:scale-125 transition-transform"></div>
                {suggestion}
              </div>
            )) : (
              <div className="text-center bg-white/50 border border-dashed border-[#66745A]/30 rounded-xl py-6 backdrop-blur-sm">
                <p className="text-mutedOlive text-sm font-medium italic">No suggestions yet. Click the button above.</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-charcoal font-bold mt-12 mb-4 bg-white/50 px-4 py-1.5 rounded-full backdrop-blur-sm">
          100% anonymous - Powered by True Feedback
        </p>

      </div>
    </div>
  );
}

export default function PublicProfilePage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-warmIvory"><Loader2 className="animate-spin text-deepForest w-10 h-10" /></div>}>
      <PublicProfileForm />
    </Suspense>
  );
}