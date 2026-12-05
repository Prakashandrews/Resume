/**
 * Personal proof-of-concept projects.
 * Add an entry here and create `src/app/poc/<slug>/page.tsx` to publish a new POC;
 * the nav dropdown and the /poc index page pick it up automatically.
 */
export type PocStatus = "Planned" | "In progress" | "Live";

export type Poc = {
  slug: string;
  name: string;
  tagline: string;
  status: PocStatus;
  /** Icon id from the shared sprite (without the `i-` prefix). */
  icon: string;
  tags: string[];
};

export const POCS: Poc[] = [
  {
    slug: "bedrock",
    name: "Bedrock",
    tagline: "Generative AI on Amazon Bedrock",
    status: "In progress",
    icon: "spark",
    tags: ["Amazon Bedrock", "AWS", "Generative AI"],
  },
];

export const pocHref = (slug: string) => `/poc/${slug}`;
