import { cp, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
const root=process.cwd();
const out=join(root,"dist");
await mkdir(out,{recursive:true});
for(const item of await readdir(root)){
 if(item.endsWith(".html")||["tokens.css","base.css","robots.txt","sitemap.xml"].includes(item)) await cp(join(root,item),join(out,item));
}
for(const dir of ["css","js","assets"])await cp(join(root,dir),join(out,dir),{recursive:true,filter:source=>!source.endsWith(".json")&&!source.endsWith(".md")});
console.log("Static site exported to dist.");

