/** @type {import('next').NextConfig} */
const nextConfig = {
  // Always render blocking metadata in <head> for all crawlers & messaging apps (WhatsApp, Telegram, Facebook, X)
  htmlLimitedBots: /.*/,
};

export default nextConfig;
