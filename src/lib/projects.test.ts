import {expect,it} from "vitest";
import {external,projects} from "./projects";
it("accepts HTTPS only and derives a domain title",()=>{
 expect(external(["http://unsafe.test","javascript:alert(1)","https://u:p@example.com","https://www.example.com/page"])).toMatchObject([{name:"example.com"}]);
 expect(external([{url:"https://example.com",name:"Example",featured:true,image:"https://other.test"}])).toMatchObject([{name:"Example",featured:true,image:""}]);
 expect(new Set(projects.map(p=>p.url)).size).toBe(12)
})
