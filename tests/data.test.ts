import test from "node:test";
import assert from "node:assert/strict";
import {
  ASSETS,
  ASSET_MAP,
  CATEGORIES,
  DEFAULT_COLLECTIONS,
  DEFAULT_PREFERENCES,
  DEFAULT_SAVED_IDS,
  SAMPLE_PROJECTS,
  countByCategory,
  getAssetsByIds,
  getCategory,
  isCategoryId,
} from "../lib/data.ts";

test("asset identifiers are unique and every asset is addressable", () => {
  const ids = ASSETS.map((asset) => asset.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const asset of ASSETS) assert.equal(ASSET_MAP[asset.id], asset);
});

test("every asset uses a declared category and complete preview metadata", () => {
  const categoryIds = new Set(CATEGORIES.map((category) => category.id));
  for (const asset of ASSETS) {
    assert.ok(categoryIds.has(asset.category), asset.id);
    assert.ok(asset.name.trim(), asset.id);
    assert.ok(asset.description.trim(), asset.id);
    assert.equal(asset.palette.length, 3, asset.id);
  }
});

test("category helpers reject unknown values and return consistent counts", () => {
  for (const category of CATEGORIES) {
    assert.equal(isCategoryId(category.id), true);
    assert.equal(getCategory(category.id).id, category.id);
  }
  assert.equal(isCategoryId("unknown"), false);
  assert.deepEqual(
    Object.values(countByCategory()).reduce((sum, count) => sum + count, 0),
    ASSETS.length,
  );
});

test("saved defaults and collections only reference known assets", () => {
  for (const id of DEFAULT_SAVED_IDS) assert.ok(ASSET_MAP[id], id);
  for (const collection of DEFAULT_COLLECTIONS) {
    assert.ok(collection.name.trim(), collection.id);
    for (const id of collection.assetIds) assert.ok(ASSET_MAP[id], id);
  }
});

test("project asset references resolve and progress stays in range", () => {
  for (const project of SAMPLE_PROJECTS) {
    assert.ok(project.progress >= 0 && project.progress <= 100, project.id);
    for (const id of project.assetIds) assert.ok(ASSET_MAP[id], id);
  }
});

test("getAssetsByIds preserves requested order and ignores unknown IDs", () => {
  const result = getAssetsByIds(["snd-01", "missing", "lut-01"]);
  assert.deepEqual(result.map((asset) => asset.id), ["snd-01", "lut-01"]);
});

test("default preferences satisfy the workspace preference contract", () => {
  assert.equal(typeof DEFAULT_PREFERENCES.displayName, "string");
  assert.equal(typeof DEFAULT_PREFERENCES.role, "string");
  assert.equal(typeof DEFAULT_PREFERENCES.compactCards, "boolean");
  assert.equal(typeof DEFAULT_PREFERENCES.reduceMotion, "boolean");
});

import { createWorkspaceExport } from "../lib/workspace-export.ts";

test("workspace export is versioned, portable, and excludes authentication details", () => {
  const exported = createWorkspaceExport(
    {
      savedIds: ["snd-01"],
      collections: [
        {
          id: "col-1",
          name: "Sound picks",
          description: "Saved audio",
          assetIds: ["snd-01"],
          createdAt: 123,
        },
      ],
      preferences: {
        displayName: "Creator",
        role: "Editor",
        compactCards: true,
        reduceMotion: false,
      },
    },
    "2026-12-28T00:00:00.000Z",
  );

  assert.equal(exported.format, "bvault-workspace");
  assert.equal(exported.version, 1);
  assert.equal(exported.exportedAt, "2026-12-28T00:00:00.000Z");
  assert.deepEqual(exported.workspace.savedIds, ["snd-01"]);
  assert.deepEqual(exported.workspace.collections[0].assetIds, ["snd-01"]);
  assert.deepEqual(exported.workspace.preferences, {
    displayName: "Creator",
    role: "Editor",
    compactCards: true,
    reduceMotion: false,
  });
  assert.equal("email" in exported, false);
  assert.equal("accessToken" in exported, false);
});

test("workspace export creates independent snapshots", () => {
  const input = {
    savedIds: ["snd-01"],
    collections: [],
    preferences: {
      displayName: "Creator",
      role: "Editor",
      compactCards: false,
      reduceMotion: false,
    },
  };
  const exported = createWorkspaceExport(input);
  input.savedIds.push("lut-01");
  assert.deepEqual(exported.workspace.savedIds, ["snd-01"]);
});
