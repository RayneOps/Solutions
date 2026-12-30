import { chromium } from "@playwright/test";
import {spawn} from "node:child_process";
import {mkdirSync} from "node:fs";
import sharp from "sharp";
const origin="http://127.0.0.1:3647";
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3647"],{stdio:"inherit",env:{...process.env,BREVO_API_KEY:"",UPSTASH_REDIS_REST_URL:"",UPSTASH_REDIS_REST_TOKEN:"",PROJECTS_FILE:"scripts/sample-projects.json"}});
const errors=new Set();
let browser;
try{
for(let i=0;i<90;i++){if(await fetch(origin).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,500))}
browser=await chromium.launch();
mkdirSync("public/previews",{recursive:true});
const ids=["elan","nova","azure","premium","tolu","tide","ivory","marrow","lattice","oyela","web","uae"];
for(const width of [1440,390,820]){
const page=await browser.newPage({viewport:{width,height:width===1440?900:850}});
page.setDefaultTimeout(45000);
page.on("pageerror",e=>errors.add(page.url()+" "+e.message.slice(0,100)));
page.on("response",r=>{if(r.status()>=400&&!r.url().includes("/previews/")&&!r.url().includes("/uae/api/"))errors.add(r.status()+" "+r.url().split("?")[0])});
await page.goto(origin+"/demonstrations");
await page.waitForTimeout(600);
const links=page.locator("section").filter({hasText:"Explore the projects"}).locator("a");
const paths=await links.evaluateAll(arr=>arr.map(a=>a.getAttribute("href")));
console.log(width,paths);
if(paths.length!==13||paths.at(-1)!=="https://example.org/")errors.add("registry");
await page.getByRole("button",{name:"Cinematic",exact:true}).click();
await page.waitForTimeout(300);
if(await links.count()!==4)errors.add("filter");
const extra=["/uae/about","/uae/research","/uae/beta","/uae/guide","/uae/privacy","/","/solutions","/website-development","/solutions/hotel-receptionist","/solutions/real-estate-sales-agent","/solutions/business-operations-assistant","/about","/how-we-work","/contact"];
const routes=[...paths.slice(0,12),...extra];
const discovered=new Set();
for(const [i,path] of routes.entries()){
 if(process.argv.includes("--research")&&!path.startsWith("/uae"))continue;
 try{
 const res=await page.goto(origin+path,{waitUntil:"domcontentloaded",timeout:90000});
 if(!res.ok())errors.add(path+" "+res.status());
 await page.waitForTimeout(350);
 if(i===0||i===5||i===11){
 console.log("return",page.url(),await page.evaluate(()=>Array.from(document.links).slice(-3).map(a=>[a.href,a.innerText.slice(0,24)])));
 await page.locator('a[href$="/demonstrations"]').last().click({timeout:20000});
 await page.waitForURL(origin+"/demonstrations");
 await page.goto(origin+path,{waitUntil:"domcontentloaded"});
 }
 if(i<17&&!await page.evaluate(()=>Array.from(document.links).some(a=>a.pathname==="/demonstrations")))errors.add("return "+path);
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+4))errors.add("overflow "+width+" "+path);
 if(width===1440){
 for(const link of await page.locator("a[href]").evaluateAll(els=>els.map(a=>a.href)))if(link.startsWith(origin+"/"))discovered.add(new URL(link).pathname);
 if(i<12&&process.argv.includes("--capture")&&(!process.argv.includes("--web")||i<4||i===10||i===11)){
 await page.evaluate(async()=>{
 await document.fonts.ready;
 const above=Array.from(document.images).filter(img=>img.getBoundingClientRect().top<innerHeight);
 await Promise.all(above.map(img=>img.decode()));
 });
 await page.waitForTimeout(1800);
 await sharp(await page.screenshot({timeout:15000})).resize(960).webp({quality:83}).toFile("public/previews/"+ids[i]+".webp");
 }
 }
 }catch(e){errors.add(path+e.message.slice(0,140))}
}
if(width===1440){
 console.log("internal links",discovered.size);
 for(const path of discovered)if(!routes.includes(path)){const res=await page.request.get(origin+path,{timeout:30000});if(!res.ok())errors.add("link "+path+" "+res.status())}
}
for(const option of ["website-development","hotel-receptionist","real-estate-sales-agent","business-operations-assistant"]){
 await page.goto(origin+"/contact?service="+option);
 if(await page.locator('select[name="service"]').inputValue()!==option)errors.add("service "+option)
}
await page.close();
console.log(width,Array.from(errors));
}
if(errors.size)process.exitCode=1;
}finally{await browser?.close();server.kill()}
