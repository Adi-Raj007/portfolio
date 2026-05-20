import { roleModes, type RoleId } from "../content/portfolio";

type HeaderProps = {
  activeMode: RoleId;
};

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Tech Stack" },
  { href: "#modules", label: "Build Modules" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Header({ activeMode }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <a className="site-brand" href="#top">
          <span className="site-brand__mark">AR</span>
          <span className="site-brand__text">
            <strong>Aditya Raj</strong>
            <span>Adaptive AI Systems Portfolio</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__mode">
          <span className="site-header__mode-label">Current focus</span>
          <strong>{roleModes[activeMode].label}</strong>
        </div>
      </div>
    </header>
  );
}
