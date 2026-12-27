import type { Collection, Preferences } from "./types";

export interface WorkspaceExportInput {
  savedIds: string[];
  collections: Collection[];
  preferences: Preferences;
}

export interface WorkspaceExport {
  format: "bvault-workspace";
  version: 1;
  exportedAt: string;
  workspace: WorkspaceExportInput;
}

/** Create a portable JSON snapshot. Authentication credentials are never included. */
export function createWorkspaceExport(
  workspace: WorkspaceExportInput,
  exportedAt = new Date().toISOString(),
): WorkspaceExport {
  return {
    format: "bvault-workspace",
    version: 1,
    exportedAt,
    workspace: {
      savedIds: [...workspace.savedIds],
      collections: workspace.collections.map((collection) => ({
        ...collection,
        assetIds: [...collection.assetIds],
      })),
      preferences: { ...workspace.preferences },
    },
  };
}
