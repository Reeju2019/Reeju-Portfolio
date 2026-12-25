import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

import FlowDiagram from "./FlowDiagram";

const ProjectRow = ({ project, headingLevel: Heading = "h2" }) => (
  <article className="project-row group">
    <div>
      <Heading className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
        <Link href={`/work/${project.slug}`} className="project-link">
          {project.title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm text-muted">
        {project.kind}, {project.year}
      </p>
      <p className="mt-4 max-w-xl">{project.summary}</p>
      <p className="mt-5 inline-flex items-center gap-2 font-semibold text-accent" aria-hidden="true">
        Read the case study
        <HiArrowRight className="transition-transform group-hover:translate-x-1" />
      </p>
    </div>
    <div className="project-visual">
      {project.images ? (
        <div className="flex justify-center gap-4">
          {project.images.slice(0, 2).map((image) => (
            <Image key={image.alt} src={image.src} alt="" className="w-32 rounded-xl sm:w-36" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
          <p className="text-sm">
            <span className="block text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {project.highlights[0].value}
            </span>
            <span className="mt-2 block">{project.highlights[0].label}</span>
          </p>
          <FlowDiagram steps={project.flow} compact />
        </div>
      )}
    </div>
  </article>
);

export default ProjectRow;
