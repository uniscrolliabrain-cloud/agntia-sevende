import { distribution, type DistributionManifest } from "./manifest.js";
export interface HostBuildMetadata { readonly repository: string; readonly nodeVersion: string; readonly packageManager: string }
export type Compatibility = { readonly compatible: true; readonly distribution: DistributionManifest } | { readonly compatible: false; readonly reasons: readonly string[] };
/** Pure technical check. No registration, permissions, I/O, execution or propagation. */
export function inspectHost(host: HostBuildMetadata): Compatibility {
 const reasons: string[] = [];
 if (host.repository !== distribution.host.repository) reasons.push("HOST_REPOSITORY_MISMATCH");
 const version = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(host.nodeVersion);
 if (!version || Number(version[1]) < 22 || (Number(version[1]) === 22 && Number(version[2]) < 6)) reasons.push("NODE_INCOMPATIBLE");
 if (host.packageManager !== distribution.host.packageManager) reasons.push("PACKAGE_MANAGER_MISMATCH");
 return reasons.length ? {compatible:false,reasons} : {compatible:true,distribution};
}
