import useInView from "../hooks/useInView";
import useCountUp from "../hooks/useCountUp";

export default function Stat({ value, suffix, label, hue }) {
  const [ref, seen] = useInView(0.5);
  const n = useCountUp(value, seen);
  return (
    <div className="card stat" data-hue={hue} ref={ref}>
      <p className="stat__n">{n}{suffix}</p>
      <p className="stat__l">{label}</p>
    </div>
  );
}
