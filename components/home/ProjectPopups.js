import Popup from '@/components/Popup';
import { INITIATIVES } from './matrix-layout';

/**
 * Popups for the Matrix projects whose content lives in the feed (the ones
 * with a `slug` in matrix-layout.js). Only the open one is rendered.
 */
export default function ProjectPopups({ projects, openPopup, closePopup }) {
  const cell = INITIATIVES.find((i) => i.slug && i.popup === openPopup);
  const project = cell ? projects?.[cell.slug] : null;
  if (!project) return null;

  return (
    <Popup
      type="project"
      title={project.title}
      image={project.image}
      links={[{ linkText: 'Read more', linkUrl: project.href }]}
      openState
      setOpen={closePopup}
      content={
        <p className="font-SaansRegular text-base text-[#C6C6C6]">
          {project.subtitle}
        </p>
      }
    />
  );
}
