import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { useTheme } from "../context/ThemeContext";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const onClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button
      className="toggle"
      onClick={onClick}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      <span className="toggle__icon" key={theme}>
        {theme === "dark" ? <FaSun /> : <FaMoon />}
      </span>
    </button>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"nav" + (scrolled ? " nav--solid" : "")}>
      <div className="wrap nav__row">
        <a href="#top" className="brand" aria-label="Nikhil Sharma, back to top">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="32" height="32">
              <defs>
                <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--blue)" />
                  <stop offset="1" stopColor="var(--cyan)" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="18" fill="url(#bm)" />
              <path d="M6 34 Q14 8 22 34 T38 34 T58 34" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>
          <span>Nikhil Sharma</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <ThemeToggle />
      </div>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
