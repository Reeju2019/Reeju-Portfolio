import Link from "next/link";

import { profile } from "../data/portfolioData";

const ContactBand = () => (
  <section className="band" aria-labelledby="contact-band">
    <div className="shell flex flex-col gap-6 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
      <h2 id="contact-band" className="max-w-xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
        Have a role or a data problem in mind? Write to me.
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={`mailto:${profile.email}`} className="button-primary">
          Send an email
        </a>
        <Link href="/contact" className="button-secondary">
          Other ways to reach me
        </Link>
      </div>
    </div>
  </section>
);

export default ContactBand;
