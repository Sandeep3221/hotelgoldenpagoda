import Link from 'next/link';
import H, { photo as P } from '@/lib/content';
import { I } from '@/components/icons';
import { Photo, TiltCard } from '@/components/motion';
const distUrl = (d) => '/explore/' + d.slug;
const distOf = (slug) => H.districts.find((d) => d.slug === slug);
export default function PlaceCard({ p, q = '' }) {
  const d = distOf(p.d);
  const hl = (text) => {
    if (!q) return text;
    const parts = [];
    let start = 0,
      index;
    while ((index = text.toLowerCase().indexOf(q.toLowerCase(), start)) !== -1) {
      parts.push(
        text.slice(start, index),
        <mark key={index}>{text.slice(index, index + q.length)}</mark>,
      );
      start = index + q.length;
    }
    parts.push(text.slice(start));
    return parts;
  };
  return (
    <article className="place">
      <TiltCard max={3} className="media zoom">
        <div className="cats">
          {p.cats.slice(0, 2).map((c, index) => (
            <span key={index}>{c}</span>
          ))}
        </div>
        <Photo
          loading="lazy"
          src={P(p.photo, 800, 560)}
          alt={p.name + ', ' + d.name + ' district, Sikkim'}
        />
      </TiltCard>
      <div className="body">
        <Link className="loc" href={distUrl(d)}>
          {I.pin}
          {d.name} · {d.region}
        </Link>
        <h3>{hl(p.name)}</h3>
        <p>{hl(p.desc)}</p>
        <div className="facts">
          <span>
            {I.car}
            {p.dist}
          </span>
          <span>
            {I.clock}
            {p.time}
          </span>
        </div>
      </div>
    </article>
  );
}
