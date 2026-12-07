import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { LaunchOptions } from '@playwright/test';

const firefoxHome = path.join(tmpdir(), 'playwright-firefox-home');
mkdirSync(firefoxHome, { recursive: true });

// macOS can deny the Playwright build `~/Library/Application Support/Firefox`,
// and Firefox then exits 1 with "Could not find profile folder" whatever
// `-profile` it was handed. CFFIXED_USER_HOME moves that lookup.
export const firefoxLaunchOptions: LaunchOptions = {
  env: { ...process.env, CFFIXED_USER_HOME: firefoxHome },
};
