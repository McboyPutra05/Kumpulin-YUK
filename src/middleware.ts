import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Batas waktu inaktivitas (10 menit dalam milidetik)
const INACTIVITY_TIMEOUT_MS = 10 * 60 * 1000;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Baca token dan waktu aktivitas terakhir dari cookie
  const token =
    request.cookies.get("token")?.value ||
    request.cookies.get("auth_token")?.value;
  const lastActivityStr = request.cookies.get("last_activity")?.value;
  const lastActivity = lastActivityStr ? parseInt(lastActivityStr, 10) : null;

  // Cek apakah sesi sudah kadaluarsa (melebihi 10 menit tanpa aktivitas)
  const isTimedOut = Boolean(
    token &&
      lastActivity &&
      !isNaN(lastActivity) &&
      Date.now() - lastActivity >= INACTIVITY_TIMEOUT_MS
  );

  // 1. Proteksi route dashboard dan seluruh sub-routenya
  if (pathname.startsWith("/dashboard")) {
    if (!token || isTimedOut) {
      const loginUrl = new URL("/login", request.url);
      if (isTimedOut) {
        loginUrl.searchParams.set("reason", "timeout");
      } else {
        loginUrl.searchParams.set("redirect", pathname);
      }

      const response = NextResponse.redirect(loginUrl);
      // Hapus cookie sesi jika sudah timeout atau tidak valid
      if (isTimedOut || !token) {
        response.cookies.delete("token");
        response.cookies.delete("auth_token");
        response.cookies.delete("last_activity");
      }
      return response;
    }
  }

  // 2. Jika user sudah login dan aktif, cegah mengakses kembali halaman login, register, atau forgot-password
  if (
    (pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/forgot-password") &&
    token &&
    !isTimedOut
  ) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register", "/forgot-password"],
};
