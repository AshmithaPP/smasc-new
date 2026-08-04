/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/about/about-trust',
        destination: '/about-trust',
        permanent: true,
      },
      {
        source: '/about/trust',
        destination: '/about-trust',
        permanent: true,
      },
      {
        source: '/about/management-desk',
        destination: '/management-desk',
        permanent: true,
      },
      {
        source: '/about/management-disk',
        destination: '/management-desk',
        permanent: true,
      },
      {
        source: '/management-disk',
        destination: '/management-desk',
        permanent: true,
      },
      {
        source: '/about/principal-message',
        destination: '/principal-message',
        permanent: true,
      },
      {
        source: '/about/principals-message',
        destination: '/principal-message',
        permanent: true,
      },
      {
        source: '/principals-message',
        destination: '/principal-message',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
