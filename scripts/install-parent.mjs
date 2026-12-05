// Explicit local installation only. Default is read-only plan. No GitHub writes, no runtime registration.
import { realpathSync, existsSync, copyFileSync, mkdirSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join, basename, resolve } from "node:path";
import { root, run, readJson, sha256, requireToolchain } from "./common.mjs";
const args=process.argv.slice(2);
if(args.length<1||args.length>2||(args.length===2&&args[1]!=="--apply"))throw Error("USAGE: pnpm install:parent <clean-agente-checkout> [--apply]");
requireToolchain();
const parent=realpathSync(resolve(args[0]));
if(parent===root||run("git",["rev-parse","--show-toplevel"],parent)!==parent)throw Error("HOST_CHECKOUT_REQUIRED");
const pkgPath=join(parent,"package.json"),lock=join(parent,"pnpm-lock.yaml"),pkg=readJson(pkgPath);
if(pkg.name!=="agente"||pkg.packageManager!=="pnpm@11.19.0"||!existsSync(lock))throw Error("HOST_PACKAGE_MISMATCH");
if(run("git",["status","--porcelain"],parent))throw Error("HOST_MUST_BE_CLEAN");
const dir=join(root,"artifacts","parent-install"), release=readJson(join(dir,"release.json"));
if(release.packageName!=="@agntia/sevende"||release.artifact!==basename(release.artifact)||!/^agntia-sevende-[0-9]+\.[0-9]+\.[0-9]+(?:-[a-zA-Z0-9.-]+)?\.tgz$/.test(release.artifact))throw Error("INVALID_RELEASE");
const source=join(dir,release.artifact);if(sha256(source)!==release.sha256)throw Error("ARTIFACT_INTEGRITY");
const relative="vendor/"+release.artifact, dest=join(parent,relative), dependency="file:"+relative;
const existing=pkg.dependencies?.["@agntia/sevende"];
if(existing&&existing!==dependency)throw Error("EXISTING_VERSION_REQUIRES_REVIEW");
if(existsSync(dest)&&sha256(dest)!==release.sha256)throw Error("VENDOR_COLLISION");
console.log(JSON.stringify({parent,head:run("git",["rev-parse","HEAD"],parent),dependency,sha256:release.sha256,mode:args[1]==="--apply"?"apply":"plan"},null,2));
if(args[1]!=="--apply")process.exit(0);
const beforePkg=readFileSync(pkgPath),beforeLock=readFileSync(lock),hadArtifact=existsSync(dest);
try {
 mkdirSync(join(parent,"vendor"),{recursive:true});if(!hadArtifact)copyFileSync(source,dest);
 if(existing!==dependency) {pkg.dependencies={...pkg.dependencies,"@agntia/sevende":dependency};writeFileSync(pkgPath,JSON.stringify(pkg,null,2)+"\n");}
 run("pnpm",["install","--ignore-scripts","--no-frozen-lockfile"],parent);
 run("node",["--input-type=module","-e",'import {distribution} from "@agntia/sevende"; if(distribution.version!=='+JSON.stringify(release.version)+') throw Error("VERSION_MISMATCH")'],parent);
 console.log("DEPENDENCY_IMPORT_PASS; parent regression gates still required; no propagation.");
} catch(error) {
 writeFileSync(pkgPath,beforePkg);writeFileSync(lock,beforeLock);if(!hadArtifact&&existsSync(dest))unlinkSync(dest);
 try{run("pnpm",["install","--ignore-scripts","--frozen-lockfile"],parent);}catch{console.error("ROLLBACK_NODE_MODULES_REINSTALL_FAILED");}
 throw error;
}
