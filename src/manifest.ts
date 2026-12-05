export interface DistributionManifest {
 readonly schemaVersion: 1;
 readonly repository: "uniscrolliabrain-cloud/agntia-sevende";
 readonly packageName: "@agntia/sevende";
 readonly version: string;
 readonly host: { readonly repository: "uniscrolliabrain-cloud/agente"; readonly node: ">=22.6.0"; readonly packageManager: "pnpm@11.19.0" };
 readonly entrypoints: readonly ["."];
 readonly scope: "technical-installation-only";
}
export const distribution: DistributionManifest = Object.freeze({
 schemaVersion: 1, repository: "uniscrolliabrain-cloud/agntia-sevende", packageName: "@agntia/sevende", version: "0.1.0",
 host: Object.freeze({repository:"uniscrolliabrain-cloud/agente",node:">=22.6.0",packageManager:"pnpm@11.19.0"}),
 entrypoints: Object.freeze(["."] as const), scope:"technical-installation-only"
});
