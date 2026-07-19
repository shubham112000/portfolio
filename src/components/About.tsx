import { profile } from "../data/profile";

export function About() {
  return (
    <section id="about" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-2xl font-bold text-slate-900">About</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
          {profile.about}
        </p>
      </div>
    </section>
  );
}
