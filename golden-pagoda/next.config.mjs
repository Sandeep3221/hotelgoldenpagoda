import os from 'node:os';

const lanHosts = Object.values(os.networkInterfaces())
  .flat()
  .filter((iface) => iface && iface.family === 'IPv4' && !iface.internal)
  .map((iface) => iface.address);

export default {
  allowedDevOrigins: Array.from(
    new Set(['192.168.244.34', '192.168.*.*', '10.*.*.*', '127.0.0.1', ...lanHosts]),
  ),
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
