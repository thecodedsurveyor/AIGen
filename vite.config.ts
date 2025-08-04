import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { splitVendorChunkPlugin } from 'vite';

export default defineConfig(({ mode }) => ({
	plugins: [tailwindcss(), splitVendorChunkPlugin()],
	build: {
		target: 'esnext',
		minify: 'terser',
		rollupOptions: {
			output: {
				manualChunks: {
					vendor: ['react', 'react-dom'],
					router: ['react-router-dom'],
					animations: ['framer-motion'],
					icons: ['react-icons'],
				},
				chunkFileNames:
					'assets/js/[name]-[hash].js',
				entryFileNames:
					'assets/js/[name]-[hash].js',
				assetFileNames:
					'assets/[ext]/[name]-[hash].[ext]',
			},
		},
		terserOptions: {
			compress: {
				drop_console: mode === 'production',
				drop_debugger: mode === 'production',
			},
		},
		// Enable source maps for development
		sourcemap: mode === 'development',
	},
	optimizeDeps: {
		include: [
			'react',
			'react-dom',
			'react-router-dom',
			'framer-motion',
		],
	},
	server: {
		hmr: {
			overlay: false,
		},
	},
	// Performance optimizations
	esbuild: {
		target: 'esnext',
	},
}));
