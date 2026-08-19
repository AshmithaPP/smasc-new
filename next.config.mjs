/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/admission/form',
        destination: '/admission-form',
        permanent: true,
      },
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
        destination: '/about-college',
        permanent: true,
      },
      {
        source: '/about/principals-message',
        destination: '/about-college',
        permanent: true,
      },
      {
        source: '/principals-message',
        destination: '/about-college',
        permanent: true,
      },
      {
        source: '/principal-message',
        destination: '/about-college',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
