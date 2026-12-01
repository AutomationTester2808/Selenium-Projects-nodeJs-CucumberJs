import type { Locator, Page } from '@playwright/test';
import type { Enquiry } from '../support/config';

// Page object for the Memory Makers home page and its "Plan your event" enquiry pop-up
export class MemoryMakersPage {
  readonly heading: Locator;
  readonly quoteButton: Locator;
  readonly dialog: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Event Decoration by Memory Makers' });
    this.quoteButton = page.getByRole('button', { name: 'Get a free quote' });
    this.dialog = page.getByRole('dialog', { name: 'Plan your event' });
  }

  async open(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async openEnquiry(): Promise<void> {
    await this.quoteButton.scrollIntoViewIfNeeded();
    await this.quoteButton.click();
  }

  async fillEnquiry(e: Enquiry): Promise<void> {
    const d = this.dialog;
    await d.getByLabel('Event type').selectOption(e.eventType);
    await d.getByLabel('Event date').fill(e.date);
    await d.getByLabel('Location').fill(e.location);
    await d.getByLabel('Number of guests').fill(String(e.guests));
    await d.getByLabel('Budget range').selectOption(e.budget);
    await d.getByLabel(/Theme or style/).fill(e.theme);
    for (const service of e.services) await d.getByRole('checkbox', { name: service }).check();
    await d.getByLabel('Name', { exact: true }).fill(e.name);
    await d.getByLabel('Email').fill(e.email);
    await d.getByLabel('Phone / WhatsApp').fill(e.phone);
  }

  async submitEnquiry(): Promise<void> {
    await this.dialog.getByRole('button', { name: 'Get my free quote' }).click();
  }

  get successHeading(): Locator {
    return this.dialog.getByRole('heading', { name: "Thanks, we've got your enquiry" });
  }

  async closeEnquiry(): Promise<void> {
    await this.dialog.getByRole('button', { name: 'Done' }).click();
  }
}
