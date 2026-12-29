import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pb-20 pt-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.title}.
        </p>
        <a href="#top" className="hover:text-text">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
