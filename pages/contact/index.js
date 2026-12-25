import { BsArrowUpRight } from "react-icons/bs";

import SiteHead from "../../components/SiteHead";
import { profile, socialLinks } from "../../data/portfolioData";

const Contact = () => (
  <section className="shell pb-20 pt-12 sm:pt-20" aria-labelledby="contact-title">
    <SiteHead
      title="Contact"
      path="/contact"
      description={`Contact ${profile.name} by email, LinkedIn, or GitHub.`}
    />
    <h1 id="contact-title" className="page-title">
      Let&apos;s talk.
    </h1>
    <p className="lead mt-6">
      For roles, projects, or technical questions about data, automation and
      applied AI, email is the most direct way. I am based in{" "}
      {profile.location}.
    </p>
    <a href={`mailto:${profile.email}`} className="contact-email">
      {profile.email}
    </a>
    <ul className="mt-12 max-w-xl border-b border-line">
      {socialLinks.map((link) => (
        <li key={link.url} className="border-t border-line">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[64px] items-center justify-between text-lg font-semibold transition-colors hover:text-accent"
          >
            {link.name}
            <BsArrowUpRight aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Contact;
