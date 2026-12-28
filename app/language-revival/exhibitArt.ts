import type { EditorialPhoto } from '../../src/features/revival/Photo';
import photos from '../../src/features/revival/photos.json';
import hawaiianPhotos from '../../src/features/revival/hawaiianPhotos.json';

function illustration(id: string, alt: string): EditorialPhoto {
  return {
    src: `/images/revival/${id}-exhibit.webp`,
    smallSrc: `/images/revival/${id}-exhibit-480.webp`,
    smallWidth: 480,
    width: 960,
    height: 640,
    alt,
    caption: 'Illustrative scene',
    credit: 'AI-generated illustration for WPMTest',
  };
}

export const exhibitArt: Record<string, EditorialPhoto> = {
  ...photos,
  hawaiian: hawaiianPhotos['learning-together'],
  maori: illustration('maori', 'An adult and children looking at a book together at a library table'),
  cherokee: illustration('cherokee', 'An adult and children sharing books around a table in a library'),
  basque: illustration('basque', 'People walking along a narrow street lined with warm-toned buildings in a scene inspired by Donostia–San Sebastián'),
};
