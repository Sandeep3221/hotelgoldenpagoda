'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import H from '@/lib/content';
import { I } from '@/components/icons';
import { BookLink } from '@/components/booking';
import { gsap } from '@/lib/gsap-config';

const PERMIT_ZONES = [
  {
    id: 'gangtok',
    zone: 'Gangtok & Most of Sikkim',
    region: 'East, South & West towns',
    indian: {
      status: 'ok',
      label: 'No permit required',
      docs: 'Original government photo ID',
    },
    foreign: {
      status: 'req',
      label: 'Restricted Area Permit (RAP)',
      docs: 'Passport, valid Indian visa & RAP/ILP',
    },
    how: 'Foreign nationals receive RAP/ILP free at Rangpo or Melli check-posts, Sikkim Tourism offices, or online with an e-visa.',
  },
  {
    id: 'tsomgo',
    zone: 'Tsomgo Lake & Baba Mandir',
    region: 'East Sikkim · 3,753 m',
    indian: {
      status: 'req',
      label: 'Protected Area Permit (PAP)',
      docs: 'Photo ID + 2 passport photos',
    },
    foreign: {
      status: 'warn',
      label: 'PAP · Groups of 2+ via agent',
      docs: 'Passport, visa, RAP + agent permit',
    },
    how: 'Issued a day in advance through a registered travel agent. Our lobby travel desk handles paperwork for hotel guests.',
  },
  {
    id: 'nathula',
    zone: 'Nathu La Pass',
    region: 'Indo-China border · 4,310 m',
    indian: {
      status: 'req',
      label: 'Permit · Select days only',
      docs: 'Photo ID + 2 passport photos',
    },
    foreign: {
      status: 'closed',
      label: 'Not permitted',
      docs: 'Restricted to Indian nationals only',
    },
    how: 'Requires registered Sikkim vehicle and army/weather clearance; closed on select weekdays and during heavy snow.',
  },
  {
    id: 'north',
    zone: 'North Sikkim (Lachung, Yumthang, Gurudongmar)',
    region: 'Mangan District · up to 5,430 m',
    indian: {
      status: 'req',
      label: 'Protected Area Permit (PAP)',
      docs: 'Photo ID + 2 passport photos',
    },
    foreign: {
      status: 'warn',
      label: 'PAP · Gurudongmar restricted',
      docs: 'Restricted beyond Thangu / Chopta',
    },
    how: 'Arranged via registered operator with a local permitted vehicle; group travel rules apply.',
  },
  {
    id: 'zuluk',
    zone: 'Zuluk & Old Silk Route',
    region: 'Pakyong District · 2,850 m',
    indian: {
      status: 'req',
      label: 'Permit from Rongli',
      docs: 'Photo ID + 2 passport photos',
    },
    foreign: {
      status: 'closed',
      label: 'Restricted area',
      docs: 'Special clearance required',
    },
    how: 'Issued via registered travel agent or Rongli SDM office with a permitted local vehicle.',
  },
  {
    id: 'trek',
    zone: 'Goecha La / Dzongri Trek',
    region: 'Khangchendzonga National Park',
    indian: {
      status: 'req',
      label: 'Forest & Trek Permit',
      docs: 'Photo ID + medical/trek fitness note',
    },
    foreign: {
      status: 'req',
      label: 'Trek Permit + RAP',
      docs: 'Passport, visa, RAP + agency permit',
    },
    how: 'Issued at Yuksom exclusively through a registered trekking agency and certified mountain guide.',
  },
];

const TRANSPORT = [
  {
    id: 'air',
    tag: '124 km',
    title: 'By Air',
    icon: 'plane',
    headline: 'Bagdogra (IXB) & Pakyong (PYG)',
    points: [
      'Bagdogra (IXB) is the primary airport — 4 to 5 hours along NH-10 to Gangtok.',
      'Pakyong (PYG) sits 32 km away with seasonal regional flights.',
      'Helicopter transfers run Bagdogra–Gangtok when skies are clear.',
    ],
  },
  {
    id: 'rail',
    tag: '120 km',
    title: 'By Rail',
    icon: 'train',
    headline: 'New Jalpaiguri (NJP) Railhead',
    points: [
      'Major broad-gauge junction connecting Kolkata, Delhi, Guwahati and beyond.',
      'Pre-paid private taxis and shared jeeps wait directly outside the station.',
      'Allow 4 to 5 hours for the scenic mountain climb up to M.G. Marg.',
    ],
  },
  {
    id: 'road',
    tag: 'NH-10',
    title: 'By Road',
    icon: 'car',
    headline: 'Teesta Valley Drive',
    points: [
      'NH-10 follows the Teesta River via Sevoke, Teesta Bazaar and Rangpo.',
      'Shared jeeps depart Siliguri SNT and Tenzing Norgay bus stands.',
      'Always check live road updates during June–September monsoon.',
    ],
  },
  {
    id: 'local',
    tag: '0 m',
    title: 'In Gangtok',
    icon: 'bus',
    headline: 'Walk M.G. Marg, Ride Beyond',
    points: [
      'M.G. Marg is pedestrian-only — cafés, shops and dining are steps away.',
      'Leave extra luggage with us while doing overnight North Sikkim loops.',
      'Deorali ropeway and registered local cabs handle city viewpoints.',
    ],
  },
];

