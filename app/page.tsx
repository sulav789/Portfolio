import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Tools from "@/sections/tools";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Projects />
      <Tools />
    </main>
  );
}
