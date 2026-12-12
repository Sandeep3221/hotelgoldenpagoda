'use client';

import { createContext, useContext, useEffect, useId, useState } from 'react';
import H from '@/lib/content';
import { I } from './icons';
const BookingContext = createContext(null);
const iso = (date) => date.toISOString().slice(0, 10);
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return iso(result);
};
export function bookingUrl(checkin, checkout, adults) {
  const config = H.config.booking;
  const url = new URL(config.url);
  if (checkin) url.searchParams.set(config.checkInParam, checkin);
  if (checkout) url.searchParams.set(config.checkOutParam, checkout);
  if (adults) url.searchParams.set(config.adultsParam, adults);
  return url.toString();
}
export function BookingProvider({ children }) {
  const [dates, setDates] = useState({
    checkin: '',
    checkout: '',
    adults: '2',
  });
  const [hasForm, setHasForm] = useState(false);
  return (
    <BookingContext.Provider
      value={{
        dates,
        setDates,
        hasForm,
        setHasForm,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
export function BookLink({ children, ...props }) {
  const { dates, hasForm } = useContext(BookingContext);
  return (
    <a
      {...props}
      href={hasForm ? bookingUrl(dates.checkin, dates.checkout, dates.adults) : bookingUrl()}
      target="_blank"
      rel="noopener"
    >
      {children}
    </a>
  );
}
export function BookingForm({ compact = false, label = 'Book Now' }) {
  const { dates, setDates, setHasForm } = useContext(BookingContext);
  const [today, setToday] = useState('');
  const [error, setError] = useState('');
  const id = useId();
  useEffect(() => {
    const now = new Date();
    setToday(iso(now));
    setDates({
      checkin: addDays(now, 1),
      checkout: addDays(now, 3),
      adults: '2',
    });
    setHasForm(true);
    return () => setHasForm(false);
  }, [setDates, setHasForm]);
  const minCheckout = dates.checkin ? addDays(dates.checkin, 1) : '';
  const nights = Math.round((new Date(dates.checkout) - new Date(dates.checkin)) / 864e5);
  const updateCheckin = (value) =>
    setDates((current) => ({
      ...current,
      checkin: value,
      checkout: value && current.checkout <= value ? addDays(value, 1) : current.checkout,
    }));
  const submit = (event) => {
    if (!dates.checkin || !dates.checkout || dates.checkout <= dates.checkin) {
      event.preventDefault();
      setError('Please choose a check-out date after your check-in date.');
    } else setError('');
  };
  const config = H.config.booking;
  return (
    <>
      <form
        className={compact ? undefined : 'booking-card'}
        action={config.url}
        target="_blank"
        rel="noopener"
        onSubmit={submit}
      >
        <div className="b-field">
          <label htmlFor={`${id}-ci`}>{I.cal}Check-in</label>
          <input
            id={`${id}-ci`}
            type="date"
            name={config.checkInParam}
            min={today}
            value={dates.checkin}
            onChange={(e) => updateCheckin(e.target.value)}
            required
          />
        </div>
        <div className="b-field">
          <label htmlFor={`${id}-co`}>{I.cal}Check-out</label>
          <input
            id={`${id}-co`}
            type="date"
            name={config.checkOutParam}
            min={minCheckout}
            value={dates.checkout}
            onChange={(e) =>
              setDates({
                ...dates,
                checkout: e.target.value,
              })
            }
            required
          />
        </div>
        <div className="b-field">
          <label htmlFor={`${id}-ad`}>{I.user}Guests</label>
          <select
            id={`${id}-ad`}
            name={config.adultsParam}
            value={dates.adults}
            onChange={(e) =>
              setDates({
                ...dates,
                adults: e.target.value,
              })
            }
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} Adult{n > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
        {compact && (
          <p
            className="booking-error"
            role="alert"
            style={{
              textAlign: 'left',
            }}
          >
            {error}
          </p>
        )}
        <button className="btn" type="submit">
          {compact ? <>Check Availability {I.arrow}</> : label}
        </button>
        {compact && (
          <p className="fine">
            <span className="nights">
              {nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : ''}
            </span>{' '}
            · Secure booking via our reservation partner
          </p>
        )}
      </form>
      {!compact && (
        <p className="booking-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
