import { useEffect, useState } from "react";
import { useMotionPaused } from "../motion";
import { projects } from "../content";
import Reveal from "./Reveal";

// Both screens are drawn in HTML and CSS. The Fahm AI lines are the sample
// lines its own site uses; the ServeOS exchange is an illustration.
const captions = [
  { label: "English", text: "Welcome to this blessed gathering.", lang: "en", dir: "ltr" },
  { label: "اردو", text: "اس مبارک مجلس میں خوش آمدید", lang: "ur", dir: "rtl" },
];

function FahmScreen() {
  const [index, setIndex] = useState(0);
  const [isShown, setIsShown] = useState(true);

  const isPaused = useMotionPaused();

  useEffect(() => {
    if (isPaused) return;
    let swap;
    const timer = setInterval(() => {
      setIsShown(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % captions.length);
        setIsShown(true);
      }, 450);
    }, 3800);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, [isPaused]);

  const caption = captions[index];

  return (
    <div aria-hidden="true" className="rounded-2xl bg-[#081d17] p-5 shadow-2xl shadow-black/30 ring-1 ring-white/10 sm:p-7">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-emerald-100">
        <span>Main hall display</span>
        <span className="flex items-center gap-2 text-mint">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
          Live
        </span>
      </div>
      <p lang="ar" dir="rtl" className="mt-8 text-right text-2xl leading-loose text-paper sm:text-3xl">
        أَهْلًا بِكُمْ فِي هَذَا الْمَجْلِسِ الْمُبَارَكِ
      </p>
      <div className="mt-6 border-t border-white/10 pt-5">
        <div className={`caption-swap min-h-[5.5rem] ${isShown ? "opacity-100" : "opacity-0"}`}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber">{caption.label}</p>
          <p lang={caption.lang} dir={caption.dir} className="mt-2 text-xl leading-relaxed text-paper sm:text-2xl">
            {caption.text}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["English", "اردو", "Soomaali", "Türkçe", "বাংলা"].map((language) => (
          <span key={language} className="chip border-white/30 text-emerald-100">
            {language}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServeScreen() {
  return (
    <div aria-hidden="true" className="rounded-2xl bg-deep p-5 shadow-2xl shadow-black/30 ring-1 ring-white/10 sm:p-7">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-mist">
        <span>Guest ordering · Table 12</span>
        <span className="flex h-4 items-center gap-[3px]">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <span key={i} className="voice-bar h-full w-[3px] rounded-full bg-amber" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </span>
      </div>
      <div className="mt-6 space-y-3 text-sm sm:text-base">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-panel px-4 py-3 text-paper">
          Can I get an iced latte and a chicken wrap?
        </p>
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-amber px-4 py-3 text-ink">
          Added both. Would you like oat milk in the latte?
        </p>
      </div>
      <div className="mt-6 rounded-xl border border-white/10 bg-ink/60 p-4">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-mist">
          <span>Your order</span>
          <span className="text-mint">Sent to the counter</span>
        </div>
        <ul className="mt-3 space-y-2 text-sm text-paper">
          <li className="flex justify-between">
            <span>Iced latte</span>
            <span className="text-mist">× 1</span>
          </li>
          <li className="flex justify-between">
            <span>Chicken wrap</span>
            <span className="text-mist">× 1</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

const screens = { fahm: FahmScreen, serveos: ServeScreen };

function Project({ project, isFlipped }) {
  const Screen = screens[project.id];
  return (
    <Reveal as="article" className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={isFlipped ? "lg:order-2" : ""}>
        <p className="eyebrow text-pine">{project.tag}</p>
        <h3 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">{project.name}</h3>
        <p className="mt-2 text-lg text-stone">{project.headline}</p>
        <p className="mt-5 leading-relaxed text-char">{project.body}</p>
        <ul className="mt-5 space-y-3">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed text-char">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1.5 h-3.5 w-3.5 flex-none text-pine">
                <path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        {project.stack.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="chip border-char/30 bg-white/70 text-char">
                {item}
              </span>
            ))}
          </div>
        )}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-semibold text-char underline decoration-pine/40 underline-offset-4 hover:decoration-pine"
        >
          Visit {project.hrefLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className={isFlipped ? "lg:order-1" : ""}>
        <Screen />
        <p className="mt-3 text-center text-sm text-stone">{project.screenNote}</p>
      </div>
    </Reveal>
  );
}


export default function Work() {
  return (
    <section id="work" className="bg-sand py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-pine">Products</p>
          <h2 className="h2 mt-4 max-w-3xl">Two products I build and operate.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone">
            Both work on speech as it is spoken. One takes orders with it, the other translates it for a room.
          </p>
        </Reveal>
        <div className="mt-16 space-y-20 sm:space-y-28">
          {projects.map((project, i) => (
            <Project key={project.id} project={project} isFlipped={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
