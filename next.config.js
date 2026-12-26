module.exports = {
    swcMinify: true,
    eslint: { ignoreDuringBuilds: true },
    images: {
        unoptimized: false,
        domains: [],
    },
    async redirects() {
        return [
          {
            source: '/blog',
            destination: '/',
            permanent: true,
          },
        ]
      },
};
