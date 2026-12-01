import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Wrench,
  Users,
  Settings2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DURATION, EASE, staggerContainer } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchBookingForm } from "@/features/home/components/SearchBookingForm";
import { Kicker } from "@/shared/components/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/shared/components/Reveal";
import { CountUp } from "@/shared/components/CountUp";
import { getCategoryStyle } from "@/shared/config/categories";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
  tile: string;
  span: string;
}

const benefits: Benefit[] = [
  {
    icon: Shield,
    title: "Flexible Rentals",
    description:
      "Choose the rental period that works for you — hours, days, or weeks.",
    tile: "bg-primary/12 text-primary",
    span: "lg:col-span-2",
  },
  {
    icon: Globe,
    title: "Multiple Locations",
    description: "Pick up your car from convenient Carnode stores across the city.",
    tile: "bg-accent/15 text-accent",
    span: "",
  },
  {
    icon: Zap,
    title: "Easy Booking",
    description: "Reserve your car through a seamless, frictionless process.",
    tile: "bg-highlight/15 text-highlight",
    span: "",
  },
  {
    icon: Wrench,
    title: "Reliable Fleet",
    description:
      "Access a maintained and reliable fleet, always ready for the road.",
    tile: "bg-success/15 text-success",
    span: "lg:col-span-2",
  },
];

const carGroups = [
  { key: "ECONOMY", seats: 5, transmission: "Automatic", price: "29" },
  { key: "SUV", seats: 7, transmission: "Automatic", price: "55" },
  { key: "LUXURY", seats: 5, transmission: "Automatic", price: "89" },
  { key: "COMPACT", seats: 5, transmission: "Manual", price: "24" },
] as const;

const stats = [
  { value: 6, suffix: "", label: "Car categories" },
  { value: 24, suffix: "/7", label: "Online booking" },
  { value: 100, suffix: "%", label: "Digital process" },
];

const heroWords = ["Drive", "the"];

const wordVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

/* ------------------------------------------------------------------ */
/*  HomePage                                                           */
/* ------------------------------------------------------------------ */
export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="grain relative isolate flex flex-col items-center overflow-hidden px-6 pt-14 pb-24 sm:pt-20">
        {/* Drifting aurora blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-[8%] h-[520px] w-[520px] animate-aurora-drift rounded-full bg-primary/15 blur-[120px] will-change-transform dark:bg-primary/20" />
          <div className="absolute top-1/4 right-[6%] h-[420px] w-[420px] animate-aurora-drift-slow rounded-full bg-accent/10 blur-[110px] will-change-transform dark:bg-accent/12" />
          <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] animate-aurora-drift rounded-full bg-highlight/10 blur-[110px] will-change-transform" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Kicker>
              <Sparkles className="h-3 w-3" />
              Premium car rental
            </Kicker>
          </motion.div>

          <motion.h1
            variants={staggerContainer(0.09, 0.1)}
            initial="hidden"
            animate="visible"
            className="mt-7 text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {heroWords.map((word) => (
              <motion.span
                key={word}
                variants={wordVariants}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}
            <motion.span variants={wordVariants} className="text-gradient inline-block pb-1">
              moment.
            </motion.span>
          </motion.h1>

          <Reveal immediate delay={0.35}>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Rent the perfect car for any occasion. Choose your location, pick
              a date, and get on the road in minutes.
            </p>
          </Reveal>
        </div>

        {/* ---- Search Panel ---- */}
        <Reveal immediate delay={0.5} className="relative z-10 mt-12 w-full max-w-3xl">
          <SearchBookingForm />
        </Reveal>

        {/* ---- Trust row ---- */}
        <Reveal immediate delay={0.7} className="relative z-10 mt-14 w-full max-w-3xl">
          <dl className="grid grid-cols-3 divide-x divide-border">
            {stats.map((s) => (
              <div key={s.label} className="px-4 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp
                    value={s.value}
                    suffix={s.suffix}
                    className="num text-3xl font-bold text-foreground sm:text-4xl"
                  />
                  <p aria-hidden className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {s.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ============================================================ */}
      {/*  BENEFITS (bento)                                             */}
      {/* ============================================================ */}
      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Kicker>Why Carnode</Kicker>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Built for the road.
            </h2>
          </Reveal>

          <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <StaggerItem key={b.title} className={b.span}>
                  <Card interactive className="h-full p-7">
                    <div
                      className={cn(
                        "mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3",
                        b.tile,
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{b.title}</h3>
                    <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                      {b.description}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <div className="accent-line mx-auto w-full max-w-5xl" />

      {/* ============================================================ */}
      {/*  MEET OUR CARS                                                */}
      {/* ============================================================ */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Kicker>Our fleet</Kicker>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Meet our cars.
              </h2>
            </div>
            <ButtonLink
              to="/cars"
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View all car groups
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12">
          <div className="snap-row flex gap-5 overflow-x-auto px-6 pb-6 [scroll-padding-inline:1.5rem] lg:mx-auto lg:max-w-7xl lg:overflow-visible">
            {carGroups.map((car) => {
              const cat = getCategoryStyle(car.key);
              return (
                <Link
                  key={car.key}
                  to="/cars"
                  className="group block w-72 shrink-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-auto lg:flex-1"
                >
                  <Card interactive className="flex h-full flex-col overflow-hidden">
                    <div
                      className={cn(
                        "relative flex h-44 items-end bg-linear-to-br p-5",
                        cat.gradient,
                      )}
                    >
                      <div className="absolute top-4 right-4 h-16 w-16 rounded-full border border-foreground/10 transition-transform duration-500 group-hover:scale-125" />
                      <div className="absolute top-8 right-8 h-8 w-8 rounded-full border border-foreground/10" />
                      <span
                        className={cn(
                          "relative z-10 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm",
                          cat.badge,
                        )}
                      >
                        {cat.label}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm text-muted-foreground">{cat.tagline}</p>

                      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          {car.seats}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Settings2 className="h-3.5 w-3.5" />
                          {car.transmission}
                        </span>
                      </div>

                      <div className="mt-auto flex items-end justify-between pt-6">
                        <div>
                          <span className="text-xs text-muted-foreground">from</span>
                          <p className="num text-2xl font-bold">
                            ${car.price}
                            <span className="ml-1 text-xs font-normal text-muted-foreground">
                              /day
                            </span>
                          </p>
                        </div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                          */}
      {/* ============================================================ */}
      <section className="relative px-6 pb-24">
        <Reveal>
          <div className="bg-button-gradient relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-10 text-center text-primary-foreground shadow-glow sm:p-16">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 -left-16 h-72 w-72 animate-aurora-drift rounded-full bg-accent/40 blur-[90px]" />
              <div className="absolute -right-10 -bottom-24 h-72 w-72 animate-aurora-drift-slow rounded-full bg-highlight/35 blur-[90px]" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to hit the road?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-primary-foreground/85">
                Start your journey with Carnode. Find the perfect car for your
                next adventure.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink
                  to="/cars"
                  size="lg"
                  variant="secondary"
                  className="border-transparent bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Browse Cars
                </ButtonLink>
                <ButtonLink
                  to="/stores"
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground/70 hover:bg-primary-foreground/10"
                >
                  Find a Store
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
