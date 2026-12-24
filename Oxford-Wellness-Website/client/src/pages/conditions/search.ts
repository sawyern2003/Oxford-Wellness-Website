import { conditions, type ConditionPageData } from "@/data/conditions";

// Everyday search terms only. Result descriptions always come from the clinical copy.
const searchTerms: Record<string, string> = {
  "hot-flushes-night-sweats": "hot flashes",
  sleep: "insomnia sleepless",
  fatigue: "exhaustion exhausted tiredness",
  "low-energy": "tired tiredness",
  "brain-fog": "forgetful forgetfulness memory concentration",
  "low-libido": "sex drive",
  "painful-sex": "pain during intercourse",
  "bladder-leaks": "incontinence leaking urine wee",
  "postpartum-recovery": "postnatal after childbirth",
  "teeth-grinding-jaw-tension": "bruxism clenching",
  "excessive-sweating": "hyperhidrosis",
  "pigmentation-and-sun-damage": "age spots sunspots",
};

function normalise(value: string) {
  return value.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

type Match = { condition: ConditionPageData; description?: string; rank: number };

export function searchConditions(query: string): Match[] {
  const phrase = normalise(query);
  const words = phrase.split(" ").filter((word) => !/^(i|my|a|the|and|with|in|at|during|when|after|of|on)$/.test(word));
  const terms = words.length ? words : [phrase];
  const matches: Match[] = [];

  for (const condition of conditions) {
    const title = normalise(condition.name);
    const sentences = condition.intro.split(/(?<=\.)\s+/);
    const passages = [...condition.signs, ...sentences];
    const text = normalise([title, ...passages, searchTerms[condition.slug]].join(" "));
    if (!terms.every((term) => text.includes(term))) continue;

    const inTitle = terms.every((term) => title.includes(term));
    const description = inTitle
      ? undefined
      : passages.find((passage) => terms.every((term) => normalise(passage).includes(term)));
    const rank = title.includes(phrase) ? 0 : inTitle ? 1 : description ? 2 : 3;
    matches.push({ condition, description, rank });
  }

  return matches.sort((a, b) => a.rank - b.rank);
}
