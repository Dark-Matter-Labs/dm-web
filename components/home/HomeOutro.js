import { memo } from 'react';
import Link from 'next/link';
import DMButton from '@/components/Button';

/**
 * The homepage after the Matrix: who we are, where we are, and the way in.
 * It replaces Contexts and Paradigms, which are kept on disk but no longer
 * rendered here; see the PR that introduced this for why.
 *
 * Same two-column frame as those sections, so it sits on the same grid.
 * The section titles live in the main column, not the left one, because the
 * left column is hidden on mobile.
 */

function Label({ children }) {
  return (
    <p className="pb-[18px] font-SaansMed text-xl text-label uppercase">
      {children}
    </p>
  );
}

const linkClass = 'text-[#737EA5] hover:cursor-crosshair';

function HomeOutro({ team }) {
  const hasTeam = team?.people > 0 && team?.countries > 0;

  return (
    <>
      <div className="side-display col-span-5 w-[400px] max-w-xs" />
      <div className="matrix-justify relative col-span-7 sm:w-[690px]">
        <section>
          <Label>Who we are</Label>
          <p className="max-w-2xl p-3xl text-pretty text-grey-6">
            {hasTeam
              ? `We are ${team.people} people in ${team.countries} countries. `
              : ''}
            We publish our work in the open, under a licence that lets anyone
            reuse it, and credit the people it came from.
          </p>
          <p className="flex flex-wrap gap-x-8 gap-y-2 pt-8 p-xl-regular">
            <Link href="/team" className={linkClass}>
              Team →
            </Link>
            <Link href="/jobs" className={linkClass}>
              Jobs →
            </Link>
            <Link
              href="/lineage-and-intellectual-responsibility"
              className={linkClass}
            >
              How we credit →
            </Link>
            <a
              href="https://provocations.darkmatterlabs.org/"
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              Provocations ↗
            </a>
          </p>
        </section>

        <section className="pt-24">
          <Label>Where we are</Label>
          <p className="max-w-2xl p-3xl text-pretty text-grey-6">
            Our legal entities are in Amsterdam, London, Malmö, and Pyeongtaek,
            and we share a studio in Berlin.
          </p>
          {team?.cities?.length > 0 && (
            <>
              <p className="max-w-2xl pt-10 p-xl-regular text-grey-3">
                Our people live in
              </p>
              <p className="max-w-2xl pt-3 p-xl-regular text-grey-1">
                {team.cities.join(' · ')}
              </p>
            </>
          )}
          <Link
            href="/contact"
            className={`mt-8 inline-block p-xl-regular ${linkClass}`}
          >
            Addresses and partners →
          </Link>
        </section>

        <hr className="mt-24 text-[#333333]" />

        <div className="pt-20 pb-60">
          <h2 className="max-w-2xl pb-10 heading-7xl text-balance text-grey-5">
            Build this with us
          </h2>
          <div className="flex gap-8">
            <DMButton internal href="/contact">
              Contact
            </DMButton>
          </div>
        </div>
      </div>
    </>
  );
}

// Homepage re-renders on every scroll tick; this content does not change with it.
export default memo(HomeOutro);
