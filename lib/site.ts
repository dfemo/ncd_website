export const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL ?? "http://localhost:3001";
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; description: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About NCD",
    href: "/about",
    children: [
      { label: "The District Chairman", href: "/about/district-chairman", description: "A word from our chairman" },
      { label: "The District Secretary", href: "/about/district-secretary", description: "Coordination and records" },
      { label: "Branches", href: "/about/branches", description: "Find a youth fellowship near you" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Media", href: "/media" },
  { label: "Youth Speaks", href: "/youth-speaks" },
];
