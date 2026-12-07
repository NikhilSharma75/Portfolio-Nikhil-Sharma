import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
