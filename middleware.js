import { NextResponse } from "next/server";


export function middleware(request){
  const protectedPaths = [
    "/cart",
    "/wishlist",
    "/product",
    "/checkout",
    "/profile",
  ];
  const path = request.nextUrl.pathname;

  if (protectedPaths.some((p) => path.startsWith(p))) {
    const token = request.cookies.get("auth_token")?.value;

    if (!token) {
      const loginUrl = new URL("/auth", request.url);
      loginUrl.searchParams.set("redirect", path);
      return NextResponse.redirect(loginUrl);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/wishlist/:path*",
    "/product/:path*",
    "/checkout/:path*",
    "/profile/:path*",
  
  ],
};