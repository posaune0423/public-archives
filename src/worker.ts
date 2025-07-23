/**
 * Cloudflare Worker with cron scheduling
 */

import { runCronTasks } from "./cron.ts";
import { logger } from "./utils/logger.ts";

// Define types for Cloudflare Worker scheduled events
interface ScheduledEvent {
  cron: string;
  scheduledTime: number;
  noRetry(): void;
}

export default {
  async scheduled(event: ScheduledEvent): Promise<void> {
    logger.info(`[scheduler] Cron task triggered: ${event.cron}`);

    try {
      switch (event.cron) {
        case "*/10 * * * *":
          // Every 10 minutes - general monitoring tasks
          logger.info("[scheduler] Running 10-minute tasks");
          await runCronTasks();
          break;

        default:
          logger.warn(`[scheduler] Unknown cron pattern: ${event.cron}`);
          break;
      }

      logger.info("[scheduler] Cron task completed successfully");
    } catch (error) {
      logger.error("[scheduler] Cron task failed", {
        cron: event.cron,
        error: (error as Error).message,
      });

      // Don't retry on error
      event.noRetry();
      throw error;
    }
  },
};
