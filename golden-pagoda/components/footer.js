import Link from 'next/link';
import H from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';

const C = H.config;

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="f-top">
          <div>
            <Link className="brand" href="/">
              {I.logo}
              <span>
                <span className="brand-name">Golden Pagoda</span>
                <span className="brand-sub">M.G. Marg · Gangtok</span>
              </span>
            </Link>
            <p className="f-desc">
              A warm Sikkimese welcome in the heart of Gangtok — steps from M.G. Marg&apos;s
              cafés, monasteries and mountain views.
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
                <Link href="/about">Our Story</Link>
              </li>
              <li>
                <Link href="/rooms">Rooms &amp; Suites</Link>
              </li>
              {H.rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={`/rooms/${r.slug}`}>{r.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/#amenities">Amenities</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/explore">Explore Sikkim</Link>
              </li>
              {H.districts.map((d) => (
                <li key={d.slug}>
                  <Link href={`/explore/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/live-conditions">Live Weather &amp; Roads</Link>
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
            <BookLink className="btn btn-gold btn-sm f-cta">
              Check Availability {I.arrow}
            </BookLink>
          </div>
        </div>

        <div className="f-bottom">
          <span>
            © {new Date().getFullYear()} Hotel Golden Pagoda, M.G. Marg, Gangtok. All rights
            reserved.
          </span>
          <nav aria-label="Legal">
            <Link href="/contact#privacy">Privacy Policy</Link>
            <Link href="/contact#terms">Terms &amp; Conditions</Link>
            <a href="/sitemap.xml">Sitemap</a>
          </nav>
        </div>

        <div className="f-big" aria-hidden="true">
          Golden Pagoda
        </div>
      </div>
    </footer>
  );
}
