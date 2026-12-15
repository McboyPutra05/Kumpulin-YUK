"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchArticles } from "@/lib/api";
import { ArticleFilters, ArticleListResponse } from "@/types/article";
import { format } from "date-fns";

interface UseArticlesOptions {
  filters: Partial<ArticleFilters>;
  enabled?: boolean;
}

interface UseArticlesReturn {
  data: ArticleListResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isFetching: boolean;
  refetch: () => void;
}

export function useArticles({
  filters,
  enabled = true,
}: UseArticlesOptions): UseArticlesReturn {
  const queryKey = [
    "articles",
    {
      date: filters.date ? format(filters.date, "yyyy-MM-dd") : undefined,
      source: filters.source,
      category: filters.category,
      page: filters.page,
    },
  ];

  const { data, isLoading, isError, error, isFetching, refetch } = useQuery<
    ArticleListResponse,
    Error
  >({
    queryKey,
    queryFn: () => fetchArticles(filters),
    enabled,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    // Keep previous page items mounted while the next page loads to prevent layout jump.
    placeholderData: (previousData) => previousData,
  });

  return {
    data,
    isLoading,
    isError,
    error: error as Error | null,
    isFetching,
    refetch: () => {
      void refetch();
    },
  };
}
