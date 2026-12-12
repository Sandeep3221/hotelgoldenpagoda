'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import H from '@/lib/content';
import { I } from './icons';
import { W } from './weather-icons';
const WeatherContext = createContext(null);
const rainLevel = (mm) => (mm >= 204.5 ? 3 : mm >= 115.6 ? 2 : mm >= 64.5 ? 1 : 0);
const day = (value) =>
  new Date(value + 'T00:00').toLocaleDateString('en-IN', {
    weekday: 'short',
  });
function weatherCode(code) {
  if (code === 0) return ['Clear sky', W.sun];
  if (code <= 2) return ['Partly cloudy', W.part];
  if (code === 3) return ['Overcast', W.cloud];
  if (code === 45 || code === 48) return ['Fog', W.fog];
  if (code >= 51 && code <= 57) return ['Drizzle', W.rain];
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return [code >= 65 || code === 82 ? 'Heavy rain' : 'Rain', W.rain];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['Snow', W.snow];
  if (code >= 95) return ['Thunderstorm', W.storm];
  return ['—', W.cloud];
}
export function WeatherProvider({ children }) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('Fetching live data…');
  const [error, setError] = useState(false);
  const request = useRef(null);
  const load = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setStatus('Fetching live data…');
    const url =
      'https://api.open-meteo.com/v1/forecast?' +
      new URLSearchParams({
        latitude: H.liveLocations.map((l) => l.lat).join(','),
        longitude: H.liveLocations.map((l) => l.lon).join(','),
        current:
          'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum',
        timezone: 'Asia/Kolkata',
        forecast_days: '5',
      });
    const timeout = setTimeout(() => controller.abort('timeout'), 20000);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Weather service: ${response.status}`);
      const result = await response.json();
      const forecasts = Array.isArray(result) ? result : [result];
      if (
        forecasts.length !== H.liveLocations.length ||
        forecasts.some(
          (d) =>
            !['temperature_2m', 'apparent_temperature', 'weather_code', 'wind_speed_10m'].every(
              key => Number.isFinite(d.current?.[key]),
            ) ||
            !d.daily?.time?.length ||
            ![
              'precipitation_sum',
              'snowfall_sum',
              'temperature_2m_max',
              'temperature_2m_min',
              'weather_code',
            ].every(
              (key) => Array.isArray(d.daily[key]) && d.daily[key].length === d.daily.time.length && d.daily[key].every(Number.isFinite),
            ),
        )
      )
        throw new Error('Incomplete forecast');
      if (request.current !== controller) return;
      setData(forecasts);
      setError(false);
      setStatus(
        'Live · updated ' +
          new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Kolkata',
          }) +
          ' IST',
      );
    } catch {
      if (
        request.current !== controller ||
        (controller.signal.aborted && controller.signal.reason !== 'timeout')
      )
        return;
      setError(true);
      setData(null);
      setStatus('Live data unavailable');
    } finally {
      clearTimeout(timeout);
    }
  }, []);
  useEffect(() => {
    load();
    const timer = setInterval(load, 15 * 60 * 1000);
    return () => {
      clearInterval(timer);
      request.current?.abort();
    };
  }, [load]);
  return (
    <WeatherContext.Provider
      value={{
        data,
        error,
        status,
        load,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
export function LiveStatus() {
  const { status, load } = useContext(WeatherContext);
  return (
    <div className="live-status">
      <i />
      <span>{status}</span>
      <button
        className="chip"
        style={{
          padding: '6px 12px',
          marginLeft: '6px',
        }}
        aria-label="Refresh data"
        onClick={load}
      >
        <span
          style={{
            width: '14px',
            display: 'inline-flex',
          }}
        >
          {I.refresh}
        </span>
        Refresh
      </button>
    </div>
  );
}
export function WeatherAlerts() {
  const { data, error } = useContext(WeatherContext);
  if (error)
    return (
      <div>
        <div className="alert-strip">
          {I.info}
          <div>
            <b>We couldn&apos;t reach the live weather service right now.</b>
            <p>
              Please try again shortly, or check the official IMD Gangtok and SSDMA bulletins linked
              below.
            </p>
          </div>
        </div>
      </div>
    );
  if (!data)
    return (
      <div>
        <div className="alert-strip">
          <span>{I.info}</span>
          <div>
            <b className="skeleton">Loading advisory</b>
            <p className="skeleton">Checking rainfall and snowfall forecasts across Sikkim…</p>
          </div>
        </div>
      </div>
    );
  const issues = [];
  data.forEach((forecast, i) => {
    const rain = Math.max(...forecast.daily.precipitation_sum.slice(0, 3));
    const snow = Math.max(...forecast.daily.snowfall_sum.slice(0, 3));
    const level = rainLevel(rain);
    const name = H.liveLocations[i].name;
    if (level)
      issues.push({
        level: level + 1,
        title: `${['', 'Heavy', 'Very heavy', 'Extremely heavy'][level]} rainfall (${Math.round(rain)} mm) forecast at ${name}`,
        text: 'Landslide and road-block risk — keep buffer time and check official bulletins.',
      });
    if (snow >= 5)
      issues.push({
        level: 1,
        title: `Snowfall of ~${Math.round(snow)} cm forecast at ${name}`,
        text: 'High-altitude roads and permits may be suspended; carry warm gear and confirm with your operator.',
      });
    if (forecast.current.weather_code >= 95)
      issues.push({
        level: 2,
        title: `Thunderstorm activity now at ${name}`,
        text: 'Avoid exposed ridges and river banks until it passes.',
      });
  });
  issues.sort((a, b) => b.level - a.level);
  return (
    <div>
      {issues.length ? (
        issues.slice(0, 4).map((issue) => (
          <div
            key={issue.title}
            className={`alert-strip ${['green', '', 'orange', 'red', 'red'][issue.level]}`}
          >
            {I.alert}
            <div>
              <b>{issue.title}</b>
              <p>{issue.text}</p>
            </div>
          </div>
        ))
      ) : (
        <div className="alert-strip green">
          {I.check}
          <div>
            <b>No significant weather risk forecast across Sikkim for the next 72 hours.</b>
            <p>
              Conditions look favourable for sightseeing. Official alerts from IMD and SSDMA always
              take precedence — see links below.
            </p>
          </div>
        </div>
      )}
      <p
        style={{
          fontSize: '.8rem',
          color: 'var(--muted)',
          margin: '-14px 0 0',
        }}
      >
        Automated advisory based on forecast rainfall (IMD categories) and snowfall. Not an official
        warning.
      </p>
    </div>
  );
}
function RiskChip({ rain, snow }) {
  const level = rainLevel(rain);
  if (level >= 2) return <span className="risk high">Very heavy rain risk</span>;
  if (level === 1) return <span className="risk mod">Heavy rain risk</span>;
  if (snow >= 5) return <span className="risk mod">Snowfall {Math.round(snow)} cm</span>;
  return <span className="risk low">Normal</span>;
}
export function WeatherCards() {
  const { data } = useContext(WeatherContext);
  return (
    <div className="wx-grid">
      {data?.map((d, i) => {
        const place = H.liveLocations[i],
          c = d.current,
          daily = d.daily;
        const [label, icon] = weatherCode(c.weather_code);
        const rain = daily.precipitation_sum[0],
          snow = daily.snowfall_sum[0];
        return (
          <article key={place.name} className={`wx ${place.feature ? 'feature' : ''}`}>
            <div className="top-row">
              <div>
                <h4>{place.name}</h4>
                <span className="sub">{place.sub}</span>
              </div>
              <span className="wico">{icon}</span>
            </div>
            <div className="temp">{Math.round(c.temperature_2m)}°</div>
            <div className="cond">
              {label} · feels {Math.round(c.apparent_temperature)}°
            </div>
            <RiskChip rain={rain} snow={snow} />
            <div className="mini">
              <div>
                <span>Hi / Lo</span>
                <b>
                  {Math.round(daily.temperature_2m_max[0])}° /{' '}
                  {Math.round(daily.temperature_2m_min[0])}°
                </b>
              </div>
              <div>
                <span>Rain</span>
                <b>{rain.toFixed(1)} mm</b>
              </div>
              <div>
                <span>Wind</span>
                <b>{Math.round(c.wind_speed_10m)} km/h</b>
              </div>
            </div>
            {place.feature && (
              <div className="forecast">
                {daily.time.map((t, k) => (
                  <div key={t}>
                    <b>{k ? day(t) : 'Today'}</b>
                    {weatherCode(daily.weather_code[k])[1]}
                    <span>
                      {Math.round(daily.temperature_2m_max[k])}° /{' '}
                      {Math.round(daily.temperature_2m_min[k])}°
                    </span>
                  </div>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
