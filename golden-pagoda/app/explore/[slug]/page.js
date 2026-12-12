import H, { photo as P } from '@/lib/content';
import { BookLink } from '@/components/booking';
import { Reveal, Photo } from '@/components/motion';
const distUrl = (d) => '/explore/' + d.slug + '.html';
import { DistrictPlaces } from '@/components/explore';
import metadataByPage from '@/lib/metadata';
import { notFound } from 'next/navigation';
export const dynamicParams = false;
export function generateStaticParams() {
  return H.districts.map((x) => ({
    slug: x.slug,
  }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return metadataByPage['explore/' + slug + '.html'];
}
export default async function Page({ params }) {
  const { slug } = await params;
  const d = H.districts.find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <main id="main">
      <section className="page-hero">
        <Photo src={P(d.photo, 2000)} alt={`${d.name} district, Sikkim`} />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/explore.html">Explore Sikkim</a>
            <span aria-hidden="true">/</span>
            <span>{d.name}</span>
          </nav>
          <span className="eyebrow">{d.region}</span>
          <h1>
            <span>{d.name}</span> <em>District</em>
          </h1>
          <p className="lead">{d.intro}</p>
        </div>
      </section>
      <section>
        <div className="container">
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
      </section>
      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div>
              <span className="eyebrow">Places to visit</span>
              <h2>
                Discover <em className="accent">{d.name}</em>
              </h2>
            </div>
            <a className="link-arrow" href="/live-conditions.html">
              Check weather & roads{' '}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <DistrictPlaces district={d.slug} />
        </div>
      </section>
      <section className="section bg-sand tight">
        <div className="container">
          <div
            className="sec-head center"
            style={{
              marginBottom: '34px',
            }}
          >
            <span className="eyebrow">All 6 districts</span>
            <h2>Keep exploring Sikkim</h2>
          </div>
          <div className="d-switch">
            {H.districts.map((x) => (
              <a key={x.slug} href={distUrl(x)} className={x.slug === d.slug ? 'current' : ''}>
                <Photo loading="lazy" src={P(x.photo, 400, 400)} alt="" />
                {x.name}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band reveal" as="div">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1800&q=70"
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
                  Start from M.G. Marg
                </span>
                <h2>Make Gangtok your base camp.</h2>
                <p>Our travel desk plans permits, cabs and day trips across all six districts.</p>
              </div>
              <div className="actions">
                <BookLink className="btn btn-gold">Book Your Stay</BookLink>
                <a className="btn btn-light" href="/contact.html">
                  Plan a Trip
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
