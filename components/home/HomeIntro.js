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
    title: 'We’re keeping the city liveable through extreme heat',
    body: 'Madrid 2050° develops ways for local partners to share data, make decisions together, and fund work to cool the city.',
    href: 'https://madrid2050degrees.com/en',
    external: true,
  },
  {
    place: 'Copenhagen',
    title: 'We’re taking extraction out of construction',
    body: 'Extraction Zero explores how developers can build homes while using fewer newly extracted materials.',
    href: '/initiatives/extraction-zero',
  },
  {
    place: 'Glasgow · Stuttgart · Seoul',
    // Only the Glasgow pilot was about raising money; Stuttgart and Seoul were risk scoring.
    title: 'We’re treating trees as city infrastructure',
    body: 'TreesAI helps cities raise money to plant, monitor, and maintain their urban trees.',
    href: '/initiatives/treesai',
  },
  {
    place: 'Netherlands',
    title: 'We’re helping cities cut waste and reuse materials',
    body: 'CircuLaw shows policymakers how to use existing Dutch law to encourage timber construction and keep wind turbine materials in use.',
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
        We are building options
      </h1>
      <p className="max-w-2xl p-3xl text-pretty text-grey-6">
        When a city and its community struggle to respond to a heatwave,
        flooding, or a housing crisis, they have to rethink who owns what, how
        they raise and spend money, and who gets to make decisions.
      </p>
      <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-6">
        At Dark Matter Labs, we research and design new ways to own, finance,
        and govern, and work alongside cities and communities to test the
        things we build.
      </p>

      <section className="pt-24">
        <Label>The work</Label>
        <div className="border-b-[0.5px] border-[#353535]">
          {WORK.map((item) => (
            <WorkRow key={item.title} {...item} />
          ))}
        </div>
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
          Every project begins with a goal that matters to a city or community.
          Beneath it, we build the agreements, funding instruments, and
          permissioning models that outlast the project. This is the dark
          matter, the rarely seen layer that determines what a city can achieve.
        </p>
        <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-6">
          We build these options to keep more liveable and equitable futures
          within reach. We publish our work so other cities and communities can
          use or adapt it.
        </p>
        <p className="max-w-2xl pt-10 p-3xl text-pretty text-grey-1">
          Some options are ready to put into practice. Others begin with a
          question.
        </p>
        <p className="max-w-2xl pt-12 heading-5xl-Reg text-balance text-grey-5">
          What if a house could own itself and stay affordable for good?
        </p>
        <p className="max-w-2xl pt-10 heading-5xl-Reg text-balance text-grey-5">
          What if a river had a say in its own care?
        </p>
      </section>

      <div className="pt-24">
        <p className="heading-4xl text-grey-2">How we organise ↓</p>
      </div>
    </>
  );
}

// Homepage re-renders on every scroll tick; this content does not change with it.
export default memo(HomeIntro);
