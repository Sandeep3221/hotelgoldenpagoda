import H from '@/lib/content';
import { Reveal } from '@/components/motion';
import { WeatherProvider, LiveStatus, WeatherAlerts, WeatherCards } from '@/components/weather';
import metadataByPage from '@/lib/metadata';

export const metadata = metadataByPage['live-conditions.html'];

export default function Page() {
  return (
    <WeatherProvider>
      <main id="main">
        <section className="pg-intro">
          <div className="container pg-intro-compact">
            <div>
              <h1>
                Weather, alerts &amp; <em className="accent">road conditions.</em>
              </h1>
              <p className="lead">
                Live 5-day mountain forecasts paired with official IMD and Sikkim disaster-control
                links.
              </p>
            </div>
            <LiveStatus />
          </div>
        </section>

        <section className="section" style={{ paddingTop: '40px' }}>
          <div className="container">
            <div className="live-head">
              <h2 style={{ margin: 0 }}>Today&apos;s advisory</h2>
            </div>
            <WeatherAlerts />

            <div className="sec-head split" style={{ margin: '52px 0 24px' }}>
              <h2 style={{ margin: 0 }}>Across Sikkim</h2>
              <p className="lead" style={{ fontSize: '.94rem' }}>
                Live Open-Meteo conditions and 5-day outlook for key towns and passes.
              </p>
            </div>
            <WeatherCards />
            <p style={{ fontSize: '.82rem', color: 'var(--muted)', marginTop: '16px' }}>
              Verified live weather feed: Open-Meteo (model blend). For official warnings always
              refer to the{' '}
              <a
                href="https://mausam.imd.gov.in/gangtok/"
                target="_blank"
                rel="noopener"
                style={{ color: 'var(--maroon)' }}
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
                <h2 style={{ marginBottom: '10px' }}>Major routes from Gangtok</h2>
                <span className="sample-badge">Sample travel-desk board · not a live feed</span>
              </div>
              <p className="lead" style={{ fontSize: '.94rem' }}>
                {H.roads.updated} Compiled from Sikkim Police, BRO and district administration
                bulletins — confirm before high-altitude departures.
              </p>
            </div>
            <Reveal className="road-table" as="table">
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
            <div className="sec-head split">
              <h2>Official government sources</h2>
              <p className="lead">
                Authoritative channels to verify before travelling to high-altitude passes.
              </p>
            </div>
            <div className="source-grid">
              <Reveal
                className="source"
                href="https://mausam.imd.gov.in/gangtok/"
                target="_blank"
                rel="noopener"
                as="a"
                delay={0}
              >
                <b>IMD — Met Centre Gangtok</b>
                <span>District forecasts, nowcasts &amp; colour-coded weather warnings.</span>
                <em>India Meteorological Department ↗</em>
              </Reveal>
              <Reveal
                className="source"
                href="https://sachet.ndma.gov.in/"
                target="_blank"
                rel="noopener"
                as="a"
                delay={0.06}
              >
                <b>NDMA SACHET</b>
                <span>National common-alerting platform for live disaster alerts.</span>
                <em>National Disaster Mgmt. Authority ↗</em>
              </Reveal>
              <Reveal
                className="source"
                href="https://ssdma.nic.in/"
                target="_blank"
                rel="noopener"
                as="a"
                delay={0.12}
              >
                <b>Sikkim SDMA</b>
                <span>State disaster-management advisories, landslide and flood updates.</span>
                <em>Govt. of Sikkim ↗</em>
              </Reveal>
              <Reveal
                className="source"
                href="https://sikkimtourism.gov.in/"
                target="_blank"
                rel="noopener"
                as="a"
                delay={0.18}
              >
                <b>Sikkim Tourism</b>
                <span>Permit guidelines and official travel notices for visitors.</span>
                <em>Dept. of Tourism ↗</em>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section bg-ink tight">
          <div className="container">
            <div className="sec-head split" style={{ marginBottom: '28px' }}>
              <h2>Emergency helplines</h2>
              <p className="lead" style={{ color: 'rgba(255,255,255,0.72)' }}>
                Save these numbers before heading into remote ridges.
              </p>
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
