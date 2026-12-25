import { BsArrowUpRight } from "react-icons/bs";

import ContactBand from "../../components/ContactBand";
import SiteHead from "../../components/SiteHead";
import { credentials, education, profile } from "../../data/portfolioData";

const { certification, publications, recognition } = credentials;

const Group = ({ id, title, children }) => (
  <section
    className="grid gap-6 border-t border-line py-10 lg:grid-cols-[1fr_2.2fr] lg:gap-12 lg:py-14"
    aria-labelledby={id}
  >
    <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">
      {title}
    </h2>
    <div className="space-y-8">{children}</div>
  </section>
);

const EvidenceLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-link">
    {children}
    <BsArrowUpRight className="text-xs" aria-hidden="true" />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

const Credentials = () => (
  <>
    <SiteHead
      title="Credentials"
      path="/credentials"
      description={`Degree, certificate, publications, and recognition of ${profile.name}.`}
    />
    <header className="shell pb-14 pt-12 sm:pt-20">
      <h1 className="page-title">Degree, certificate and publications.</h1>
    </header>

    <div className="shell pb-16">
      <Group id="degree" title="Degree">
        <div>
          <h3 className="text-xl font-semibold leading-snug">{education.degree}</h3>
          <p className="mt-1">
            {education.institution}, {education.location}
          </p>
          <dl className="my-6 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-3">
            {[
              ["Period", education.period],
              ["Final grade", education.grade.split(" ·")[0]],
              ["Credits", education.credits.replace(" completed", "")],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-2xl">Thesis: {education.thesis}</p>
        </div>
      </Group>

      <Group id="certificate" title="Certificate">
        <div>
          <h3 className="text-xl font-semibold leading-snug">{certification.title}</h3>
          <p className="mt-1">
            {certification.issuer}, {certification.year}
          </p>
          <p className="mt-3 max-w-2xl">{certification.description}</p>
          <EvidenceLink href={certification.url}>View the certificate</EvidenceLink>
        </div>
      </Group>

      <Group id="publications" title="Publications">
        {publications.map((item) => (
          <div key={item.title}>
            <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-1">
              {item.publication}, {item.year}
            </p>
            <EvidenceLink href={item.url}>
              Read the paper<span className="sr-only">: {item.title}</span>
            </EvidenceLink>
          </div>
        ))}
      </Group>

      <Group id="recognition" title="Recognition">
        {recognition.map((item) => (
          <div key={item.title}>
            <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-1">
              {item.organization}, {item.year}
            </p>
            <p className="mt-3 max-w-2xl">{item.description}</p>
          </div>
        ))}
      </Group>
    </div>

    <ContactBand />
  </>
);

export default Credentials;
