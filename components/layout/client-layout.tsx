"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const pathname = usePathname();

  // The /debug section is a bare scraper-verification tool — skip the
  // marketing header/footer/animation chrome entirely.
  if (pathname?.startsWith("/debug")) {
    return <>{children}</>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <Header />
        <main>
            {children}
        </main>
      <Footer />
    </LazyMotion>
  );
}
