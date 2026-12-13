import Link from 'next/link';
import H from '@/lib/content';
import { I } from '@/components/icons';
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
  return metadataByPage['rooms/' + slug];
}

export default async function Page({ params }) {
  const { slug } = await params;
  const r = H.rooms.find((x) => x.slug === slug);
  if (!r) notFound();

  return (
    <main id="main">
      <section className="section room-detail-start">
        <div className="container room-detail">
          <RoomDetail r={r} />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head split">
            <h2>Other rooms</h2>
            <Link className="btn btn-outline btn-sm" href="/rooms">
              Compare All Rooms {I.arrow}
            </Link>
          </div>
          <div className="grid g2">
            <RoomCards skip={r.slug} />
          </div>
        </div>
      </section>
    </main>
  );
}
