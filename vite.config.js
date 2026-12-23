import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Đường dẫn tương đối: dùng được trên GitHub Pages với mọi tên repository.
export default defineConfig({ plugins: [react()], base: './' });
