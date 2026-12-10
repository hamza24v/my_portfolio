import { useEffect, useState } from "react";
import { nav } from "../content";
import SignalWave from "./SignalWave";

function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-lg font-medium tracking-tight text-paper">
          Hamza Shueib
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-sm text-mist transition-colors hover:text-paper">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn px-5 py-2.5">
          Get in touch
        </a>
      </div>
    </header>
  );
}

export default function Hero() {
  return (
    <>
      <Nav />
      <section id="top" className="hero relative flex flex-col overflow-hidden text-paper">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="wrap relative flex flex-1 flex-col justify-center pb-10 pt-28 sm:pt-36">
          <p className="eyebrow text-amber">Enterprise AI and live AI products · Columbus, Ohio</p>
          <h1 className="mt-6 max-w-4xl font-display text-[2.75rem] font-medium leading-[1.04] tracking-tight sm:text-7xl lg:text-[5.25rem]">
            AI that holds up <em className="font-normal italic text-mint">outside the demo.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            I&rsquo;m Hamza Shueib. By day I build and evaluate AI agents inside a public pension system, with
            people keeping the decision. On nights and weekends I build and run two live products: voice ordering
            for restaurants and live translation for Islamic gatherings.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="btn">
              Get in touch
            </a>
            <a href="#work" className="text-sm font-medium text-paper underline decoration-white/30 underline-offset-4 hover:decoration-amber">
              See the work
            </a>
          </div>
        </div>
        <div className="relative pb-8">
          <SignalWave />
        </div>
      </section>
    </>
  );
}
