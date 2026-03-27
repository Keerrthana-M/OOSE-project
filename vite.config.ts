import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');
  
  const backendUrl = env.VITE_API_BASE_URL || 'http://localhost:8081';
  console.log('Backend URL:', backendUrl);
  
  return {
    server: {
      host: "::",
      port: 8080,
      proxy: {
        // Proxy API requests to the backend
        '/api': {
          target: backendUrl,
          changeOrigin: true,
          secure: false,
          // Keep the /api prefix so backend sees /api/... (controller base path)
          rewrite: (path) => path,
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.error('Proxy error:', err);
            });
            proxy.on('proxyReq', (proxyReq, req: any) => {
              console.log('Proxying request:', {
                method: req.method,
                url: req.url,
                headers: req.headers,
              });
            });
          }
        }
      },
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    // Make environment variables available to the client
    define: {
      'process.env': {}
    },
  };
});
