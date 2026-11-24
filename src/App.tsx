import { useEffect } from "react";
import Scene from "./three/Scene";
import Navbar from "./components/Navbar";
import AskMe from "./components/AskMe";
import { About, Contact, Experience, Hero, Projects, Skills } from "./components/Sections";
import { Loader, ProjectModal, ShadowFx } from "./components/Overlays";
import { getState, pointer, scroll, setState } from "./state";
import "./App.css";

/** Maps window scroll to a continuous section index (0 → hero, 1 → about, …) for the camera. */
function useScrollProgress() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.scrollY + window.innerHeight * 0.5;
      const centers = els.map((el) => el.offsetTop + el.offsetHeight / 2);
      let p = 0;
      if (mid <= centers[0]) p = 0;
      else if (mid >= centers[centers.length - 1]) p = centers.length - 1;
      else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (mid >= centers[i] && mid < centers[i + 1]) {
            p = i + (mid - centers[i]) / (centers[i + 1] - centers[i]);
            break;
          }
        }
      }
      // hold the camera at each stop for a while before moving on
      const i = Math.floor(p);
      const f = p - i;
      const hold = 0.25;
      scroll.progress = i + Math.min(1, Math.max(0, (f - hold) / (1 - hold * 2)));
      const section = Math.round(p);
      if (getState().section !== section) setState({ section });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    // honour deep links like /#projects once the page has rendered
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);
}

/** Fade panels in as they enter the viewport. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("visible", e.isIntersecting)),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useScrollProgress();
  useReveal();
  useEffect(() => {
    document.fonts?.ready.then(() => setState({ fontsReady: true }));
  }, []);

  return (
    <>
      <Loader />
      <Scene />
      <Navbar />
      <main className="content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <ProjectModal />
      <AskMe />
      <ShadowFx />
    </>
  );
}
