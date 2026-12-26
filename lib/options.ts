export const ACCOLADES_BY_CATEGORY: Record<string, string[]> = {
  "AFL Premiership": ["AFL Premiership Player", "AFL Premiership Captain"],
  "All Australian": [
    "All Australian Captain",
    "All Australian Vice Captain",
    "All Australian Full Back",
    "All Australian Half Back",
    "All Australian Back Pocket",
    "All Australian Centre Half Back",
    "All Australian Wing",
    "All Australian Centre",
    "All Australian Ruck",
    "All Australian Ruck Rover",
    "All Australian Rover",
    "All Australian Forward Pocket",
    "All Australian Full Forward",
    "All Australian Half Forward",
    "All Australian Centre Half Forward",
    "All Australian Interchange",
    "All Australian 40 Man Squad",
  ],
  "Brownlow Medal": [
    "Brownlow Medal Winner",
    "Brownlow Medal Runner Up",
    "Brownlow Medal Third Place",
    "Brownlow Medal Top 10",
  ],
  "Coleman Medal": [
    "Coleman Medal Winner",
    "Coleman Medal Runner Up",
    "Coleman Medal Third Place",
    "Coleman Medal Top 10",
  ],
  "Norm Smith Medal": ["Norm Smith Medal Winner", "Norm Smith Medal Top 5"],
  "Mark of the Year": ["Mark of the Year Winner"],
  "Goal of the Year": ["Goal of the Year Winner"],
  "Best and Fairest": [
    "Best and Fairest Winner",
    "Best and Fairest Runner Up",
    "Best and Fairest Third Place",
    "Best and Fairest Top 5",
    "Best and Fairest Top 10",
  ],
  "Rising Star": [
    "Rising Star Winner",
    "Rising Star Runner Up",
    "Rising Star Third Place",
    "Rising Star Top 5",
  ],
  "Club Leading Goal Kicker": ["Club Leading Goal Kicker Winner"],
  "Club Leadership": ["Club Captain", "Club Vice Captain"],
  "Junior Accolades": [
    "All Australian Under 18",
    "All Australian Under 16",
    "Morrish Medal Winner",
  ],
  "State Accolades": [
    "Magarey Medal Winner",
    "Sandover Medal Winner",
    "JJ Liston Trophy Winner",
    "Graham Farmer Medal Winner",
    "Foss Williams Medal Winner",
    "Ken Farmer Medal Winner",
    "Jack Oatey Medal Winner",
    "Nichols Medal Winner",
    "Tassie Medal Winner",
    "Larke Medal Winner",
    "Hunter Harrison Medal Winner",
    "Haydn Bunton Medal Winner",
  ],
};

export const ACCOLADE_CATEGORY_OPTIONS = Object.keys(ACCOLADES_BY_CATEGORY).map(
  (category) => ({ label: category, value: category }),
);

export const getAccoladeNameOptions = (category: string) =>
  (ACCOLADES_BY_CATEGORY[category] ?? []).map((name) => ({
    label: name,
    value: name,
  }));
