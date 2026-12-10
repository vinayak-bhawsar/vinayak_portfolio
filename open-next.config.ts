import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // All routes in this portfolio are statically prerendered (no dynamic revalidation needed).
  // Serving cached HTML/RSC payloads directly from Workers Static Assets + cache interception
  // avoids invoking the 3.5 MB Next server handler on page and RSC requests.
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
