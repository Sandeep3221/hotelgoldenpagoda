import Link from 'next/link';
import H, { photo as P } from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
import { Reveal, Photo, TiltCard } from '@/components/motion';
import { DistrictPlaces } from '@/components/explore';
import metadataByPage from '@/lib/metadata';
import { notFound } from 'next/navigation';

const distUrl = (d) => '/explore/' + d.slug;

export const dynamicParams = false;

export function generateStaticParams() {
  return H.districts.map((x) => ({
    slug: x.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return metadataByPage['explore/' + slug];
}

export default async function Page({ params }) {
  const { slug } = await params;
  const d = H.districts.find((x) => x.slug === slug);
  if (!d) notFound();

  return (
    <main id="main">
      <section className="pg-intro">
        <div className="container pg-intro-split">
          <div>
            <span className="pg-kicker">
              <span className="dot" aria-hidden="true" />
              {d.region}
            </span>
            <h1>
              {d.name} <em className="accent">District</em>
            </h1>
            <p className="lead">{d.intro}</p>
            <div className="facts-bar">
              {[
                ['Headquarters', d.hq],
                ['From our hotel', d.distance],
                ['Altitude', d.altitude],
                ['Best for', d.bestFor],
              ].map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </div>
          </div>

          <TiltCard max={4} className="pg-hero-card">
            <Photo src={P(d.photo, 1800)} alt={`${d.name} district, Sikkim`} fetchPriority="high" />
          </TiltCard>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <h2>
              Discover <em className="accent">{d.name}</em>
            </h2>
            <Link className="link-arrow" href="/live-conditions">
              Check weather &amp; roads {I.arrow}
            </Link>
          </div>
          <DistrictPlaces district={d.slug} />
        </div>
      </section>

      <section className="section bg-sand tight">
        <div className="container">
          <div className="sec-head split">
            <h2>Keep exploring Sikkim</h2>
            <Link className="btn btn-outline btn-sm" href="/explore">
              Full Sikkim Guide {I.arrow}
            </Link>
          </div>
          <div className="d-switch">
            {H.districts.map((x) => (
              <Link key={x.slug} href={distUrl(x)} className={x.slug === d.slug ? 'current' : ''}>
                <Photo loading="lazy" src={P(x.photo, 400, 400)} alt="" />
                {x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1800&q=70"
              alt=""
            />
            <div className="row">
              <div>
                <h2>Make Gangtok your base camp.</h2>
                <p>Our travel desk plans permits, cabs and day trips across all six districts.</p>
              </div>
              <div className="actions">
                <BookLink className="btn btn-gold">Book Your Stay {I.arrow}</BookLink>
                <Link className="btn btn-light" href="/contact">
                  Plan a Trip
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
