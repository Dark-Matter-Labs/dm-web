import { memo } from 'react';
import Link from 'next/link';

/**
 * The homepage above the Matrix, in the order Thomas proposed: what we do,
 * then why, then (the Matrix) how. Each example below is checked against its
 * own published description, so keep them in step if those change.
 *
 * Its rendered height is load-bearing. The Matrix animation is keyed to fixed
 * scroll positions (`startSticky` in utils/constants.js), so if this block
 * gets taller or shorter on desktop, move `startSticky` and the side panel's
 * first margin in Homepage.js by the same amount.
 */

const WORK = [
  {
    place: 'Madrid',
    title: 'Keeping Madrid liveable through extreme heat',
    body: 'Heat risk in the city has no owner and no price. We are working to set up the shared governance, data, and finance a response needs.',
    href: 'https://madrid2050degrees.com/en',
    external: true,
  },
  {
    place: 'Copenhagen',
    title: 'Taking extraction out of construction',
    body: 'Extraction Zero moves the built environment away from extractive practices, starting with an outcome accelerator in Copenhagen.',
    href: '/initiatives/extraction-zero',
  },
  {
    place: 'Glasgow · Stuttgart · Seoul',
    title: 'Funding trees as city infrastructure',
    body: 'TreesAI helps cities and communities raise money for urban trees by treating them as infrastructure rather than a maintenance cost.',
    href: '/initiatives/treesai',
  },
  {
    place: 'Netherlands',
    title: 'Showing councils what the law already allows',
    body: 'CircuLaw shows local governments which instruments in Dutch law they can already use to go circular.',
    href: '/initiatives/circulaw',
  },
];

function Label({ children }) {
  return (
    <p className="pb-[18px] font-SaansMed text-xl text-label uppercase">
      {children}
    </p>
  );
}

function WorkRow({ place, title, body, href, external }) {
  const inner = (
    <>
      <p className="pb-3 font-SaansMed text-base text-label uppercase">
        {place}
      </p>
      <h3 className="pb-3 heading-4xl text-balance text-grey-1 group-hover:opacity-80">
        {title}&nbsp;{external ? '↗' : '→'}
      </h3>
      <p className="max-w-xl p-xl-regular text-pretty text-grey-3">{body}</p>
    </>
  );
  const className =
    'group block border-t-[0.5px] border-[#353535] py-[30px] hover:cursor-crosshair';

  return external ? (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

function HomeIntro() {
  return (
    <>
      <h1 className="max-w-160 pb-10 heading-7xl text-balance text-grey-5">
        We are building options for the next economies
      </h1>
      <p className="max-w-2xl p-3xl text-pretty text-grey-6">
        Dark Matter Labs designs and tests new ways to own, finance, and govern.
        When a city wants to act on heat, flooding, or housing and finds it
        cannot, the reason usually lies there.
      </p>

      <section className="pt-24">
        <Label>The work</Label>
        <div className="border-b-[0.5px] border-[#353535]">
          {WORK.map((item) => (
            <WorkRow key={item.title} {...item} />
          ))}
        </div>
        <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-6">
          Each goal is real. It is also a way in. Underneath it we build the
          part that lasts: the agreements, finance, and permissions that let the
          same thing happen in the next place. That layer is rarely seen, but it
          decides what a place can do. It is the dark matter we are named after.
        </p>
        <Link
          href="/feed"
          className="mt-8 inline-block p-xl-regular text-[#737EA5] hover:cursor-crosshair"
        >
          See all projects →
        </Link>
      </section>

      <section className="pt-24">
        <Label>Options</Label>
        <p className="max-w-2xl p-3xl text-pretty text-grey-6">
          We call each of these an option: an alternative a place can take up,
          adapt, and own. Some already work. Others are still questions.
        </p>
        <p className="max-w-2xl pt-12 heading-5xl-Reg text-balance text-grey-5">
          What if a house could own itself, and stay affordable for good?
        </p>
        <p className="max-w-2xl pt-10 heading-5xl-Reg text-balance text-grey-5">
          What if a river had a say in its own care?
        </p>
      </section>

      <section className="pt-24">
        <Label>Why options</Label>
        <p className="max-w-2xl p-3xl text-pretty text-grey-6">
          The systems we rely on now fail together. A heatwave strains the power
          grid, and the outage closes hospitals in the middle of the crisis. A
          flood drives insurers out of a region, and house prices follow them
          down.
        </p>
        <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-6">
          What narrows first is the range of futures a place can still reach,
          and it narrows long before the damage shows. A coastal town can become
          uninsurable years before the flood arrives.
        </p>
        <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-1">
          An option keeps one of those futures within reach. That is why we
          build them, and why we publish them for any place to use.
        </p>
        <p className="max-w-2xl pt-10 p-xl-regular text-grey-3">
          More of our work now runs under Expanding Civilizational Optionality,
          or xCO.{' '}
          <a
            href="https://optionality.darkmatterlabs.org/"
            target="_blank"
            rel="noopener"
            className="whitespace-nowrap text-[#737EA5] hover:cursor-crosshair"
          >
            Read about xCO ↗
          </a>
        </p>
      </section>

      <div className="pt-24">
        <p className="relative heading-4xl text-grey-2">
          How we organise
          <span aria-hidden="true" className="matrix:hidden">
            {' '}
            ↓
          </span>
          {/* On desktop the arrow becomes a line down to the Matrix. */}
          <span aria-hidden="true" className="matrix-thread" />
        </p>
      </div>
    </>
  );
}

// Homepage re-renders on every scroll tick; this content does not change with it.
export default memo(HomeIntro);
