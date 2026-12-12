'use client';

import { Children, cloneElement, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import H from '@/lib/content';
import { I } from './icons';
import { Reveal } from './motion';
export { default as ContactForm } from './contact-form';
export function Hero({ children }) {
  const elements = Children.toArray(children);
  const slides = elements.filter((child) => child.props?.className === 'hero-slide');
  const [index, setIndex] = useState(0);
  const [restart, setRestart] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [index, slides.length, restart]);
  return (
    <section className="hp-hero-shell" aria-label="Welcome">
      <div className="hero">
        {elements.map((child) => {
          const position = slides.indexOf(child);
          return position < 0
            ? child
            : cloneElement(child, {
                className: `hero-slide${position === index ? ' active' : ''}`,
              });
        })}
        <div className="hero-dots" aria-label="Slides">
          {slides.map((_, n) => (
            <button
              type="button"
              key={n}
              className={index === n ? 'active' : ''}
              aria-label={`Slide ${n + 1}`}
              onClick={() => {
                setIndex(n);
                setRestart((value) => value + 1);
              }}
            >
              <i key={`${index}-${restart}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [restart, setRestart] = useState(0);
  const go = (next) => {
    setIndex((next + H.testimonials.length) % H.testimonials.length);
    setRestart(value => value + 1);
  };
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % H.testimonials.length), 7000);
    return () => clearTimeout(timer);
  }, [index, restart]);
  return (
    <>
      <div className="testi-wrap">
        <div
          className="testi-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {H.testimonials.map((t) => (
            <div className="testi" key={t.s}>
              <div className="stars">
                {Array.from(
                  {
                    length: t.r,
                  },
                  (_, k) => cloneElement(I.star, { key: k }),
                )}
              </div>
              <blockquote>“{t.q}”</blockquote>
              <div className="who">
                <div className="av">{t.s[0]}</div>
                <div>
                  <b>{t.n}</b>
                  <span>{t.s}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="testi-nav">
        <button type="button" className="arr" aria-label="Previous review" onClick={() => go(index - 1)}>
          {I.left}
        </button>
        <div className="testi-dots">
          {H.testimonials.map((t, k) => (
            <button
              type="button"
              key={t.s}
              className={k === index ? 'active' : ''}
              aria-label={`Review ${k + 1}`}
              onClick={() => go(k)}
            />
          ))}
        </div>
        <button type="button" className="arr" aria-label="Next review" onClick={() => go(index + 1)}>
          {I.right}
        </button>
      </div>
    </>
  );
}
export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {H.faq.map((f, k) => (
        <div key={f.q} className={`faq-item${open === k ? ' open' : ''}`}>
          <button
            className="faq-q"
            aria-expanded={open === k}
            onClick={() => setOpen(open === k ? null : k)}
          >
            {f.q}
            <span className="pm" />
          </button>
          <div className="faq-a">
            <div>
              <p>{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
const spots = [
  {
    n: 'Hotel Golden Pagoda',
    s: 'Our home on M.G. Marg',
    km: '0',
    q: H.config.mapQuery,
  },
  {
    n: 'M.G. Marg Promenade',
    s: 'Shopping · cafés · evening walks',
    km: '0 min',
    q: 'MG Marg, Gangtok',
  },
  {
    n: 'Lal Bazaar',
    s: 'Local market & handicrafts',
    km: '5 min',
    q: 'Lal Bazaar, Gangtok',
  },
  {
    n: 'Ropeway (Deorali)',
    s: 'Aerial views of Gangtok',
    km: '1.5 km',
    q: 'Gangtok Ropeway Deorali',
  },
  {
    n: 'Namgyal Institute of Tibetology',
    s: 'Museum & library',
    km: '3 km',
    q: 'Namgyal Institute of Tibetology',
  },
  {
    n: 'Enchey Monastery',
    s: '200-year-old monastery',
    km: '3 km',
    q: 'Enchey Monastery Gangtok',
  },
  {
    n: 'Hanuman Tok',
    s: 'Temple & viewpoint',
    km: '8 km',
    q: 'Hanuman Tok Gangtok',
  },
  {
    n: 'Tashi View Point',
    s: 'Kangchenjunga sunrise',
    km: '8 km',
    q: 'Tashi View Point Gangtok',
  },
  {
    n: 'Rumtek Monastery',
    s: 'Seat of the Karmapa',
    km: '24 km',
    q: 'Rumtek Monastery',
  },
  {
    n: 'Pakyong Airport',
    s: 'Nearest airport',
    km: '32 km',
    q: 'Pakyong Airport',
  },
  {
    n: 'Bagdogra Airport',
    s: 'Major airport',
    km: '124 km',
    q: 'Bagdogra Airport',
  },
  {
    n: 'NJP Railway Station',
    s: 'Nearest railhead',
    km: '120 km',
    q: 'New Jalpaiguri Railway Station',
  },
];
export function LocationMap() {
  const [index, setIndex] = useState(0);
  const origin = encodeURIComponent(H.config.mapQuery);
  const src =
    index === 0
      ? `https://maps.google.com/maps?q=${origin}&z=16&output=embed`
      : `https://maps.google.com/maps?saddr=${origin}&daddr=${encodeURIComponent(spots[index].q + ', Sikkim')}&output=embed`;
  return (
    <Reveal className="map-wrap reveal">
      <div className="map-side">
        <h3>Hotel Golden Pagoda</h3>
        <p className="hint">M.G. Marg, Gangtok, Sikkim 737101</p>
        <div className="map-list">
          {spots.map((s, k) => (
            <button
              key={s.n}
              className={`place-btn${index === k ? ' active' : ''}`}
              onClick={() => setIndex(k)}
            >
              <span>
                <b>{s.n}</b>
                <small>{s.s}</small>
              </span>
              <span className="km">{s.km === '0' ? '★' : s.km}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="map-frame">
        <iframe
          title="Map showing Hotel Golden Pagoda on M.G. Marg, Gangtok"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={src}
        />
      </div>
    </Reveal>
  );
}
const subscribeHash = (callback) => {
  addEventListener('hashchange', callback);
  return () => removeEventListener('hashchange', callback);
};
const getTab = () => (location.hash === '#terms' ? 'terms' : 'privacy');
const initialTab = () => 'privacy';
export function Tabs() {
  const active = useSyncExternalStore(subscribeHash, getTab, initialTab);
  return (
    <div className="tabs">
      {[
        ['privacy', 'Privacy Policy'],
        ['terms', 'Terms & Conditions'],
      ].map(([id, label]) => (
        <button
          key={id}
          className={id === active ? 'active' : ''}
          onClick={() => {
            history.replaceState(null, '', `#${id}`);
            dispatchEvent(new HashChangeEvent('hashchange'));
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
export function TabPanel({ id, children }) {
  const active = useSyncExternalStore(subscribeHash, getTab, initialTab);
  return (
    <div className={`legal tab-panel${active === id ? ' active' : ''}`} id={id}>
      {children}
    </div>
  );
}
const sections = [
  ['places', 'Places'],
  ['districts', '6 Districts'],
  ['festivals', 'Festivals & Events'],
  ['getting-here', 'Accommodation & Transport'],
  ['documents', 'Documents'],
  ['tips', 'Smart Tips'],
  ['faq', 'FAQ'],
];
export function Subnav() {
  const [active, setActive] = useState('');
  const container = useRef(null);
  const links = useRef({});
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      {
        rootMargin: '-45% 0px -50% 0px',
      },
    );
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (links.current[active])
      container.current?.scrollTo({
        left: links.current[active].offsetLeft - 20,
        behavior: 'smooth',
      });
  }, [active]);
  return (
    <nav
      className="subnav"
      aria-label="Guide sections"
      style={{
        marginTop: '40px',
      }}
    >
      <div className="container" ref={container}>
        {sections.map(([id, label]) => (
          <a
            key={id}
            ref={(node) => {
              links.current[id] = node;
            }}
            href={`#${id}`}
            className={active === id ? 'active' : ''}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
