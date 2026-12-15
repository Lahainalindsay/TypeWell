import { describe, expect, it } from 'vitest';
// @ts-expect-error The executable build guard is plain JavaScript.
import { releaseConfigErrors } from '../scripts/check-release-config.mjs';

describe('optional-service release configuration', () => {
  it('allows a deployment with optional services off', () => expect(releaseConfigErrors({})).toEqual([]));
  it('rejects enabled analytics without a real-shaped ID', () => expect(releaseConfigErrors({ NEXT_PUBLIC_ANALYTICS_ENABLED: 'true' })).toHaveLength(1));
  it('rejects ads before consent readiness', () => expect(releaseConfigErrors({ NEXT_PUBLIC_ADS_ENABLED: 'true' })).toHaveLength(1));
  it('rejects malformed flags and publisher IDs', () => expect(releaseConfigErrors({ NEXT_PUBLIC_ADS_ENABLED: 'true', NEXT_PUBLIC_ADS_CONSENT_READY: 'true', NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: 'bad', NEXT_PUBLIC_ANALYTICS_ENABLED: 'yes' })).toHaveLength(2));
  it('accepts complete configuration without claiming approval', () => expect(releaseConfigErrors({ NEXT_PUBLIC_ADS_ENABLED: 'true', NEXT_PUBLIC_ADS_CONSENT_READY: 'true', NEXT_PUBLIC_ANALYTICS_ENABLED: 'true', NEXT_PUBLIC_GA_MEASUREMENT_ID: 'G-ABC123' })).toEqual([]));
});
