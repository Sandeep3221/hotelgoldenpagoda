import { test, expect } from '@playwright/test';

const rooms = ['deluxe', 'premier', 'suite'];
const districts = ['gangtok', 'mangan', 'namchi', 'gyalshing', 'pakyong', 'soreng'];
const pages = ['about', 'rooms', 'explore', 'contact', 'live-conditions', ...rooms.map(s => `rooms/${s}`), ...districts.map(s => `explore/${s}`)];
const forecast = () => Array.from({ length: 9 }, () => ({
  current: { temperature_2m: 15, apparent_temperature: 14, weather_code: 1, wind_speed_10m: 8 },
  daily: {
    time: ['2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04', '2027-01-05'],
    weather_code: [1, 0, 3, 61, 71],
    temperature_2m_max: [18, 19, 17, 15, 12],
    temperature_2m_min: [8, 9, 7, 5, 2],
    precipitation_sum: [0, 1, 2, 3, 0],
    snowfall_sum: [0, 0, 0, 0, 0],
  },
}));

test.beforeEach(async ({ page }) => {
  // Tests do not depend on remote images, maps, fonts or weather availability.
  await page.route('https://**/*', route => route.request().url().includes('api.open-meteo.com') ? route.fulfill({ json: forecast() }) : route.abort());
});

test('all clean URLs and legacy redirects render cleanly, with metadata and valid 404s', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const route of ['', ...pages]) {
    const response = await page.goto(`/${route}`);
    expect(response.status()).toBe(200);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://www.hotelgoldenpagoda.com/${route}`);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.+/);
  }
  const legacyRedirects = [
    ['/index.html', '/'],
    ['/about.html', '/about'],
    ['/rooms.html', '/rooms'],
    ['/rooms/deluxe.html', '/rooms/deluxe'],
    ['/explore.html', '/explore'],
    ['/explore/gangtok.html', '/explore/gangtok'],
    ['/contact.html', '/contact'],
    ['/live-conditions.html', '/live-conditions'],
  ];
  for (const [legacy, clean] of legacyRedirects) {
    const res = await request.get(legacy, { maxRedirects: 0 });
    expect(res.status(), legacy).toBe(308);
    expect(res.headers()['location'], legacy).toBe(clean);
  }
  await page.goto('/rooms/deluxe');
  await expect(page.locator('header .nav-link.active')).toHaveText('Rooms');
  await page.goto('/explore/gangtok');
  await expect(page.locator('header .nav-link.active')).toHaveText('Explore Sikkim');
  for (const route of ['', ...pages, 'sitemap.xml', 'robots.txt', 'assets/img/favicon.svg']) expect((await request.get(`/${route}`)).status()).toBe(200);
  for (const route of ['rooms/missing', 'explore/missing', 'rooms/missing.html', 'explore/missing.html', 'missing']) expect((await request.get(`/${route}`)).status()).toBe(404);
  await page.goto('/');
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(schema['@type']).toBe('Hotel');
  expect(schema.name).toBe('Hotel Golden Pagoda');
  expect(errors).toEqual([]);
});

test('room gallery, thumbnails and booking dates remain synchronized', async ({ page, context }) => {
  await page.goto('/rooms/deluxe');
  await page.getByRole('button', { name: 'Next photo', exact: true }).click();
  await expect(page.locator('.c-count')).toHaveText('2 / 5');
  await page.getByRole('button', { name: 'Show photo 4', exact: true }).click();
  await expect(page.locator('.c-count')).toHaveText('4 / 5');
  const year = new Date().getFullYear() + 1;
  await page.locator('input[name=arrival]').fill(`${year}-01-12`);
  await page.locator('input[name=departure]').fill(`${year}-01-15`);
  await page.locator('select[name=adults]').selectOption('3');
  await expect(page.locator('.nights')).toHaveText('3 nights');
  const url = new URL(await page.locator('.header-cta a.btn').getAttribute('href'));
  expect(url.searchParams.get('arrival')).toBe(`${year}-01-12`);
  expect(url.searchParams.get('departure')).toBe(`${year}-01-15`);
  expect(url.searchParams.get('adults')).toBe('3');
  await page.locator('input[name=arrival]').fill(`${year}-01-20`);
  await expect(page.locator('input[name=departure]')).toHaveValue(`${year}-01-21`);
  const outgoing = context.waitForEvent('request', request => request.url().startsWith('https://live.ipms247.com/booking/'));
  await context.route('https://live.ipms247.com/**', route => route.abort());
  await page.getByRole('button', { name: 'Check Availability', exact: true }).click();
  const destination = new URL((await outgoing).url());
  expect(destination.searchParams.get('arrival')).toBe(`${year}-01-20`);
  expect(destination.searchParams.get('departure')).toBe(`${year}-01-21`);
  expect(destination.searchParams.get('adults')).toBe('3');
});

