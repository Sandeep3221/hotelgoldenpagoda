import H, { photo as P } from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink, BookingForm } from '@/components/booking';
import { Reveal, Photo, Carousel, RoomGallery, TiltCard } from '@/components/motion';
const C = H.config;
const roomUrl = (r) => '/rooms/' + r.slug + '.html';
const distUrl = (d) => '/explore/' + d.slug + '.html';
export function RoomCard({ r, i = 0 }) {
  return (
    <Reveal className={'room-card reveal d' + (i + 1)} delay={i * 0.08} as="article">
      <TiltCard max={4} className="room-card-tilt">
        <a className="media zoom" href={roomUrl(r)}>
          <span className="tag">{r.tag}</span>
          <Photo
            loading="lazy"
            src={P(r.photos[0], 900, 680)}
            alt={r.name + ' at Hotel Golden Pagoda, M.G. Marg Gangtok'}
          />
        </a>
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
          <a href={roomUrl(r)}>{r.name}</a>
        </h3>
        <p>{r.short}</p>
        <div className="foot">
          <a className="link-arrow" href={roomUrl(r)}>
            View Room {I.arrow}
          </a>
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
            loading={(k ? 'lazy' : '') || undefined}
            src={P(p, 1200, 900)}
            alt={r.name + ' photo ' + (k + 1)}
            key={k}
          />
        ))}
      </Carousel>
      <Reveal className="reveal d1" as="div">
        <span className="num">0{i + 1}</span>
        <span className="eyebrow">{r.tag}</span>
        <h2
          style={{
            fontSize: 'clamp(2rem,3.4vw,2.9rem)',
          }}
        >
          {r.name}
        </h2>
        <p
          className="lead"
          style={{
            fontSize: '1.05rem',
          }}
        >
          {r.short}
        </p>
        <div
          className="room-card"
          style={{
            boxShadow: 'none',
            background: 'none',
          }}
        >
          <div
            className="meta"
            style={{
              margin: '16px 0 0',
            }}
          >
            <span>
              {I.size}
              {r.size}
            </span>
            <span>
              {I.bed}
              {r.bed}
            </span>
            <span>
              {I.user}
              {r.guests}
            </span>
            <span>
              {I.eye}
              {r.view}
            </span>
          </div>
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
          <BookLink className="btn">Book This Room {I.arrow}</BookLink>
          <a className="link-arrow" href={roomUrl(r)}>
            Room Details {I.arrow}
          </a>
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
        <a className="dest-link" href={distUrl(d)}>
          <Photo loading="lazy" src={P(d.photo, 1000)} alt={d.name + ' district, ' + d.region} />
          <span className="arrow">{I.arrow}</span>
          <div className="in">
            <small>{d.region}</small>
            <h3>{d.name}</h3>
            <p>{d.intro.split('. ')[0]}.</p>
          </div>
        </a>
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
      <div>
        <RoomGallery room={r} />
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
        <span className="eyebrow">About this room</span>
        <h2
          style={{
            fontSize: 'clamp(1.9rem,3vw,2.6rem)',
          }}
        >
          Designed for slow mornings & mountain nights
        </h2>
        <p
          className="lead"
          style={{
            maxWidth: 'none',
          }}
        >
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
      <aside className="book-box">
        <span className="eyebrow">Reserve</span>
        <h3>{r.name}</h3>
        <p
          style={{
            fontSize: '.9rem',
            color: 'var(--muted)',
          }}
        >
          Best rates guaranteed when you book direct.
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
