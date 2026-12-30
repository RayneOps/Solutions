import {readFile} from "node:fs/promises";
import {external,projects} from "./projects";
export async function directory(){
 try{
 const items=external(JSON.parse(await readFile(process.env.PROJECTS_FILE||"projects.json","utf8")));
 return [...new Map([...projects,...items].map(p=>[p.url,p])).values()];
 }catch{console.warn("Portfolio configuration unavailable. Showing local projects.");return projects}
}
