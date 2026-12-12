'use client';

import { Children, useEffect, useRef, useState } from 'react';
import { I } from './icons';
import { photo } from '@/lib/content';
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
export function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null);
  const visible = useVisible(ref);
  return (
    <Tag ref={ref} className={`${className}${visible ? ' in' : ''}`} {...props}>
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
export function Photo({ parallax = false, className = '', style, ...props }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);
  const [offset, setOffset] = useState(null);
  useEffect(() => {
    if (!parallax || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = ref.current?.parentElement.getBoundingClientRect();
        if (rect) setOffset(((rect.top + rect.height / 2 - innerHeight / 2) / innerHeight) * -60);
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
    <img
      ref={ref}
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
            <Photo loading="lazy" src={photo(p, 240, 180)} alt="" />
          </button>
        ))}
      </div>
    </>
  );
}
