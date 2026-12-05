import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { distribution, inspectHost } from "../dist/index.js";
test("distribution matches checked-in manifest and package",()=>{
 const manifest=JSON.parse(readFileSync(new URL("../manifests/distribution.json",import.meta.url),"utf8"));
 const pkg=JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8"));
 assert.deepEqual(distribution,manifest);
 assert.equal(pkg.name,distribution.packageName);assert.equal(pkg.version,distribution.version);
});
test("technical compatibility, not authority",()=>{
 const host={repository:"uniscrolliabrain-cloud/agente",nodeVersion:"22.6.0",packageManager:"pnpm@11.19.0"};
 assert.equal(inspectHost(host).compatible,true);
 for(const patch of [{nodeVersion:"22.5.9"},{nodeVersion:"22.6.0-beta"},{packageManager:"pnpm@10.0.0"},{repository:"other"}]) assert.equal(inspectHost({...host,...patch}).compatible,false);
 assert.equal("capabilities" in distribution,false);
});
