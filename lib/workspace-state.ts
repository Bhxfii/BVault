import {
  DEFAULT_COLLECTIONS,
  DEFAULT_PREFERENCES,
  DEFAULT_SAVED_IDS,
  ASSET_MAP,
} from "./data.ts";
import type { Collection, Preferences } from "./types.ts";

export interface StoredState {
  savedIds: string[];
  collections: Collection[];
  preferences: Preferences;
}

export const LOCAL_DEFAULTS: StoredState = {
  savedIds: DEFAULT_SAVED_IDS,
  collections: DEFAULT_COLLECTIONS,
  preferences: DEFAULT_PREFERENCES,
};

export function normalizeSavedIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (id): id is string => typeof id === "string" && Boolean(ASSET_MAP[id]),
  );
}

export function normalizeCollections(value: unknown): Collection[] {
  if (!Array.isArray(value)) return [];
  const result: Collection[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const c = item as Partial<Collection>;
    if (typeof c.id !== "string" || typeof c.name !== "string") continue;
    result.push({
      id: c.id,
      name: c.name,
      description: typeof c.description === "string" ? c.description : "",
      assetIds: normalizeSavedIds(c.assetIds),
      createdAt: typeof c.createdAt === "number" ? c.createdAt : Date.now(),
    });
  }
  return result;
}

export function normalizePreferences(value: unknown): Preferences {
  const patch =
    value && typeof value === "object" ? (value as Partial<Preferences>) : {};
  return {
    displayName:
      typeof patch.displayName === "string" && patch.displayName.trim()
        ? patch.displayName
        : DEFAULT_PREFERENCES.displayName,
    role:
      typeof patch.role === "string" && patch.role.trim()
        ? patch.role
        : DEFAULT_PREFERENCES.role,
    compactCards: Boolean(patch.compactCards),
    reduceMotion: Boolean(patch.reduceMotion),
  };
}

/** Read a state object from local storage or a Supabase row. */
export function normalizeWorkspaceState(value: unknown): StoredState | null {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>;
  const saved = source.savedIds ?? source.saved_ids;
  const collections = source.collections;
  const preferences = source.preferences ?? source.prefs;
  if (!Array.isArray(saved) || !Array.isArray(collections)) return null;
  return {
    savedIds: normalizeSavedIds(saved),
    collections: normalizeCollections(collections),
    preferences: normalizePreferences(preferences),
  };
}

export function serializeWorkspaceState(state: StoredState): string {
  return JSON.stringify({
    savedIds: state.savedIds,
    collections: state.collections,
    preferences: state.preferences,
  });
}


export function shouldResetForAccountSwitch(
  previousUserId: string | null,
  previousUserEmail: string | null,
  nextUserId: string,
): boolean {
  return previousUserId !== null &&
    previousUserId !== nextUserId &&
    previousUserEmail !== null;
}
