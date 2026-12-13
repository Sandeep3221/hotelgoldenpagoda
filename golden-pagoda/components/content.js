import Link from 'next/link';
import H, { photo as P } from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink, BookingForm } from '@/components/booking';
import { Reveal, Photo, Carousel, RoomGallery, TiltCard } from '@/components/motion';
const C = H.config;
const roomUrl = (r) => '/rooms/' + r.slug;
const distUrl = (d) => '/explore/' + d.slug;
export function RoomCard({ r, i = 0 }) {
  return (
    <Reveal className={'room-card reveal d' + (i + 1)} delay={i * 0.08} as="article">
      <TiltCard max={4} className="room-card-tilt">
        <Link className="media zoom" href={roomUrl(r)}>
          <Photo
            loading="lazy"
            sizes="(max-width: 767px) 90vw, (max-width: 1024px) 50vw, 33vw"
            src={P(r.photos[0], 900, 680)}
            alt={r.name + ' at Hotel Golden Pagoda, M.G. Marg Gangtok'}
          />
        </Link>
      </TiltCard>
      <div className="body">
        <div className="meta">
          <span>
            {I.size}
            {r.size}
          </span>
          <span>
            {I.user}
            {r.guests.split(' +')[0]}
          </span>
          <span>
            {I.eye}
            {r.view.split(' /')[0]}
          </span>
        </div>
        <h3>
          <Link href={roomUrl(r)}>{r.name}</Link>
        </h3>
        <p>{r.short}</p>
        <div className="foot">
          <Link className="link-arrow" href={roomUrl(r)}>
            View Room {I.arrow}
          </Link>
          <BookLink className="btn btn-sm">Book</BookLink>
        </div>
      </div>
    </Reveal>
  );
}
export function RoomShowcase() {
  return H.rooms.map((r, i) => (
    <article key={r.slug} className={'room-show ' + (i % 2 ? 'rev' : '')} id={r.slug}>
      <Carousel className="carousel reveal" as="div">
        {r.photos.map((p, k) => (
          <Photo
            loading={i === 0 && k === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 && k === 0 ? 'high' : undefined}
            src={P(p, 1200, 900)}
            alt={r.name + ' photo ' + (k + 1)}
            key={k}
          />
        ))}
      </Carousel>
      <Reveal className="reveal d1" as="div">
        <h2>{r.name}</h2>
        <p className="lead">{r.short}</p>
        <div className="room-specs">
          {[[I.size, r.size], [I.bed, r.bed], [I.user, r.guests], [I.eye, r.view]].map(([icon, value]) => (
            <span key={value}>{icon}<span>{value}</span></span>
          ))}
        </div>
        <ul className="ticks">
          {r.facilities.slice(0, 6).map((f, index) => (
            <li key={index}>
              {I.check}
              {f}
            </li>
          ))}
        </ul>
        <div className="actions">
          <BookLink className="btn">Book Now {I.arrow}</BookLink>
          <Link className="link-arrow" href={roomUrl(r)}>
            Room Details {I.arrow}
          </Link>
        </div>
      </Reveal>
    </article>
  ));
}
export function DistrictCards() {
  return H.districts.map((d, i) => (
    <Reveal
      key={d.slug}
      className={'dest ' + (i < 2 ? 'wide' : '') + ' reveal d' + ((i % 3) + 1)}
      delay={(i % 3) * 0.08}
      as="div"
    >
      <TiltCard max={4} className="dest-tilt">
        <Link className="dest-link" href={distUrl(d)}>
          <Photo loading="lazy" src={P(d.photo, 1000)} alt={d.name + ' district, ' + d.region} />
          <span className="arrow">{I.arrow}</span>
          <div className="in">
            <small>{d.region}</small>
            <h3>{d.name}</h3>
            <p>{d.intro}</p>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  ));
}
export function Festivals() {
  return H.festivals.map((f, i) => (
    <Reveal key={f.name} className={'fest reveal d' + ((i % 4) + 1)} as="div">
      <span className="m">{f.m}</span>
      <h4>{f.name}</h4>
      <p>{f.desc}</p>
      <span className="where">
        {I.pin}
        {f.where}
      </span>
    </Reveal>
  ));
}
export function RoomDetail({ r }) {
  return (
    <>
      <div className="room-detail-main">
        <div className="room-detail-media">
          <RoomGallery room={r} />
        </div>
        <div className="room-detail-copy">
          <div className="spec-row">
            <div className="spec">
              {I.size}
              <b>{r.size}</b>
              <span>Room size</span>
            </div>
            <div className="spec">
              {I.bed}
              <b>{r.bed}</b>
              <span>Bedding</span>
            </div>
            <div className="spec">
              {I.user}
              <b>{r.guests.split(' +')[0]}</b>
              <span>Occupancy</span>
            </div>
            <div className="spec">
              {I.eye}
              <b>{r.view.split(' /')[0]}</b>
              <span>View</span>
            </div>
          </div>
          <h2>About this room</h2>
          <p className="lead" style={{ maxWidth: 'none' }}>
            {r.long}
          </p>
          <h3
            style={{
              marginTop: '40px',
            }}
          >
            In-room amenities
          </h3>
          <ul className="amen-list">
            {r.amenities.map((a, index) => (
              <li key={index}>
                {I[a === 'phone' ? 'phoneI' : a] || I.check}
                {H.amenityLabels[a]}
              </li>
            ))}
          </ul>
          <h3>Facilities & services</h3>
          <ul
            className="ticks"
            style={{
              listStyle: 'none',
              padding: '0',
              columns: '2',
              margin: '20px 0 40px',
            }}
          >
            {r.facilities.map((f, index) => (
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  marginBottom: '12px',
                  breakInside: 'avoid',
                }}
                key={index}
              >
                {I.check}
                {f}
              </li>
            ))}
          </ul>
          <h3>Good to know</h3>
          <ul className="policy-list">
            <li>
              <span>Check-in</span>
              <b>From 12:00 noon</b>
            </li>
            <li>
              <span>Check-out</span>
              <b>Until 11:00 am</b>
            </li>
            <li>
              <span>Maximum occupancy</span>
              <b>{r.guests}</b>
            </li>
            <li>
              <span>Children</span>
              <b>Welcome · extra bed on request</b>
            </li>
            <li>
              <span>Smoking</span>
              <b>Non-smoking room</b>
            </li>
          </ul>
        </div>
      </div>
      <aside className="book-box">
        <h1>{r.name}</h1>
        <p
          style={{
            fontSize: '.88rem',
            color: 'var(--muted)',
            marginBottom: '16px',
          }}
        >
          Check rates for your dates.
        </p>
        <BookingForm compact={true} />
        <hr
          style={{
            border: '0',
            borderTop: '1px solid var(--line)',
            margin: '22px 0',
          }}
        />
        <p
          style={{
            fontSize: '.9rem',
            margin: '0',
          }}
        >
          Prefer to talk?{' '}
          <a
            href={'tel:' + C.phoneHref}
            style={{
              color: 'var(--maroon)',
            }}
          >
            {C.phone}
          </a>
        </p>
      </aside>
    </>
  );
}
export function RoomCards({ skip }) {
  return H.rooms
    .filter((r) => r.slug !== skip)
    .map((r, i) => <RoomCard key={r.slug} r={r} i={i} />);
}
