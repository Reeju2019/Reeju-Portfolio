import Link from "next/link";

import ContactBand from "../../components/ContactBand";
import SiteHead from "../../components/SiteHead";
import TagList from "../../components/TagList";
import { capabilities, profile } from "../../data/portfolioData";
import { getProject } from "../../data/projects";

const Skills = () => (
  <>
    <SiteHead
      title="Skills"
      path="/services"
      description={`Data engineering, automation, applied AI, and full-stack skills of ${profile.name}, each linked to a project that shows it.`}
    />
    <header className="shell pb-14 pt-12 sm:pt-20">
      <h1 className="page-title">From messy operational signals to systems people can trust.</h1>
      <p className="lead mt-6">
        Four things I do, each with projects where you can check the work.
      </p>
    </header>

    <div className="shell pb-16 lg:pb-24">
      {capabilities.map((capability) => (
        <section
          key={capability.title}
          className="grid gap-6 border-t border-line py-10 lg:grid-cols-[1fr_1.6fr] lg:gap-12 lg:py-14"
          aria-label={capability.title}
        >
          <h2 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            {capability.title}
          </h2>
          <div>
            <p className="max-w-2xl text-lg">{capability.description}</p>
            <div className="my-6">
              <TagList items={capability.skills} label={`${capability.title} tools`} />
            </div>
            <ul className="flex flex-wrap gap-x-6">
              {capability.evidence.map((slug) => (
                <li key={slug}>
                  <Link href={`/work/${slug}`} className="text-link">
                    {getProject(slug).title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>

    <ContactBand />
  </>
);

export default Skills;
