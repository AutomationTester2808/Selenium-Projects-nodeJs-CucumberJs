import path from 'path';
import { pathToFileURL } from 'url';

export interface Enquiry {
  id?: number;
  eventType: string;
  date: string; // YYYY-MM-DD
  location: string;
  guests: number;
  budget: string;
  theme: string;
  services: string[];
  name: string;
  email: string;
  phone: string;
}

// Defaults: the Memory Makers site in this workspace, opened straight from disk,
// and a public demo REST API. Override with the BASE_URL / API_URL env vars.
const DEFAULT_BASE_URL = pathToFileURL(
  path.resolve(__dirname, '../../../design-system/style-guide.html')
).href;

export const config = {
  baseUrl: process.env.BASE_URL || DEFAULT_BASE_URL,
  apiUrl: process.env.API_URL || 'https://jsonplaceholder.typicode.com',
};
