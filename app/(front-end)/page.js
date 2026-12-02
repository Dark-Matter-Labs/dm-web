import { getUnits } from '@/sanity/lib/units';
import { getTeamPlaces } from '@/sanity/lib/team';
import { getMatrixProjects } from '@/sanity/lib/matrix-projects';
import { MATRIX_PROJECT_SLUGS } from '@/components/home/matrix-layout';
import Homepage from '@/components/home/Homepage';
import ScrollDepth from '@/components/ScrollDepth';

/**
 * The homepage is a server component so the Matrix units can be fetched at
 * build time. Everything interactive lives in `Homepage`, which is a client
 * component.
 */
export default async function Page() {
  const [units, team, projects] = await Promise.all([
    getUnits(),
    getTeamPlaces(),
    getMatrixProjects(MATRIX_PROJECT_SLUGS),
  ]);
  return (
    <>
      <Homepage units={units} team={team} projects={projects} />
      {/* Reports scroll depth to Simple Analytics, so we can see whether
          visitors reach the Matrix and what comes after it. */}
      <ScrollDepth prefix="home" />
    </>
  );
}
