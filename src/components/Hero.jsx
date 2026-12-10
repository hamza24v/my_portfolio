import { useEffect, useState } from "react";
import { nav } from "../content";
import { setMotionPaused, useMotionPaused } from "../motion";
import SignalWave from "./SignalWave";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <a href="#top" className="skip-link">
      Skip to content
    </a>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-sm" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" aria-label="Hamza Develops, back to top" className="flex items-center gap-3">
          <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9 flex-none">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#f6f2ea" strokeWidth="2.5" />
            <path d="M15 14l-6 6 6 6M25 14l6 6-6 6M22 12l-4 16" fill="none" stroke="#f6f2ea" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-lg font-medium tracking-tight text-[#c5e384]">Hamza Develops</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="inline-flex min-h-[44px] items-center text-[15px] text-mist transition-colors hover:text-paper">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn min-h-[44px] px-5 py-2.5">
          Start a project
        </a>
      </div>
    </header>
    </>
  );
}

export default function Hero() {
  const isPaused = useMotionPaused();
  return (
    <>
      <section id="top" tabIndex={-1} className="hero relative flex flex-col overflow-hidden text-paper">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="wrap relative flex flex-1 flex-col justify-center pb-10 pt-28 sm:pt-36">
          <p className="eyebrow text-amber">Hamza Shueib · AI and full-stack engineer</p>
          <h1 className="mt-6 max-w-4xl font-display text-[2.75rem] font-medium leading-[1.04] tracking-tight sm:text-7xl/none lg:text-[5.25rem]">
            AI that holds up <em className="font-normal italic text-mint">outside the demo.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl/7">
            I&rsquo;m Hamza Shueib. By day I build and evaluate AI agents inside a public pension system, with
            people keeping the decision. Outside work I build and operate ServeOS, voice ordering that is
            live in restaurants and cafés, and I take on a small number of freelance projects.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="btn">
              Start a project
            </a>
            <a href="#work" className="inline-flex min-h-[44px] items-center text-base font-medium text-paper underline decoration-white/50 underline-offset-4 hover:decoration-amber">
              See the work
            </a>
          </div>
        </div>
        <div className="relative pb-6">
          <SignalWave />
          <div className="wrap mt-3 flex justify-end">
            <button
              type="button"
              aria-pressed={isPaused}
              onClick={() => setMotionPaused(!isPaused)}
              className="min-h-[44px] rounded-full border border-white/40 px-4 text-sm font-medium text-paper hover:border-amber"
            >
              {isPaused ? "Play animations" : "Pause animations"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
