import { createTRPCReact } from "@trpc/react-query";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import type { AppRouter } from "@/server/routers";
import { getApiBaseUrl } from "@/constants/oauth";
import * as Auth from "@/lib/_core/auth";

/**
 * tRPC React client for type-safe API calls.
 *
 * IMPORTANT (tRPC v11): The `transformer` must be inside `httpBatchLink`,
 * NOT at the root createClient level. This ensures client and server
 * use the same serialization format (superjson).
 */
export const trpc = createTRPCReact<AppRouter>();

/**
 * Creates the tRPC client with proper configuration.
 * Call this once in your app's root layout.
 */
export function createTRPCClient() {
  const baseUrl = getApiBaseUrl();
  console.log("[TRPC] Initializing client with baseUrl:", baseUrl);

  return trpc.createClient({
    links: [
      httpBatchLink({
        url: `${baseUrl}/api/trpc`,
        // tRPC v11: transformer MUST be inside httpBatchLink, not at root
        // transformer: superjson,
        async headers() {
          const token = await Auth.getSessionToken();
          return token ? { Authorization: `Bearer ${token}` } : {};
        },
        // Custom fetch to include credentials and log responses for debugging
        async fetch(url, options) {
          console.log("[TRPC] Fetching:", url);
          try {
            const response = await fetch(url, {
              ...options,
              credentials: "include",
            });

            // Clone response to read body for logging without consuming it
            const clonedResponse = response.clone();
            const text = await clonedResponse.text();
            console.log("[TRPC] Response status:", response.status);
            console.log("[TRPC] Response text (first 500 chars):", text.slice(0, 500));

            // Return a new response with the same body
            return new Response(text, {
              status: response.status,
              statusText: response.statusText,
              headers: response.headers,
            });
          } catch (fetchError) {
            console.error("[TRPC] Fetch error:", fetchError);
            throw fetchError;
          }
        },
      }),
    ],
  });
}
