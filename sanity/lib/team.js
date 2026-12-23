import { sanityFetch } from './client';

// Current team only: alumni keep no location, and the homepage counts people
// who work here now.
const TEAM_PLACES_QUERY = `*[_type == 'dmlien' && alumni != true]{
  "places": location[]{ countryCode, city }
}`;

/**
 * Headcount, country count and the cities the team lives in, for the
 * homepage. Read live from Sanity so the numbers cannot drift the way a
 * hard-coded "20 countries" did in an earlier draft (the real figure was 16).
 */
export async function getTeamPlaces() {
  const people = await sanityFetch({
    query: TEAM_PLACES_QUERY,
    tags: ['dmlien'],
  });

  const countries = new Set();
  const cities = new Set();
  for (const person of people ?? []) {
    for (const place of person.places ?? []) {
      const code = place?.countryCode?.trim().toUpperCase();
      const city = place?.city?.trim();
      if (code) countries.add(code);
      if (city) cities.add(city);
    }
  }

  return {
    people: people?.length ?? 0,
    countries: countries.size,
    cities: [...cities].sort((a, b) => a.localeCompare(b)),
  };
}
