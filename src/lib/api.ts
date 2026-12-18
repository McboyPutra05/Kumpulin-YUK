import {
  Article,
  ArticleFilters,
  ArticleListResponse,
  GenerateArticleResponse,
  SummarizeArticleResponse,
  ScrapeRequest,
  ScrapeStatusResponse,
} from "@/types/article";
import { AuthResponse, User } from "@/types/auth";
import {
  CopywritingGenerateRequest,
  CopywritingGenerateResponse,
  CopywritingLibraryResponse,
} from "@/types/copywriting";
import { format } from "date-fns";

// Accepts bare origin (https://app.azurewebsites.net) or full /api/v1 path; falls back to legacy NEXT_PUBLIC_API_BASE_URL.
function resolveApiBaseUrl(): string {
  const raw = (
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:8000"
  )
    .trim()
    .replace(/\/+$/, "");

  return /\/api\/v1$/.test(raw) ? raw : `${raw}/api/v1`;
}

export const API_BASE_URL = resolveApiBaseUrl();

export class ApiHttpError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiHttpError";
    this.status = status;
  }
}

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const authHeaders: Record<string, string> = {};
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      authHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    // Skip session wipe on login 401 so wrong-password errors render inline on the login form.
    if (
      response.status === 401 &&
      !endpoint.startsWith("/auth/login") &&
      typeof window !== "undefined"
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("kumpulin_last_activity");
      document.cookie = "token=; path=/; max-age=0; SameSite=Lax";
      document.cookie = "auth_token=; path=/; max-age=0; SameSite=Lax";
      document.cookie = "last_activity=; path=/; max-age=0; SameSite=Lax";

      if (window.location.pathname.startsWith("/dashboard")) {
        window.location.href = "/login?reason=timeout";
      }
    }

    const errorData = await response.json().catch(() => ({}));
    const message =
      typeof errorData.detail === "string"
        ? errorData.detail
        : `HTTP Error: ${response.status} ${response.statusText}`;
    throw new ApiHttpError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function verifyEmailCode(payload: {
  email: string;
  code: string;
}): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function resendVerificationCode(
  email: string
): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/resend-code", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function requestPasswordReset(
  email: string
): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function confirmPasswordReset(payload: {
  email: string;
  code: string;
  new_password: string;
}): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchCurrentUser(): Promise<User> {
  return apiFetch<User>("/auth/me");
}

export async function fetchArticles(
  filters: Partial<ArticleFilters> = {}
): Promise<ArticleListResponse> {
  const params = new URLSearchParams();

  if (filters.date) {
    params.append("date", format(filters.date, "yyyy-MM-dd"));
  }
  if (filters.source && filters.source !== "all") {
    params.append("source", filters.source);
  }
  if (filters.category && filters.category !== "all") {
    if (Array.isArray(filters.category)) {
      filters.category.forEach((cat) => params.append("category", cat));
    } else {
      params.append("category", filters.category as string);
    }
  }
  if (filters.page) {
    params.append("page", String(filters.page));
  }

  const queryString = params.toString();
  const endpoint = `/articles/${queryString ? `?${queryString}` : ""}`;

  return apiFetch<ArticleListResponse>(endpoint);
}

export async function fetchArticleById(id: string): Promise<Article> {
  return apiFetch<Article>(`/articles/${id}`);
}

export async function triggerScrape(
  request: ScrapeRequest
): Promise<ScrapeStatusResponse> {
  return apiFetch<ScrapeStatusResponse>("/scrape/", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export async function generateArticle(
  articleId: string
): Promise<GenerateArticleResponse> {
  return apiFetch<GenerateArticleResponse>(`/articles/${articleId}/generate`, {
    method: "POST",
  });
}

export async function summarizeArticle(
  articleId: string
): Promise<SummarizeArticleResponse> {
  return apiFetch<SummarizeArticleResponse>(`/articles/${articleId}/summarize`, {
    method: "POST",
  });
}

export async function deleteArticle(
  articleId: string
): Promise<{ status: string; message: string }> {
  return apiFetch<{ status: string; message: string }>(`/articles/${articleId}`, {
    method: "DELETE",
  });
}

export async function fetchCopywritingLibrary(): Promise<CopywritingLibraryResponse> {
  return apiFetch<CopywritingLibraryResponse>("/copywriting/library");
}

export async function generateCopywriting(
  payload: CopywritingGenerateRequest
): Promise<CopywritingGenerateResponse> {
  return apiFetch<CopywritingGenerateResponse>("/copywriting/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
