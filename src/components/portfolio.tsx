"use client";
import {useState} from "react";
import Image from "next/image";
import type {Project} from "@/lib/projects";
export function Portfolio({items,selected=false}:{items:Project[],selected?:boolean}){
 const [category,setCategory]=useState("All");
 const visible=items.filter(p=>selected?p.featured:category==="All"||(category==="Featured"?p.featured:p.category===category));
 return <section className="container-page py-14">
 <h2 className="font-display text-3xl font-semibold tracking-tight">{selected?"Selected projects":"Explore the projects"}</h2>
 {!selected&&<div className="my-6 flex flex-wrap gap-2">{Array.from(new Set(["All","Featured",...items.map(p=>p.category)])).map(c=><button key={c} onClick={()=>setCategory(c)} aria-pressed={category===c} className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm aria-pressed:bg-accent aria-pressed:text-accent-fg">{c}</button>)}</div>}
 <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map(p=><a key={p.url} className="group overflow-hidden rounded-xl border border-border bg-surface transition hover:border-accent" href={p.url} {...(p.url.startsWith("https:")?{target:"_blank",rel:"noopener noreferrer"}:{})}>
 {p.image?<Image unoptimized src={p.image} width={960} height={600} alt="" className="aspect-[8/5] w-full object-cover object-top"/>:<div className="theme-obsidian grid aspect-[8/5] place-items-center break-all p-6 font-display text-xl text-fg">{new URL(p.url).hostname}</div>}
 <div className="p-6"><p className="font-mono text-xs text-accent">{p.category} / {p.industry}{p.featured?" / Featured":""}</p>
 <h3 className="mt-3 font-display text-xl font-semibold">{p.name} ↗</h3><p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.description}</p></div></a>)}</div>
 </section>
}
