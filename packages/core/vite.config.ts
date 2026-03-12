import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'node18',
    lib: {
      entry: './src/main.ts',
      name: 'mcpify',
      fileName: 'main',
      formats: ['es']
    },
    rollupOptions: {
      output: {
        entryFileNames: 'main.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name][extname]'
      },
      external: ['express', 'commander', 'axios', 'zod', 'oas', 'oas-normalize', '@apidevtools/json-schema-ref-parser', '@readme/openapi-parser', '@readme/oas-to-har', '@readme/httpsnippet', '@loglayer/transport-log-file-rotation', 'loglayer', 'allof-merge', 'url-template', 'qs', 'serialize-error', 'zod-from-json-schema', 'zod-to-json-schema', '@modelcontextprotocol/sdk', '@commander-js/extra-typings']
    },
    outDir: './dist',
    emptyOutDir: true,
    ssr: true,
    minify: false
  },
  resolve: {
    conditions: ['node']
  }
})