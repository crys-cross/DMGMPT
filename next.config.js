/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.js$/,
      enforce: "pre",
      use: ["source-map-loader"],
      exclude: /node_modules\/@react-google-maps\/api/,
    });
    return config;
  },
};

module.exports = nextConfig;
