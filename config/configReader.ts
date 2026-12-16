
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

const DEFAULT_BASE_URL = 'https://www.halooglasi.com';
const DEFAULT_ACTION_TIMEOUT_MS = 40000;
const DEFAULT_EXPECT_TIMEOUT_MS = 20000;
const DEFAULT_TEST_TIMEOUT_MS = 120000;

const testEnv = process.env.TEST_ENV ?? 'prod';

interface EnvSettings {
  baseUrl?: string;
  actionTimeout?: number;
  expectTimeout?: number;
  testTimeout?: number;
}

function loadEnvSettings(env: string): EnvSettings {
  const configPath = path.join(__dirname, `config.${env}.json`);

  if (!fs.existsSync(configPath)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(configPath, 'utf-8')) as EnvSettings;
}

const envSettings = loadEnvSettings(testEnv);

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value || value.trim() === '') {
    throw new Error(`[config] Required environment variable not set: ${name}`);
  }

  return value;
}

export const config = {
  baseUrl: process.env.BASE_URL ?? envSettings.baseUrl ?? DEFAULT_BASE_URL,

  timeouts: {
    action: envSettings.actionTimeout ?? DEFAULT_ACTION_TIMEOUT_MS,
    expect: envSettings.expectTimeout ?? DEFAULT_EXPECT_TIMEOUT_MS,
    test: envSettings.testTimeout ?? DEFAULT_TEST_TIMEOUT_MS,
  },

  get haloUser(): string {
    return requireEnv('HALO_USER');
  },

  get haloPass(): string {
    return requireEnv('HALO_PASS');
  },

  get isCi(): boolean {
    return Boolean(process.env.CI);
  },
};
