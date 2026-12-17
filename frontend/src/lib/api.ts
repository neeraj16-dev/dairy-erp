/**
 * Base URL of the Spring Boot backend, without a trailing slash.
 * Set NEXT_PUBLIC_API_URL in Vercel (or .env.local). Next.js inlines it at build
 * time, so changing it requires a redeploy.
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
).replace(/\/+$/, "");
