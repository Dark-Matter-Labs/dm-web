import { sanityFetch } from './client';
import { urlForImage } from './image';

// `key` is whichever of id or slug the Matrix asked for, so a slug added to
// an item later doesn't break a cell that matches it by id.
const MATRIX_PROJECTS_QUERY = `*[_type == 'feedItem' && (slug.current in $keys || _id in $keys)]{
  "key": select(_id in $keys => _id, slug.current),
  "slug": slug.current,
  title,
  image,
  link,
  links[]{ linkText, linkUrl }
}`;

// The popup shows the image in a 200px square. Ask Sanity for that exact
// shape (at 2x, cropped around the editor's hotspot) instead of a wide banner
// that the popup would otherwise squash.
const POPUP_IMAGE = { width: 400, height: 400, fit: 'crop', quality: 80 };

const VIDEO_HOST = /youtube\.com|youtu\.be|vimeo\.com/;

// An item's `links` list if it has one, else its single `link` (which is how
// video cards are stored), then its feed page if it has one.
function popupLinks({ slug, link, links }) {
  const own = (links ?? []).filter((l) => l?.linkUrl);
  if (own.length === 0 && link) {
    own.push({
      linkText: VIDEO_HOST.test(link) ? 'Video' : 'Website',
      linkUrl: link,
    });
  }
  return slug
    ? [...own, { linkText: 'Project page', linkUrl: `/feed/${slug}` }]
    : own;
}

/**
 * Title, image and links for the Matrix projects that are read from the
 * feed, keyed by the slug or id the Matrix asked for. A key with no
 * published feed item is simply absent, so its cell still renders and its
 * popup falls back to what matrix-layout.js holds rather than failing the
 * build.
 */
export async function getMatrixProjects(keys) {
  const items = await sanityFetch({
    query: MATRIX_PROJECTS_QUERY,
    tags: ['feedItem'],
    qParams: { keys },
  });

  return Object.fromEntries(
    (items ?? []).map((item) => [
      item.key,
      {
        title: item.title,
        image: urlForImage(item.image, POPUP_IMAGE),
        links: popupLinks(item),
      },
    ]),
  );
}
