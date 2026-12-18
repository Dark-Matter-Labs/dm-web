import Popup from '@/components/Popup';
import { INITIATIVES } from './matrix-layout';

/**
 * Popups for the Matrix projects added in matrix-layout.js with a
 * `description`. The description is written there; title, image and links
 * come from the project's feed item when it has a `slug` or `feedId`. Only the open
 * popup is rendered.
 */
export default function ProjectPopups({ projects, openPopup, closePopup }) {
  const cell = INITIATIVES.find((i) => i.description && i.popup === openPopup);
  if (!cell) return null;

  const feed = projects?.[cell.slug ?? cell.feedId];

  return (
    <Popup
      type="project"
      title={feed?.title ?? cell.title}
      image={feed?.image}
      links={feed?.links}
      openState
      setOpen={closePopup}
      content={
        <p className="font-SaansRegular text-base text-[#C6C6C6]">
          {cell.description}
        </p>
      }
    />
  );
}
