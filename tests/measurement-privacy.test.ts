import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('measurement privacy boundary', () => {
  beforeEach(() => { vi.resetModules(); vi.stubEnv('NEXT_PUBLIC_ANALYTICS_ENABLED', 'true'); localStorage.clear(); });
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });
  it('never sends events before consent or after refusal', async () => {
    const { configureAnalytics, trackEvent } = await import('../src/analytics');
    const { setMeasurementConsent } = await import('../src/measurementConsent');
    const track = vi.fn(); configureAnalytics({ track });
    trackEvent('typing_test_started'); expect(track).not.toHaveBeenCalled();
    setMeasurementConsent(true); trackEvent('typing_test_started'); expect(track).toHaveBeenCalledTimes(1);
    setMeasurementConsent(false); trackEvent('typing_test_completed'); expect(track).toHaveBeenCalledTimes(1);
  });
  it('omits passage, email, URLs and report fields from provider events', async () => {
    const { configureAnalytics, trackEvent } = await import('../src/analytics');
    const { setMeasurementConsent } = await import('../src/measurementConsent');
    const track = vi.fn(); configureAnalytics({ track }); setMeasurementConsent(true);
    trackEvent('typing_test_completed', { duration: 60, passage: 'private typing', email: 'private@example.com', url: '/?secret=1', message: 'private report' });
    expect(track).toHaveBeenCalledWith('typing_test_completed', { duration: 60 });
  });
  it('respects GPC even with a saved opt-in', async () => {
    Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, value: true });
    const { configureAnalytics, trackEvent } = await import('../src/analytics');
    const { setMeasurementConsent } = await import('../src/measurementConsent');
    const track = vi.fn(); configureAnalytics({ track }); setMeasurementConsent(true); trackEvent('game_started');
    expect(track).not.toHaveBeenCalled();
    Reflect.deleteProperty(navigator, 'globalPrivacyControl');
  });
});
