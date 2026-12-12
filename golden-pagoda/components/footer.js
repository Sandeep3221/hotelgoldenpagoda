import H from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
const C = H.config;
const ROOT = '/';
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="f-top">
          <div>
            <a className="brand" href={ROOT + 'index.html'}>
              {I.logo}
              <span>
                <span className="brand-name">Golden Pagoda</span>
                <span className="brand-sub">Hotel · M.G. Marg · Gangtok</span>
              </span>
            </a>
            <p
              style={{
                maxWidth: '340px',
              }}
            >
              A warm Sikkimese welcome in the heart of Gangtok — steps from M.G. Marg's cafés,
              monasteries and mountain views.
            </p>
            <div className="socials">
              <a href={C.socials.instagram} aria-label="Instagram">
                {I.insta}
              </a>
              <a href={C.socials.facebook} aria-label="Facebook">
                {I.fb}
              </a>
              <a href={C.socials.tripadvisor} aria-label="Tripadvisor">
                {I.ta}
              </a>
              <a href={C.socials.google} aria-label="Google reviews">
                {I.g}
              </a>
            </div>
          </div>
          <div>
            <h4>The Hotel</h4>
            <ul>
              <li>
                <a href={ROOT + 'about.html'}>Our Story</a>
              </li>
              <li>
                <a href={ROOT + 'rooms.html'}>Rooms & Suites</a>
              </li>
              {H.rooms.map((r, index) => (
                <li key={index}>
                  <a href={ROOT + 'rooms/' + r.slug + '.html'}>{r.name}</a>
                </li>
              ))}
              <li>
                <a href={ROOT + 'index.html#amenities'}>Amenities</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <a href={ROOT + 'explore.html'}>Explore Sikkim</a>
              </li>
              {H.districts.map((d, index) => (
                <li key={index}>
                  <a href={ROOT + 'explore/' + d.slug + '.html'}>{d.name}</a>
                </li>
              ))}
              <li>
                <a href={ROOT + 'live-conditions.html'}>Live Weather & Roads</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul className="f-contact">
              <li>
                {I.pin}
                <span>{C.address}</span>
              </li>
              <li>
                {I.phone}
                <a href={'tel:' + C.phoneHref}>{C.phone}</a>
              </li>
              <li>
                {I.mail}
                <a href={'mailto:' + C.email}>{C.email}</a>
              </li>
              <li>
                {I.clock}
                <span>Front desk open 24 × 7</span>
              </li>
            </ul>
            <BookLink
              className="btn btn-gold btn-sm"
              style={{
                marginTop: '14px',
              }}
            >
              Check Availability
            </BookLink>
          </div>
        </div>
        <div className="f-bottom">
          <span>
            © {new Date().getFullYear()} Hotel Golden Pagoda, M.G. Marg, Gangtok. All rights
            reserved.
          </span>
          <nav>
            <a href={ROOT + 'contact.html#privacy'}>Privacy Policy</a>
            <a href={ROOT + 'contact.html#terms'}>Terms & Conditions</a>
            <a href={ROOT + 'sitemap.xml'}>Sitemap</a>
          </nav>
        </div>
        <div className="f-big" aria-hidden="true">
          Golden Pagoda
        </div>
      </div>
    </footer>
  );
}
