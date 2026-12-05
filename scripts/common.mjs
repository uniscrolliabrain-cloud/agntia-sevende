import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
export const root=realpathSync(fileURLToPath(new URL("../",import.meta.url)));
export const readJson=p=>JSON.parse(readFileSync(p,"utf8"));
export const sha256=p=>createHash("sha256").update(readFileSync(p)).digest("hex");
export function run(cmd,args,cwd=root){return execFileSync(cmd,args,{cwd,encoding:"utf8",stdio:["ignore","pipe","inherit"],maxBuffer:32*1024*1024}).trim();}
export function requireToolchain(){if(run("pnpm",["--version"])!=="11.19.0")throw Error("PNPM_VERSION_MISMATCH");const [major,minor]=process.versions.node.split(".").map(Number);if(major<22||(major===22&&minor<6))throw Error("NODE_VERSION_MISMATCH");}
