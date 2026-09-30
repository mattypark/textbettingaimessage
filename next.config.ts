import type { NextConfig } from "next";

// PostHog goes through our own domain (/ingest) so ad blockers don't drop
// page views. US region; NEXT_PUBLIC_POSTHOG_REGION=eu for an EU project.
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_REGION === "eu" ? "eu" : "us";

const nextConfig: NextConfig = {
  // PostHog's API paths end in a slash; Next would otherwise redirect them
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: `https://${posthogHost}-assets.i.posthog.com/static/:path*` },
      { source: "/ingest/:path*", destination: `https://${posthogHost}.i.posthog.com/:path*` },
    ];
  },

  // Native/binary packages must stay out of the bundle; ffmpeg's binary
  // needs to be traced into the serverless function that judges video.
  serverExternalPackages: ["sharp", "ffmpeg-static", "exifr"],
  outputFileTracingIncludes: {
    "/api/cron/tick": ["./node_modules/ffmpeg-static/ffmpeg"],
  },
};

export default nextConfig;
