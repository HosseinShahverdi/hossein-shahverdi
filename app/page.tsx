import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import { Contact, Experience, Interests, Ongoing, Papers, Research, Software } from "@/components/site/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Research />
        <Interests />
        <Ongoing />
        <Papers />
        <Software />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
