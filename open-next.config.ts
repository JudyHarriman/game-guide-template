import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
  // Enable R2 cache for persistent ISR caching across instances/restarts
  // This reduces CPU usage by serving cached pages from R2 instead of regenerating
  incrementalCache: r2IncrementalCache,
});
