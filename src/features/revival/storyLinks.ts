import { languages } from './content';
import { revivalStoryUrl } from './pathways';

// Keep established full stories on their existing WPMTest URLs. Some newly
// featured languages currently have a companion story only.
export function preferredStoryUrl(id: string) {
  return languages.some(language => language.id === id) ? `/blog/${id}-language-revival/` : revivalStoryUrl(id);
}
