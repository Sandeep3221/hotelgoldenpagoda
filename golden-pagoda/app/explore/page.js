import { Photo, Reveal } from '@/components/motion';
import { DistrictCards } from '@/components/content';
import { FAQ, Subnav } from '@/components/interactive';
import { ExploreProvider, SearchPanel, SearchResults } from '@/components/explore';
import ExplorePlanner from '@/components/explore-planner';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['explore'];

export default function Page() {
  return (
    <ExploreProvider>
      <main id="main">
        <section className="pg-intro explore-intro">
          <div className="container">
            <Reveal className="explore-intro-banner">
              <Photo
                src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1600&q=75"
                alt="Prayer flags against snow-capped peaks in Sikkim"
                fetchPriority="high"
                sizes="100vw"
              />
              <div className="explore-intro-copy">
                <h1>Explore <em className="accent">Sikkim.</em></h1>
                <p className="lead">Lakes, monasteries and tea gardens across six districts.</p>
              </div>
            </Reveal>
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
                Sikkim&apos;s <em className="accent">six districts.</em>
              </h2>
              <p className="lead">
                Places, distances and seasons by district.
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
              <h2>Travel questions</h2>
            </div>
            <FAQ />
          </div>
        </section>
      </main>
    </ExploreProvider>
  );
}
