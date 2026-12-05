import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Injects Google Tag Manager only when VITE_GTM_ID is set (e.g. GTM-XXXXXXX).
function gtm(id) {
  return {
    name: 'inject-gtm',
    transformIndexHtml(html) {
      if (!id) return html;
      const head = `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`;
      const body = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;
      return html.replace('<head>', `<head>\n    ${head}`).replace(/<body>/, `<body>\n    ${body}`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), gtm(env.VITE_GTM_ID)],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
        },
      },
    },
  };
});
