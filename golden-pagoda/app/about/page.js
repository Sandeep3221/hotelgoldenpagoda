import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
import { Reveal, Counter, Photo } from '@/components/motion';
import { LocationMap } from '@/components/interactive';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['about.html'];
export default function Page() {
  return (
    <main id="main">
      <section className="page-hero">
        <Photo
          src="https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=2200&q=72"
          alt="Gangtok town among clouds and hills"
        />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span aria-hidden="true">/</span>
            <span>About Us</span>
          </nav>
          <span className="eyebrow">About Hotel Golden Pagoda</span>
          <h1>
            Rooted in Gangtok, <em>right on M.G. Marg.</em>
          </h1>
          <p className="lead">
            A family-run hotel where Sikkimese warmth meets the city's most loved address.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="reveal" as="div">
            <span className="eyebrow">Our Story</span>
            <h2>
              A golden welcome at the <em className="accent">heart of the city.</em>
            </h2>
            <p className="lead">
              Hotel Golden Pagoda was born from a simple idea — that the best way to discover
              Gangtok is to live in the middle of it.
            </p>
            <p>
              Set directly on M.G. Marg, Gangtok's elegant, pedestrian-only promenade, our hotel
              puts the city's cafés, bookshops, boutiques and evening buzz at your doorstep — while
              our rooms remain a quiet, comfortable retreat when the day is done.
            </p>
            <p>
              Our name pays tribute to the pagoda-roofed monasteries that crown Sikkim's hills, and
              to the golden light that falls on Kangchenjunga at dawn. Our team — many of them born
              and raised in Sikkim — share that heritage with every guest: from the khada scarf
              welcome to insider tips on the best sunrise point.
            </p>
            <div className="stats">
              <div className="stat">
                <b>0 m</b>
                <span>from M.G. Marg</span>
              </div>
              <div className="stat">
                <Counter end={124} suffix=" km">
                  124 km
                </Counter>
                <span>from Bagdogra</span>
              </div>
              <div className="stat">
                <Counter end={32} suffix=" km">
                  32 km
                </Counter>
                <span>from Pakyong Airport</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="collage reveal d2" as="div">
            <div className="media main">
              <Photo
                loading="lazy"
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=72"
                alt="All-day dining restaurant at Hotel Golden Pagoda"
              />
            </div>
            <div className="media sub">
              <Photo
                loading="lazy"
                src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=72"
                alt="A cup of Sikkim Temi tea"
              />
            </div>
            <div className="badge-circle">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text fontSize="9.5" letterSpacing="3" fill="#F1E8DB" fontFamily="Jost">
                  <textPath href="#c">FAMILY RUN · SIKKIMESE HOSPITALITY ·</textPath>
                </text>
              </svg>
              <b>★</b>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head center">
            <span className="eyebrow">Why M.G. Marg</span>
            <h2>
              The perfect base for <em className="accent">every Gangtok story.</em>
            </h2>
            <p className="lead">
              M.G. Marg is more than a street — it's Gangtok's living room. Staying here means you
              never need a taxi for an evening out.
            </p>
          </div>
          <div className="grid g4">
            <Reveal className="value reveal d1" as="div">
              <div className="ic">{I['pin']}</div>
              <h4>Prime location</h4>
              <p>
                Right on the promenade — the most walkable address in Gangtok, close to the taxi
                stands and ropeway.
              </p>
            </Reveal>
            <Reveal className="value reveal d2" as="div">
              <div className="ic">{I['leaf']}</div>
              <h4>Clean & green</h4>
              <p>
                M.G. Marg is a litter-free, spit-free and smoke-free zone — a calm,
                pedestrian-friendly place to stay.
              </p>
            </Reveal>
            <Reveal className="value reveal d3" as="div">
              <div className="ic">{I['dining']}</div>
              <h4>Food at your door</h4>
              <p>
                From our rooftop to the cafés below, the city's best momos, thukpa and bakeries are
                minutes away.
              </p>
            </Reveal>
            <Reveal className="value reveal d4" as="div">
              <div className="ic">{I['desk']}</div>
              <h4>Local know-how</h4>
              <p>
                Our travel desk handles permits, cabs and day trips to Tsomgo, Nathu La, Rumtek and
                the north.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="location">
        <div className="container">
          <div className="sec-head split">
            <div>
              <span className="eyebrow">Interactive Location Map</span>
              <h2>
                Everything is <em className="accent">close by.</em>
              </h2>
            </div>
            <p className="lead">
              Tap a landmark to see the route from our hotel. Distances are approximate.
            </p>
          </div>
          <LocationMap />
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <div className="sec-head center">
            <span className="eyebrow">Our Promise</span>
            <h2>Hospitality, the Sikkimese way</h2>
          </div>
          <div className="timeline">
            <Reveal className="tl reveal d1" as="div">
              <b>Arrive</b>
              <p
                style={{
                  opacity: '.8',
                }}
              >
                A warm khada welcome, hot tea and help with your luggage along the promenade.
              </p>
            </Reveal>
            <Reveal className="tl reveal d2" as="div">
              <b>Rest</b>
              <p
                style={{
                  opacity: '.8',
                }}
              >
                Spotless rooms, heaters and thick duvets for deep, quiet mountain sleep.
              </p>
            </Reveal>
            <Reveal className="tl reveal d3" as="div">
              <b>Explore</b>
              <p
                style={{
                  opacity: '.8',
                }}
              >
                Permits, cabs and routes planned by locals who know every hairpin bend.
              </p>
            </Reveal>
            <Reveal className="tl reveal d4" as="div">
              <b>Return</b>
              <p
                style={{
                  opacity: '.8',
                }}
              >
                A rooftop dinner under the stars — and a promise to see you again.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band reveal" as="div">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=70"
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
                  Your stay awaits
                </span>
                <h2>Stay at the centre of it all.</h2>
                <p>Book direct for our best available rates and a little extra Sikkimese warmth.</p>
              </div>
              <div className="actions">
                <BookLink className="btn btn-gold">Book Now</BookLink>
                <a className="btn btn-light" href="/rooms.html">
                  View Rooms
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
