import Link from "next/link";
import {SOLUTIONS} from "@/lib/data/products";
import {projects,https} from "@/lib/projects";
import {ButtonLink} from "@/components/ui/button";
export function Offering(){
 return <section className="container-page py-14"><h2 className="font-display text-3xl font-semibold">AI applications in development</h2>
 <div className="mt-7 grid gap-5 md:grid-cols-3">{SOLUTIONS.map(s=><Link className="rounded-xl border border-border p-6 hover:border-accent" key={s.slug} href={"/solutions/"+s.slug}><h3 className="font-display text-xl font-semibold">{s.name} →</h3><p className="mt-3 text-fg-muted">{s.short}</p></Link>)}</div>
 <div className="mt-8 flex flex-wrap items-center justify-between gap-5"><ButtonLink href="/website-development">Website design and development</ButtonLink><Link className="text-accent" href="/demonstrations">Explore all projects →</Link></div></section>
}
export function Product({slug}:{slug:string}){
 const s=SOLUTIONS.find(x=>x.slug===slug)!;
 const live=https(process.env["SOLUTION_"+slug.replaceAll("-","_").toUpperCase()]);
 const systems:Record<string,string>={"hotel-receptionist":"Property management, reservation and guest messaging systems.","business-operations-assistant":"Document libraries, staff directories and task management tools.","real-estate-sales-agent":"Property listings, calendars and customer relationship management systems."};
 const rows:[string,string[]][]=[["Business challenges",s.problems],["Proposed capabilities",s.covers],["Example workflow",s.workflow.steps.map(x=>x.label+" — "+x.detail)],["Potential integrations",[systems[slug],"Connections depend on your existing tools, access policies and vendor APIs."]],["Human oversight",s.oversight],["Tailored to your business",s.adapt]];
 return <article className="container-page py-16"><p className="font-mono text-sm text-accent">In development / Demonstrations by enquiry</p><h1 className="mt-5 font-display text-4xl font-semibold sm:text-6xl">{s.name}</h1><p className="my-6 max-w-2xl text-lg">{s.short}</p><p className="mb-6 max-w-2xl text-fg-muted">{s.forWhom}</p>
 <ButtonLink href={"/contact?service="+s.slug}>Request a demo</ButtonLink>{live&&<a className="ml-5 text-accent" href={live} target="_blank" rel="noopener noreferrer">Open application ↗</a>}
 <div className="my-12 grid gap-8 md:grid-cols-2">{rows.map(([title,list])=><section key={title} className="border-t border-border py-6"><h2 className="font-display text-2xl font-semibold">{title}</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-fg-muted">{list.map(t=><li key={t}>{t}</li>)}</ol></section>)}</div>
 <p className="mb-5">These capabilities describe the proposed system. We will confirm what is available for a walkthrough when you enquire.</p><ButtonLink href={"/contact?service="+slug}>Discuss your requirements</ButtonLink></article>
}
export function Website(){
 const services=["Real estate websites","Architecture portfolios","Hospitality websites","Cinematic and premium websites","Personal portfolios","Startup landing pages","Standard business websites","Agency websites","Event websites","Product showcases","Web design and development","Custom web applications"];
 return <article className="container-page py-16"><p className="font-mono text-accent">Design / Development</p><h1 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">Websites built around your customers</h1><p className="my-7 max-w-2xl text-lg">From a focused landing page to a custom research platform, we plan the content, design for every screen and build the forms and integrations behind each visitor journey. Share your brief for a scoped proposal.</p><ButtonLink href="/contact?service=website-development">Request a website</ButtonLink>
 <div className="my-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p,i)=><section key={p.url} className="border-t border-border py-5"><h2 className="font-display text-xl font-semibold">{services[i]}</h2><p className="my-4 text-fg-muted">{p.description}</p><a className="text-accent" href={p.url}>Explore {p.name} ↗</a></section>)}</div><ButtonLink href="/contact?service=website-development">Submit a project brief</ButtonLink></article>
}
