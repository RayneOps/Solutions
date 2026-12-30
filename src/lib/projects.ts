export type Project = {name:string;url:string;category:string;industry:string;description:string;image:string;featured:boolean};
export const projects: Project[] = [
 ["elan","ÉLAN Estates","/work/real-estate","Cinematic","Real estate","Explore a collection of Dubai residences and open each property dossier."],
 ["nova","Atelier Nova","/work/architecture","Cinematic","Architecture","A studio portfolio built around architectural photography and project stories."],
 ["azure","Maison Azure","/work/hospitality","Cinematic","Hospitality","Tour the retreat, compare stays and discover dining and experiences."],
 ["premium","RayneOps Premium Web Design","/premium","Cinematic","Web design","Our approach to design for property, hospitality and architecture."],
 ["tolu","Tolu Martins","personal-portfolio","Standard","Personal portfolio","Browse selected work and read individual case studies."],
 ["tide","Tidewell","startup-landing","Standard","Technology","A product landing page for a startup introducing its service."],
 ["ivory","Ivory & Oak","small-business","Standard","Beauty","Explore salon services, opening hours and appointment requests."],
 ["marrow","Marrow & Field","agency-website","Standard","Creative agency","Browse agency capabilities and filter client work by discipline."],
 ["lattice","LATTICE 2027","event-website","Standard","Events","Plan a conference visit around sessions and speakers."],
 ["oyela","Oyela Botanics","product-showcase","Standard","Retail","Explore a skincare catalogue and assemble a product selection."],
 ["web","Web Design & Development","/studio/index.html","Standard","Web design","Explore business website formats, pricing and a project brief."],
 ["uae","UAE Real Estate Research","/uae","Research","Real estate","Read about the initiative and explore the research questionnaire."]
].map(([id,name,path,category,industry,description])=>({name,url:path.startsWith("/")?path:"/studio/demos/"+path+"/index.html",category,industry,description,image:"/previews/"+id+".webp",featured:["elan","tide","azure"].includes(id)}));

export function https(value:unknown){
 if(typeof value!=="string" || !/^https:\/\//i.test(value))return;
 try{const u=new URL(value); if(!u.username&&!u.password&&u.hostname)return u.href}catch{}
}
export function external(input:unknown):Project[]{
 if(!Array.isArray(input))return [];
 return input.flatMap(item=>{
 const data=typeof item==="string"?{url:item}:item;
 const url=https(data?.url);
 if(!url)return [];
 const domain=new URL(url).hostname.replace(/^www\./,"");
 const field=(k:string,f:string)=>typeof data[k]==="string"&&data[k].trim()?data[k].trim():f;
 const image=field("image","");
 return [{name:field("name",domain),url,category:field("category","External"),industry:field("industry","Website"),description:field("description","Visit "+domain),image:/^\/previews\/[\w.-]+\.(png|webp|jpg|avif)$/i.test(image)?image:"",featured:data.featured===true}];
 });
}
