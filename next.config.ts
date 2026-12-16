import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Reverse-proxied from www.tunee.ai at /features/*. Serve CSS/JS under that path so they load
  // same-origin instead of from the vercel.app domain; Next auto-rewrites
  // /features/_next/:path+ → /_next/:path+ for a relative assetPrefix.
  assetPrefix: process.env.NODE_ENV === "production" ? "/features" : undefined,
  // public/ files are served same-origin via /features/_public/* (see NEXT_PUBLIC_ASSET_PREFIX)
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/features/music-visualizer/:slug(audio-visualizer|lyric-video-maker|spotify-canvas-maker)", destination: "/features/music-visualizer/:slug/index.html" },
        { source: "/:locale(ja|es|pt|fr|de|it|ko|ru|zh-CN|zh-HK)/features/music-visualizer/:slug(audio-visualizer|lyric-video-maker|spotify-canvas-maker)", destination: "/:locale/features/music-visualizer/:slug/index.html" },
        { source: "/features/_public/:path*", destination: "/:path*" },
        { source: "/features/music-visualizer", destination: "/features/music-visualizer/index.html" },
        { source: "/:locale(ja|es|pt|fr|de|it|ko|ru|zh-CN|zh-HK)/features/music-visualizer", destination: "/:locale/features/music-visualizer/index.html" },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: "/jp/:path*",
        destination: "/ja/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tunee.ai",
      },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.(mp4|webm|ogg)$/,
      type: "asset/resource",
      generator: {
        filename: "static/media/[name].[hash][ext]",
      },
    });
    return config;
  },
};

export default withNextIntl(nextConfig);
