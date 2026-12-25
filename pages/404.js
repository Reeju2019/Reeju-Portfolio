import Link from "next/link";

import SiteHead from "../components/SiteHead";

const NotFound = () => (
  <section className="shell py-24 sm:py-32">
    <SiteHead title="Page not found" description="This page does not exist." />
    <h1 className="page-title">This page does not exist.</h1>
    <p className="lead mt-6">The link may be old, or the address may have a typo.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Link href="/" className="button-primary">
        Go to the start page
      </Link>
      <Link href="/work" className="button-secondary">
        See the projects
      </Link>
    </div>
  </section>
);

export default NotFound;
