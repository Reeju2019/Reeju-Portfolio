import Link from "next/link";
import { useRouter } from "next/router";

import { isCurrent, navItems } from "./navItems";

// The phone navigation. Wider screens use the links in the header.
const Nav = () => {
  const { pathname } = useRouter();

  return (
    <nav className="dock md:hidden" aria-label="Main">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {navItems.map(({ name, path, icon: Icon }) => (
          <li key={path}>
            <Link
              href={path}
              className="dock-link"
              aria-current={isCurrent(pathname, path) ? "page" : undefined}
            >
              <Icon aria-hidden="true" className="text-xl" />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
