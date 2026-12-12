import { I } from '@/components/icons';
import { BookingForm } from '@/components/booking';
import { Reveal, Photo } from '@/components/motion';
import { RoomShowcase } from '@/components/content';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['rooms.html'];
export default function Page() {
  return (
    <main id="main">
      <section className="page-hero">
        <Photo
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2200&q=72"
          alt="Guest room at Hotel Golden Pagoda"
        />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span aria-hidden="true">/</span>
            <span>Rooms</span>
          </nav>
          <span className="eyebrow">Rooms & Suites</span>
          <h1>
            Three ways to <em>stay beautifully.</em>
          </h1>
          <p className="lead">
            Every room is a calm, heated, Wi-Fi-connected retreat just above the bustle of M.G.
            Marg.
          </p>
        </div>
      </section>

      <section className="booking" aria-label="Check availability">
        <div className="container">
          <BookingForm label="Check Availability" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <RoomShowcase />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head center">
            <span className="eyebrow">In every room</span>
            <h2>Comforts as standard</h2>
          </div>
          <Reveal className="amenities reveal" as="div">
            <div className="amenity">
              <div className="ic">{I['wifi']}</div>
              <h4>Free Wi-Fi</h4>
              <p>Fast, complimentary internet throughout.</p>
            </div>
            <div className="amenity">
              <div className="ic">{I['heater']}</div>
              <h4>Room Heater</h4>
              <p>Cosy warmth on chilly Himalayan nights.</p>
            </div>
            <div className="amenity">
              <div className="ic">{I['tv']}</div>
              <h4>Smart LED TV</h4>
              <p>Satellite channels and streaming-ready.</p>
            </div>
            <div className="amenity">
              <div className="ic">{I['service']}</div>
              <h4>24-hr Room Service</h4>
              <p>Meals and tea whenever you need them.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="cta-band reveal" as="div">
            <Photo
              loading="lazy"
              src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=1800&q=70"
              alt=""
            />
            <div className="row">
              <div>
                <span
                  className="eyebrow"
                  style={{
                    color: 'var(--gold-l)',
                  }}
                >
                  Group or long stay?
                </span>
                <h2>Let us tailor your stay.</h2>
                <p>
                  Families, groups, corporate stays and honeymoon packages — talk to our
                  reservations team.
                </p>
              </div>
              <div className="actions">
                <a className="btn btn-gold" href="/contact.html">
                  Send an Enquiry
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
