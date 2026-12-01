import { CalendarCheck, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "@/shared/components/Logo";
import { Stagger, StaggerItem } from "@/shared/components/Reveal";

const perks = [
  {
    icon: CalendarCheck,
    title: "Book in minutes",
    text: "Pick a store, choose your dates and reserve instantly.",
  },
  {
    icon: MapPin,
    title: "Stores across the city",
    text: "Collect and return your car wherever suits you.",
  },
  {
    icon: ShieldCheck,
    title: "Secure sign-in",
    text: "Single sign-on keeps your account and bookings safe.",
  },
];

/** Left-hand brand panel shared by the auth screens. */
export function AuthBrandPanel() {
  return (
    <div className="bg-button-gradient relative hidden flex-col justify-between overflow-hidden p-10 text-primary-foreground lg:flex">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 h-80 w-80 animate-aurora-drift rounded-full bg-accent/45 blur-[90px]" />
        <div className="absolute -right-16 -bottom-24 h-80 w-80 animate-aurora-drift-slow rounded-full bg-highlight/40 blur-[90px]" />
      </div>

      <div className="relative z-10 text-primary-foreground [&_span]:text-inherit">
        <Logo />
      </div>

      <div className="relative z-10">
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight">
          Your next ride is one click away.
        </h2>
        <Stagger immediate delay={0.2} className="mt-8 space-y-5">
          {perks.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title}>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading font-semibold">{title}</p>
                  <p className="text-sm text-primary-foreground/80">{text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
