/** Centralized portfolio data barrel (also imported by profile README sync and tests). */

import { SITE, ROLE } from "./site.mjs";
import { builds } from "./builds.mjs";
import { checklist, favorites } from "./me.mjs";
import { posts } from "./posts.mjs";
import { places } from "./places.mjs";
import { photos } from "./photos.mjs";

export { ROLE };

export const DATA = {
  ...SITE,
  featuredProjects: builds,
  checklist,
  posts,
  places,
  photos,
  favorites,
};

export const SITE_NAME = DATA.name;
export const SITE_TITLE = `${DATA.name} | ${ROLE}`;
export const SITE_DESCRIPTION = `${DATA.name}, ${ROLE}.`;
