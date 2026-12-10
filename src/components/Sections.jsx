import { education, enterprise, experience, principles, process, services, skills, testimonials } from "../content";
import Reveal from "./Reveal";

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-pine">Services</p>
          <h2 className="h2 mt-4 max-w-3xl">What I can build for you.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone">
            I take on a small number of freelance projects for teams and founders. Each service below is
            something I have already done for a client or in my own products.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80} className="flex flex-col rounded-2xl border border-char/20 bg-white/60 p-7">
              <h3 className="font-display text-2xl font-medium leading-snug">{item.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-char">{item.body}</p>
              <p className="mt-5 border-t border-char/20 pt-4 text-sm leading-relaxed text-stone">
                <span className="font-mono text-[13px] uppercase tracking-[0.18em] text-pine">Proof </span>
                {item.proof}
              </p>
            </Reveal>
          ))}
        </div>
        <ol className="mt-14 grid gap-8 sm:grid-cols-3">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="border-t border-char/20 pt-5">
              <p className="font-mono text-sm font-medium text-pine">0{i + 1}</p>
              <h3 className="mt-2 font-display text-xl font-medium">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-stone">{step.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12">
          <a href="#contact" className="btn bg-char text-paper">
            Start a project
          </a>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-stone">
            Freelance work is separate from my day job. I do it on my own time and equipment, and I do not take
            projects from public retirement systems, government agencies, or anyone who does business with my
            employer.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Enterprise() {
  return (
    <section id="enterprise" className="bg-ink py-20 text-paper sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-amber">Enterprise AI</p>
          <h2 className="h2 mt-4 max-w-3xl">The day job: AI inside a public pension system.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{enterprise.role}.</p>
          <p className="mt-1 font-mono text-sm text-mist">{enterprise.note}</p>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {enterprise.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 80} className="flex flex-col bg-deep p-7">
              <h3 className="font-display text-xl font-medium leading-snug">{item.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mist">{item.body}</p>
              {item.status && (
                <p className="mt-5 w-fit rounded-full border border-amber/60 px-3 py-1.5 text-sm font-medium text-amber">
                  Status: {item.status}
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-pine">Approach</p>
          <h2 className="h2 mt-4 max-w-3xl">How I decide what AI should and should not do.</h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="border-t border-char/20 pt-5">
              <h3 className="font-display text-xl font-medium leading-snug">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-stone">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-sand py-20 sm:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow text-pine">Experience</p>
            <h2 className="h2 mt-4">Where I have worked.</h2>
          </Reveal>
          <ol className="mt-10">
            {experience.map((job) => (
              <Reveal as="li" key={job.role + job.dates} className="grid gap-1 border-t border-char/15 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="font-mono text-sm font-medium leading-6 text-char">{job.dates}</p>
                <div>
                  <h3 className="font-semibold">
                    {job.role} <span className="font-normal text-stone">· {job.org}</span>
                  </h3>
                  {job.body && <p className="mt-2 text-[15px] leading-relaxed text-char">{job.body}</p>}
                  {job.points && (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-char marker:text-pine">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {job.why && (
                    <p className="mt-4 border-l-2 border-pine/50 pl-4 text-[15px] leading-relaxed text-char">
                      <span className="font-semibold">Why it mattered.</span> {job.why}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="lg:pt-24">
          <h3 className="eyebrow text-pine">Education</h3>
          <ul className="mt-4 space-y-2 text-[15px] text-char">
            {education.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {skills.map((group) => (
            <div key={group.label} className="mt-9">
              <h3 className="eyebrow text-pine">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip border-char/30 bg-white/70 text-char">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-pine">In their words</p>
          <h2 className="h2 mt-4 max-w-3xl">From people I have worked with.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal as="figure" key={item.name} delay={i * 80} className="flex flex-col rounded-2xl border border-char/20 bg-white/60 p-7">
              <blockquote className="flex-1 font-display text-xl leading-snug">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{item.name}</span>
                <span className="block text-stone">{item.title}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
