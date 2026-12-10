import { useState } from "react";
import emailjs from "@emailjs/browser";
import { links } from "../content";
import Reveal from "./Reveal";

const empty = { name: "", email: "", message: "", website: "" };
const field =
  "mt-2 w-full rounded-lg border border-white/40 bg-ink/60 px-4 py-3 text-paper placeholder:text-mist/50 focus:border-amber focus:outline-hidden";

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Bots fill the hidden "website" field; people never see it.
    if (form.website) {
      setForm(empty);
      setStatus("sent");
      return;
    }
    setStatus("sending");
    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setForm(empty);
          setStatus("sent");
        },
        (error) => {
          console.error(error);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="bg-ink py-20 text-paper sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow text-amber">Contact</p>
          <h2 className="h2 mt-4">Have a project that has to work? Let&rsquo;s talk.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
            Tell me what you need built, fixed or made faster, and by when. Hiring for a role? Write to me here too.
          </p>
          <div className="mt-6 flex gap-8 text-base font-medium">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline decoration-white/50 underline-offset-4 hover:decoration-amber">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline decoration-white/50 underline-offset-4 hover:decoration-amber">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="rounded-2xl bg-deep p-6 ring-1 ring-white/10 sm:p-8">
            <label className="hidden" aria-hidden="true">
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
            </label>
            <label className="block text-sm font-medium">
              Your name
              <input type="text" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={field} />
            </label>
            <label className="mt-5 block text-sm font-medium">
              Your email
              <input type="email" name="email" required autoComplete="email" value={form.email} onChange={onChange} className={field} />
            </label>
            <label className="mt-5 block text-sm font-medium">
              Message
              <textarea name="message" required rows={5} value={form.message} onChange={onChange} className={field} />
            </label>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "sending"} className="btn disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" className="text-sm">
                {status === "sent" && <span className="text-mint">Thank you. Your message is on its way.</span>}
                {status === "error" && (
                  <span className="text-amber">
                    That did not send. Please message me on{" "}
                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                      LinkedIn
                    </a>{" "}
                    instead.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
      <footer className="wrap mt-20 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-sm text-mist">
        <span>© 2026 Hamza Shueib · Hamza Develops</span>
        <span>Every visual on this page is drawn in code.</span>
      </footer>
    </section>
  );
}
