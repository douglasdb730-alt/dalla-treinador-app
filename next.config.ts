const host = process.env.CODEX_PREVIEW_HOST;

const config = {
  devIndicators: false,
  allowedDevOrigins: host ? [host] : [],
};
export default config;
