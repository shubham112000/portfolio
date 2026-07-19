import { profile } from "../data/profile";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">
        {profile.role}
      </p>
      <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
        Hi, I&apos;m {profile.name}.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          View my work
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
