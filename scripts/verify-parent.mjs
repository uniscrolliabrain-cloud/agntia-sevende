import { mkdtempSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, basename } from "node:path";
import { root, run, sha256, readJson, requireToolchain } from "./common.mjs";
requireToolchain();
const dir=join(root,"artifacts","parent-install"), release=readJson(join(dir,"release.json"));
if(release.packageName!=="@agntia/sevende"||release.artifact!==basename(release.artifact)||sha256(join(dir,release.artifact))!==release.sha256)throw Error("ARTIFACT_INTEGRITY");
const temp=mkdtempSync(join(tmpdir(),"agntia-sevende-consumer-"));
try {
 copyFileSync(join(dir,release.artifact),join(temp,"sevende.tgz"));
 writeFileSync(join(temp,"package.json"),JSON.stringify({name:"sevende-consumer",private:true,type:"module",dependencies:{"@agntia/sevende":"file:./sevende.tgz"}}));
 run("pnpm",["install","--ignore-scripts"],temp);
 writeFileSync(join(temp,"smoke.mjs"),'import assert from "node:assert/strict"; import { distribution, inspectHost } from "@agntia/sevende"; assert.equal(distribution.version,'+JSON.stringify(release.version)+'); assert.equal(inspectHost({repository:"uniscrolliabrain-cloud/agente",nodeVersion:process.versions.node,packageManager:"pnpm@11.19.0"}).compatible,true);');
 run(process.execPath,["smoke.mjs"],temp);
 writeFileSync(join(temp,"smoke.ts"),'import { distribution, inspectHost, type HostBuildMetadata } from "@agntia/sevende"; const h: HostBuildMetadata={repository:"uniscrolliabrain-cloud/agente",nodeVersion:"22.6.0",packageManager:"pnpm@11.19.0"}; console.log(distribution,inspectHost(h));');
 run("node",[join(root,"node_modules/typescript/bin/tsc"),"--noEmit","--strict","--skipLibCheck","false","--module","NodeNext","--moduleResolution","NodeNext","--target","ES2022","smoke.ts"],temp);
 console.log("CONSUMER_IMPORT_AND_TYPECHECK_PASS");
} finally {rmSync(temp,{recursive:true,force:true});}
