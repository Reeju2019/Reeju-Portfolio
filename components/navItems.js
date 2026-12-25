import {
  HiAcademicCap,
  HiEnvelope,
  HiRectangleGroup,
  HiUser,
  HiViewColumns,
} from "react-icons/hi2";

export const navItems = [
  { name: "Work", path: "/work", icon: HiViewColumns },
  { name: "About", path: "/about", icon: HiUser },
  { name: "Skills", path: "/services", icon: HiRectangleGroup },
  { name: "Credentials", path: "/credentials", icon: HiAcademicCap },
  { name: "Contact", path: "/contact", icon: HiEnvelope },
];

// Case studies under /work/... keep "Work" marked as current.
export const isCurrent = (pathname, path) =>
  pathname === path || pathname.startsWith(`${path}/`);
