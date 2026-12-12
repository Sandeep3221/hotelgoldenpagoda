import { I } from '@/components/icons';
import { Reveal, Photo } from '@/components/motion';
import { DistrictCards, Festivals } from '@/components/content';
import { FAQ, Subnav } from '@/components/interactive';
import { ExploreProvider, SearchPanel, SearchResults } from '@/components/explore';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['explore.html'];
export default function Page() {
  return (
    <ExploreProvider>
      <main id="main">
        <section
          className="page-hero"
          style={{
            minHeight: 'clamp(500px,76vh,720px)',
          }}
        >
          <Photo
            src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=2200&q=72"
            alt="Prayer flags against snow-capped peaks in Sikkim"
          />
          <div
            className="container"
            style={{
              paddingBottom: '140px',
            }}
          >
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/index.html">Home</a>
              <span aria-hidden="true">/</span>
              <span>Explore Sikkim</span>
            </nav>
            <span className="eyebrow">The Golden Pagoda Guide</span>
            <h1>
              Explore Gangtok <em>& all of Sikkim.</em>
            </h1>
            <p className="lead">
              Six districts, one small Himalayan state — from sacred lakes at 5,000 m to tea gardens
              and Lepcha villages. Start your journey on M.G. Marg.
            </p>
          </div>
        </section>

        <section
          style={{
            position: 'relative',
            zIndex: '6',
          }}
        >
          <div className="container">
            <SearchPanel />
          </div>
        </section>

        <Subnav />

        <section
          className="section"
          id="places"
          style={{
            paddingTop: '50px',
          }}
        >
          <div className="container">
            <SearchResults />
          </div>
        </section>

        <section className="section bg-sand" id="districts">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">All 6 Districts</span>
                <h2>
                  Choose your <em className="accent">corner of Sikkim.</em>
                </h2>
              </div>
              <p className="lead">
                Each district has its own landscapes, people and festivals. Tap a district for
                places to visit, distances and the best time to go.
              </p>
            </div>
            <div className="dest-grid">
              <DistrictCards />
            </div>
          </div>
        </section>

        <section className="section bg-ink" id="festivals">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Festivals & Events</span>
                <h2>
                  A calendar full of{' '}
                  <em
                    style={{
                      color: 'var(--gold-l)',
                    }}
                  >
                    colour.
                  </em>
                </h2>
              </div>
              <p
                className="lead"
                style={{
                  color: 'rgba(255,255,255,.7)',
                }}
              >
                Buddhist, Hindu, Lepcha and Limboo traditions make Sikkim one of India's most
                festive states. Lunar dates change every year — ask our front desk for this year's
                dates.
              </p>
            </div>
            <div className="fest-wrap">
              <Festivals />
            </div>
          </div>
        </section>

        <section className="section" id="getting-here">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Accommodation & Transportation</span>
                <h2>
                  Getting here & <em className="accent">getting around.</em>
                </h2>
              </div>
              <p className="lead">
                Gangtok has no railway station and a small airport, so most journeys end with a
                scenic drive along the Teesta river.
              </p>
            </div>
            <div className="grid g4">
              <Reveal className="guide-card reveal d1" as="div">
                <span className="km">124 km</span>
                <div className="ic">{I['plane']}</div>
                <h4>By Air</h4>
                <ul>
                  <li>
                    <b>Bagdogra (IXB)</b> — main airport, 4–5 hrs by road.
                  </li>
                  <li>
                    <b>Pakyong (PYG)</b> — 32 km, limited flights.
                  </li>
                  <li>Helicopter service Bagdogra–Gangtok (weather permitting).</li>
                </ul>
              </Reveal>
              <Reveal className="guide-card reveal d2" as="div">
                <span className="km">120 km</span>
                <div className="ic">{I['train']}</div>
                <h4>By Rail</h4>
                <ul>
                  <li>
                    <b>New Jalpaiguri (NJP)</b> — nearest major railhead.
                  </li>
                  <li>Pre-paid & shared taxis available outside the station.</li>
                  <li>Allow 4–5 hrs to Gangtok.</li>
                </ul>
              </Reveal>
              <Reveal className="guide-card reveal d3" as="div">
                <span className="km">NH-10</span>
                <div className="ic">{I['car']}</div>
                <h4>By Road</h4>
                <ul>
                  <li>NH-10 via Sevoke, Teesta Bazaar & Rangpo.</li>
                  <li>Shared jeeps from Siliguri SNT & Tenzing Norgay bus stand.</li>
                  <li>
                    Check{' '}
                    <a
                      href="/live-conditions.html"
                      style={{
                        color: 'var(--maroon)',
                      }}
                    >
                      live road status
                    </a>{' '}
                    in monsoon.
                  </li>
                </ul>
              </Reveal>
              <Reveal className="guide-card reveal d4" as="div">
                <span className="km">Local</span>
                <div className="ic">{I['bus']}</div>
                <h4>In Gangtok</h4>
                <ul>
                  <li>M.G. Marg is pedestrian-only — explore on foot.</li>
                  <li>Local taxis for sightseeing; day tours via registered operators.</li>
                  <li>Ropeway from Deorali for city views.</li>
                </ul>
              </Reveal>
            </div>
            <div
              className="split"
              style={{
                marginTop: '80px',
              }}
            >
              <Reveal
                className="media reveal"
                style={{
                  aspectRatio: '16/11',
                  borderRadius: 'var(--r-l)',
                }}
                as="div"
              >
                <Photo
                  loading="lazy"
                  src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=72"
                  alt="Hotel room with a view in Gangtok"
                />
              </Reveal>
              <Reveal className="reveal d2" as="div">
                <span className="eyebrow">Where to stay</span>
                <h3
                  style={{
                    fontSize: 'clamp(1.8rem,3vw,2.4rem)',
                  }}
                >
                  Base yourself in Gangtok, branch out from there.
                </h3>
                <p>
                  Most visitors spend 2–3 nights in Gangtok for local sightseeing, Tsomgo Lake and
                  Nathu La, then overnight in Lachung or Lachen for North Sikkim, and Pelling or
                  Ravangla for the west and south.
                </p>
                <ul
                  className="ticks"
                  style={{
                    listStyle: 'none',
                    padding: '0',
                    margin: '20px 0 28px',
                  }}
                >
                  <li
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        color: 'var(--maroon)',
                        flex: 'none',
                      }}
                    >
                      {I['check']}
                    </span>
                    Stay on M.G. Marg to walk to restaurants, shops and taxi stands.
                  </li>
                  <li
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        color: 'var(--maroon)',
                        flex: 'none',
                      }}
                    >
                      {I['check']}
                    </span>
                    Keep your Gangtok room when you head north — leave extra luggage with us.
                  </li>
                  <li
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        color: 'var(--maroon)',
                        flex: 'none',
                      }}
                    >
                      {I['check']}
                    </span>
                    Book early for Oct–Dec and Mar–May peak seasons.
                  </li>
                </ul>
                <a className="btn" href="/rooms.html">
                  See Our Rooms
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section bg-sand" id="documents">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Documents Guidelines</span>
                <h2>
                  Permits & papers, <em className="accent">simplified.</em>
                </h2>
              </div>
              <p className="lead">
                Parts of Sikkim border China, Nepal and Bhutan, so some areas need permits. Always
                carry an original photo ID and a few passport-size photographs.
              </p>
            </div>
            <Reveal className="doc-table reveal" as="table">
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Indian nationals</th>
                  <th>Foreign nationals</th>
                  <th>How to get it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gangtok & most of Sikkim</td>
                  <td>
                    <span className="pill ok">No permit</span> Photo ID
                  </td>
                  <td>
                    <span className="pill req">Restricted Area Permit</span>
                  </td>
                  <td>
                    RAP/ILP at Rangpo or Melli check-post, Sikkim Tourism offices, or online with an
                    e-visa.
                  </td>
                </tr>
                <tr>
                  <td>Tsomgo Lake & Baba Mandir</td>
                  <td>
                    <span className="pill req">Protected Area Permit</span>
                  </td>
                  <td>
                    <span className="pill warn">PAP (groups via agent)</span>
                  </td>
                  <td>
                    Through a registered travel agent, usually a day in advance. Our travel desk can
                    assist.
                  </td>
                </tr>
                <tr>
                  <td>Nathu La Pass</td>
                  <td>
                    <span className="pill req">Permit · select days</span>
                  </td>
                  <td>
                    <span className="pill req">Not permitted</span>
                  </td>
                  <td>
                    Registered agent, photo ID & 2 photographs. Subject to weather and army
                    clearance.
                  </td>
                </tr>
                <tr>
                  <td>North Sikkim (Lachung, Yumthang, Lachen, Gurudongmar)</td>
                  <td>
                    <span className="pill req">Protected Area Permit</span>
                  </td>
                  <td>
                    <span className="pill warn">PAP — Gurudongmar not permitted</span>
                  </td>
                  <td>Registered agent with a local permitted vehicle; travel in groups.</td>
                </tr>
                <tr>
                  <td>Zuluk & Old Silk Route</td>
                  <td>
                    <span className="pill req">Permit from Rongli</span>
                  </td>
                  <td>
                    <span className="pill req">Restricted</span>
                  </td>
                  <td>Via registered agent / Rongli SDM office, with local vehicle.</td>
                </tr>
                <tr>
                  <td>Goecha La / Dzongri trek</td>
                  <td>
                    <span className="pill req">Trek permit</span>
                  </td>
                  <td>
                    <span className="pill req">Trek permit + RAP</span>
                  </td>
                  <td>From Yuksom with a registered trekking agency and guide.</td>
                </tr>
              </tbody>
            </Reveal>
            <p
              style={{
                fontSize: '.85rem',
                color: 'var(--muted)',
                marginTop: '16px',
              }}
            >
              Rules change periodically — please confirm the latest requirements with Sikkim Tourism
              or our travel desk before travelling.
            </p>
          </div>
        </section>

        <section className="section" id="tips">
          <div className="container">
            <div className="sec-head center">
              <span className="eyebrow">Smart Tips</span>
              <h2>Travel like a local</h2>
            </div>
            <div className="tips">
              <Reveal className="tip reveal d1" as="div">
                <h4>Pack in layers</h4>
                <p>
                  Gangtok can be warm at noon and chilly by night; high passes are freezing
                  year-round. Bring a warm jacket, gloves and sunglasses.
                </p>
              </Reveal>
              <Reveal className="tip reveal d2" as="div">
                <h4>Start early</h4>
                <p>
                  Mountain weather clears in the morning and clouds roll in by afternoon. Leave for
                  Tsomgo and viewpoints at dawn.
                </p>
              </Reveal>
              <Reveal className="tip reveal d3" as="div">
                <h4>Carry cash</h4>
                <p>
                  ATMs and card machines are scarce in North Sikkim and on the Silk Route. Withdraw
                  cash in Gangtok.
                </p>
              </Reveal>
              <Reveal className="tip reveal d1" as="div">
                <h4>Acclimatise</h4>
                <p>
                  Ascend gradually to places above 3,500 m, drink plenty of water and avoid alcohol
                  on high-altitude days.
                </p>
              </Reveal>
              <Reveal className="tip reveal d2" as="div">
                <h4>Respect M.G. Marg rules</h4>
                <p>
                  No littering, spitting or smoking on the promenade — fines apply. Sikkim is also
                  strict about plastic use.
                </p>
              </Reveal>
              <Reveal className="tip reveal d3" as="div">
                <h4>Monastery etiquette</h4>
                <p>
                  Walk clockwise around stupas and prayer wheels, dress modestly and ask before
                  photographing monks.
                </p>
              </Reveal>
              <Reveal className="tip reveal d1" as="div">
                <h4>Plan for monsoon</h4>
                <p>
                  June–September can bring landslides. Keep buffer days and check our live roads
                  page.
                </p>
              </Reveal>
              <Reveal className="tip reveal d2" as="div">
                <h4>Use local taxis</h4>
                <p>
                  Outside vehicles are restricted in some areas; book permitted local taxis through
                  a registered operator.
                </p>
              </Reveal>
              <Reveal className="tip reveal d3" as="div">
                <h4>Taste Sikkim</h4>
                <p>
                  Try momos, thukpa, gundruk, sel roti, churpi and a cup of Temi tea — our rooftop
                  serves them all.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section bg-sand" id="faq">
          <div className="container">
            <div className="sec-head center">
              <span className="eyebrow">Frequently Asked Questions</span>
              <h2>Good to know before you go</h2>
            </div>
            <FAQ />
          </div>
        </section>
      </main>
    </ExploreProvider>
  );
}
