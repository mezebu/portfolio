import { Suspense } from "react";
import { About, Hero, Projects, Skills } from "@/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Lets React start up each section separately, without blocking input */}
      <Suspense>
        <About />
      </Suspense>
      <Suspense>
        <Skills />
      </Suspense>
      <Suspense>
        <Projects />
      </Suspense>
    </>
  );
}
