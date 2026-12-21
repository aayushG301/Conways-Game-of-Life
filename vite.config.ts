import { defineConfig } from "vite";

// `base: "./"` keeps asset URLs relative so the built app works from any
// sub-path, including GitHub Pages project sites (user.github.io/<repo>/).
export default defineConfig({
  base: "./",
  build: {
    target: "es2022",
  },
});
