const STORAGE_KEY_PREFIX = "smart-draft-last-selection";

type LastSelection = {
  organisationId: string;
  projectId: string;
};

const EMPTY_SELECTION: LastSelection = {
  organisationId: "",
  projectId: "",
};

const getStorageKey = (userId: number): string => {
  return `${STORAGE_KEY_PREFIX}:${userId}`;
};

export const getLastSelection = (userId: number): LastSelection => {
  if (typeof window === "undefined") {
    return EMPTY_SELECTION;
  }

  const raw = localStorage.getItem(getStorageKey(userId));
  if (!raw) {
    return EMPTY_SELECTION;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      organisationId:
        typeof parsed.organisationId === "string" ? parsed.organisationId : "",
      projectId: typeof parsed.projectId === "string" ? parsed.projectId : "",
    };
  } catch {
    return EMPTY_SELECTION;
  }
};

export const saveLastSelection = (
  userId: number,
  selection: Partial<LastSelection>,
): void => {
  if (typeof window === "undefined") {
    return;
  }

  const existing = getLastSelection(userId);
  const next = { ...existing, ...selection };
  localStorage.setItem(getStorageKey(userId), JSON.stringify(next));
};
