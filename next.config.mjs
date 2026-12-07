const API = process.env.API_URL || "http://localhost:5000";

// Proxy /api to the Express server so login cookies are first-party (works on every browser)
export default {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API}/api/:path*` }];
  },
};
