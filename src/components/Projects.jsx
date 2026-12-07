import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead title="Projects">
          Each card shows the live site. Open it to use the app, or read the code on GitHub.
        </SectionHead>
        <div className="grid">
          {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
