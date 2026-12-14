// import NextAuth from "next-auth/next";
// import { authOptions } from "./options";

// const handler = NextAuth(authOptions)

// export{handler as Get,handler as Post}

import NextAuth from "next-auth"; // next-auth/next ki jagah next-auth
import { authOptions } from "./options";

const handler = NextAuth(authOptions);

// Yahan GET aur POST capital letters mein likhein
export { handler as GET, handler as POST }; 