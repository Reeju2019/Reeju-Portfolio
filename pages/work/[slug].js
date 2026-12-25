import Link from "next/link";
import { useRouter } from "next/router";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";

import FlowDiagram from "../../components/FlowDiagram";
import Screenshots from "../../components/Screenshots";
import SiteHead from "../../components/SiteHead";
import TagList from "../../components/TagList";
import { getProject, projects } from "../../data/projects";

const CaseStudy = ({ slug }) => {
  const { basePath } = useRouter();
  const project = getProject(slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <SiteHead title={project.title} path={`/work/${slug}`} description={project.summary} />

      <header className="shell pt-8 sm:pt-12">
        <Link href="/work" className="text-link text-sm">
          <HiArrowLeft aria-hidden="true" />
          All projects
        </Link>
        <h1 className="page-title mt-6">{project.title}</h1>
        <p className="lead mt-6">{project.summary}</p>
        <dl className="mt-8 flex flex-col gap-x-12 gap-y-4 text-sm sm:flex-row">
          {[
            ["Type", project.kind],
            ["Year", project.year],
            ["My role", project.role],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="text-muted">{term}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3 empty:hidden">
          {project.demo && (
            // Not a Next.js page but a file in public/, so it needs a normal link.
            <a href={`${basePath}${project.demo.path}`} className="button-primary">
              {project.demo.label}
              <HiArrowRight aria-hidden="true" />
            </a>
          )}
          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noreferrer"
              className="button-secondary"
            >
              <BsGithub aria-hidden="true" />
              Source on GitHub
              <BsArrowUpRight className="text-sm" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </header>

      {project.images && <Screenshots images={project.images} />}

      <section className="mt-14 bg-raised" aria-labelledby="flow-title">
        <div className="shell py-12 sm:py-16">
          <h2 id="flow-title" className="mb-10 text-2xl font-semibold tracking-tight">
            How it works
          </h2>
          <FlowDiagram steps={project.flow} />
        </div>
      </section>

      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-20">
        <div className="space-y-10">
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
              <p className="mt-3 max-w-2xl text-lg">{section.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Design choices</h2>
            <ul className="prose-list mt-4 max-w-2xl space-y-3 text-lg">
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Limits</h2>
            <p className="mt-3 max-w-2xl text-lg">{project.limits}</p>
          </section>
        </div>

        <aside className="space-y-10" aria-label="Project facts">
          <ul className="border-b border-line">
            {project.highlights.map((item) => (
              <li key={item.label} className="border-t border-line py-4">
                <span className="block text-3xl font-semibold tracking-tight">{item.value}</span>
                <span className="text-sm text-muted">{item.label}</span>
              </li>
            ))}
          </ul>
          <div>
            <h2 className="mb-4 font-semibold">Built with</h2>
            <TagList items={project.tech} label="Technologies" />
          </div>
        </aside>
      </div>

      <nav className="band" aria-label="Next project">
        <Link href={`/work/${next.slug}`} className="shell group block py-12">
          <span className="text-sm text-muted">Next project</span>
          <span className="mt-1 flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {next.title}
            <HiArrowRight
              className="shrink-0 text-accent transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </Link>
      </nav>
    </article>
  );
};

export const getStaticPaths = () => ({
  paths: projects.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps = ({ params }) => ({ props: { slug: params.slug } });

export default CaseStudy;
