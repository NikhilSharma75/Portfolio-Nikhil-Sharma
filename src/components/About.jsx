import useInView from "../hooks/useInView";
import useTilt from "../hooks/useTilt";
import SectionHead from "./SectionHead";
import Stat from "./Stat";
import { profile, education, skills, stats } from "../data";



function SkillCard({ group, hue, items, delay }) {
  const tilt = useTilt(5);
  return (
    <article className="card skill tilt" data-hue={hue} style={{ "--d": delay + "ms" }} {...tilt}>
      <h3 className="skill__title">{group}</h3>
      <ul className="chips">
        {items.map((it) => <li className="chip" key={it}>{it}</li>)}
      </ul>
    </article>
  );
}



export default function About() {
  const [ref, seen] = useInView(0.1);
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead title="Built on signals, shipped as software">
          {profile.summary}
        </SectionHead>

        <div className="stats">
          {stats.map((s) => <Stat key={s.label} {...s} />)}
        </div>

        <div className={"about" + (seen ? " about--in" : "")} ref={ref}>
          <article className="card edu" data-hue="gold">
            <h3 className="skill__title">Education</h3>
            <p className="edu__degree">{education.degree}</p>
            <p>{education.school}</p>
            <p className="muted">{education.place}, {education.years}</p>
            <p className="edu__cgpa">CGPA {education.cgpa}</p>
          </article>
          {skills.map((s, i) => <SkillCard key={s.group} {...s} delay={i * 90} />)}
        </div>
      </div>
    </section>
  );
}
