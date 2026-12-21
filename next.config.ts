import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const createNextInlt = createNextIntlPlugin()
const nextConfig: NextConfig = {
  // Always render metadata (title, description, canonical, hreflang) inside <head>.
  // By default Next.js streams it into <body> for regular browsers, and the CDN
  // cache then serves that same HTML to search engine crawlers.
  htmlLimitedBots: /.*/,
}

export default createNextInlt(nextConfig)
