import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { DeepDives } from "@/components/DeepDives";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HeroAbout } from "@/components/HeroAbout";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroAbout />
        <About />
        <DeepDives />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
