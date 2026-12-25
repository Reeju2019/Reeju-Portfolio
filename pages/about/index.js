import Link from "next/link";

import ContactBand from "../../components/ContactBand";
import SiteHead from "../../components/SiteHead";
import TagList from "../../components/TagList";
import { education, experience, profile, skillGroups } from "../../data/portfolioData";

const About = () => (
  <>
    <SiteHead
      title="About"
      path="/about"
      description={`Experience, education, and data and automation skills of ${profile.name}.`}
    />
    <header className="shell pb-14 pt-12 sm:pt-20">
      <h1 className="page-title">Turning complex operational data into clear, reliable systems.</h1>
      <p className="lead mt-6">{profile.summary}</p>
    </header>

    <section className="shell pb-16 lg:pb-24" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title mb-10">
        Experience
      </h2>
      <ol>
        {experience.map((item) => (
          <li
            key={item.period}
            className="grid gap-4 border-t border-line py-10 lg:grid-cols-[1fr_2.2fr] lg:gap-12"
          >
            <div className="text-sm text-muted">
              <p className="font-semibold text-white">{item.period}</p>
              <p className="mt-1">{item.type}</p>
              <p>{item.location}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold leading-snug sm:text-2xl">{item.role}</h3>
              <p className="mt-1 text-white">{item.organization}</p>
              <p className="mt-4 max-w-2xl">{item.summary}</p>
              <ul className="prose-list my-6 max-w-2xl space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <TagList items={item.technologies} label={`Technologies used as ${item.role}`} />
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="bg-raised" aria-labelledby="education-title">
      <div className="shell grid gap-6 py-14 lg:grid-cols-[1fr_2.2fr] lg:gap-12 lg:py-20">
        <h2 id="education-title" className="section-title">
          Education
        </h2>
        <div>
          <h3 className="text-xl font-semibold leading-snug sm:text-2xl">{education.degree}</h3>
          <p className="mt-1 text-white">{education.institution}</p>
          <p className="mt-1">
            {education.period}. Final grade {education.grade.split(" ·")[0]} on the German scale.
          </p>
          <p className="mt-4 max-w-2xl">Thesis: {education.thesis}</p>
          <Link href="/credentials" className="text-link mt-3">
            Certificates and publications
          </Link>
        </div>
      </div>
    </section>

    <section className="shell py-16 lg:py-24" aria-labelledby="toolkit-title">
      <h2 id="toolkit-title" className="section-title mb-10">
        Tools I work with
      </h2>
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.title}>
            <h3 className="mb-4 font-semibold">{group.title}</h3>
            <TagList items={group.skills} label={group.title} />
          </section>
        ))}
      </div>
    </section>

    <ContactBand />
  </>
);

export default About;
