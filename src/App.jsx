import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </ThemeProvider>
  );
}
