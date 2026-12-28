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

function publicationIllustration(id: string, alt: string, cover = false): EditorialPhoto {
  const directory = '/images/revival/publication';
  return {
    src: `${directory}/${id}.webp`,
    smallSrc: `${directory}/${id}-${cover ? 720 : 360}.webp`,
    smallWidth: cover ? 720 : 360,
    width: cover ? 1440 : 720,
    height: cover ? 960 : 480,
    alt,
    caption: 'Illustrative scene',
    credit: 'AI-generated illustration for WPMTest',
  };
}

export const coverArt = publicationIllustration('cover', 'An elder and several children smile as they string flower lei together at a shaded outdoor table', true);

export const collectionArt: Record<string, EditorialPhoto> = {
  ...exhibitArt,
  welsh: publicationIllustration('welsh', 'Children singing together from paper sheets in a decorated community hall'),
  manx: publicationIllustration('manx', 'An older adult and a child follow the same line in a book at a kitchen table'),
  irish: publicationIllustration('irish', 'A storyteller reads to a group of children in a library'),
  'scottish-gaelic': publicationIllustration('scottish-gaelic', 'An older man gestures mid-story as two children listen across a table'),
  basque: publicationIllustration('basque', 'Children and an educator collaborate on a project in a classroom'),
  'taiwanese-taigi': publicationIllustration('taiwanese-taigi', 'An older adult and a child share an open book by a sunny window'),
  'sorani-kurdish': publicationIllustration('sorani-kurdish', 'A woman and two children learn together with open notebooks at home'),
  catalan: publicationIllustration('catalan', 'Three children and an educator assemble a collage at a library table'),
  'hakka-sixian': publicationIllustration('hakka-sixian', 'A child and an older relative lean over a book together at a home table'),
  'hakka-hailu': publicationIllustration('hakka-hailu', 'An adult and two children share a picture book in a bright library'),
  wenzhounese: publicationIllustration('wenzhounese', 'A child and an older adult talk while preparing vegetables together'),
};
