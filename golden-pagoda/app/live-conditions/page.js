import H from '@/lib/content';
import { Reveal, Photo } from '@/components/motion';
import { WeatherProvider, LiveStatus, WeatherAlerts, WeatherCards } from '@/components/weather';
import metadataByPage from '@/lib/metadata';
export const metadata = metadataByPage['live-conditions.html'];
export default function Page() {
  return (
    <WeatherProvider>
      <main id="main">
        <section
          className="page-hero"
          style={{
            minHeight: 'clamp(400px,58vh,560px)',
          }}
        >
          <Photo
            src="https://images.unsplash.com/photo-1520962922320-2038eebab146?auto=format&fit=crop&w=2200&q=72"
            alt="Snow-covered Himalayan forest and peaks"
          />
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/index.html">Home</a>
              <span aria-hidden="true">/</span>
              <span>Live Conditions</span>
            </nav>
            <span className="eyebrow">Live · Updated every 15 minutes</span>
            <h1>
              Weather, alerts & <em>road conditions.</em>
            </h1>
            <p className="lead">
              Plan your Sikkim days with live forecasts and links to official IMD and
              disaster-management bulletins.
            </p>
          </div>
        </section>

        <section
          className="section"
          style={{
            paddingTop: '60px',
          }}
        >
          <div className="container">
            <div className="live-head">
              <div>
                <span className="eyebrow">Disaster & Weather Alerts</span>
                <h2
                  style={{
                    margin: '0',
                  }}
                >
                  Today's advisory
                </h2>
              </div>
              <LiveStatus />
            </div>
            <WeatherAlerts />

            <div
              className="sec-head split"
              style={{
                margin: '70px 0 30px',
              }}
            >
              <div>
                <span className="eyebrow">Weather Forecast</span>
                <h2
                  style={{
                    margin: '0',
                  }}
                >
                  Across Sikkim
                </h2>
              </div>
              <p
                className="lead"
                style={{
                  fontSize: '.95rem',
                }}
              >
                Current conditions and 5-day outlook for key towns and high-altitude passes.
              </p>
            </div>
            <WeatherCards />
            <p
              style={{
                fontSize: '.8rem',
                color: 'var(--muted)',
                marginTop: '18px',
              }}
            >
              Forecast data: Open-Meteo (national weather-model blend). For official warnings always
              refer to the{' '}
              <a
                href="https://mausam.imd.gov.in/gangtok/"
                target="_blank"
                rel="noopener"
                style={{
                  color: 'var(--maroon)',
                }}
              >
                IMD Meteorological Centre, Gangtok
              </a>
              .
            </p>
          </div>
        </section>

        <section className="section bg-sand" id="roads">
          <div className="container">
            <div className="sec-head split">
              <div>
                <span className="eyebrow">Road Conditions</span>
                <h2>Major routes from Gangtok</h2>
              </div>
              <p
                className="lead"
                style={{
                  fontSize: '.95rem',
                }}
              >
                Status compiled by our travel desk from Sikkim Police, BRO and district
                administration bulletins. <b>{H.roads.updated}</b>
              </p>
            </div>
            <Reveal className="road-table reveal" as="table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Via</th>
                  <th>Status</th>
                  <th>Advisory</th>
                </tr>
              </thead>
              <tbody>
                {H.roads.list.map((r) => (
                  <tr key={r.route}>
                    <td>
                      <b>{r.route}</b>
                    </td>
                    <td>{r.via}</td>
                    <td>
                      <span className={'st ' + r.status}>
                        {
                          {
                            open: 'Open',
                            caution: 'Caution',
                            closed: 'Closed',
                          }[r.status]
                        }
                      </span>
                    </td>
                    <td>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sec-head center">
              <span className="eyebrow">Official Sources</span>
              <h2>Government-certified updates</h2>
              <p className="lead">
                For authoritative warnings, always check these official channels before travelling
                to high-altitude areas.
              </p>
            </div>
            <div className="source-grid">
              <Reveal
                className="source reveal d1"
                href="https://mausam.imd.gov.in/gangtok/"
                target="_blank"
                rel="noopener"
                as="a"
              >
                <b>IMD — Met Centre Gangtok</b>
                <span>
                  District forecasts, nowcasts & colour-coded weather warnings for Sikkim.
                </span>
                <em>India Meteorological Department ↗</em>
              </Reveal>
              <Reveal
                className="source reveal d2"
                href="https://sachet.ndma.gov.in/"
                target="_blank"
                rel="noopener"
                as="a"
              >
                <b>NDMA SACHET</b>
                <span>National common-alerting platform for live disaster alerts by state.</span>
                <em>National Disaster Mgmt. Authority ↗</em>
              </Reveal>
              <Reveal
                className="source reveal d3"
                href="https://ssdma.nic.in/"
                target="_blank"
                rel="noopener"
                as="a"
              >
                <b>Sikkim SDMA</b>
                <span>State disaster-management advisories, landslide and flood updates.</span>
                <em>Govt. of Sikkim ↗</em>
              </Reveal>
              <Reveal
                className="source reveal d4"
                href="https://sikkimtourism.gov.in/"
                target="_blank"
                rel="noopener"
                as="a"
              >
                <b>Sikkim Tourism</b>
                <span>Permit information and official travel notices for visitors.</span>
                <em>Dept. of Tourism ↗</em>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section bg-ink tight">
          <div className="container">
            <div
              className="sec-head center"
              style={{
                marginBottom: '36px',
              }}
            >
              <span className="eyebrow">Emergency Helplines</span>
              <h2>Save these numbers</h2>
            </div>
            <div className="helplines">
              <div className="helpline">
                <b>112</b>
                <span>National emergency</span>
              </div>
              <div className="helpline">
                <b>108</b>
                <span>Ambulance</span>
              </div>
              <div className="helpline">
                <b>1070</b>
                <span>State disaster control room</span>
              </div>
              <div className="helpline">
                <b>1077</b>
                <span>District disaster control room</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </WeatherProvider>
  );
}
