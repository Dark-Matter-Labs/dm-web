import { sanityFetch } from './client';
import { urlForImage } from './image';

const MATRIX_PROJECTS_QUERY = `*[_type == 'feedItem' && slug.current in $slugs]{
  "slug": slug.current,
  title,
  image,
  links[]{ linkText, linkUrl }
}`;

// The popup shows the image in a 200px square. Ask Sanity for that exact
// shape (at 2x, cropped around the editor's hotspot) instead of a wide banner
// that the popup would otherwise squash.
const POPUP_IMAGE = { width: 400, height: 400, fit: 'crop', quality: 80 };

/**
 * Title, image and links for the Matrix projects that are read from the
 * feed, keyed by slug. A slug with no published feed item is simply absent,
 * so its cell still renders and its popup falls back to what matrix-layout.js
 * holds rather than failing the build.
 */
export async function getMatrixProjects(slugs) {
  const items = await sanityFetch({
    query: MATRIX_PROJECTS_QUERY,
    tags: ['feedItem'],
    qParams: { slugs },
  });

  return Object.fromEntries(
    (items ?? []).map((item) => [
      item.slug,
      {
        title: item.title,
        image: urlForImage(item.image, POPUP_IMAGE),
        links: [
          ...(item.links ?? []).filter((l) => l?.linkUrl),
          { linkText: 'Project page', linkUrl: `/feed/${item.slug}` },
        ],
      },
    ]),
  );
}
