import Nav from "@/components/chrome/Nav";
import Hero from "@/components/creative/Hero";
import Roles from "@/components/creative/Roles";
import CaseStudies from "@/components/creative/CaseStudies";
import ScreeningRoom from "@/components/creative/ScreeningRoom";
import DesignWall from "@/components/creative/DesignWall";
import ContactSheet from "@/components/creative/ContactSheet";
import WritingDesk from "@/components/creative/WritingDesk";
import Process from "@/components/creative/Process";
import About from "@/components/creative/About";
import Contact, { Footer } from "@/components/creative/Contact";

export default function Home() {
  return (
    <>
      <Nav home />
      <main id="main">
        <Hero />
        <Roles />
        <CaseStudies />
        <ScreeningRoom />
        <DesignWall />
        <ContactSheet />
        <WritingDesk />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
