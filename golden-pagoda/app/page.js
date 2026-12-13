import Link from 'next/link';
import { I } from '@/components/icons';
import { BookLink, BookingForm } from '@/components/booking';
import { Reveal, Counter, Photo, TiltCard } from '@/components/motion';
import { RoomCards, DistrictCards } from '@/components/content';
import { Hero, Testimonials } from '@/components/interactive';
import HomeAmenities from '@/components/home-amenities';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['index'];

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
              sizes="100vw"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=2200&q=72"
              alt="Valley view room at Hotel Golden Pagoda"
              sizes="100vw"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=72"
              alt="Rooftop bar at Hotel Golden Pagoda"
              sizes="100vw"
            />
          </div>
          <div className="hero-slide">
            <Photo
              src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=2200&q=72"
              alt="Prayer flags against the Himalaya, Sikkim"
              sizes="100vw"
            />
          </div>

          <div className="hero-content">
            <div className="hp-hero-badge">
              <span className="hp-star" aria-hidden="true">
                ✦
              </span>
              Gangtok · Sikkim
            </div>
            <h1>
              Wake up on <em className="hp-editorial">M.G. Marg</em>,{' '}
              <br />
              beneath the Himalaya.
            </h1>
            <p className="lead">
              A family-run hotel on Gangtok&apos;s pedestrian promenade.
            </p>
            <div className="hero-actions">
              <BookLink magnetic className="btn btn-maroon">
                Book Now {I.arrow}
              </BookLink>
              <Link href="/rooms" className="btn btn-glass">
                Explore Rooms
              </Link>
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
                <h2 className="hp-editorial-h2">
                  At home on <em className="hp-editorial">M.G. Marg.</em>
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
                  Step out for cafés, shops and evening strolls. Return to wood-accented rooms and Sikkimese cooking.
                </p>
                <p className="hp-muted-copy">
                  Our local team helps with permits, transport and places to eat.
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
                  <Link className="btn btn-outline" href="/about">
                    About the Hotel {I.arrow}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="hp-section hp-rooms">
          <div className="container">
            <div className="hp-sec-head">
              <Reveal>
                <h2>
                  Rooms <em className="hp-editorial">&amp; suites.</em>
                </h2>
              </Reveal>
              <Link className="btn btn-outline" href="/rooms">
                View All Rooms {I.arrow}
              </Link>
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
                <h2>
                  Dining <em className="hp-editorial">&amp; amenities.</em>
                </h2>
              </Reveal>
              <p className="hp-sec-lead">
                Rooftop dining, room service and a local travel desk.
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
                      Dine <em className="hp-editorial">above Gangtok.</em>
                    </h3>
                    <p>
                      Momos, thukpa, Indian and continental dishes, with local brews.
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
                    <Link className="btn btn-gold btn-sm" href="/contact">
                      Reserve a Table {I.arrow}
                    </Link>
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
                <HomeAmenities />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="hp-section hp-explore">
          <div className="container">
            <div className="hp-sec-head">
              <Reveal>
                <h2>
                  Explore <em className="hp-editorial">Sikkim.</em>
                </h2>
              </Reveal>
              <div className="hp-sec-right">
                <p className="hp-sec-lead">
                  Find monasteries, lakes, tea gardens and the Old Silk Route.
                </p>
                <Link className="btn btn-outline" href="/explore">
                  View Sikkim Guide {I.arrow}
                </Link>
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
                <h2>Guest reviews</h2>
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
                  <h2>Before you travel.</h2>
                  <p>
                    Live forecasts, sample road statuses and official advisory links.
                  </p>
                </div>
                <div className="hp-cta-actions">
                  <Link className="btn btn-gold" href="/live-conditions">
                    Live Conditions {I.arrow}
                  </Link>
                  <BookLink className="btn btn-glass">Book Now</BookLink>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
