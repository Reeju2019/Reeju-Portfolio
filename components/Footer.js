import { profile, socialLinks } from "../data/portfolioData";

const Footer = () => (
  <footer className="border-t border-line/70">
    <div className="shell flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        {profile.name}, {profile.location}
      </p>
      <ul className="flex flex-wrap gap-x-6">
        <li>
          <a className="text-link" href={`mailto:${profile.email}`}>
            Email
          </a>
        </li>
        {socialLinks.map((link) => (
          <li key={link.url}>
            <a className="text-link" href={link.url} target="_blank" rel="noreferrer">
              {link.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
