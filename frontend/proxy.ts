import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Define the routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/portfolio",
  "/market",
  "/watchlist",
  "/goals",
  "/insights",
]

// Define the routes that are only for unauthenticated users
const authRoutes = ["/login", "/register"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Get the token from cookies
  const token = request.cookies.get("token")?.value

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )

  // Check if the route is an auth route
  const isAuthRoute = authRoutes.includes(pathname)

  // IF user is NOT authenticated and trying to access a protected route
  // THEN redirect to /login
  if (isProtectedRoute && !token) {
    const url = new URL("/login", request.url)
    url.searchParams.set("from", pathname)
    return NextResponse.redirect(url)
  }

  // IF user IS authenticated and trying to access an auth route
  // THEN redirect to /dashboard
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // Otherwise, let the request proceed normally
  return NextResponse.next()
}

// Ensure the middleware is only run on specific paths for performance
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
}
