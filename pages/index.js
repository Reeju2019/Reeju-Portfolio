import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

import ContactBand from "../components/ContactBand";
import ProjectRow from "../components/ProjectRow";
import SignalGraphic from "../components/SignalGraphic";
import SiteHead from "../components/SiteHead";
import {
  education,
  experience,
  impactMetrics,
  profile,
  socialLinks,
} from "../data/portfolioData";
import { projects } from "../data/projects";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Hamburg", addressCountry: "DE" },
  sameAs: socialLinks.map((link) => link.url),
};

const Home = () => (
  <>
    <SiteHead description="Data analyst, data engineer, and supply chain automation specialist in Hamburg building analytics, API workflows, and applied AI systems.">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </SiteHead>

    <section className="shell pt-12 sm:pt-20" aria-labelledby="home-title">
      <h1 id="home-title" className="hero-title">
        Data that explains.
        <span className="block text-accent">Automation that moves.</span>
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <p className="font-semibold text-white">{profile.role}</p>
          <p className="mt-2 text-lg">{profile.summary}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/work" className="button-primary">
            See my work
            <HiArrowRight aria-hidden="true" />
          </Link>
          <Link href="/about" className="button-secondary">
            Experience
          </Link>
        </div>
      </div>
    </section>

    <section className="shell pb-16 pt-12 lg:pb-24" aria-labelledby="impact-title">
      <h2 id="impact-title" className="sr-only">
        Results at Beiersdorf
      </h2>
      <div className="grid lg:grid-cols-[1.6fr_1fr]">
        <SignalGraphic outputs={impactMetrics.length} />
        <ul className="grid grid-cols-2 gap-x-6 lg:auto-rows-fr lg:grid-cols-1">
          {impactMetrics.map((metric) => (
            <li key={metric.label} className="result">
              <p className="font-semibold leading-snug text-white">
                <span className="mr-2 block text-3xl tracking-tight lg:inline">{metric.value}</span>
                {metric.label}
              </p>
              <p className="mt-1 text-sm">{metric.detail}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-sm lg:text-right">
        Results from supply chain planning work at Beiersdorf Shared Services.
      </p>
    </section>

    <section className="shell pb-16 lg:pb-24" aria-labelledby="work-title">
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="work-title" className="section-title">
          Selected work
        </h2>
        <Link href="/work" className="text-link">
          All {projects.length} projects
        </Link>
      </div>
      {projects
        .filter((project) => project.featured)
        .map((project) => (
          <ProjectRow key={project.slug} project={project} headingLevel="h3" />
        ))}
    </section>

    <section className="border-t border-line/70" aria-labelledby="path-title">
      <div className="shell grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-24">
        <div>
          <h2 id="path-title" className="section-title">
            Where I have worked and studied
          </h2>
          <Link href="/about" className="text-link mt-4">
            Read the details
          </Link>
        </div>
        <ol>
          <li className="path-item">
            <span className="font-semibold">{education.degree}</span>
            <span className="text-muted">{education.period}</span>
            <span className="text-muted sm:col-span-2">
              {education.institution}, {education.status.toLowerCase()}
            </span>
          </li>
          {experience.map((item) => (
            <li key={item.period} className="path-item">
              <span className="font-semibold">{item.role}</span>
              <span className="text-muted">{item.period}</span>
              <span className="text-muted sm:col-span-2">{item.organization}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <ContactBand />
  </>
);

export default Home;
