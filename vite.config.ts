import crypto from 'node:crypto';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Lightweight build-time PWA Service Worker emitter.
 * Precaches every hashed bundle asset + self-hosted fonts + manifest/icons so
 * Android Chrome & offline mobile visits open instantaneously with zero signal.
 */
function memoryAtlasPwaSwPlugin(): Plugin {
  return {
    name: 'memory-atlas-pwa-sw',
    apply: 'build',
    generateBundle(_options, bundle) {
      const builtAssets = Object.keys(bundle)
        .filter((file) => {
          if (file.endsWith('.map')) return false;
          // Eagerly precache JS/CSS and Latin woff2 fonts; legacy .woff & non-Latin subsets cache on-demand
          if (file.endsWith('.woff')) return false;
          if (file.endsWith('.woff2') && !file.includes('-latin-')) return false;
          return true;
        })
        .map((file) => `/${file}`);

      const staticShell = [
        '/',
        '/index.html',
        '/manifest.webmanifest',
        '/favicon.svg',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
        '/icons/icon-maskable-192.png',
        '/icons/icon-maskable-512.png',
        '/icons/apple-touch-icon.png',
      ];

      const precacheUrls = Array.from(new Set([...staticShell, ...builtAssets]));
      const buildHash = crypto
        .createHash('sha256')
        .update(precacheUrls.join('|'))
        .digest('hex')
        .slice(0, 12);

      const cacheName = `memory-atlas-${buildHash}`;

      const swSource = `const CACHE_NAME = ${JSON.stringify(cacheName)};
const PRECACHE_URLS = ${JSON.stringify(precacheUrls, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('memory-atlas-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first with instant cached app-shell fallback for offline Android launches
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('/index.html')),
    );
    return;
  }

  // Static assets & fonts: cache-first with background refresh on cache miss
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
`;

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: swSource,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), memoryAtlasPwaSwPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
