// The public landing: a clear introduction, the library, a focused study flow, the platform tools, and a short demo.
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Library } from "./Library";
import { Tonight } from "./Tonight";
import { Features } from "./Features";
import { VideoOverview } from "./VideoOverview";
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
          <Library />
          <Tonight />
          <Features />
          <VideoOverview />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </Calm>
  );
}
