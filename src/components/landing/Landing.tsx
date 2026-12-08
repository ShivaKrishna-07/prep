// The landing, for visitors who aren't signed in: the promise, the night before, the film, the library, the new
// features as one night, what Prep already does, answers, and the last word. It draws its own bar and footer.
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Strips } from "./Strips";
import { Night } from "./Night";
import { Film } from "./Film";
import { Library } from "./Library";
import { Tonight } from "./Tonight";
import { Features } from "./Features";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { Calm } from "./kit";

export function Landing() {
  return (
    <Calm>
      <div className="relative overflow-x-clip">
        <Nav />
        <main>
          <Hero />
          <Strips />
          <Night />
          <Film />
          <Library />
          <Tonight />
          <Features />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </Calm>
  );
}
