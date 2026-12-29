/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Health Reference Library Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/health-reference`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/health-reference',
  version: '0.1.0-alpha.1',
  moduleId: 'healthReference',
  kind: 'panel',
  title: 'Health Reference Library Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@app/PlatformBridgeContext",
  "@app/ports/storageProtection",
  "@app/ports/vetDocsFolder",
  "@domain/imageOptimizationSpec",
  "@domain/inputSanitization",
  "@domain/models",
  "@utils/useAccessibleDialog",
  "@utils/useAsyncSubmitLock",
  "@utils/webFileActions",
  "DialogShell",
  "ModuleBadgeInspectorHost",
  "settings-sync/settingsClasses"
]),
  sourceFileCount: 15,
  sourceFiles: Object.freeze([
  "src/components/HealthReferencePanel.tsx",
  "src/components/HealthReferencePanelPluginProps.ts",
  "src/components/healthReference/HealthReferenceBackupReminder.tsx",
  "src/components/healthReference/HealthReferencePdfFolder.tsx",
  "src/components/healthReference/shared.ts",
  "src/components/healthReference/useHealthReferencePanel.ts",
  "src/components/healthReference/useHealthReferencePanelActions.ts",
  "src/components/healthReference/useHealthReferencePanelState.ts",
  "src/components/settings-sync/HealthReferenceCards.tsx",
  "src/domain/healthReference.ts",
  "src/domain/healthReferenceConcerns/shared.ts",
  "src/domain/healthReferenceConcerns/vetDocsFolder.ts",
  "src/domain/healthReferenceConcerns/vetDocsReminder.ts",
  "src/domain/healthReferenceConcerns/wikiReferences.ts",
  "src/domain/healthReferenceConcerns/wikiSources.ts"
]),
});
