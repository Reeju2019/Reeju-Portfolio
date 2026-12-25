import ContactBand from "../../components/ContactBand";
import ProjectRow from "../../components/ProjectRow";
import SiteHead from "../../components/SiteHead";
import { projects } from "../../data/projects";

const Work = () => (
  <>
    <SiteHead
      title="Work"
      path="/work"
      description="Data engineering, applied AI, and app projects by Reeju Bhattacherji, with how each one works and what it does not do yet."
    />
    <header className="shell pb-12 pt-12 sm:pt-20">
      <h1 className="page-title">Projects, and how they work.</h1>
      <p className="lead mt-6">
        Each one has a short case study: the problem, the design, and what it
        does not do yet.
      </p>
    </header>
    <div className="shell pb-16">
      {projects.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </div>
    <ContactBand />
  </>
);

export default Work;
