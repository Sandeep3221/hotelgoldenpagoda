import { Photo, TiltCard } from '@/components/motion';
import { DistrictCards } from '@/components/content';
import { FAQ, Subnav } from '@/components/interactive';
import { ExploreProvider, SearchPanel, SearchResults } from '@/components/explore';
import ExplorePlanner from '@/components/explore-planner';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['explore.html'];

export default function Page() {
  return (
    <ExploreProvider>
      <main id="main">
        <section className="pg-intro">
          <div className="container">
            <div className="pg-intro-split">
              <div>
                <h1>
                  Explore Gangtok <em className="accent">&amp; all of Sikkim.</em>
                </h1>
                <p className="lead">
                  Six districts, one Himalayan state — from glacial lakes at 5,000 m to tea gardens
                  and quiet monasteries, all reachable from M.G. Marg.
                </p>
              </div>
              <div className="pg-intro-mosaic">
                <TiltCard max={4} className="media zoom tile-a">
                  <Photo
                    src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1200&q=75"
                    alt="Prayer flags against snow-capped peaks in Sikkim"
                    fetchPriority="high"
                  />
                </TiltCard>
                <div className="tile-stack">
                  <TiltCard max={4} className="media zoom tile-b">
                    <Photo
                      src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=72"
                      alt="Alpine lake in Sikkim"
                    />
                  </TiltCard>
                  <TiltCard max={4} className="media zoom tile-c">
                    <Photo
                      src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=72"
                      alt="Tea gardens and green ridges"
                    />
                  </TiltCard>
                </div>
              </div>
            </div>
            <SearchPanel />
          </div>
        </section>

        <Subnav />

        <section className="section" id="places" style={{ paddingTop: '44px' }}>
          <div className="container">
            <SearchResults />
          </div>
        </section>

        <section className="section" id="districts" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <div className="sec-head split">
              <h2>
                Choose your <em className="accent">corner of Sikkim.</em>
              </h2>
              <p className="lead">
                Tap a district for places to visit, driving distances and ideal seasons.
              </p>
            </div>
            <div className="dest-grid">
              <DistrictCards />
            </div>
          </div>
        </section>

        <ExplorePlanner />

        <section className="section" id="faq">
          <div className="container">
            <div className="sec-head center">
              <h2>Good to know before you go</h2>
            </div>
            <FAQ />
          </div>
        </section>
      </main>
    </ExploreProvider>
  );
}
