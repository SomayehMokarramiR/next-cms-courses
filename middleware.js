import { NextResponse } from "next/server";

export function middleware(request) {
  //   console.log("Middleware Runned :))", request.url);
  console.log("Middleware Runned :))", request.nextUrl.pathname);

  if (request.nextUrl.pathname.startsWith("/users")) {
    // Validation
    console.log("Cookies =>", request.cookies.getAll());
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // matcher: "/panel/:path*",
  matcher: ["/users", "/articles"],
};
