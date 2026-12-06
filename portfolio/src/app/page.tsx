import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import Impact from "@/components/home/Impact";
import About from "@/components/home/About";
import Process from "@/components/home/Process";
import Experience from "@/components/home/Experience";
import Work from "@/components/home/Work";
import AiBand from "@/components/home/AiBand";
import Skills from "@/components/home/Skills";
import Education from "@/components/home/Education";
import Contact from "@/components/home/Contact";
import RevealOnScroll from "@/components/RevealOnScroll";
import ProfileChat from "@/components/poc/ProfileChat";

/** Home page: the resume. */
export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <main>
        <Impact />
        <About />
        <Process />
        <Experience />
        <Work />
        <AiBand />
        <Skills />
        <Education />
        <Contact />
      </main>
      <RevealOnScroll />
      <ProfileChat variant="dock" />
    </>
  );
}
