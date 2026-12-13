'use client';

import { Children, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { I } from './icons';
import { photo } from '@/lib/content';
import localImages from '@/lib/images';
import { gsap } from '@/lib/gsap-config';

export function resolveLocalSrc(src) {
  if (typeof src !== 'string') return src;
  const match = src.match(/photo-([0-9]+-[a-z0-9]+)/i);
  if (match && localImages[match[1]]) {
    return `/images/${match[1]}.webp`;
  }
  return src;
}

function useVisible(ref, enabled = true) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!enabled || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, enabled]);
  return visible;
}

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in');
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
          onStart: () => el.classList.add('in'),
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
}

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  range = 12,
  type = 'button',
  ...props
}) {
  const wrapRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canHoverRef = useRef(false);

  useEffect(() => {
    canHoverRef.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleMouseMove = (e) => {
    if (!canHoverRef.current || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    setOffset({
      x: (dx / rect.width) * range,
      y: (dy / rect.height) * range,
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) setOffset({ x: 0, y: 0 });
  };

  const Comp = href ? 'a' : 'button';

  return (
    <span
      ref={wrapRef}
      className="hp-magnetic-wrap"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      <Comp
        href={href}
        onClick={onClick}
        type={href ? undefined : type}
        className={`hp-magnetic-btn ${className}`.trim()}
        {...props}
      >
        {children}
      </Comp>
    </span>
  );
}

export function TiltCard({ children, className = '', max = 5, as: Tag = 'div', ...props }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const canHoverRef = useRef(false);

  useEffect(() => {
    canHoverRef.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleMouseMove = (e) => {
    if (!canHoverRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * max * 2,
      ry: px * max * 2,
    });
  };

  const handleMouseLeave = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) setTilt({ rx: 0, ry: 0 });
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`hp-tilt-card ${className}`.trim()}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Counter({ end, suffix = '', children, ...props }) {
  const ref = useRef(null);
  const visible = useVisible(ref);
  const [value, setValue] = useState(null);
  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end % 1 ? end.toFixed(1) : end);
      return;
    }
    let frame;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / 1600);
      const next = end * (1 - Math.pow(1 - progress, 3));
      setValue(end % 1 ? next.toFixed(1) : Math.round(next));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [visible, end]);
  return (
    <b ref={ref} {...props}>
      {value === null ? children : `${value}${suffix}`}
    </b>
  );
}

export function Photo({ parallax = false, className = '', style, src, loading, ...props }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);
  const [offset, setOffset] = useState(null);
  const resolvedSrc = resolveLocalSrc(src);
  const imageId = typeof src === 'string' ? src.match(/photo-([0-9]+-[a-z0-9]+)/i)?.[1] : null;
  const dimensions = localImages[imageId];
  const ImageComponent = dimensions ? Image : 'img';

  useEffect(() => {
    if (!parallax || matchMedia('(prefers-reduced-motion:reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = ref.current?.parentElement?.getBoundingClientRect();
        if (rect) setOffset(((rect.top + rect.height / 2 - innerHeight / 2) / innerHeight) * -36);
      });
    };
    update();
    addEventListener('scroll', update, {
      passive: true,
    });
    addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [parallax]);

  return (
    <ImageComponent
      ref={ref}
      src={resolvedSrc}
      {...(dimensions && { ...dimensions, sizes: '(max-width: 767px) 100vw, (max-width: 1200px) 60vw, 50vw' })}
      loading={loading ?? (props.fetchPriority === 'high' ? 'eager' : 'lazy')}
      decoding="async"
      {...props}
      className={`${className}${broken ? ' broken' : ''}`}
      style={{
        ...style,
        ...(offset !== null && {
          transform: `translateY(${offset}px)`,
        }),
      }}
      onError={() => setBroken(true)}
    />
  );
}

export function Carousel({ children, className = 'carousel', as, index, onChange }) {
  const slides = Children.toArray(children).filter((child) => typeof child !== 'string');
  const [localIndex, setLocalIndex] = useState(0);
  const ref = useRef(null);
  const visible = useVisible(ref, className.includes('reveal'));
  const touch = useRef(null);
  const current = index ?? localIndex;
  const go = (next) => {
    const value = (next + slides.length) % slides.length;
    setLocalIndex(value);
    onChange?.(value);
  };
  return (
    <div
      ref={ref}
      className={`${className}${visible ? ' in' : ''}`}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const distance = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(distance) > 40) go(current + (distance < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <div
        className="track"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides}
      </div>
      <button className="c-btn c-prev" aria-label="Previous photo" onClick={() => go(current - 1)}>
        {I.left}
      </button>
      <button className="c-btn c-next" aria-label="Next photo" onClick={() => go(current + 1)}>
        {I.right}
      </button>
      <div className="c-dots">
        {slides.map((_, k) => (
          <button
            key={k}
            className={k === current ? 'active' : ''}
            aria-label={`Photo ${k + 1}`}
            onClick={() => go(k)}
          />
        ))}
      </div>
      <span className="c-count">
        {current + 1} / {slides.length}
      </span>
    </div>
  );
}

export function RoomGallery({ room }) {
  const [index, setIndex] = useState(0);
  return (
    <>
      <Carousel className="carousel gallery-main" index={index} onChange={setIndex}>
        {room.photos.map((p, k) => (
          <Photo
            key={p}
            loading={k ? 'lazy' : undefined}
            fetchPriority={k === 0 ? 'high' : undefined}
            src={photo(p, 1600, 1000)}
            alt={`${room.name} — high resolution photo ${k + 1}`}
          />
        ))}
      </Carousel>
      <div className="thumbs">
        {room.photos.map((p, k) => (
          <button
            key={p}
            className={index === k ? 'active' : ''}
            aria-label={`Show photo ${k + 1}`}
            onClick={() => setIndex(k)}
          >
            <Photo loading="lazy" sizes="(max-width: 767px) 18vw, 160px" src={photo(p, 240, 180)} alt="" />
          </button>
        ))}
      </div>
    </>
  );
}
