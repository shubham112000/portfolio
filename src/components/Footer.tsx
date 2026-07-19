import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp;
        Tailwind.
      </div>
    </footer>
  );
}
