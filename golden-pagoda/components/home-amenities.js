'use client';

import { useState } from 'react';
import Link from 'next/link';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';

const ITEMS = [
  {
    key: 'rooftop',
    num: '01',
    title: 'All-Day & Rooftop Dining',
    badge: '7 am – 10:30 pm',
    short: 'Sikkimese, Tibetan, Indian & continental kitchens.',
    detail:
      'Start with Temi tea and hot breakfast, or unwind upstairs at sunset with steamed momos, thukpa, tandoor plates and local brews.',
    ctaLabel: 'Reserve a Table',
    ctaHref: '/contact',
  },
  {
    key: 'desk',
    num: '02',
    title: 'Travel & Permit Desk',
    badge: 'Local Concierge',
    short: 'Tsomgo, Nathu La & North Sikkim logistics.',
    detail:
      'Our local desk arranges restricted-area permits, registered Sikkim taxis and tailored day trips right from the lobby.',
    ctaLabel: 'Explore Sikkim',
    ctaHref: '/explore',
  },
  {
    key: 'heater',
    num: '03',
    title: 'Heated Comfort & Linen',
    badge: 'Winter Ready',
    short: 'Room heaters, thick duvets & 24-hr hot water.',
    detail:
      'Designed for crisp mountain nights — every category includes winter heating, warm timber accents and restful bedding.',
    ctaLabel: 'Explore Rooms',
    ctaHref: '/rooms',
  },
  {
    key: 'service',
    num: '04',
    title: '24 × 7 Room Service & Porter',
    badge: 'Round the Clock',
    short: 'In-room meals, same-day laundry & luggage help.',
    detail:
      'Hot meals, Sikkimese tea, same-day laundry and porter assistance along the pedestrian-only M.G. Marg promenade.',
    ctaLabel: 'Book Your Stay',
    ctaBook: true,
  },
  {
    key: 'wifi',
    num: '05',
    title: 'High-Speed Wi-Fi & Backup',
    badge: 'Always Connected',
    short: 'Complimentary Wi-Fi & uninterrupted power.',
    detail:
      'Seamless complimentary Wi-Fi across rooms and dining areas backed by full power backup so stays never skip a beat.',
    ctaLabel: 'Contact Desk',
    ctaHref: '/contact',
  },
];

export default function HomeAmenities() {
  const [active, setActive] = useState(0);
  const current = ITEMS[active];

  return (
    <div className="hp-amenity-interactive">
      <div className="hp-amenity-interactive-head">
        <div>
          <span className="hp-eyebrow">Hospitality Essentials</span>
          <h3>Everything sorted at M.G. Marg</h3>
        </div>
        <span className="hp-amenity-counter">
          {current.num} / 0{ITEMS.length}
        </span>
      </div>

      <div className="hp-amenity-selector" role="tablist" aria-label="Hotel amenities">
        {ITEMS.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
              className={`hp-amenity-tab${isActive ? ' active' : ''}`}
            >
              <span className="hp-amenity-tab-ic">{I[item.key]}</span>
              <span className="hp-amenity-tab-copy">
                <strong>{item.title}</strong>
                <small>{item.short}</small>
              </span>
              <span className="hp-amenity-tab-badge">{item.badge}</span>
            </button>
          );
        })}
      </div>

      <div className="hp-amenity-spotlight" role="tabpanel">
        <div className="hp-spotlight-top">
          <span className="hp-spotlight-ic">{I[current.key]}</span>
          <span className="hp-spotlight-pill">{current.badge}</span>
        </div>
        <h4>{current.title}</h4>
        <p>{current.detail}</p>
        <div className="hp-spotlight-foot">
          {current.ctaBook ? (
            <BookLink className="btn btn-gold btn-sm">
              {current.ctaLabel} {I.arrow}
            </BookLink>
          ) : (
            <Link href={current.ctaHref} className="btn btn-gold btn-sm">
              {current.ctaLabel} {I.arrow}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
