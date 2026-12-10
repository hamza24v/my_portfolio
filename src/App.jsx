import Hero from "./components/Hero";
import Work from "./components/Work";
import { Approach, Enterprise, Experience, Testimonials } from "./components/Sections";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <Enterprise />
        <Approach />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
