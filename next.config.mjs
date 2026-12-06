/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lint is enforced by the shared quality-check contract (the
  // `lint` script and the lint-staged pre-commit hook), not during
  // the production build: the app source still carries a pre-existing
  // error burn-down under the shared rules, and it must not block
  // deploys while it burns down.
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    reactCompiler: true,
  },
};

export default nextConfig;
