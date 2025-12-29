/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'showme.missouri.edu',
            port: '', 
          },
        ],
      },
};

export default nextConfig;