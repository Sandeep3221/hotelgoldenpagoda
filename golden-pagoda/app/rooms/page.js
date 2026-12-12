import Link from 'next/link';
import { I } from '@/components/icons';
import { BookingForm } from '@/components/booking';
import { Reveal, Photo } from '@/components/motion';
import { RoomShowcase } from '@/components/content';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['rooms'];

export default function Page() {
  return (
    <main id="main">
      <section className="pg-intro">
        <div className="container">
          <div className="pg-intro-compact">
            <div>
              <h1>
                Three ways to <em className="accent">stay beautifully.</em>
              </h1>
              <p className="lead">
                Calm, heated, Wi-Fi-connected rooms and suites directly above M.G. Marg.
              </p>
            </div>
            <Link className="link-arrow" href="/contact">
              Group or custom enquiries {I.arrow}
            </Link>
          </div>
          <div className="booking" aria-label="Check availability">
            <BookingForm label="Check Availability" showHeader={true} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <RoomShowcase />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head split">
            <h2>Comforts as standard</h2>
            <p className="lead">Included across every room category.</p>
          </div>
          <div className="comfort-grid">
            <Reveal className="comfort-item" delay={0}>
              <div className="ic">{I.wifi}</div>
              <h4>Free Wi-Fi</h4>
              <p>Fast, complimentary internet throughout the hotel.</p>
            </Reveal>
            <Reveal className="comfort-item" delay={0.06}>
              <div className="ic">{I.heater}</div>
              <h4>Room Heater</h4>
              <p>Cosy warmth on crisp Himalayan evenings.</p>
            </Reveal>
            <Reveal className="comfort-item" delay={0.12}>
              <div className="ic">{I.tv}</div>
              <h4>Smart LED TV</h4>
              <p>Satellite channels and streaming-ready screens.</p>
            </Reveal>
            <Reveal className="comfort-item" delay={0.18}>
              <div className="ic">{I.service}</div>
              <h4>24-hr Room Service</h4>
              <p>Hot meals and Sikkimese tea whenever you need them.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=1800&q=70"
              alt=""
            />
            <div className="row">
              <div>
                <h2>Planning a family or group stay?</h2>
                <p>
                  Talk to our reservations desk for multi-room bookings, airport transfers and
                  custom Sikkim itineraries.
                </p>
              </div>
              <div className="actions">
                <Link className="btn btn-gold" href="/contact">
                  Send an Enquiry {I.arrow}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
