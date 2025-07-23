/**
 * Cron tasks for scheduled execution
 */

import { SimpleBrowserlessClient } from "./lib/simple-browserql.ts";
import { logger } from "./utils/logger.ts";

/**
 * Run scheduled cron tasks
 */
export async function runCronTasks(): Promise<void> {
  logger.info("[cron] Starting scheduled cron tasks");

  try {
    // Initialize Browserless client
    const apiKey = process.env.BROWSERLESS_API_KEY;
    if (!apiKey) {
      logger.error("[cron] Missing Browserless API key");
      return;
    }

    const client = new SimpleBrowserlessClient(apiKey);

    // Example: Health check
    const isHealthy = await client.healthCheck();
    logger.info("[cron] Health check completed", { healthy: isHealthy });

    // Example: Get page title for monitoring
    const monitoringUrls = ["https://example.com", "https://httpbin.org/status/200"];

    for (const url of monitoringUrls) {
      try {
        const title = await client.getPageTitle(url);
        logger.info("[cron] Page title retrieved", { url, title });
      } catch (error) {
        logger.error("[cron] Failed to get page title", {
          url,
          error: (error as Error).message,
        });
      }
    }

    // Example: Take screenshot for monitoring
    try {
      const screenshot = await client.getScreenshot("https://example.com");
      logger.info("[cron] Screenshot taken", {
        url: "https://example.com",
        screenshotSize: screenshot.length,
      });
    } catch (error) {
      logger.error("[cron] Failed to take screenshot", {
        error: (error as Error).message,
      });
    }

    logger.info("[cron] Cron tasks completed successfully");
  } catch (error) {
    logger.error("[cron] Cron tasks failed", {
      error: (error as Error).message,
    });
    throw error;
  }
}

/**
 * Example: Website monitoring task
 */
export async function monitorWebsites(urls: string[]): Promise<void> {
  logger.info("[monitor] Starting website monitoring", {
    urlCount: urls.length,
  });

  const apiKey = process.env.BROWSERLESS_API_KEY;
  if (!apiKey) {
    logger.error("[monitor] Missing Browserless API key");
    return;
  }

  const client = new SimpleBrowserlessClient(apiKey);

  for (const url of urls) {
    try {
      const start = Date.now();
      const title = await client.getPageTitle(url);
      const duration = Date.now() - start;

      logger.info("[monitor] Website checked", {
        url,
        title,
        responseTime: duration,
        status: "success",
      });
    } catch (error) {
      logger.error("[monitor] Website check failed", {
        url,
        error: (error as Error).message,
        status: "failed",
      });
    }
  }

  logger.info("[monitor] Website monitoring completed");
}

/**
 * Example: Data extraction task
 */
export async function extractData(): Promise<void> {
  logger.info("[extract] Starting data extraction");

  const apiKey = process.env.BROWSERLESS_API_KEY;
  if (!apiKey) {
    logger.error("[extract] Missing Browserless API key");
    return;
  }

  const client = new SimpleBrowserlessClient(apiKey);

  try {
    // Example: Extract text from a specific element
    const texts = await client.getElementText("https://httpbin.org", "body");

    logger.info("[extract] Data extracted", {
      textCount: texts.length,
      preview: texts[0]?.substring(0, 100),
    });
  } catch (error) {
    logger.error("[extract] Data extraction failed", {
      error: (error as Error).message,
    });
  }

  logger.info("[extract] Data extraction completed");
}
