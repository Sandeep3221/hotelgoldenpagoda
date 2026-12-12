import H from '@/lib/content';
import { I } from '@/components/icons';
import { Reveal } from '@/components/motion';
import { ContactForm, Tabs, TabPanel } from '@/components/interactive';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['contact.html'];

const C = H.config;

export default function Page() {
  return (
    <main id="main">
      <section className="pg-intro">
        <div className="container pg-intro-compact">
          <div>
            <h1>
              We&apos;d love to <em className="accent">hear from you.</em>
            </h1>
            <p className="lead">
              Reservations, group stays, rooftop tables or Sikkim travel help — our front desk is
              available 24 × 7.
            </p>
          </div>
          <a
            className="btn btn-outline btn-sm"
            href={`https://wa.me/${C.whatsapp}`}
            target="_blank"
            rel="noopener"
          >
            {I.whatsapp} WhatsApp Desk
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-form-card">
            <h2>
              Plan your stay <em className="accent">with us.</em>
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '26px' }}>
              Share your dates or questions and our reservations team will respond promptly.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal className="contact-concierge" delay={0.08}>
            <div>
              <h3>Hotel Golden Pagoda</h3>
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.9rem', margin: 0 }}>
                Direct reservations &amp; 24 × 7 front desk
              </p>
            </div>

            <ul className="contact-concierge-list">
              <li>
                <span className="contact-concierge-ic">{I.pin}</span>
                <div>
                  <small>Address</small>
                  <span>{C.address}</span>
                </div>
              </li>
              <li>
                <span className="contact-concierge-ic">{I.phone}</span>
                <div>
                  <small>Phone · 24 × 7</small>
                  <a href={`tel:${C.phoneHref}`}>{C.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-concierge-ic">{I.mail}</span>
                <div>
                  <small>Email</small>
                  <a href={`mailto:${C.email}`}>{C.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-concierge-ic">{I.whatsapp}</span>
                <div>
                  <small>WhatsApp</small>
                  <a href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noopener">
                    Chat with reservations
                  </a>
                </div>
              </li>
            </ul>

            <div className="map-embed">
              <iframe
                title="Google Map — Hotel Golden Pagoda, M.G. Marg, Gangtok"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok%2C%20Sikkim&z=16&output=embed"
              />
            </div>

            <div className="contact-arrival">
              <h4>Arriving at M.G. Marg</h4>
              <ul>
                <li>M.G. Marg is pedestrian-only; taxis drop guests a short walk from our door.</li>
                <li>Call on arrival and our staff will meet you to assist with luggage.</li>
                <li>Bagdogra, Pakyong &amp; NJP pickups can be arranged on request.</li>
              </ul>
              <a
                className="btn btn-gold btn-sm"
                href="https://www.google.com/maps/dir/?api=1&destination=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok"
                target="_blank"
                rel="noopener"
              >
                Get Directions {I.arrow}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand" id="policies">
        <div className="container narrow" style={{ maxWidth: '920px' }}>
          <div className="center">
            <h2>Privacy Policy &amp; Terms</h2>
            <Tabs />
          </div>

          <TabPanel id="privacy">
            <h3>Privacy Policy</h3>
            <p>
              <em>
                Last updated: <span>{new Date().getFullYear()}</span>
              </em>
            </p>
            <p>
              Hotel Golden Pagoda (&quot;we&quot;, &quot;us&quot;) respects your privacy. This
              policy explains what information we collect through this website and how we use it.
            </p>
            <h3>Information we collect</h3>
            <ul>
              <li>
                Details you provide in enquiry forms, email, phone or WhatsApp — such as your name,
                phone number, email address and travel dates.
              </li>
              <li>
                Basic, anonymous technical data (browser type, pages visited) used to improve the
                website.
              </li>
            </ul>
            <h3>How we use it</h3>
            <ul>
              <li>To respond to your enquiries and manage reservations.</li>
              <li>
                To share information about your stay and, with your consent, occasional offers.
              </li>
              <li>
                To comply with legal requirements, including guest registration rules in India.
              </li>
            </ul>
            <h3>Online bookings</h3>
            <p>
              Room bookings are completed on our secure booking engine provided by our
              property-management partner. Payment details are processed by that partner and are
              never stored on this website.
            </p>
            <h3>Sharing &amp; security</h3>
            <p>
              We do not sell your personal data. We share it only with service providers who help us
              operate (such as our booking engine) or where required by law. This website is served
              over an encrypted HTTPS (SSL/TLS) connection.
            </p>
            <h3>Your rights</h3>
            <p>
              You may ask us to access, correct or delete your personal information at any time by
              writing to{' '}
              <a href="mailto:reservations@hotelgoldenpagoda.com" style={{ color: 'var(--maroon)' }}>
                reservations@hotelgoldenpagoda.com
              </a>
              .
            </p>
          </TabPanel>

          <TabPanel id="terms">
            <h3>Terms &amp; Conditions</h3>
            <ul>
              <li>
                Check-in from 12:00 noon; check-out until 11:00 am. Early check-in / late check-out
                subject to availability.
              </li>
              <li>
                A valid government photo ID is mandatory for all guests at check-in. Foreign
                nationals must present passport, visa and Sikkim RAP.
              </li>
              <li>
                Room rates, availability, payment and cancellation terms are as shown on the booking
                engine at the time of reservation.
              </li>
              <li>
                Smoking is not permitted in rooms or on M.G. Marg. Outside food may be restricted in
                public areas.
              </li>
              <li>Guests are responsible for any damage to hotel property during their stay.</li>
              <li>
                The hotel is not liable for delays or changes to travel plans caused by weather,
                landslides or permit restrictions.
              </li>
            </ul>
          </TabPanel>
        </div>
      </section>
    </main>
  );
}
