import AOSWrapper from "@/components/AOSWrapper";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Goals from "@/components/Goals";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <AOSWrapper>
      <Header />
      <Hero />
      <Goals />
      <Skills />
      <Projects />
      <Experience />
      <Contacts />
      <Footer />
    </AOSWrapper>
  );
}
