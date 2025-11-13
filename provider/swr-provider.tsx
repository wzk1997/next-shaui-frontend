"use client";

import { SWRConfig } from "swr";
import { ReactNode } from "react";
import { fetcher } from "@/lib/swr/fetcher";

export function SwrProvider({ children }: { children: ReactNode }) {
  return (
    <SWRConfig
      value={{
        fetcher,
        revalidateOnFocus: false,
        shouldRetryOnError: false,
        dedupingInterval: 1000 * 30, // 30s 内相同请求不会重复
      }}
    >
      {children}
    </SWRConfig>
  );
}
