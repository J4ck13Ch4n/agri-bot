import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Khi chạy `npm run dev`, chuyển /chat /health /stats sang backend FastAPI
// (mặc định cổng 8000; đổi bằng VITE_DEV_API=http://127.0.0.1:8001).
const target = process.env.VITE_DEV_API ?? 'http://127.0.0.1:8000'
const proxy = Object.fromEntries(
  ['/chat', '/tts', '/auth', '/health', '/stats'].map((path) => [path, { target, changeOrigin: true }]),
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Xuất ra ../public: Vercel phục vụ thư mục này làm file tĩnh cho dự án Python.
  build: { outDir: '../public', emptyOutDir: true },
  server: { proxy },
  preview: { proxy },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
})

