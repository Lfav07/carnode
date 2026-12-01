import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { motion } from "motion/react";
import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";
import { pageTransition } from "@/lib/motion";

export function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      {/*
        Keyed enter animation only. Exit animations via AnimatePresence are
        deliberately avoided: with the data router the outgoing element would
        already render the incoming route's <Outlet/> content.
      */}
      <motion.main
        id="main"
        key={pathname}
        className="flex-1"
        {...pageTransition}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
