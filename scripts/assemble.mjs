import { mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// Next prefers app/ over src/app/. Assemble independent root layouts before compilation.
function write(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  if (!existsSync(path) || !readFileSync(path).equals(Buffer.from(data))) writeFileSync(path, data);
}
function copy(from, to, transform = s => s, exclude = /^$/) {
  for (const entry of readdirSync(from, {withFileTypes:true})) {
    const name = entry.name, path = from + "/" + name, out = to + "/" + name;
    if (exclude.test(path)) continue;
    if (entry.isDirectory()) copy(path,out,transform,exclude);
    else {
      const data = readFileSync(path);
      write(out, /\.(tsx?|css|html|js)$/.test(name) ? transform(data.toString().replaceAll("\r\n","\n"),path) : data);
    }
  }
}
const back = '<a href="/demonstrations" style="position:fixed;bottom:12px;left:12px;z-index:99999;background:#101828;color:white;padding:9px 14px;border-radius:22px;font:600 13px/1.5 system-ui;text-decoration:none">← Projects</a>';
const reactBack = back.replace(/style="[^"]+"/,'style={{position:"fixed",bottom:12,left:12,zIndex:99999,background:"#101828",color:"white",padding:"9px 14px",borderRadius:22,font:"600 13px/1.5 system-ui",textDecoration:"none"}}');
if (existsSync("app") && !existsSync("app/.assembled")) throw Error("Unmanaged app directory");
write("app/.assembled","");
copy("src/app","app/(company)",s=>s.replace('@import "tailwindcss";','@import "tailwindcss" source("../../src");'),/\/(robots\.ts|sitemap\.ts)$/);
for (const name of ["robots.ts","sitemap.ts"]) write("app/"+name,readFileSync("src/app/"+name));

const cinema="preserved/cinematic";
function film(s,p) {
  s=s.replaceAll('"@/','"@film/').replace('</body>',reactBack+'</body>');
  if (p.endsWith("/contact-form.tsx")) {
    return s.replace(/import \{ sendEnquiry \}.*\n/,"")
      .replace(/const result = await sendEnquiry\(data\);[\s\S]*?setFeedback\(result.message\);/,
      'sessionStorage.setItem("rayne-brief",JSON.stringify({name:enquiry.name,email:enquiry.email,organization:enquiry.company,problem:formatEnquiry(enquiry)})); location.assign("/contact?service=website-development");')
      .replace("Send website enquiry","Review and continue").replace("Sending…","Opening…");
  }
  if(p.endsWith("/contact/page.tsx")&&p.includes("(flagship)"))s=s.replace("Boolean(enquiryDeliveryConfig())","true").replace("businessContactLinks, enquiryDeliveryConfig","businessContactLinks")
   .replace("Send your details to RayneOps by email, or prepare a copy of your brief to keep.","Review your brief in the main enquiry form before sending, or copy it here.");
  s=s.replaceAll("process.env.SITE_URL","process.env.NEXT_PUBLIC_SITE_URL");
  if (p.includes("/demos/")) return s.replaceAll('href="/work"', 'href="/premium/work"');
  if (p.endsWith("demo-disclosure.tsx")) return s.replace(/href=\{[^}]+\}[^}]*\}/,'href="/contact?service=website-development"');
  return s.replace(/(["'\x60])\/(?=(about|founder|services|work|contact|#|["'\x60]))/g,(m,q,part,offset,str)=>{
    const rest=str.slice(offset+2);
    if (/^work\/(real-estate|architecture|hospitality)/.test(rest)) return m;
    if (/^contact/.test(rest)) return q+"/premium/";
    return q+"/premium"+(/^["'\x60]/.test(rest)?"":"/");
  })
    .replaceAll('../../demos/','../../../integrated/film/demos/')
    .replaceAll('@import "tailwindcss";','@import "tailwindcss" source("../../../integrated/film");');
}
for(const name of ["components","lib","demos"]) copy(cinema+"/"+name,"integrated/film/"+name,film);
copy(cinema+"/public","public",s=>s);
for(const group of readdirSync(cinema+"/app")){
 if(!group.startsWith("(")) continue;
 const flagship=group==="(flagship)";
 copy(cinema+"/app/"+group,"app/"+group+(flagship?"/premium":""),(s,p)=>flagship?film(s,p):s.replace(/(\.\.\/)+demos\//g,"@film/demos/"),/\/actions\.ts$/);
}
const uae="preserved/research/src";
function research(s,p) {
 s=s.replaceAll('"@/','"@uae/').replace(/(["'\x60])\/(?=(about|beta|research|guide|privacy|api|opengraph-image|#|["'\x60]))/g,(_,q)=>q+"/uae/")
 .replaceAll('/uae/"','/uae"').replaceAll('/uae/\x60','/uae\x60')
 .replace('</body>',reactBack+'</body>')
 .replace('@import "tailwindcss";','@import "tailwindcss" source("../../integrated/uae");');
 if(p.endsWith("/MultiStepForm.tsx"))s=s.replace('onSubmit={onSubmit} noValidate>', 'onSubmit={onSubmit} noValidate><p role="status">Preview only. Submissions are closed. Please use sample details.</p>').replace('setStatus("submitting");','if(endpoint.startsWith("/uae/")){setServerError("Submissions are currently closed.");setStatus("error");return;} setStatus("submitting");');
 if(p.endsWith("/site.ts")) s=s.replace(/export const SITE_URL = .+;/,'import {absoluteUrl} from "@/lib/config/site"; export const SITE_URL = absoluteUrl("/uae");');
 
 return s;
}
for(const name of ["components","lib"]) copy(uae+"/"+name,"integrated/uae/src/"+name,research,/\/(admin|supabase|submissions.ts|rate-limit.ts|guide-prompt.ts)$/);
copy("preserved/research/public/images","integrated/uae/public/images");
copy(uae+"/app","app/uae",research,/\/(admin|api|robots.ts|sitemap.ts)$/);
write("app/uae/api/[...path]/route.ts",'export function GET(){return Response.json({configured:false})}\nexport function POST(){return Response.json({error:"Research submissions are currently closed.",message:"Research submissions are currently closed."},{status:503})}\n');
const standard="preserved/standard/freelance-websites";
copy(standard,"public/studio",(s,p)=>{
 if(p.endsWith("/js/config.js")&&!p.includes("/demos/")) return s.replace(/email: "[^"]*"/,'email: "rayneops.hq@gmail.com"').replace(/whatsapp: "[^"]*"/,'whatsapp: ""');
 if(p===standard+"/js/main.js")return s.split("    var endpoint = clean(config.formEndpoint);")[0]+
    '    try {sessionStorage.setItem("rayne-brief", JSON.stringify({name:data.name,email:data.email,problem:body})); location.assign("/contact?service=website-development")} catch {setStatus("Please allow session storage or contact RayneOps directly.","error")}\n  });\n})();\n';
 if(!p.endsWith(".html")) return s;
 if(!p.includes("/demos/"))s=s.replaceAll("<strong>Usman</strong>","<strong>RayneOps</strong>").replaceAll("Usman — Web Design","RayneOps — Web Design").replaceAll("Submit Inquiry","Review project brief");
 const url=(process.env.NEXT_PUBLIC_SITE_URL||"https://solutions.rayneops.dev")+"/studio/";
 return s.replaceAll("https://your-domain.example/",url).replace('</body>',back+'</body>')
 .replaceAll('href="#contact"',p.includes("/demos/")?'href="#contact"':'href="/contact?service=website-development"');
},/\/(docs|README.md|robots.txt|sitemap.xml|\.nojekyll)$/);

write("app/global-not-found.tsx",`import Layout from "./(company)/layout";
import Missing from "./(company)/not-found";
export {metadata} from "./(company)/not-found";
export default function GlobalMissing(){return <Layout><Missing/></Layout>}
`);
