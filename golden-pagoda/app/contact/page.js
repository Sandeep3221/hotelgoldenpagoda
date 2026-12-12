import { I } from '@/components/icons';
import { Reveal, Photo } from '@/components/motion';
import { ContactForm, Tabs, TabPanel } from '@/components/interactive';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['contact.html'];
export default function Page() {
  return (
    <main id="main">
      <section className="page-hero">
        <Photo
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=72"
          alt="Restaurant table set for dinner"
        />
        <div
          className="container"
          style={{
            paddingBottom: '130px',
          }}
        >
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span aria-hidden="true">/</span>
            <span>Contact Us</span>
          </nav>
          <span className="eyebrow">Contact Us</span>
          <h1>
            We'd love to <em>hear from you.</em>
          </h1>
          <p className="lead">
            Reservations, group stays, table bookings or travel help — our team replies quickly, 24
            × 7.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact-cards">
            <Reveal className="c-card reveal d1" as="div">
              <div className="ic">{I['pin']}</div>
              <h4>Visit</h4>
              <p>
                Hotel Golden Pagoda
                <br />
                M.G. Marg, Gangtok
                <br />
                Sikkim 737101
              </p>
            </Reveal>
            <Reveal className="c-card reveal d2" as="div">
              <div className="ic">{I['phone']}</div>
              <h4>Call</h4>
              <a href="tel:+910000000000">+91 XXXXX XXXXX</a>
              <p>Front desk · 24 × 7</p>
            </Reveal>
            <Reveal className="c-card reveal d3" as="div">
              <div className="ic">{I['mail']}</div>
              <h4>Email</h4>
              <a href="mailto:reservations@hotelgoldenpagoda.com">
                reservations@hotelgoldenpagoda.com
              </a>
              <p>Replies within a few hours</p>
            </Reveal>
            <Reveal className="c-card reveal d4" as="div">
              <div className="ic">{I['whatsapp']}</div>
              <h4>WhatsApp</h4>
              <a href="https://wa.me/910000000000" target="_blank" rel="noopener">
                Chat with reservations
              </a>
              <p>Quick answers on the go</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div
          className="container split"
          style={{
            alignItems: 'start',
          }}
        >
          <Reveal className="reveal" as="div">
            <span className="eyebrow">Send an Enquiry</span>
            <h2>
              Plan your stay <em className="accent">with us.</em>
            </h2>
            <p
              className="lead"
              style={{
                marginBottom: '34px',
              }}
            >
              Tell us a little about your trip and we'll get back with the best options.
            </p>
            <ContactForm />
          </Reveal>
          <Reveal className="reveal d2" as="div">
            <div className="map-embed">
              <iframe
                title="Google Map — Hotel Golden Pagoda, M.G. Marg, Gangtok"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok%2C%20Sikkim&z=16&output=embed"
              ></iframe>
            </div>
            <div
              className="guide-card"
              style={{
                marginTop: '24px',
              }}
            >
              <h4>Getting to us</h4>
              <ul>
                <li>
                  M.G. Marg is pedestrian-only; taxis drop guests at the nearest point a short walk
                  away.
                </li>
                <li>Call us on arrival and our staff will meet you to help with luggage.</li>
                <li>Airport & NJP station pickups can be arranged on request.</li>
              </ul>
              <a
                className="link-arrow"
                style={{
                  marginTop: '16px',
                }}
                href="https://www.google.com/maps/dir/?api=1&destination=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok"
                target="_blank"
                rel="noopener"
              >
                Get Directions{' '}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand" id="policies">
        <div
          className="container narrow"
          style={{
            maxWidth: '960px',
          }}
        >
          <div className="center">
            <span className="eyebrow">Policies</span>
            <h2>Privacy Policy & Terms</h2>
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
              Hotel Golden Pagoda ("we", "us") respects your privacy. This policy explains what
              information we collect through this website and how we use it.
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
            <h3>Sharing & security</h3>
            <p>
              We do not sell your personal data. We share it only with service providers who help us
              operate (such as our booking engine) or where required by law. This website is served
              over an encrypted HTTPS (SSL/TLS) connection.
            </p>
            <h3>Your rights</h3>
            <p>
              You may ask us to access, correct or delete your personal information at any time by
              writing to{' '}
              <a
                href="mailto:reservations@hotelgoldenpagoda.com"
                style={{
                  color: 'var(--maroon)',
                }}
              >
                reservations@hotelgoldenpagoda.com
              </a>
              .
            </p>
          </TabPanel>
          <TabPanel id="terms">
            <h3>Terms & Conditions</h3>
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
