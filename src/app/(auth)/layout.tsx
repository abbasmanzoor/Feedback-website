export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative flex items-center justify-center font-sans overflow-hidden">
      
      {/* 1. BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }} 
        // ⚠️ Note: Agar aapki file ka naam alag hai (jaise .png), toh yahan wo naam likhein: url('/auth-bg.png')
      ></div>

      {/* 2. OPTIONAL OVERLAY (Agar text parhne mein masla ho toh) */}
      {/* Ye ek halka sa white overlay dalega taake background image card ke peeche thori dull ho jaye */}
      {/* <div className="absolute inset-0 z-0 bg-warmIvory/40 backdrop-blur-[2px]"></div> */}

      {/* 3. MAIN CONTENT (Card) */}
      <div className="relative z-10 w-full max-w-md px-4">
        {children}
      </div>
    </div>
  );
}