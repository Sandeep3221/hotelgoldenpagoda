import { photo as P } from '@/lib/content';
import { Photo } from '@/components/motion';
export default function DistrictSpot({ p, d, i, total }) {
  return (
    <article className="spot reveal in">
      <div className="media zoom">
        <Photo
          loading="lazy"
          src={P(p.photo, 1200, 960)}
          alt={p.name + ', ' + d.name + ', Sikkim'}
        />
      </div>
      <div>
        <span className="idx">
          {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem,3.4vw,2.8rem)',
            marginTop: '10px',
          }}
        >
          {p.name}
        </h2>
        <div className="cat-row">
          {p.cats.map((c, index) => (
            <span key={index}>{c}</span>
          ))}
        </div>
        <p
          className="lead"
          style={{
            fontSize: '1.05rem',
          }}
        >
          {p.desc}
        </p>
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
    </article>
  );
}
