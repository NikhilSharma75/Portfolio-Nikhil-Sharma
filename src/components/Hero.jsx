import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import Signal from "./Signal";
import useTyped from "../hooks/useTyped";
import { profile, roles } from "../data";

function Letters({ text, start = 0 }) {
  return (
    <span className="letters" aria-hidden="true">
      {text.split("").map((c, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${start + i * 50}ms` }}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const typed = useTyped(roles);
  return (
    <section id="top" className="hero">
      <Signal />
      <div className="wrap hero__inner">
        <p className="hero__role">
          <span className="pulse" aria-hidden="true" /> Full Stack Developer 
        </p>
        <h1 className="hero__name" aria-label="Nikhil Sharma">
          <Letters text="Nikhil" />
          <br />
          <Letters text="Sharma" start={320} />
        </h1>
        <p className="hero__lede">
          I build <span className="typed">{typed}</span><span className="caret" aria-hidden="true" /> with
          Next.js, TypeScript and the MERN stack, from the database to the interface.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">See my projects</a>
          <a className="btn btn--ghost" href="#contact">Get in touch</a>
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a className="icon-btn" href={"mailto:" + profile.email} aria-label="Email"><FaEnvelope /></a>
        </div>
        <p className="hero__hint">Move your pointer across the page to tune the signal.</p>
      </div>
    </section>
  );
}

