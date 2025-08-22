// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import legacy from '@vitejs/plugin-legacy'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     legacy({
//     targets: ['defaults', 'not IE 11', 'ios >= 14', 'Android >= 7'] 
//     })
//   ],
// })

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: ['defaults', 'not IE 11', 'ios >= 14', 'Android >= 7'],
    }),
  ],
  base: './',
  // --- THIS IS THE NEW SECTION ---
  build: {
    rollupOptions: {
      output: {
        // This function is called for every single module in your project.
        // It lets you decide which "chunk" it should belong to.
        manualChunks(id) {
          // If the module's path includes 'node_modules'...
          if (id.includes('node_modules')) {
            // And if it's the specific large library we want to isolate...
            if (id.includes('google-libphonenumber')) {
              // ...then put it in a separate chunk named 'vendor-libphonenumber'.
              return 'vendor-libphonenumber';
            }
            // You could add other rules here for other large libraries
            // For example, put react and react-dom into their own chunk.
            else if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
          }
        },
      },
    },
  },
});
