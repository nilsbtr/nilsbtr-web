/*
 * Content of the home page, copied from the Next.js app (src/config, src/features/social,
 * src/features/stack) so the prototype stands on its own.
 */
import {
  BlueskyIcon,
  GithubIcon,
  InstagramIcon,
  MusicNote01Icon,
  NewTwitterIcon,
  SpotifyIcon,
} from "@hugeicons/core-free-icons";
import {
  type SimpleIcon,
  siAstro,
  siDocker,
  siFastapi,
  siGithub,
  siGo,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

import type { HugeIcon } from "../lib/hugeicon";

export const siteConfig = {
  name: "Nils Böttcher",
  handle: "nilsbtr",
  description:
    "Personal website of Nils Böttcher — developer & creator. Find my projects, social links, and more.",
  locale: "en_US",
  twitterHandle: "@digitalstave",
  themeColor: { light: "#f0ede4", dark: "#1a1917" },
} as const;

export type NavItem = { href: string; label: string; disabled?: boolean };

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/social", label: "Social" },
  { href: "/stack", label: "Stack" },
  { href: "/projects", label: "Projects", disabled: true },
  { href: "/blog", label: "Blog", disabled: true },
];

export const LEGAL_NAV_ITEMS: readonly NavItem[] = [{ href: "/datenschutz", label: "Datenschutz" }];

export type Social = { name: string; href: string; icon: HugeIcon };

export const SOCIALS: readonly Social[] = [
  { name: "Instagram", href: "https://instagram.com/nilsbttr", icon: InstagramIcon },
  { name: "Github", href: "https://github.com/nilsbtr", icon: GithubIcon },
  {
    name: "Spotify",
    href: "https://open.spotify.com/user/0hxq229m6k3sbxi4q4mjk3n91",
    icon: SpotifyIcon,
  },
  { name: "stats.fm", href: "https://stats.fm/nilsbtr", icon: MusicNote01Icon },
  { name: "Twitter", href: "https://twitter.com/digitalstave", icon: NewTwitterIcon },
  { name: "Bluesky", href: "https://bsky.app/profile/nilsbtr.bsky.social", icon: BlueskyIcon },
];

export type Tech = { name: string; href: string; mark: SimpleIcon };

export const FEATURED: readonly Tech[] = [
  { name: "TypeScript", href: "https://www.typescriptlang.org", mark: siTypescript },
  { name: "React", href: "https://react.dev", mark: siReact },
  { name: "Next.js", href: "https://nextjs.org", mark: siNextdotjs },
  { name: "Astro", href: "https://astro.build", mark: siAstro },
  { name: "Tailwind CSS", href: "https://tailwindcss.com", mark: siTailwindcss },
  { name: "Go", href: "https://go.dev", mark: siGo },
  { name: "Python", href: "https://www.python.org", mark: siPython },
  { name: "FastAPI", href: "https://fastapi.tiangolo.com", mark: siFastapi },
  { name: "PostgreSQL", href: "https://www.postgresql.org", mark: siPostgresql },
  { name: "Docker", href: "https://www.docker.com", mark: siDocker },
  { name: "GitHub", href: "https://github.com/nilsbtr", mark: siGithub },
  { name: "Vercel", href: "https://vercel.com", mark: siVercel },
];
