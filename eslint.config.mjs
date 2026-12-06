import { base, react, typescript } from "@spudly/eslint-config";

// Shared config: @spudly/eslint-config. This repo is a Next.js app, so it
// composes the subsets that match its code: the shared base, the React
// rules, and the TypeScript rules. There is no server package (no `node`),
// no Jest suite (no `jest`), and no React Native code. The Tailwind subset
// targets Tailwind v4 while this repo is on Tailwind v3, so it is not
// composed yet.
export default [
  {
    ignores: ["**/.next/**", "**/node_modules/**", "**/dist/**", "**/coverage/**"],
  },
  ...typescript,
  ...base,
  ...react,
];
