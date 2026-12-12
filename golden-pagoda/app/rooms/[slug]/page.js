import H, { photo as P } from '@/lib/content';
import { Photo } from '@/components/motion';
import { RoomCards, RoomDetail } from '@/components/content';
import metadataByPage from '@/lib/metadata';
import { notFound } from 'next/navigation';
export const dynamicParams = false;
export function generateStaticParams() {
  return H.rooms.map((x) => ({
    slug: x.slug,
  }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return metadataByPage['rooms/' + slug + '.html'];
}
export default async function Page({ params }) {
  const { slug } = await params;
  const r = H.rooms.find((x) => x.slug === slug);
  if (!r) notFound();
  return (
    <main id="main">
      <section
        className="page-hero"
        style={{
          minHeight: 'clamp(400px,58vh,560px)',
        }}
      >
        <Photo src={P(r.photos[0], 2000)} alt={r.name} />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/rooms.html">Rooms</a>
            <span aria-hidden="true">/</span>
            <span>{r.name}</span>
          </nav>
          <span className="eyebrow">{r.tag}</span>
          <h1>{r.name}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container room-detail">
          <RoomDetail r={r} />
        </div>
      </section>
      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head split">
            <div>
              <span className="eyebrow">You may also like</span>
              <h2>Other rooms</h2>
            </div>
            <a className="btn btn-ghost" href="/rooms.html">
              All Rooms
            </a>
          </div>
          <div className="grid g2">
            <RoomCards skip={r.slug} />
          </div>
        </div>
      </section>
    </main>
  );
}
