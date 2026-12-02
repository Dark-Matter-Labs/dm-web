import { sanityFetch } from './client';
import { urlForImage } from './image';

const MATRIX_PROJECTS_QUERY = `*[_type == 'feedItem' && slug.current in $slugs]{
  "slug": slug.current,
  title,
  subtitle,
  image
}`;

/**
 * Title, subtitle and image for the Matrix projects that are read from the
 * feed, keyed by slug. A slug with no published feed item is simply absent,
 * so its cell still renders and its popup shows nothing rather than failing
 * the build.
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
        subtitle: item.subtitle ?? '',
        image: urlForImage(item.image, { width: 400 }),
        href: `/feed/${item.slug}`,
      },
    ]),
  );
}
