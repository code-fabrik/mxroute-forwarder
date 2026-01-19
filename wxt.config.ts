import { defineConfig } from 'wxt';
import tailwindcss from "@tailwindcss/vite";

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-svelte', '@wxt-dev/auto-icons'],
  manifest: {
    name: 'MXroute Forwarder',
    permissions: ['storage'],
    host_permissions: ['https://api.mxroute.com/*'],
    browser_specific_settings: {
      gecko: {
        id: "mxroute-forwarder@code-fabrik.ch",
        data_collection_permissions: {
          "required": ["none"]
        }
      }
    }
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
});
