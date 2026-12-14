
// import { NextRequest, NextResponse } from 'next/server';
// // import type { NextRequest } from 'next/server';
// export {default} from "next-auth/middleware"
// import { getToken } from 'next-auth/jwt';

// // This function can be marked `async` if using `await` inside
// export async function middleware(request: NextRequest) {
//     const token = await getToken({req:request})
//     const url = request.nextUrl

//     if(token &&
//         url.pathname.startsWith('/sign-in') ||
//         url.pathname.startsWith('/sign-up') ||
//         url.pathname.startsWith('/verify')||
//         url.pathname.startsWith('/')
//     )
//     { return NextResponse.redirect(new URL('/dashboard', request.url));

//     }
//   return NextResponse.redirect(new URL('/home', request.url));
// }

// // See "Matching Paths" below to learn more
// export const config = {
//   matcher: 
//   ['/sign-in',
//     '/sign-up',
//     '/',
//     '/dashboard/:path*',
//     '/verify/:path*'
//   ]
// };



import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// Yahan function ka naam middleware se proxy kar dein
export async function proxy(request: NextRequest) { 
  const token = await getToken({ req: request });
  const url = request.nextUrl;

  const isAuthPage =
    url.pathname.startsWith("/sign-in") ||
    url.pathname.startsWith("/sign-up");

  const isVerifyPage = url.pathname.startsWith("/verify");

  const isDashboard = url.pathname.startsWith("/dashboard");

  // If user is logged in, redirect auth pages to dashboard
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // If user is not logged in, redirect dashboard to sign-in
  if (!token && isDashboard) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  // Allow verification page
  if (isVerifyPage) {
    return NextResponse.next();
  }

  // Allow all other requests
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/sign-in",
    "/sign-up",
    "/dashboard/:path*",
    "/verify/:path*",
  ],
};