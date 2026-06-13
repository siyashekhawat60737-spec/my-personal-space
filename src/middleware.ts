import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse } from "next/server";

export async function middleware(request: Request) {
  const { supabaseResponse, user } = await updateSession(
    request as any
  );

  const url = new URL(request.url);
  const isDashboardRoute = url.pathname.startsWith("/dashboard");

  // Protect dashboard routes — redirect to auth if not logged in
  if (isDashboardRoute && !user) {
    return NextResponse.redirect(new URL("/auth?redirect=dashboard", request.url));
  }

  // Redirect logged-in users away from auth page
  if (url.pathname === "/auth" && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
