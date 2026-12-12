import { I } from '@/components/icons';
import { BookLink, BookingForm } from '@/components/booking';
import { Reveal, Counter, Photo, TiltCard } from '@/components/motion';
import { RoomCards, DistrictCards } from '@/components/content';
import { Hero, Testimonials } from '@/components/interactive';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['index.html'];

const AMENITIES = [
  {
    key: 'service',
    title: 'Room Service',
    desc: 'Hot meals and Sikkimese tea brought to your door, round the clock.',
  },
  {
    key: 'dining',
    title: 'All-Day Dining',
    desc: 'Indian, Sikkimese, Tibetan and continental favourites from breakfast to dinner.',
  },
  {
    key: 'rooftop',
    title: 'Rooftop Restaurant & Bar',
    desc: "Sundowners and dinner with views over Gangtok's twinkling ridges.",
  },
  {
    key: 'wifi',
    title: 'Free Wi-Fi',
    desc: 'Complimentary high-speed internet in every room and public area.',
  },
  {
    key: 'desk',
    title: 'Travel Desk',
    desc: 'Permits, taxis and sightseeing for Tsomgo, Nathu La & North Sikkim.',
  },
  {
    key: 'heater',
    title: 'Heated Comfort',
    desc: 'Room heaters, thick duvets and hot water for cosy winter nights.',
  },
  {
    key: 'power',
    title: 'Power Backup',
    desc: 'Uninterrupted power so your stay never skips a beat.',
  },
  {
    key: 'laundry',
    title: 'Laundry & Porter',
    desc: 'Same-day laundry and luggage help along the pedestrian promenade.',
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Hotel',
          name: 'Hotel Golden Pagoda',
          description: 'Boutique hotel located on M.G. Marg in the heart of Gangtok, Sikkim.',
          url: 'https://www.hotelgoldenpagoda.com/',
          telephone: '+91-XXXXXXXXXX',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'M.G. Marg',
            addressLocality: 'Gangtok',
            addressRegion: 'Sikkim',
            postalCode: '737101',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 27.3289,
            longitude: 88.6122,
          },
          checkinTime: '12:00',
          checkoutTime: '11:00',
          amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Room service', value: true },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'All-day dining restaurant',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Rooftop restaurant & bar',
              value: true,
            },
            { '@type': 'LocationFeatureSpecification', name: '24-hour front desk', value: true },
          ],
        }).replace(/</g, '\\u003c')}
      </script>

      <main id="main" className="hp-main">
        <Hero>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2200&q=72"
              alt="Himalayan town at sunrise near Gangtok, Sikkim"
              fetchPriority="high"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=2200&q=72"
              alt="Valley view room at Hotel Golden Pagoda"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=72"
              alt="Rooftop bar at Hotel Golden Pagoda"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=2200&q=72"
              alt="Prayer flags against the Himalaya, Sikkim"
            />
          </div>

          <div className="hero-content">
            <div className="hp-hero-badge">
              <span className="hp-star" aria-hidden="true">
                ✦
              </span>
              Welcome to Gangtok · Sikkim
            </div>
            <h1>
              Wake up on <em className="hp-editorial">M.G. Marg</em>,{' '}
              <br />
              beneath the Himalaya.
            </h1>
            <p className="lead">
              A warm Sikkimese welcome at the very heart of Gangtok — where mountain mornings,
              monastery bells and the city&apos;s favourite promenade are just outside your door.
            </p>
            <div className="hero-actions">
              <BookLink magnetic className="btn btn-maroon">
                Book Now {I.arrow}
              </BookLink>
              <a href="/rooms.html" className="btn btn-glass">
                Explore Rooms
              </a>
            </div>
          </div>
        </Hero>

        <section className="hp-booking" aria-label="Check availability">
          <div className="container">
            <BookingForm compact={false} showHeader={true} />
          </div>
        </section>

        <section className="hp-section hp-story">
          <div className="container">
            <div className="hp-story-head">
              <Reveal>
                <span className="hp-eyebrow">Our Story</span>
                <h2 className="hp-editorial-h2">
                  The address everyone in Gangtok{' '}
                  <em className="hp-editorial">already knows.</em>
                </h2>
              </Reveal>
              <div className="hp-stamp" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="#0B0F0D"
                    strokeOpacity="0.16"
                    strokeWidth="0.7"
                  />
                  <defs>
                    <path
                      id="hp-circle-path"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text fontSize="7.4" fill="#0B0F0D" letterSpacing="2.2">
                    <textPath href="#hp-circle-path">ON M.G. MARG · GANGTOK · SIKKIM ·</textPath>
                  </text>
                </svg>
                <span className="hp-stamp-center">★</span>
              </div>
            </div>

            <div className="hp-story-grid">
              <Reveal className="hp-story-media" delay={0.05}>
                <TiltCard max={4} className="hp-story-main media zoom">
                  <Photo
                    loading="lazy"
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=72"
                    alt="Warm, wood-accented guest room at Hotel Golden Pagoda"
                  />
                </TiltCard>
                <TiltCard max={5} className="hp-story-sub media zoom">
                  <Photo
                    loading="lazy"
                    src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=72"
                    alt="Freshly steamed Sikkimese momos"
                  />
                </TiltCard>
              </Reveal>

              <Reveal className="hp-story-copy" delay={0.12}>
                <p className="hp-lead-copy">
                  Hotel Golden Pagoda sits on M.G. Marg — Gangtok&apos;s beloved, pedestrian-only
                  boulevard. Step out for coffee, souvenirs and evening strolls; step back in to
                  calm rooms, unhurried service and the flavours of Sikkim.
                </p>
                <p className="hp-muted-copy">
                  We are a family-run hotel built on old-fashioned Himalayan hospitality: we remember
                  your name, arrange your permits and point you to the momo stall the locals love.
                </p>

                <div className="hp-stats">
                  <div className="hp-stat">
                    <b>On</b>
                    <span>M.G. Marg itself</span>
                  </div>
                  <div className="hp-stat">
                    <Counter end={3} suffix="">
                      3
                    </Counter>
                    <span>Room categories</span>
                  </div>
                  <div className="hp-stat">
                    <Counter end={24} suffix="/7">
                      24/7
                    </Counter>
                    <span>Front desk</span>
                  </div>
                </div>

                <div className="hp-story-cta">
                  <a className="btn btn-outline" href="/about.html">
                    Discover our story {I.arrow}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="hp-section hp-rooms">
          <div className="container">
            <div className="hp-sec-head">
              <Reveal>
                <span className="hp-eyebrow">Rooms &amp; Suites</span>
                <h2>
                  Rest well, <em className="hp-editorial">wake inspired.</em>
                </h2>
              </Reveal>
              <a className="btn btn-outline" href="/rooms.html">
                View All Rooms {I.arrow}
              </a>
            </div>

            <div className="hp-rooms-rail">
              <RoomCards />
            </div>
            <p className="hp-swipe-hint">← Swipe to explore rooms →</p>
          </div>
        </section>

        <section className="hp-section hp-amenities-dining" id="amenities">
          <div className="container">
            <div className="hp-sec-head">
              <Reveal>
                <span className="hp-eyebrow">Amenities &amp; Dining</span>
                <h2>
                  Everything you need, <em className="hp-editorial">nothing you don&apos;t.</em>
                </h2>
              </Reveal>
              <p className="hp-sec-lead">
                Thoughtful comforts designed for mountain travellers — from a hot cup of tea on
                arrival to a rooftop table at sunset.
              </p>
            </div>

            <div className="hp-dining-grid">
              <Reveal className="hp-dining-visuals">
                <TiltCard max={3} className="hp-rooftop-card">
                  <Photo
                    loading="lazy"
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=72"
                    alt="Rooftop restaurant and bar at Hotel Golden Pagoda"
                  />
                  <div className="hp-rooftop-scrim" />
                  <div className="hp-rooftop-body">
                    <span className="hp-pill-tag">Rooftop Restaurant &amp; Bar</span>
                    <h3>
                      Dinner with a view of the{' '}
                      <em className="hp-editorial">whole of Gangtok.</em>
                    </h3>
                    <p>
                      From steaming thukpa and hand-folded momos to tandoor classics and
                      continental plates — paired with local brews and city lights beneath you.
                    </p>
                    <div className="hp-hours">
                      <div>
                        <b>7 – 10:30 am</b>
                        <span>Breakfast</span>
                      </div>
                      <div>
                        <b>12 – 3 pm</b>
                        <span>Lunch</span>
                      </div>
                      <div>
                        <b>7 – 10:30 pm</b>
                        <span>Dinner &amp; Bar</span>
                      </div>
                    </div>
                    <a className="btn btn-gold btn-sm" href="/contact.html">
                      Reserve a Table {I.arrow}
                    </a>
                  </div>
                </TiltCard>

                <div className="hp-dining-mosaic">
                  <TiltCard max={4} className="hp-mosaic-tile media zoom">
                    <Photo
                      loading="lazy"
                      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=72"
                      alt="All-day dining restaurant at Hotel Golden Pagoda"
                    />
                  </TiltCard>
                  <TiltCard max={4} className="hp-mosaic-tile media zoom">
                    <Photo
                      loading="lazy"
                      src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=72"
                      alt="Warm Sikkimese tea served on arrival"
                    />
                  </TiltCard>
                </div>
              </Reveal>

              <Reveal className="hp-amenity-panel" delay={0.1}>
                <div className="hp-amenity-panel-head">
                  <span className="hp-eyebrow">Hospitality Essentials</span>
                  <h3>Comforts built around Gangtok stays</h3>
                </div>
                <ul className="hp-amenity-list">
                  {AMENITIES.map((item, idx) => (
                    <li key={item.key} className="hp-amenity-row">
                      <span className="hp-amenity-num">0{idx + 1}</span>
                      <span className="hp-amenity-ic">{I[item.key]}</span>
                      <div className="hp-amenity-text">
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="hp-section hp-explore">
          <div className="container">
            <div className="hp-sec-head">
              <Reveal>
                <span className="hp-eyebrow">Explore Sikkim</span>
                <h2>
                  Six districts. <em className="hp-editorial">Endless stories.</em>
                </h2>
              </Reveal>
              <div className="hp-sec-right">
                <p className="hp-sec-lead">
                  Monasteries, glacial lakes, tea gardens and the Old Silk Route — our guide to
                  every corner of Sikkim begins at your hotel door.
                </p>
                <a className="btn btn-outline" href="/explore.html">
                  Open the Sikkim Guide {I.arrow}
                </a>
              </div>
            </div>

            <div className="dest-grid hp-bento">
              <DistrictCards />
            </div>
          </div>
        </section>

        <section className="hp-testimonials-wrap">
          <div className="container">
            <div className="hp-testimonials-card">
              <div className="hp-testi-head">
                <span className="hp-pill-dark">
                  <span className="hp-star" aria-hidden="true">
                    ✦
                  </span>
                  Guest Stories
                </span>
                <h2>Words from our guests</h2>
              </div>

              <Testimonials />

              <div className="rating-row">
                <div>
                  <Counter end={4.6} suffix="/5">
                    4.6/5
                  </Counter>
                  <span>Google Reviews</span>
                </div>
                <div>
                  <Counter end={4.5} suffix="/5">
                    4.5/5
                  </Counter>
                  <span>Tripadvisor</span>
                </div>
                <div>
                  <Counter end={8.7} suffix="/10">
                    8.7/10
                  </Counter>
                  <span>Booking.com</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="hp-cta-wrap">
          <div className="container">
            <Reveal className="hp-cta-band">
              <Photo
                loading="lazy"
                src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=1800&q=70"
                alt="Himalayan mountain ridges across Sikkim"
              />
              <div className="hp-cta-scrim" />
              <div className="hp-cta-row">
                <div>
                  <span className="hp-eyebrow hp-eyebrow-light">Plan with confidence</span>
                  <h2>Check live weather &amp; road conditions before you travel.</h2>
                  <p>
                    Real-time forecasts for Gangtok, Tsomgo, Nathu La and North Sikkim — plus
                    official disaster alerts and road updates.
                  </p>
                </div>
                <div className="hp-cta-actions">
                  <a className="btn btn-gold" href="/live-conditions.html">
                    Live Conditions {I.arrow}
                  </a>
                  <BookLink className="btn btn-glass">Book Your Stay</BookLink>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
