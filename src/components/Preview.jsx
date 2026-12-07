import useInView from "../hooks/useInView";
import useScale from "../hooks/useScale";

/* A browser window showing the live site, or a drawn dashboard when there is no live URL. */
function Mock() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__side"><i /><i /><i /><i /></div>
      <div className="mock__main">
        <div className="mock__row"><b /><b /><b /></div>
        <div className="mock__bars">
          {[40, 72, 55, 88, 64, 95, 70].map((h, i) => (
            <span key={i} style={{ "--h": h + "%", "--i": i }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Preview({ name, url }) {
  const [vis, seen] = useInView(0.1, "200px");
  const [box, scale] = useScale(1280);
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "private project";

  return (
    <div className="browser" ref={vis}>
      <div className="browser__bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="browser__url">{host}</span>
      </div>
      <div className="browser__view" ref={box}>
        {url ? (
          seen && (
            <iframe
              src={url}
              title={`Live preview of ${name}`}
              loading="lazy"
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin allow-forms"
              style={{ transform: `scale(${scale})` }}
            />
          )
        ) : (
          <Mock />
        )}
      </div>
    </div>
  );
}
