/**
 * API endpoints and configuration constants
 */

// Browserless GraphQL API
export const BROWSERLESS_API_URL = "https://chrome.browserless.io/graphql";

// Default timeouts (milliseconds)
export const DEFAULT_TIMEOUT = 30000;
export const SCREENSHOT_TIMEOUT = 60000;

// Viewport settings
export const DEFAULT_VIEWPORT = {
  width: 1920,
  height: 1080,
} as const;

// Screenshot settings
export const SCREENSHOT_CONFIG = {
  format: "jpeg",
  quality: 80,
  fullPage: false,
} as const;

// Cache settings
export const QUERY_CACHE_SIZE = 100;

// Cron patterns
export const CRON_PATTERNS = {
  EVERY_10_MINUTES: "*/10 * * * *",
} as const;

// Environment variable names
export const ENV_VARS = {
  BROWSERLESS_API_KEY: "BROWSERLESS_API_KEY",
  LOG_LEVEL: "LOG_LEVEL",
} as const;
