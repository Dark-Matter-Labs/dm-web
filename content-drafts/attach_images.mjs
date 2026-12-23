// Attach a cover image to each feed draft. Drafts only: never publishes.
// Run from the repo root: npx sanity exec <this file> --with-user-token
import { createReadStream, existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import { getCliClient } from 'sanity/cli';

const SCRATCH =
  '/private/tmp/claude-501/-Users-gurden-Documents-code-dm-web/b094ffb8-f08a-45f9-bf06-38c8246dc76d/scratchpad';
const DL = join(SCRATCH, 'img-dl');
const CARDS = join(SCRATCH, 'cards');
const card = (slug, title) => ({
  file: join(CARDS, `${slug}.jpg`),
  alt: `Title card: ${title}`,
});

// slug -> { file } to upload, or { assetId } to reuse an image already in Sanity.
const IMAGES = {
  'madrid-2050-degrees': {
    file: join(DL, 'madrid.jpg'),
    alt: 'Madrid rooftops, with the line: heat is a systemic and sovereign risk to the value of cities like Madrid',
  },
  'expanding-civilizational-optionality': {
    file: join(DL, 'xco.jpg'),
    alt: 'xCO, Expanding Civilizational Optionality, an initiative of Dark Matter Labs',
  },
  'system-demonstrators-lund-stockholm': {
    file: join(DL, 'system-demo.jpg'),
    alt: 'Viable Cities logo on a green and pink background',
  },
  'tech-embassy': {
    file: join(DL, 'tech-embassy.png'),
    alt: 'Diagram, in Korean, of the six stages of the Tech Embassy process',
  },
  'metabolic-switzerland': {
    file: join(DL, 'metabolic.png'),
    alt: 'Mapping framework diagram from the Metabolic Switzerland proposal',
  },
  'ubni-policy-lab': {
    assetId: 'image-5c1ba38a317371d7e699d8ef3be8674a4dbd5bf0-8000x4500-jpg',
    alt: 'Universal Basic Nutrient Income',
  },
  'seascaping-banos-futures': card(
    'seascaping-banos-futures',
    'Seascaping BANOS Futures',
  ),
  'freeland-halifax': card('freeland-halifax', 'Freeland Halifax'),
  just4care: card('just4care', 'JUST4CARE'),
  'repowered-communities-newham': card(
    'repowered-communities-newham',
    'Repowered Communities Newham',
  ),
  'next-generation-indexes': card(
    'next-generation-indexes',
    'Next-generation indexes',
  ),
  'plymouth-octopus-learning-partner': card(
    'plymouth-octopus-learning-partner',
    'Learning partner to Plymouth Octopus',
  ),
  'treesai-canada-community-canopies': card(
    'treesai-canada-community-canopies',
    'TreesAI × FCM: Growing Canada’s Community Canopies',
  ),
  'north-carolina-bioregion': card(
    'north-carolina-bioregion',
    'North Carolina Bioregion',
  ),
};

const client = getCliClient({ apiVersion: '2024-05-17' });

for (const [slug, spec] of Object.entries(IMAGES)) {
  const id = `drafts.feed-${slug}`;
  const draft = await client.getDocument(id);
  if (!draft)
    throw new Error(`No draft ${id}; nothing changed for it or later ones`);
  if (draft.image?.asset?._ref) {
    console.log(`skip ${slug}: already has an image`);
    continue;
  }
  let assetId = spec.assetId;
  if (!assetId) {
    if (!existsSync(spec.file))
      throw new Error(`Missing file for ${slug}: ${spec.file}`);
    const asset = await client.assets.upload(
      'image',
      createReadStream(spec.file),
      {
        filename: `${slug}-${basename(spec.file)}`,
      },
    );
    assetId = asset._id;
  }
  await client
    .patch(id)
    .set({
      image: {
        _type: 'image',
        alt: spec.alt,
        asset: { _type: 'reference', _ref: assetId },
      },
    })
    .commit();
  console.log(`ok ${slug} -> ${assetId}`);
}
