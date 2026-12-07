import useInView from "../hooks/useInView";
import SectionHead from "./SectionHead";
import { experience } from "../data";

export default function Experience() {
  const [ref, seen] = useInView(0.15);
  return (
    <section id="experience" className="section section--tint">
      <div className="wrap">
        <SectionHead title="Experience">Where I work on production software today.</SectionHead>
        <div className={"timeline" + (seen ? " timeline--in" : "")} ref={ref}>
          <span className="timeline__line" aria-hidden="true" />
          {experience.map((job) => (
            <article className="card job" data-hue="blue" key={job.company}>
              <span className="job__dot" aria-hidden="true" />
              <header className="job__head">
                <h3 className="job__role">{job.role}</h3>
                <p className="job__co">{job.company}</p>
                <p className="muted">{job.place}. {job.period}</p>
              </header>
              <ul className="job__points">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
