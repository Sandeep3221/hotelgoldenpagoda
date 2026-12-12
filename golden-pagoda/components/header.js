'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import H from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
const C = H.config;
const ROOT = '/';
const NAV = [
  {
    k: 'home',
    t: 'Home',
    h: 'index.html',
  },
  {
    k: 'about',
    t: 'About Us',
    h: 'about.html',
  },
  {
    k: 'rooms',
    t: 'Rooms',
    h: 'rooms.html',
  },
  {
    k: 'explore',
    t: 'Explore Sikkim',
    h: 'explore.html',
  },
  {
    k: 'contact',
    t: 'Contact Us',
    h: 'contact.html',
  },
  {
    k: 'live',
    t: 'Live Conditions',
    h: 'live-conditions.html',
    live: true,
  },
];
export default function Header() {
  const pathname = usePathname();
  const section =
    pathname === '/' || pathname === '/index.html'
      ? 'home'
      : pathname.split('/')[1].replace('.html', '').replace('live-conditions', 'live');
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const update = () => setScroll(scrollY);
    update();
    addEventListener('scroll', update, {
      passive: true,
    });
    return () => removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className={open ? 'menu-open' : ''}>
        {open && <style>{'body{overflow:hidden}'}</style>}
        <header className={'site-header' + (scroll > 40 ? ' scrolled' : '')}>
          <div className="container">
            <a className="brand" href={ROOT + 'index.html'} aria-label="Hotel Golden Pagoda — Home">
              {I.logo}
              <span>
                <span className="brand-name">Golden Pagoda</span>
                <span className="brand-sub">Hotel · M.G. Marg · Gangtok</span>
              </span>
            </a>
            <nav className="nav" aria-label="Primary">
              {NAV.map((n, index) => (
                <a
                  className={'nav-link ' + (section === n.k ? 'active' : '')}
                  href={ROOT + n.h}
                  key={index}
                >
                  {n.live ? <i className="live-dot"></i> : ''}
                  {n.t}
                </a>
              ))}
            </nav>
            <div className="header-cta">
              <a className="header-phone" href={'tel:' + C.phoneHref}>
                {I.phone}
                {C.phone}
              </a>
              <BookLink className="btn btn-sm">Book Now</BookLink>
              <button
                onClick={() => setOpen((value) => !value)}
                className="burger"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </header>
        <div className="drawer" aria-hidden={!open} inert={!open}>
          {NAV.map((n, i) => (
            <a
              key={n.k}
              onClick={() => setOpen(false)}
              className="d-link"
              style={{
                transitionDelay: 0.15 + i * 0.06 + 's',
              }}
              href={ROOT + n.h}
            >
              <small>0{i + 1}</small>
              {n.t}
            </a>
          ))}
          <>
            <div className="d-foot">
              <a href={'tel:' + C.phoneHref}>{C.phone}</a>
              <a href={'mailto:' + C.email}>{C.email}</a>
              <span>{C.address}</span>
            </div>
            <BookLink
              onClick={() => setOpen(false)}
              className="btn btn-gold"
              style={{
                marginTop: '30px',
                alignSelf: 'flex-start',
              }}
            >
              Book Your Stay {I.arrow}
            </BookLink>
          </>
        </div>
      </div>
      <div className="fab">
        <button
          className={'top' + (scroll > 700 ? ' show' : '')}
          aria-label="Back to top"
          onClick={() =>
            scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        >
          {I.up}
        </button>
        <a
          className="wa"
          href={
            'https://wa.me/' +
            C.whatsapp +
            '?text=' +
            encodeURIComponent("Hello Hotel Golden Pagoda, I'd like to enquire about a stay.")
          }
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
        >
          {I.whatsapp}
        </a>
      </div>
      <div className={'mobile-book' + (scroll > 500 ? ' show' : '')}>
        <>
          <a className="call" href={'tel:' + C.phoneHref} aria-label="Call hotel">
            {I.phone}
          </a>
          <BookLink className="btn">Book Now {I.arrow}</BookLink>
        </>
      </div>
    </>
  );
}
