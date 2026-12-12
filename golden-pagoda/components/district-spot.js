import { photo as P } from '@/lib/content';
import { Photo, Reveal, TiltCard } from '@/components/motion';
export default function DistrictSpot({ p, d, i, total }) {
  return (
    <Reveal className="spot" as="article">
      <TiltCard max={3} className="media zoom">
        <Photo
          loading="lazy"
          src={P(p.photo, 1200, 960)}
          alt={p.name + ', ' + d.name + ', Sikkim'}
        />
      </TiltCard>
      <div>
        <span className="idx">
          {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <h2 style={{ marginTop: '8px' }}>{p.name}</h2>
        <div className="cat-row">
          {p.cats.map((c, index) => (
            <span key={index}>{c}</span>
          ))}
        </div>
        <p className="lead">{p.desc}</p>
        <dl>
          <dt>Distance</dt>
          <dd>{p.dist}</dd>
          <dt>Ideal time</dt>
          <dd>{p.time}</dd>
          <dt>District</dt>
          <dd>
            {d.name}, {d.region}
          </dd>
        </dl>
      </div>
    </Reveal>
  );
}