const LOCAL_TIPS = [
  { title: 'Layer up & start at dawn', desc: 'Skies are clearest before 10 am; high passes stay near freezing year-round.' },
  { title: 'Carry cash beyond Gangtok', desc: 'ATMs and card terminals are scarce in Lachung, Lachen and Zuluk.' },
  { title: 'Acclimatise above 3,500 m', desc: 'Ascend steadily, hydrate well and skip alcohol on high-pass days.' },
  { title: 'Respect M.G. Marg & monasteries', desc: 'No littering or smoking on the promenade; walk clockwise around stupas.' },
  { title: 'Registered local taxis', desc: 'Protected zones require Sikkim-permitted local vehicles and advance passes.' },
  { title: 'Taste authentic Sikkim', desc: 'Try steamed momos, thukpa, gundruk, sel roti and Temi tea upstairs.' },
];

export default function ExplorePlanner() {
  const [tab, setTab] = useState('permits');
  const [nationality, setNationality] = useState('indian');
  const [zoneIdx, setZoneIdx] = useState(0);
  const [modeIdx, setModeIdx] = useState(0);
  const [festIdx, setFestIdx] = useState(0);

  const tabsWrapRef = useRef(null);
  const tabPillRef = useRef(null);
  const tabBtnRefs = useRef({});

  const moveTabPill = useCallback((el, immediate = false) => {
    const pill = tabPillRef.current;
    if (!pill || !el || !el.offsetWidth) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.killTweensOf(pill);
    if (immediate || reduced) {
      gsap.set(pill, { x: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
      return;
    }
    const curX = Number(gsap.getProperty(pill, 'x')) || el.offsetLeft;
    const targetX = el.offsetLeft;
    const targetW = el.offsetWidth;
    const movingRight = targetX >= curX;
    gsap
      .timeline()
      .to(pill, {
        x: movingRight ? curX + (targetX - curX) * 0.25 : targetX,
        width: Math.max(targetW, Math.abs(targetX - curX) + targetW * 0.45),
        duration: 0.12,
        ease: 'power2.out',
      })
      .to(pill, {
        x: targetX,
        width: targetW,
        duration: 0.28,
        ease: 'back.out(1.4)',
      });
  }, []);

  useEffect(() => {
    moveTabPill(tabBtnRefs.current[tab], true);
    const onResize = () => moveTabPill(tabBtnRefs.current[tab], true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [moveTabPill, tab]);

  const activeZone = PERMIT_ZONES[zoneIdx];
  const permitInfo = activeZone[nationality];
  const activeMode = TRANSPORT[modeIdx];
  const activeFest = H.festivals[festIdx];

  return (
    <section className="section bg-sand" id="planner">
      <div className="container">
        <div className="ex-planner-head">
          <div>
            <h2>
              Plan like a <em className="accent">local.</em>
            </h2>
            <p className="lead">
              Permits, mountain routes, seasonal festivals and practical rules — all in one
              interactive field guide.
            </p>
          </div>
          <div
            ref={tabsWrapRef}
            className="ex-mode-tabs"
            role="tablist"
            aria-label="Trip planning sections"
          >
            <span ref={tabPillRef} className="ex-mode-pill" aria-hidden="true" />
            {[
              ['permits', '01 · Permits & Entry'],
              ['transport', '02 · Getting Here'],
              ['festivals', '03 · Festivals & Tips'],
            ].map(([id, label]) => (
              <button
                key={id}
                ref={(el) => {
                  tabBtnRefs.current[id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => {
                  setTab(id);
                  moveTabPill(tabBtnRefs.current[id]);
                }}
                className={`ex-mode-tab${tab === id ? ' active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'permits' && (
          <div className="ex-panel ex-permits-grid" role="tabpanel">
            <div className="ex-zones-col">
              <div className="ex-nat-bar">
                <span>Traveller type</span>
                <div className="ex-nat-toggle" role="group" aria-label="Nationality">
                  <button
                    type="button"
                    className={nationality === 'indian' ? 'active' : ''}
                    onClick={() => setNationality('indian')}
                  >
                    Indian Nationals
                  </button>
                  <button
                    type="button"
                    className={nationality === 'foreign' ? 'active' : ''}
                    onClick={() => setNationality('foreign')}
                  >
                    Foreign Nationals
                  </button>
                </div>
              </div>

              <div className="ex-zone-list">
                {PERMIT_ZONES.map((z, i) => {
                  const st = z[nationality];
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneIdx(i)}
                      className={`ex-zone-btn${i === zoneIdx ? ' active' : ''}`}
                    >
                      <div>
                        <strong>{z.zone}</strong>
                        <small>{z.region}</small>
                      </div>
                      <span className={`pill ${st.status === 'closed' ? 'req' : st.status}`}>
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ex-pass-card">
              <div className="ex-pass-top">
                <span>{nationality === 'indian' ? 'Indian National Pass' : 'Foreign National Pass'}</span>
                <span className={`ex-pass-status ${permitInfo.status}`}>{permitInfo.label}</span>
              </div>
              <h3>{activeZone.zone}</h3>
              <p className="ex-pass-region">{activeZone.region}</p>

              <div className="ex-pass-block">
                <small>Required documents</small>
                <strong>{permitInfo.docs}</strong>
              </div>
              <div className="ex-pass-block">
                <small>How to arrange it</small>
                <p>{activeZone.how}</p>
              </div>

              <div className="ex-pass-foot">
                <Link className="btn btn-gold btn-sm" href="/contact">
                  Ask Our Travel Desk {I.arrow}
                </Link>
                <Link className="ex-pass-link" href="/live-conditions">
                  Check live road status {I.arrow}
                </Link>
              </div>
            </div>
          </div>
        )}

        {tab === 'transport' && (
          <div className="ex-panel ex-transport-grid" role="tabpanel">
            <div className="ex-mode-list">
              {TRANSPORT.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeIdx(i)}
                  className={`ex-mode-card${i === modeIdx ? ' active' : ''}`}
                >
                  <span className="ex-mode-ic">{I[m.icon]}</span>
                  <div>
                    <strong>{m.title}</strong>
                    <small>{m.headline}</small>
                  </div>
                  <span className="ex-mode-km">{m.tag}</span>
                </button>
              ))}
            </div>

            <div className="ex-pass-card">
              <div className="ex-pass-top">
                <span>Route Overview</span>
                <span className="ex-pass-status ok">{activeMode.tag}</span>
              </div>
              <h3>{activeMode.headline}</h3>
              <ul className="ex-route-points">
                {activeMode.points.map((pt) => (
                  <li key={pt}>
                    <span>{I.check}</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="ex-pass-foot">
                <BookLink className="btn btn-gold btn-sm">
                  Book M.G. Marg Base {I.arrow}
                </BookLink>
                <Link className="ex-pass-link" href="/rooms">
                  See rooms &amp; suites {I.arrow}
                </Link>
              </div>
            </div>
          </div>
        )}

        {tab === 'festivals' && (
          <div className="ex-panel ex-fest-panel" role="tabpanel">
            <div className="ex-fest-left">
              <div className="ex-fest-tabs">
                {H.festivals.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setFestIdx(i)}
                    className={`ex-fest-pill${i === festIdx ? ' active' : ''}`}
                  >
                    <span>{f.m}</span>
                    <strong>{f.name}</strong>
                  </button>
                ))}
              </div>

              <div className="ex-pass-card">
                <div className="ex-pass-top">
                  <span>{activeFest.m}</span>
                  <span className="ex-pass-status ok">{activeFest.where}</span>
                </div>
                <h3>{activeFest.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.82)', margin: '8px 0 0' }}>{activeFest.desc}</p>
              </div>
            </div>

            <div className="ex-tips-compact">
              {LOCAL_TIPS.map((t, i) => (
                <div key={t.title} className="ex-tip-row">
                  <span className="ex-tip-num">0{i + 1}</span>
                  <div>
                    <h4>{t.title}</h4>
                    <p>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
