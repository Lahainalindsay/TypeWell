import { revivalStoryUrl } from './pathways';

// Editorial history actions lead directly to the companion publication.
// Existing WPMTest articles remain available at their established URLs.
export function preferredStoryUrl(id: string) {
  return revivalStoryUrl(id);
}
