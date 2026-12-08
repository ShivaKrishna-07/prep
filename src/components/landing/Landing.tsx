// The landing, for visitors who aren't signed in: the promise, the night before, the product video, the library,
// new features as one night, what Prep already does, and the final call to action.
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Strips } from "./Strips";
import { Night } from "./Night";
import { VideoOverview } from "./VideoOverview";
import { Library } from "./Library";
import { Tonight } from "./Tonight";
import { Features } from "./Features";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { Calm } from "./kit";

export function Landing() {
  return (
    <Calm>
      <div className="prep-landing relative min-h-svh overflow-x-clip">
        <Nav />
        <main>
          <Hero />
          <Strips />
          <Night />
          <VideoOverview />
          <Library />
          <Tonight />
          <Features />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </Calm>
  );
}
