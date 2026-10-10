import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-900/40 light:border-neutral-200 bg-neutral-950/20 light:bg-neutral-50 py-12 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side: Copyright */}
        <p className="text-xs text-neutral-500 font-medium">
          © {currentYear} {portfolioData.name}. All rights reserved. Designed with premium aesthetics.
        </p>

        {/* Right Side: Social links and Back to top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-300 light:hover:text-neutral-900 transition-colors"
              aria-label="GitHub Link"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-300 light:hover:text-neutral-900 transition-colors"
              aria-label="LinkedIn Link"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          <a
            href="#hero"
            className="p-2.5 rounded-full bg-neutral-905 light:bg-white border border-neutral-900 light:border-neutral-200 hover:border-neutral-800 light:hover:border-neutral-300 text-neutral-400 hover:text-white light:hover:text-neutral-900 transition-all"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
