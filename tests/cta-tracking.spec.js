const { test, expect } = require('@playwright/test');

const SIGNUP_URL = 'https://app.podtrackerpro.com/signup';

async function clickSignupCta(page, path, selector, location) {
  const events = [];
  page.on('console', (message) => {
    if (message.text().startsWith('GA_EVENT:')) {
      events.push(JSON.parse(message.text().slice('GA_EVENT:'.length)));
    }
  });
  await page.route(SIGNUP_URL, (route) => route.fulfill({ status: 200, body: 'signup' }));
  await page.goto(path);
  await page.evaluate(() => {
    window.gtag = (...args) => console.log(`GA_EVENT:${JSON.stringify(args)}`);
  });

  const navigation = page.waitForRequest((request) => request.url() === SIGNUP_URL);
  await page.locator(selector).first().click();
  await navigation;
  await page.waitForURL(SIGNUP_URL);

  expect(events).toContainEqual([
    'event',
    'cta_click',
    { cta_location: location, link_url: SIGNUP_URL },
  ]);
}

test.describe('signup CTA analytics', () => {
  test('tracks nav and hero links without preventing navigation', async ({ page }) => {
    await clickSignupCta(page, '/', 'nav a[href="https://app.podtrackerpro.com/signup"]', 'nav');

    await clickSignupCta(page, '/', '.hero-actions a[href="https://app.podtrackerpro.com/signup"]', 'hero');
  });

  test('tracks pricing and blog placements', async ({ page }) => {
    await clickSignupCta(page, '/index_alt_2.html', 'a.plan-cta[href="https://app.podtrackerpro.com/signup"]', 'pricing');
    await clickSignupCta(page, '/pricing.html', '.final-cta a[href="https://app.podtrackerpro.com/signup"]', 'final_cta');
    await clickSignupCta(page, '/blog-dceb-framework.html', 'article a[href="https://app.podtrackerpro.com/signup"]', 'blog');
  });
});
