import { useState } from "react";
import { FaArrowUpRightFromSquare, FaGithub, FaChevronDown } from "react-icons/fa6";
import useTilt from "../hooks/useTilt";
import Preview from "./Preview";
import { profile } from "../data";

export default function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);
  const tilt = useTilt(4);
  const panel = "details-" + p.id;

  return (
    <article className="card project tilt" data-hue={p.hue} {...tilt}>
      <Preview name={p.name} url={p.live} />
      <div className="project__body">
        <p className="project__kind">{p.kind}</p>
        <h3 className="project__name">{p.name}</h3>
        <p>{p.blurb}</p>
        {p.stack.length > 0 && (
          <ul className="chips">
            {p.stack.map((s) => <li className="chip" key={s}>{s}</li>)}
          </ul>
        )}

        <button
          className="more"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen(!open)}
        >
          {open ? "Hide details" : "Show details"} <FaChevronDown aria-hidden="true" />
        </button>
        <div className={"fold" + (open ? " fold--open" : "")} id={panel}>
          <ul className="project__points">
            {p.points.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <div className="project__links">
          {p.live && (
            <a className="btn btn--primary" href={p.live} target="_blank" rel="noreferrer">
              <FaArrowUpRightFromSquare aria-hidden="true" /> Open live app
            </a>
          )}
          <a className="btn btn--ghost" href={p.code || profile.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" /> {p.code ? "Source code" : "My GitHub"}
          </a>
        </div>
      </div>
    </article>
  );
}
