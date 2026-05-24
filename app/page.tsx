import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <div className="section-rule mx-auto max-w-6xl" />
      <About />
      <div className="section-rule mx-auto max-w-6xl" />
      <Experience />
      <div className="section-rule mx-auto max-w-6xl" />
      <Projects />
      <div className="section-rule mx-auto max-w-6xl" />
      <Skills />
      <div className="section-rule mx-auto max-w-6xl" />
      <Achievements />
      <div className="section-rule mx-auto max-w-6xl" />
      <Contact />
      <Footer />
    </main>
  );
}
