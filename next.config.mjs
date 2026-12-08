/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.BUILD_STANDALONE ? { output: 'standalone' } : {}), // Docker usa standalone; Netlify não
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: '6mb' } }, // fotos pelo painel (Netlify aceita até 6 MB por envio)
  trailingSlash: true,
  async redirects() {
    // URLs antigas da Nuvemshop que mudaram de nome
    return [
      { source: '/bermudas/sarja1/', destination: '/bermudas/sarja/', permanent: true },
      { source: '/bermudas/linho1/', destination: '/bermudas/linho/', permanent: true },
      { source: '/bermudas/jeans1/', destination: '/bermudas/jeans/', permanent: true },
      { source: '/black-week/', destination: '/calcados/', permanent: false },
      { source: '/admin/cupons/', destination: '/admin/descontos/', permanent: true },
    ];
  },
};
export default nextConfig;
