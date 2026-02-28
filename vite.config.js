export default {
  root: "src/",
  publicDir: "src/",
  base: "./",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    sourcemap: true,
  },
  server: {
    host: true,
    post: 5173,
    strictPort: true,
    hmr: {
      host: "192.168.123.100",
      port: 5173,
      protocol: "ws",
    },
  },
};