test('search, query parameters, district filters, highlighting and FAQ', async ({ page }) => {
  await page.goto('/explore.html?q=lake&cat=Nature');
  await expect(page).toHaveURL(/\/explore\?q=lake&cat=Nature$/);
  await expect(page.getByRole('searchbox')).toHaveValue('lake');
  await expect(page.locator('mark').first()).toBeAttached();
  await page.getByRole('searchbox').fill('<img onerror=alert(1)>');
  await expect(page.locator('.empty')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('.place')).toHaveCount(41);
  await page.getByLabel('Filter by district').selectOption('soreng');
  await expect(page.locator('.place')).toHaveCount(6);
  await page.locator('.faq-q').nth(1).click();
  await expect(page.locator('.faq-q').nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.faq-q').first()).toHaveAttribute('aria-expanded', 'false');
  await page.goto('/explore/gangtok');
  await page.getByRole('button', { name: 'Spiritual', exact: true }).click();
  await expect(page.locator('.spot')).toHaveCount(3);
});

test('location map, legal deep links and contact validation', async ({ page }) => {
  await page.goto('/about');
  await page.getByRole('button', { name: 'Lal Bazaar' }).click();
  await expect(page.locator('iframe')).toHaveAttribute('src', /daddr=Lal%20Bazaar/);
  await page.goto('/contact.html#terms');
  await expect(page).toHaveURL(/\/contact#terms$/);
  await expect(page.locator('#terms')).toBeVisible();
  await page.getByRole('button', { name: 'Privacy Policy', exact: true }).click();
  await expect(page.locator('#privacy')).toBeVisible();
  await page.getByRole('button', { name: 'Send Enquiry' }).click();
  await expect(page.locator('.err')).toHaveCount(5);
  await expect(page.locator('.toast')).toContainText('highlighted fields');
  await page.getByLabel('Full name *').fill('Test Guest');
  await page.getByLabel('Email address *').fill('invalid');
  await page.getByRole('button', { name: 'Send Enquiry' }).click();
  await expect(page.locator('#f-name')).not.toHaveValue('');
  await expect(page.locator('.err')).toHaveCount(4);
});

test('live forecasts, severe weather, service failure and recovery', async ({ page }) => {
  await page.goto('/live-conditions');
  await expect(page.locator('.wx')).toHaveCount(9);
  await expect(page.locator('.forecast > div')).toHaveCount(5);
  await expect(page.locator('.alert-strip.green')).toBeVisible();
  const severe = forecast();
  severe[0].daily.precipitation_sum[0] = 205;
  severe[1].daily.snowfall_sum[1] = 8;
  await page.route('https://api.open-meteo.com/**', route => route.fulfill({ json: severe }));
  await page.getByRole('button', { name: 'Refresh data' }).click();
  await expect(page.locator('.alert-strip.red')).toContainText('Extremely heavy rainfall');
  await page.route('https://api.open-meteo.com/**', route => route.abort());
  await page.getByRole('button', { name: 'Refresh data' }).click();
  await expect(page.getByText('Live data unavailable', { exact: true })).toBeVisible();
  await expect(page.locator('.wx')).toHaveCount(0);
  const incomplete = forecast();
  incomplete[0].daily.precipitation_sum[0] = null;
  await page.route('https://api.open-meteo.com/**', route => route.fulfill({ json: incomplete }));
  await page.getByRole('button', { name: 'Refresh data' }).click();
  await expect(page.getByText('Live data unavailable', { exact: true })).toBeVisible();
  await expect(page.locator('.wx')).toHaveCount(0);
  await page.route('https://api.open-meteo.com/**', route => route.fulfill({ json: forecast() }));
  await page.getByRole('button', { name: 'Refresh data' }).click();
  await expect(page.locator('.wx')).toHaveCount(9);
});

test('mobile navigation and all pages fit the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('.drawer')).toHaveAttribute('aria-hidden', 'false');
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(page.locator('.drawer')).toHaveAttribute('aria-hidden', 'true');
  for (const route of ['', ...pages]) {
    await page.goto(`/${route}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), route || '/').toBeLessThanOrEqual(1);
  }
});

test('hero and review timers restart when the active dot is selected', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.getByRole('button', { name: 'Slide 1', exact: true }).click();
  await page.clock.fastForward(3000);
  await page.getByRole('button', { name: 'Slide 1', exact: true }).click();
  await page.clock.fastForward(4000);
  await expect(page.getByRole('button', { name: 'Slide 1', exact: true })).toHaveClass('active');
  await page.clock.fastForward(2000);
  await expect(page.getByRole('button', { name: 'Slide 2', exact: true })).toHaveClass('active');
  await page.getByRole('button', { name: 'Review 1', exact: true }).click();
  await page.clock.fastForward(3000);
  await page.getByRole('button', { name: 'Review 1', exact: true }).click();
  await page.clock.fastForward(5000);
  await expect(page.getByRole('button', { name: 'Review 1', exact: true })).toHaveClass('active');
  await page.clock.fastForward(2000);
  await expect(page.getByRole('button', { name: 'Review 2', exact: true })).toHaveClass('active');
});

for (const width of [320, 360, 375, 390, 425, 768, 1024, 1440]) {
  test(`all 15 routes: layout and screenshots at ${width}px`, async ({ page }, testInfo) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of ['', ...pages]) {
      await page.goto(`/${route}`);
      await expect(page.locator('main h1')).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (let y = 0; y < document.body.scrollHeight; y += 800) {
          window.scrollTo(0, y);
          await new Promise(resolve => setTimeout(resolve, 20));
        }
        window.scrollTo(0, 0);
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      // Inspect content edges as well as scrollWidth: root clipping must not hide failures.
      const overflow = await page.locator('main').evaluate(main => [...main.querySelectorAll('h1,h2,h3,p,input,select,textarea,iframe')]
        .filter(el => !el.closest('.track, .hp-rooms-rail') && el.getClientRects().length)
        .filter(el => { const r = el.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1; })
        .map(el => `${el.tagName}.${el.className}: ${el.textContent.slice(0,60)}`));
      expect(overflow, route || '/').toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), route || '/').toBeLessThanOrEqual(1);
      await page.screenshot({ path: testInfo.outputPath(`${route.replaceAll('/', '-') || 'home'}-${width}.png`), fullPage: true });
    }
  });
}

test('320px touch controls, consent, map sizing and keyboard amenities', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const firstTab = page.getByRole('tab', { name: /All-Day/ });
  await firstTab.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Travel & Permit/ })).toBeFocused();
  await expect(page.locator('#amenity-panel')).toContainText('registered Sikkim taxis');
  expect(await page.evaluate(() => Boolean(window.__lenis))).toBe(false);
  await page.goto('/contact');
  expect(await page.locator('.check > span').evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThan(200);
  const map = await page.locator('.map-embed').evaluate(el => {
    const frame = el.querySelector('iframe');
    return { width: el.clientWidth, height: el.clientHeight, frameWidth: frame.clientWidth, frameHeight: frame.clientHeight };
  });
  expect(map.frameWidth).toBe(map.width);
  expect(map.frameHeight).toBe(map.height);
  await page.locator('#f-msg').scrollIntoViewIfNeeded();
  await page.locator('#f-msg').focus();
  await expect(page.locator('.mobile-book')).not.toHaveClass(/show/);
  await expect(page.locator('.fab')).not.toHaveClass(/fab-ready/);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  await page.locator('.drawer').evaluate(el => { if (el.getAttribute('aria-hidden') !== 'true') throw new Error('Menu remained open'); });
  await page.locator('.f-top a[href="/explore"]').click();
  await page.locator('#planner').scrollIntoViewIfNeeded();
  await expect(page.locator('.mobile-book')).toHaveClass(/show/);
  await page.getByRole('button', { name: 'Foreign Nationals', exact: true }).click();
  await page.locator('.ex-zone-btn').filter({ hasText: 'Nathu La Pass' }).click();
  await expect(page.locator('.ex-pass-card')).toContainText('Not permitted');
  await page.getByRole('tab', { name: 'Getting Here', exact: true }).click();
  await expect(page.locator('.ex-panel')).toContainText('Bagdogra');
  await page.getByRole('tab', { name: 'Festivals & Tips', exact: true }).click();
  await expect(page.locator('.ex-panel')).toContainText('Losar');
});
