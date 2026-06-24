import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const session = request.cookies.get("session");

    const isAuthPage =
        request.nextUrl.pathname.startsWith("/login") ||
        request.nextUrl.pathname.startsWith("/register");

    const isProtectedPage =
        request.nextUrl.pathname.startsWith("/contact");

    // Not logged in
    if (!session && isProtectedPage) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    // Already logged in
    if (session && isAuthPage) {
        return NextResponse.redirect(
            new URL("/contact", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/contact/:path*",
        "/login",
        "/register",
    ],
};