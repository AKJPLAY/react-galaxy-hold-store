import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The existing source files use JSX inside .js files (Create React App
// convention), so tell esbuild to parse them as JSX.
export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,
    exclude: []
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { ".js": "jsx" }
    }
  }
});
