import { siteConfig } from "@/lib/data";

const links = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "Fiverr", href: siteConfig.fiverr },
];

export default function Footer() {
  return (
    <footer className="bg-hero border-t border-ondark/10 py-10 relative z-10">
      <div className="container mx-auto px-[5%] max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="font-display font-medium text-base text-ondark tracking-tight">
            {siteConfig.name}
          </div>
          <div className="text-ondark-muted text-sm font-light mt-1">
            {siteConfig.location}
          </div>
        </div>
        <nav aria-label="Profiles" className="flex gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-ondark-muted hover:text-ondark transition-colors tracking-[0.06em]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
