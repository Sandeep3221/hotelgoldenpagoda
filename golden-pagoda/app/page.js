import { I } from '@/components/icons';
import { BookLink, BookingForm } from '@/components/booking';
import { Reveal, Counter, Photo } from '@/components/motion';
import { RoomCards, DistrictCards } from '@/components/content';
import { Hero, Testimonials } from '@/components/interactive';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['index.html'];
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
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Free Wi-Fi',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Room service',
              value: true,
            },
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
            {
              '@type': 'LocationFeatureSpecification',
              name: '24-hour front desk',
              value: true,
            },
          ],
        }).replace(/</g, '\\u003c')}
      </script>
      <main id="main">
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
          <div className="container hero-content">
            <span className="eyebrow">Welcome to Gangtok · Sikkim</span>
            <h1>
              Wake up on <em>M.G. Marg</em>,<br />
              beneath the Himalaya.
            </h1>
            <p className="lead">
              A warm Sikkimese welcome at the very heart of Gangtok — where mountain mornings,
              monastery bells and the city's favourite promenade are just outside your door.
            </p>
            <div className="hero-actions">
              <BookLink className="btn btn-gold">
                Book Now{' '}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </BookLink>
              <a href="/rooms.html" className="btn btn-light">
                Explore Rooms
              </a>
            </div>
          </div>
        </Hero>

        <section className="booking" aria-label="Check availability">
          <div className="container">
            <BookingForm compact={false} />

            <div className="booking-note">
              <span>{I['shield']}Best rate when you book direct</span>
              <span>{I['tag']}No booking fees</span>
              <span>{I['clock']}Instant confirmation</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <Reveal className="collage reveal" as="div">
              <div className="media main">
                <Photo
                  loading="lazy"
                  src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=72"
                  alt="Warm, wood-accented guest room at Hotel Golden Pagoda"
                />
              </div>
              <div className="media sub">
                <Photo
                  loading="lazy"
                  src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=72"
                  alt="Freshly steamed Sikkimese momos"
                />
              </div>
              <div className="badge-circle">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text fontSize="9.5" letterSpacing="3" fill="#F1E8DB" fontFamily="Jost">
                    <textPath href="#c">ON M.G. MARG · GANGTOK · SIKKIM ·</textPath>
                  </text>
                </svg>
                <b>★</b>
              </div>
            </Reveal>
            <Reveal className="reveal d2" as="div">
              <span className="eyebrow">Our Story</span>
              <h2>
                The address everyone in Gangtok <em className="accent">already knows.</em>
              </h2>
              <p className="lead">
                Hotel Golden Pagoda sits on M.G. Marg — Gangtok's beloved, pedestrian-only
                boulevard. Step out for coffee, souvenirs and evening strolls; step back in to calm
                rooms, unhurried service and the flavours of Sikkim.
              </p>
              <p>
                We are a family-run hotel built on old-fashioned Himalayan hospitality: we remember
                your name, arrange your permits and point you to the momo stall the locals love.
              </p>
              <div className="stats">
                <div className="stat">
                  <b>On</b>
                  <span>M.G. Marg itself</span>
                </div>
                <div className="stat">
                  <Counter end={3} suffix="">
                    3
                  </Counter>
                  <span>room categories</span>
                </div>
                <div className="stat">
                  <Counter end={24} suffix="/7">
                    24/7
                  </Counter>
                  <span>front desk</span>
                </div>
              </div>
              <p
                style={{
                  marginTop: '30px',
                }}
              >
                <a className="link-arrow" href="/about.html">
                  Discover our story{' '}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section bg-sand" id="amenities">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Amenities</span>
                <h2>
                  Everything you need,
                  <br />
                  <em className="accent">nothing you don't.</em>
                </h2>
              </div>
              <p className="lead">
                Thoughtful comforts designed for mountain travellers — from a hot cup of tea on
                arrival to a rooftop table at sunset.
              </p>
            </div>
            <Reveal className="amenities reveal" as="div">
              <div className="amenity">
                <div className="ic">{I['service']}</div>
                <h4>Room Service</h4>
                <p>Hot meals and Sikkimese tea brought to your door, round the clock.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['dining']}</div>
                <h4>All-Day Dining</h4>
                <p>
                  Indian, Sikkimese, Tibetan and continental favourites from breakfast to dinner.
                </p>
              </div>
              <div className="amenity">
                <div className="ic">{I['rooftop']}</div>
                <h4>Rooftop Restaurant & Bar</h4>
                <p>Sundowners and dinner with views over Gangtok's twinkling ridges.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['wifi']}</div>
                <h4>Free Wi-Fi</h4>
                <p>Complimentary high-speed internet in every room and public area.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['desk']}</div>
                <h4>Travel Desk</h4>
                <p>Permits, taxis and sightseeing for Tsomgo, Nathu La & North Sikkim.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['heater']}</div>
                <h4>Heated Comfort</h4>
                <p>Room heaters, thick duvets and hot water for cosy winter nights.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['power']}</div>
                <h4>Power Backup</h4>
                <p>Uninterrupted power so your stay never skips a beat.</p>
              </div>
              <div className="amenity">
                <div className="ic">{I['laundry']}</div>
                <h4>Laundry & Porter</h4>
                <p>Same-day laundry and luggage help along the pedestrian promenade.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Rooms & Suites</span>
                <h2>
                  Rest well, <em className="accent">wake inspired.</em>
                </h2>
              </div>
              <a className="btn btn-ghost" href="/rooms.html">
                View All Rooms
              </a>
            </div>
            <div className="grid g3">
              <RoomCards />
            </div>
          </div>
        </section>

        <section className="feature-band">
          <Photo
            loading="lazy"
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=72"
            alt="Rooftop restaurant and bar at Hotel Golden Pagoda"
            parallax
          />
          <div className="container">
            <Reveal className="reveal" as="div">
              <span className="eyebrow">Rooftop Restaurant & Bar</span>
              <h2>
                Dinner with a view of the{' '}
                <em
                  style={{
                    color: 'var(--gold-l)',
                  }}
                >
                  whole of Gangtok.
                </em>
              </h2>
              <p>
                From steaming thukpa and hand-folded momos to tandoor classics and continental
                plates — paired with local brews and the city lights beneath you.
              </p>
              <div className="hours">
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
                  <span>Dinner & Bar</span>
                </div>
              </div>
              <a className="btn btn-gold" href="/contact.html">
                Reserve a Table
              </a>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Explore Sikkim</span>
                <h2>
                  Six districts.
                  <br />
                  <em className="accent">Endless stories.</em>
                </h2>
              </div>
              <p className="lead">
                Monasteries, glacial lakes, tea gardens and the Old Silk Route — our guide to every
                corner of Sikkim begins at your hotel door.
              </p>
            </div>
            <div className="dest-grid">
              <DistrictCards />
            </div>
            <div
              className="center"
              style={{
                marginTop: '50px',
              }}
            >
              <a className="btn" href="/explore.html">
                Open the Sikkim Guide{' '}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section className="section bg-ink">
          <div
            className="container narrow center"
            style={{
              maxWidth: '1000px',
            }}
          >
            <span className="eyebrow">Guest Stories</span>
            <h2
              style={{
                marginBottom: '50px',
              }}
            >
              Words from our guests
            </h2>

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
        </section>

        <section className="section tight">
          <div className="container">
            <Reveal className="cta-band reveal" as="div">
              <Photo
                loading="lazy"
                src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=1800&q=70"
                alt=""
              />
              <div className="row">
                <div>
                  <span
                    className="eyebrow"
                    style={{
                      color: 'var(--gold-l)',
                    }}
                  >
                    Plan with confidence
                  </span>
                  <h2>Check live weather & road conditions before you travel.</h2>
                  <p>
                    Real-time forecasts for Gangtok, Tsomgo, Nathu La and North Sikkim — plus
                    official disaster alerts and road updates.
                  </p>
                </div>
                <div className="actions">
                  <a className="btn btn-gold" href="/live-conditions.html">
                    Live Conditions
                  </a>
                  <BookLink className="btn btn-light">Book Your Stay</BookLink>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
