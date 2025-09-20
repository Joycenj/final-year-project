/** @type {import('next').NextConfig} */
const path = require("path");

module.exports = {
  reactStrictMode: true,
  experimental: {
    // prevents Next from thinking the workspace root is above the client app
    outputFileTracingRoot: path.join(__dirname)
  }
};
