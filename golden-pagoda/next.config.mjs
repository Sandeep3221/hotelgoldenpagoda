export default {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...['about', 'rooms', 'explore', 'contact', 'live-conditions'].map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
      { source: '/rooms/:slug.html', destination: '/rooms/:slug', permanent: true },
      { source: '/explore/:slug.html', destination: '/explore/:slug', permanent: true },
    ];
  },
};
