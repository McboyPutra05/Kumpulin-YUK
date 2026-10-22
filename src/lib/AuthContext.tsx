"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { User } from "@/types/auth";
import { useRouter, usePathname } from "next/navigation";

// Batas inaktivitas 10 menit (dalam milidetik)
const INACTIVITY_TIMEOUT_MS = 10 * 60 * 1000;

// Helper untuk menyinkronkan token dan aktivitas ke cookies (agar middleware Next.js dapat membaca)
export function setAuthCookies(token: string) {
  if (typeof document === "undefined") return;
  const maxAge = 7 * 24 * 60 * 60; // 7 hari
  const now = Date.now().toString();
  document.cookie = `token=${encodeURIComponent(token)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  document.cookie = `auth_token=${encodeURIComponent(token)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  document.cookie = `last_activity=${now}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function updateLastActivityCookie(timestamp?: number) {
  if (typeof document === "undefined") return;
  const maxAge = 7 * 24 * 60 * 60;
  const time = (timestamp || Date.now()).toString();
  document.cookie = `last_activity=${time}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function clearAuthCookies() {
  if (typeof document === "undefined") return;
  document.cookie = "token=; path=/; max-age=0; SameSite=Lax";
  document.cookie = "auth_token=; path=/; max-age=0; SameSite=Lax";
  document.cookie = "last_activity=; path=/; max-age=0; SameSite=Lax";
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: (redirectUrl?: string) => void;
  terminateSession: (reason?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const lastActivityRef = useRef<number>(Date.now());
  const lastSavedTimeRef = useRef<number>(0);

  // Fungsi untuk mengakhiri sesi (auto-terminate / timeout)
  const terminateSession = useCallback(
    (reason = "timeout") => {
      setToken(null);
      setUser(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("kumpulin_last_activity");
      }
      clearAuthCookies();
      router.replace(`/login?reason=${encodeURIComponent(reason)}`);
    },
    [router]
  );

  // Fungsi logout manual oleh user
  const logout = useCallback(
    (redirectUrl?: unknown) => {
      const target = typeof redirectUrl === "string" ? redirectUrl : "/login";
      setToken(null);
      setUser(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("kumpulin_last_activity");
      }
      clearAuthCookies();
      router.push(target);
    },
    [router]
  );

  // Fungsi login saat berhasil autentikasi
  const login = useCallback(
    (newToken: string, newUser: User) => {
      const now = Date.now();
      lastActivityRef.current = now;
      lastSavedTimeRef.current = now;

      setToken(newToken);
      setUser(newUser);

      if (typeof window !== "undefined") {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));
        localStorage.setItem("kumpulin_last_activity", now.toString());
      }
      setAuthCookies(newToken);
    },
    []
  );

  // 1. Cek status sesi saat pertama kali aplikasi dimuat (hydration)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    const storedLastActivity = localStorage.getItem("kumpulin_last_activity");

    if (storedToken && storedUser) {
      const lastAct = storedLastActivity ? parseInt(storedLastActivity, 10) : null;
      const isExpired = lastAct ? Date.now() - lastAct >= INACTIVITY_TIMEOUT_MS : false;

      if (isExpired) {
        // Sesi sudah kadaluarsa sebelum reload/buka kembali
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("kumpulin_last_activity");
        clearAuthCookies();
        setToken(null);
        setUser(null);
        setIsLoading(false);

        if (window.location.pathname.startsWith("/dashboard")) {
          router.replace("/login?reason=timeout");
        }
        return;
      }

      // Sesi masih valid
      try {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
        setAuthCookies(storedToken);

        const now = Date.now();
        lastActivityRef.current = now;
        lastSavedTimeRef.current = now;
        localStorage.setItem("kumpulin_last_activity", now.toString());
        updateLastActivityCookie(now);
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("kumpulin_last_activity");
        clearAuthCookies();
      }
    } else {
      clearAuthCookies();
    }

    setIsLoading(false);
  }, [router]);

  // 2. Monitoring aktivitas user & Inactivity Timer (10 menit)
  useEffect(() => {
    // Hanya pantau jika user sedang login
    if (!token || !user) return;

    const updateActivity = () => {
      const now = Date.now();
      lastActivityRef.current = now;

      // Throttle pembaruan localStorage dan cookie (maksimal tiap 5 detik)
      if (now - lastSavedTimeRef.current >= 5000) {
        lastSavedTimeRef.current = now;
        localStorage.setItem("kumpulin_last_activity", now.toString());
        updateLastActivityCookie(now);
      }
    };

    // Event listener untuk interaksi user di halaman
    const events = [
      "mousedown",
      "mousemove",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((event) => {
      window.addEventListener(event, updateActivity, { passive: true });
    });

    // Pengecekan interval berkala (setiap 1 detik)
    const intervalId = setInterval(() => {
      const storedLastActivity = localStorage.getItem("kumpulin_last_activity");
      const lastAct = storedLastActivity
        ? parseInt(storedLastActivity, 10)
        : lastActivityRef.current;

      const elapsed = Date.now() - lastAct;
      if (elapsed >= INACTIVITY_TIMEOUT_MS) {
        clearInterval(intervalId);
        terminateSession("timeout");
      }
    }, 1000);

    // Pengecekan saat user kembali membuka tab atau memfokuskan jendela (visibilitychange & focus)
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        const storedLastActivity = localStorage.getItem("kumpulin_last_activity");
        const lastAct = storedLastActivity
          ? parseInt(storedLastActivity, 10)
          : lastActivityRef.current;

        const elapsed = Date.now() - lastAct;
        if (elapsed >= INACTIVITY_TIMEOUT_MS) {
          terminateSession("timeout");
        } else {
          updateActivity();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", handleVisibilityOrFocus);

    // Sinkronisasi antar-tab menggunakan event 'storage'
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token" && !e.newValue) {
        // Tab lain melakukan logout
        setToken(null);
        setUser(null);
        clearAuthCookies();
        if (pathname.startsWith("/dashboard")) {
          router.replace("/login");
        }
      } else if (e.key === "kumpulin_last_activity" && e.newValue) {
        // Tab lain aktif, update waktu lokal
        const actTime = parseInt(e.newValue, 10);
        if (!isNaN(actTime)) {
          lastActivityRef.current = actTime;
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, updateActivity);
      });
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [token, user, pathname, router, terminateSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        terminateSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
