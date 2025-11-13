"use client";

import useSWR, { SWRConfiguration, mutate as globalMutate } from "swr";
import { fetcher as defaultFetcher } from "@/lib/swr/fetcher";

interface RequestOptions<T> extends SWRConfiguration<T> {
  manual?: boolean; // 是否手动触发
  withToken?: boolean; // 是否自动带 token
  deps?: (string | number | boolean | null | undefined)[]; // 依赖 key 的变化（类似 useEffect）
  fetcherFn?: (url: string, options: RequestInit) => Promise<T>;
  params?: Record<string, string | number | boolean | null | undefined>; // query 参数
  page?: number; // 当前页
  pageSize?: number; // 分页大小
}

export function useRequest<T = unknown>(
  url?: string | null,
  options: RequestOptions<T> = {}
) {
  const {
    manual = false,
    withToken = true,
    deps = [],
    fetcherFn = defaultFetcher,
    params,
    page,
    pageSize,
    ...swrOptions
  } = options;

  // 构建 URL（自动拼 query）
  const buildURL = () => {
    if (!url) return null;
    const query = new URLSearchParams();
    if (params)
      Object.entries(params).forEach(
        ([k, v]) => v != null && query.append(k, String(v))
      );
    if (page != null) query.append("page", String(page));
    if (pageSize != null) query.append("pageSize", String(pageSize));
    return query.toString() ? `${url}?${query}` : url;
  };

  const finalURL = buildURL();

  const shouldFetch = !manual && !!finalURL;
  const { data, error, isLoading, mutate } = useSWR<T>(
    shouldFetch ? [finalURL, withToken] : null,
    ([api]) => fetcherFn(api, {}),
    {
      keepPreviousData: true,
      ...swrOptions,
    }
  );

  const refresh = () => mutate();
  const updateCache = (key: string, value: unknown, revalidate = false) =>
    globalMutate(key, value, { revalidate });

  return {
    data,
    error,
    isLoading,
    refresh,
    mutate,
    updateCache,
    isError: !!error,
  };
}
