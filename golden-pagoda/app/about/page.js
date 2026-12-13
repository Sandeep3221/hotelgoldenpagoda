import Link from 'next/link';
import { BookLink } from '@/components/booking';
import { Reveal, Counter, Photo, TiltCard } from '@/components/motion';
import { LocationMap } from '@/components/interactive';
import { I } from '@/components/icons';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['about'];

export default function Page() {
  return (
    <main id="main">
      <section className="pg-intro">
        <div className="container pg-intro-split">
          <Reveal>
            <h1>
              Our hotel <em className="accent">on M.G. Marg.</em>
            </h1>
            <p className="lead">
              A family-run hotel with wood-accented rooms, steps from Gangtok&apos;s cafés and bookshops.
            </p>
            <p style={{ marginTop: '14px', color: 'var(--muted)', maxWidth: '54ch' }}>
              Our name reflects Sikkim&apos;s pagoda-roofed monasteries and dawn light over Kangchenjunga. Our local team helps with permits and travel.
            </p>
            <div className="stats">
              <div className="stat">
                <b>0 m</b>
                <span>From M.G. Marg</span>
              </div>
              <div className="stat">
                <Counter end={124} suffix=" km">
                  124 km
                </Counter>
                <span>From Bagdogra</span>
              </div>
              <div className="stat">
                <Counter end={32} suffix=" km">
                  32 km
                </Counter>
                <span>From Pakyong Airport</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="pg-intro-mosaic" delay={0.08}>
            <TiltCard max={4} className="media zoom tile-a">
              <Photo
                src="https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1400&q=75"
                alt="Gangtok town among clouds and hills"
                fetchPriority="high"
              />
            </TiltCard>
            <div className="tile-stack">
              <TiltCard max={4} className="media zoom tile-b">
                <Photo
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=72"
                  alt="All-day dining restaurant at Hotel Golden Pagoda"
                />
              </TiltCard>
              <TiltCard max={4} className="media zoom tile-c">
                <Photo
                  src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=72"
                  alt="A cup of Sikkim Temi tea"
                />
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head split">
            <h2>
              Gangtok <em className="accent">on foot.</em>
            </h2>
            <p className="lead">
              Step straight onto the pedestrian promenade.
            </p>
          </div>
          <div className="grid g4">
            <Reveal className="value" delay={0}>
              <div className="ic">{I.pin}</div>
              <h4>Prime location</h4>
              <p>Walkable address right on the promenade, close to taxi stands and the ropeway.</p>
            </Reveal>
            <Reveal className="value" delay={0.06}>
              <div className="ic">{I.leaf}</div>
              <h4>Clean &amp; green</h4>
              <p>Litter-free, smoke-free pedestrian avenue for calm morning and evening strolls.</p>
            </Reveal>
            <Reveal className="value" delay={0.12}>
              <div className="ic">{I.dining}</div>
              <h4>Food at your door</h4>
              <p>From our rooftop kitchen to local momo stalls, thukpa and heritage bakeries.</p>
            </Reveal>
            <Reveal className="value" delay={0.18}>
              <div className="ic">{I.desk}</div>
              <h4>Local know-how</h4>
              <p>In-house travel desk for Tsomgo, Nathu La, Rumtek and North Sikkim permits.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="location">
        <div className="container">
          <div className="sec-head split">
            <h2>
              Everything is <em className="accent">close by.</em>
            </h2>
            <p className="lead">Tap any landmark to preview directions from Hotel Golden Pagoda.</p>
          </div>
          <LocationMap />
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <div className="sec-head split">
            <h2>Hospitality, the Sikkimese way</h2>
            <p className="lead" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Help throughout your stay.
            </p>
          </div>
          <div className="timeline">
            <Reveal className="tl" delay={0}>
              <b>Arrive</b>
              <p>A warm khada welcome, hot tea and luggage help along the promenade.</p>
            </Reveal>
            <Reveal className="tl" delay={0.06}>
              <b>Rest</b>
              <p>Rooms with heaters and thick duvets.</p>
            </Reveal>
            <Reveal className="tl" delay={0.12}>
              <b>Explore</b>
              <p>Local help with permits, cabs and routes.</p>
            </Reveal>
            <Reveal className="tl" delay={0.18}>
              <b>Return</b>
              <p>Rooftop dining after a day out.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=70"
              alt=""
            />
            <div className="row">
              <div>
                <h2>Stay on M.G. Marg.</h2>
                <p>Check rates and availability online.</p>
              </div>
              <div className="actions">
                <BookLink className="btn btn-gold">Book Now {I.arrow}</BookLink>
                <Link className="btn btn-light" href="/rooms">
                  View Rooms
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
