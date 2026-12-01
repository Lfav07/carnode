import { NavLink } from "react-router";
import { Logo } from "./Logo";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Car Groups" },
  { to: "/stores", label: "Stores" },
  { to: "/auth", label: "Login" },
];

const supportLinks = [
  { to: "#", label: "Contact" },
  { to: "#", label: "FAQ" },
  { to: "#", label: "Terms & Conditions" },
];

const stack = ["React", "Tailwind", "Motion", "Keycloak"];

const linkClass =
  "inline-block text-sm text-muted-foreground transition-[color,translate] duration-200 hover:translate-x-0.5 hover:text-foreground";

export function Footer() {
  return (
    <footer className="relative mt-8">
      <div className="accent-line" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <NavLink to="/" aria-label="Carnode home">
              <Logo />
            </NavLink>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Premium car rental at your fingertips. Choose your ride, pick your
              spot, and hit the road.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground">
              Support
            </h4>
            <ul className="mt-5 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <NavLink to={link.to} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Carnode. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <span>Built with</span>
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
