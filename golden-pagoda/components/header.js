'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import H from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
import { gsap } from '@/lib/gsap-config';

const C = H.config;
const NAV = [
  { k: 'home', t: 'Home', h: '/' },
  { k: 'about', t: 'About Us', h: '/about' },
  { k: 'rooms', t: 'Rooms', h: '/rooms' },
  { k: 'explore', t: 'Explore Sikkim', h: '/explore' },
  { k: 'contact', t: 'Contact Us', h: '/contact' },
  { k: 'live', t: 'Live Conditions', h: '/live-conditions', live: true },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const cleanPath = pathname.replace(/\.html$/, '') || '/';
  const section =
    cleanPath === '/' || cleanPath === '/index'
      ? 'home'
      : cleanPath.split('/')[1].replace('live-conditions', 'live');

  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(0);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const visible = new Set();
    setFormVisible(false);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setFormVisible(visible.size > 0);
    });
    document.querySelectorAll('main form').forEach(form => observer.observe(form));
    return () => observer.disconnect();
  }, [pathname]);

  const navRef = useRef(null);
  const pillRef = useRef(null);
  const linkRefs = useRef({});
  const burgerRef = useRef(null);
  const drawerLinksRef = useRef([]);
  const firstDrawerLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  const movePill = useCallback((el, immediate = false) => {
    const pill = pillRef.current;
    const nav = navRef.current;
    if (!pill || !nav || !el) return;

    const targetX = el.offsetLeft;
    const targetW = el.offsetWidth;
    if (!targetW) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.killTweensOf(pill);

    if (immediate || reduced) {
      gsap.set(pill, { x: targetX, width: targetW, opacity: 1 });
      return;
    }

    const curX = Number(gsap.getProperty(pill, 'x')) || targetX;
    const curW = pill.offsetWidth || targetW;
    const isInitial = Number(gsap.getProperty(pill, 'opacity')) === 0;

    if (isInitial) {
      gsap.set(pill, { x: targetX, width: targetW, opacity: 1 });
      return;
    }

    const movingRight = targetX >= curX;
    const spanLeft = Math.min(curX, targetX);
    const spanWidth = Math.max(
      targetW,
      Math.abs(targetX - curX) + (movingRight ? targetW * 0.58 : curW * 0.58),
    );

    gsap
      .timeline()
      .to(pill, {
        x: movingRight ? curX + Math.max(0, (targetX - curX) * 0.22) : spanLeft,
        width: spanWidth,
        opacity: 1,
        duration: 0.13,
        ease: 'power2.out',
      })
      .to(pill, {
        x: targetX,
        width: targetW,
        duration: 0.34,
        ease: 'back.out(1.45)',
      });
  }, []);

  const resetPillToActive = useCallback(
    (immediate = false) => {
      const activeEl = linkRefs.current[section];
      if (activeEl) movePill(activeEl, immediate);
    },
    [movePill, section],
  );

  useEffect(() => {
    resetPillToActive(true);
    const onResize = () => resetPillToActive(true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [resetPillToActive]);

  useEffect(() => {
    // Render only when a visibility threshold changes, not on every scroll pixel.
    const update = () => {
      const y = window.scrollY;
      setScroll(y > 700 ? 701 : y > 500 ? 501 : y > 360 ? 361 : y > 24 ? 25 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const prevOpen = wasOpenRef.current;
    wasOpenRef.current = open;
    const items = drawerLinksRef.current.filter(Boolean);

    document.documentElement.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);

    if (open) {
      window.__lenis?.stop();
      const close = (e) => {
        if (e.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', close);

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.killTweensOf(items);
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.045, ease: 'power3.out', delay: 0.06 },
        );
      } else {
        gsap.set(items, { clearProps: 'transform,opacity' });
      }

      const focusTimer = setTimeout(() => {
        firstDrawerLinkRef.current?.focus({ preventScroll: true });
      }, 60);

      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', close);
      };
    } else if (prevOpen) {
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: 'transform,opacity' });
      window.__lenis?.start();
      burgerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('menu-open');
      document.body.classList.remove('menu-open');
      window.__lenis?.start();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className={open ? 'menu-open' : ''}>
        <header className={'site-header' + (scroll > 24 ? ' scrolled' : '')} data-lenis-prevent>
          <div className="container">
            <Link className="brand" href="/" aria-label="Hotel Golden Pagoda — Home">
              {I.logo}
              <span>
                <span className="brand-name">Golden Pagoda</span>
                <span className="brand-sub">M.G. Marg · Gangtok</span>
              </span>
            </Link>

            <nav
              ref={navRef}
              className="nav"
              aria-label="Primary"
              onMouseLeave={() => resetPillToActive(false)}
              onBlur={(e) => {
                if (!navRef.current?.contains(e.relatedTarget)) {
                  resetPillToActive(false);
                }
              }}
            >
              <span ref={pillRef} className="nav-pill" aria-hidden="true" />
              {NAV.map((n) => (
                <Link
                  key={n.k}
                  ref={(el) => {
                    linkRefs.current[n.k] = el;
                  }}
                  className={'nav-link' + (section === n.k ? ' active' : '')}
                  href={n.h}
                  onMouseEnter={(e) => movePill(e.currentTarget)}
                  onFocus={(e) => movePill(e.currentTarget)}
                >
                  {n.live ? <i className="live-dot" aria-hidden="true" /> : null}
                  <span>{n.t}</span>
                </Link>
              ))}
            </nav>

            <div className="header-cta">
              <a className="header-phone" href={'tel:' + C.phoneHref}>
                {I.phone}
                {C.phone}
              </a>
              <BookLink magnetic className="btn btn-sm">
                Book Now
              </BookLink>
              <button
                ref={burgerRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                className="burger"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>

        <div className="drawer" aria-hidden={!open} inert={!open ? true : undefined} data-lenis-prevent>
          <div className="drawer-inner">
            <nav className="drawer-links" aria-label="Mobile navigation">
              {NAV.map((n, i) => (
                <Link
                  key={n.k}
                  ref={(el) => {
                    drawerLinksRef.current[i] = el;
                    if (i === 0) firstDrawerLinkRef.current = el;
                  }}
                  onClick={() => setOpen(false)}
                  className={'d-link' + (section === n.k ? ' active' : '')}
                  href={n.h}
                >
                  {n.live ? <i className="live-dot" aria-hidden="true" /> : null}
                  <span>{n.t}</span>
                </Link>
              ))}
            </nav>
            <div className="d-foot">
              <div className="d-meta">
                <a href={'tel:' + C.phoneHref}>{C.phone}</a>
                <a href={'mailto:' + C.email}>{C.email}</a>
                <span>{C.address}</span>
              </div>
              <BookLink onClick={() => setOpen(false)} className="btn btn-maroon">
                Book Your Stay {I.arrow}
              </BookLink>
            </div>
          </div>
        </div>
      </div>

      <div className={'fab' + (scroll > 360 && !open && !formVisible ? ' fab-ready' : '')}>
        <button
          type="button"
          className={'top' + (scroll > 700 && !open ? ' show' : '')}
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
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

      <div className={'mobile-book' + (scroll > 500 && !open && !formVisible ? ' show' : '')}>
        <a className="call" href={'tel:' + C.phoneHref} aria-label="Call hotel">
          {I.phone}
        </a>
        <BookLink className="btn">Book Now {I.arrow}</BookLink>
      </div>
    </>
  );
}
