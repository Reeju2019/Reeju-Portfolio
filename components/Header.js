import Link from "next/link";
import { useRouter } from "next/router";

import { profile } from "../data/portfolioData";
import { isCurrent, navItems } from "./navItems";

const Header = () => {
  const { pathname } = useRouter();

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/90 backdrop-blur-lg">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="wordmark" aria-current={pathname === "/" ? "page" : undefined}>
          <strong>{profile.name.split(" ")[0]}</strong> {profile.name.split(" ")[1]}
          <span className="wordmark-dot" aria-hidden="true" />
        </Link>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {navItems.map(({ name, path }) => (
              <li key={path}>
                <Link
                  href={path}
                  className="nav-link"
                  aria-current={isCurrent(pathname, path) ? "page" : undefined}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
