import { profile } from "../data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Get in touch</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Interested in working together or want to see more? Reach out — I&apos;m
          happy to chat.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          {profile.email}
        </a>
        <ul className="mt-8 flex justify-center gap-6 text-sm font-medium text-slate-600">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded transition-colors hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
