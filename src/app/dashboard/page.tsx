"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Copy, Loader2, RefreshCw, Trash2, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Message = {
  _id: string;
  content: string;
  createdAt: string;
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [isAcceptingMessages, setIsAcceptingMessages] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // 🌟 NAYI STATE COPY KE LIYE 🌟
  const [isCopied, setIsCopied] = useState(false);

  if (status === "unauthenticated") {
    router.push("/sign-in");
    return null;
  }

  const username = session?.user?.username || "user";
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const profileUrl = `${baseUrl}/u/${username}`;

  const fetchMessages = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/get-messages");
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
        setIsAcceptingMessages(data.isAcceptingMessages);
      }
    } catch (error) {
      toast.error("Failed to load messages");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") {
      fetchMessages();
    }
  }, [status, fetchMessages]);

  // 🌟 UPDATED COPY FUNCTION 🌟
  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    setIsCopied(true);
    toast.success("URL Copied!", { description: "Profile URL copied to clipboard." });
    
    // 2 second baad button wapas normal ho jayega
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleToggleAcceptMessages = async (checked: boolean) => {
    setIsAcceptingMessages(checked);
    try {
      const response = await fetch("/api/accept-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ acceptMessages: checked }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(`Accept Messages: ${checked ? "On" : "Off"}`);
      } else {
        toast.error("Failed to update status");
        setIsAcceptingMessages(!checked); 
      }
    } catch (error) {
      toast.error("Something went wrong");
      setIsAcceptingMessages(!checked);
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    try {
      const response = await fetch(`/api/delete-message?messageId=${messageId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Message deleted successfully");
        setMessages(messages.filter((msg) => msg._id !== messageId));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error deleting message");
    }
  };

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-warmIvory">
        <Loader2 className="h-8 w-8 animate-spin text-deepForest" />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col font-sans pb-12">
      
      {/* 🌟 BACKGROUND IMAGE (Fixed taake poori screen par cover ho) 🌟 */}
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
        <div className="flex items-center gap-4">
          <span className="text-sm text-warmIvory/80 hidden md:block">Welcome, {username}</span>
          <button 
            onClick={() => signOut({ callbackUrl: "/sign-in" })}
            className="bg-transparent hover:bg-warmIvory/10 text-warmIvory border border-warmBrass/50 px-4 py-1.5 rounded-md transition-all text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto mt-10 px-4 relative z-10 w-full">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-deepForest mb-2">User Dashboard</h2>
          <p className="text-mutedOlive font-medium text-sm">Share your private link to gather candid feedback, and manage incoming messages below.</p>
        </div>

        {/* Top 3D Control Card */}
        <div className="bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-xl shadow-card-3d border border-[#66745A]/40 p-6 mb-8">
          <label className="text-sm font-bold text-charcoal mb-3 block">
            Copy Your Unique Link
          </label>
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <input 
              type="text" 
              value={profileUrl} 
              readOnly 
              className="flex-1 px-4 py-2.5 border border-[#66745A]/30 rounded-lg bg-warmIvory text-charcoal focus:outline-none shadow-inner font-medium"
            />
            {/* 🌟 UPDATED COPY BUTTON 🌟 */}
            <button 
              onClick={copyToClipboard} 
              className={`px-6 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                isCopied 
                  ? "bg-green-600 text-white shadow-inner scale-95" 
                  : "bg-deepForest hover:bg-[#15443A] text-warmIvory shadow-md"
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="w-4 h-4 animate-in zoom-in" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy
                </>
              )}
            </button>
          </div>

          <div className="flex justify-between items-center border-t border-[#66745A]/20 pt-4">
            <div className="flex items-center gap-3">
              <Switch 
                checked={isAcceptingMessages} 
                onCheckedChange={handleToggleAcceptMessages} 
                className="data-[state=checked]:bg-warmBrass"
              />
              <span className="font-semibold text-charcoal text-sm">
                Accept Messages: {isAcceptingMessages ? "On" : "Off"}
              </span>
            </div>
            <span className="text-xs text-mutedOlive font-bold bg-[#66745A]/10 px-3 py-1 rounded-full">{messages.length} messages received</span>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="mb-6 flex justify-between items-end">
          <h3 className="text-xl font-bold text-charcoal">Your Messages</h3>
          <button onClick={fetchMessages} disabled={isLoading} className="text-mutedOlive hover:text-deepForest transition-colors flex items-center gap-2 text-sm font-bold bg-white/50 px-4 py-2 rounded-lg backdrop-blur-sm shadow-sm">
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        {/* Messages Grid */}
        {messages.length === 0 ? (
           <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-xl border border-dashed border-[#66745A]/40 shadow-sm">
             <p className="text-mutedOlive font-medium">No messages yet. Share your link to get messages!</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.map((message) => (
              <div key={message._id} className="bg-gradient-to-br from-[#FFFEFA] via-[#F5F1E8] to-[#EAE5D9] rounded-xl shadow-card-base border border-[#66745A]/40 p-5 flex flex-col justify-between group relative overflow-hidden">
                <p className="text-charcoal text-base mb-6 leading-relaxed font-medium">{message.content}</p>
                
                <div className="flex justify-between items-center border-t border-[#66745A]/20 pt-3 mt-auto">
                  <span className="text-xs text-mutedOlive font-bold">
                    {new Date(message.createdAt).toLocaleString()}
                  </span>
                  
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <button className="text-mutedOlive hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-warmIvory border-[#66745A]/40">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-charcoal">Delete this message?</AlertDialogTitle>
                        <AlertDialogDescription className="text-mutedOlive font-medium">
                          This action cannot be undone. This will permanently delete the message.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="border-[#66745A]/40 text-charcoal hover:bg-[#66745A]/10">Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => handleDeleteMessage(message._id)}
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}