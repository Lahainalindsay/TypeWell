import { pathToFileURL } from 'node:url';

export function releaseConfigErrors(env) {
  const errors = [];
  for (const key of ['NEXT_PUBLIC_ADS_ENABLED', 'NEXT_PUBLIC_ADS_CONSENT_READY', 'NEXT_PUBLIC_ANALYTICS_ENABLED']) {
    if (env[key] && !['true', 'false'].includes(env[key])) errors.push(`${key} must be true or false.`);
  }
  if (env.NEXT_PUBLIC_ADS_ENABLED === 'true' && env.NEXT_PUBLIC_ADS_CONSENT_READY !== 'true') errors.push('Advertising requires verified consent readiness. Leave ads disabled until account setup is complete.');
  if (env.NEXT_PUBLIC_ADS_ENABLED === 'true' && env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID && !/^ca-pub-\d{16}$/.test(env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID)) errors.push('Invalid AdSense publisher ID.');
  if (env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true' && !/^G-[A-Z0-9]+$/.test(env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '')) errors.push('Analytics requires a valid GA4 measurement ID from the existing property.');
  return errors;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = releaseConfigErrors(process.env);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log('Release configuration check passed (account approval must be verified separately).');
}
