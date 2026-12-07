import { skills } from "../data";

export default function Marquee() {
  const all = skills.flatMap((g) => g.items.map((name) => ({ name, hue: g.hue })));
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track" aria-hidden="true">
        {[...all, ...all].map((s, i) => (
          <span className="marquee__item" data-hue={s.hue} key={i}>
            <i /> {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
