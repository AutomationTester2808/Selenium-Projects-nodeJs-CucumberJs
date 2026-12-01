import { test, expect } from '../support/fixtures';
import { config, Enquiry } from '../support/config';

// Event date two weeks from today, as YYYY-MM-DD for the date input
const inTwoWeeks = (): string => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
};

test.describe('Memory Makers event enquiry', () => {
  test('Validation on the UI and API', { tag: '@test' }, async ({ page, app, api }) => {
    let enquiry!: Enquiry;

    await test.step('Given User visits app', async () => {
      await app.open(config.baseUrl);
      await expect(page).toHaveTitle('Memory Makers');
      await expect(app.heading).toBeVisible();
    });

    await test.step('Then User calls API', async () => {
      // Create the enquiry through the API first; the UI step then submits the same data
      const data: Enquiry = {
        eventType: 'Birthday',
        date: inTwoWeeks(),
        location: 'Ghent',
        guests: 40,
        budget: '€250 – €500',
        theme: 'Race cars',
        services: ['Balloon decor', 'Backdrop & stage'],
        name: 'Chandrika Test',
        email: 'chandrika.test@example.com',
        phone: '0470 12 34 56',
      };

      const response = await api.post('/posts', { data });
      expect(response.status()).toBe(201);

      enquiry = (await response.json()) as Enquiry;
      expect(enquiry).toMatchObject({ name: data.name, email: data.email, guests: data.guests });
      expect(enquiry.id).toBeTruthy();

      await test.info().attach('api-response.json', {
        body: JSON.stringify(enquiry, null, 2),
        contentType: 'application/json',
      });
    });

    await test.step('Then User switches to GUI to perform action on UI', async () => {
      await app.openEnquiry();
      await expect(app.dialog).toBeVisible();
      await app.fillEnquiry(enquiry);
      await app.submitEnquiry();
    });

    await test.step('Then User finishes the scenarios', async () => {
      await expect(app.successHeading).toBeVisible();
      await expect(app.dialog).toContainText(enquiry.name);
      await expect(app.dialog).toContainText('+32 470 12 34 56');
      await expect(app.dialog).toContainText(/Reference MM-Q\d{5}/);

      await app.closeEnquiry();
      await expect(app.dialog).toBeHidden();
    });
  });
});
