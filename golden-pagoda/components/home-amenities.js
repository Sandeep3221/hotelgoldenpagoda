'use client';

import { useState } from 'react';
import Link from 'next/link';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';

const ITEMS = [
  {
    key: 'rooftop',
    title: 'All-Day & Rooftop Dining',
    badge: '7 am – 10:30 pm',
    short: 'Sikkimese, Tibetan, Indian & continental kitchens.',
    detail:
      'Breakfast with Temi tea; rooftop meals and local brews later in the day.',
    ctaLabel: 'Reserve a Table',
    ctaHref: '/contact',
  },
  {
    key: 'desk',
    title: 'Travel & Permit Desk',
    badge: 'Local Concierge',
    short: 'Tsomgo, Nathu La & North Sikkim logistics.',
    detail:
      'Arrange permits, registered Sikkim taxis and day trips at the lobby desk.',
    ctaLabel: 'Explore Sikkim',
    ctaHref: '/explore',
  },
  {
    key: 'heater',
    title: 'Heated Comfort & Linen',
    badge: 'Winter Ready',
    short: 'Room heaters, thick duvets & 24-hr hot water.',
    detail:
      'Winter heating and warm bedding in every room category.',
    ctaLabel: 'Explore Rooms',
    ctaHref: '/rooms',
  },
  {
    key: 'service',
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
    title: 'High-Speed Wi-Fi & Backup',
    badge: 'Always Connected',
    short: 'Complimentary Wi-Fi & uninterrupted power.',
    detail:
      'Free Wi-Fi in rooms and dining areas, with power backup.',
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
          <h3>Hotel amenities</h3>
        </div>
      </div>

      <div className="hp-amenity-selector" role="tablist" aria-label="Hotel amenities">
        {ITEMS.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`amenity-${item.key}`}
              aria-controls="amenity-panel"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              onKeyDown={(event) => {
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? ITEMS.length - 1 :
                  ['ArrowDown', 'ArrowRight'].includes(event.key) ? (idx + 1) % ITEMS.length :
                  ['ArrowUp', 'ArrowLeft'].includes(event.key) ? (idx + ITEMS.length - 1) % ITEMS.length : null;
                if (next === null) return;
                event.preventDefault();
                setActive(next);
                document.getElementById(`amenity-${ITEMS[next].key}`)?.focus();
              }}
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
              className={`hp-amenity-tab${isActive ? ' active' : ''}`}
            >
              <span className="hp-amenity-tab-ic">{I[item.key]}</span>
              <span className="hp-amenity-tab-copy">
                <strong>{item.title}</strong>
                <small>{item.short}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="hp-amenity-spotlight" role="tabpanel" id="amenity-panel" aria-labelledby={`amenity-${current.key}`}>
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
