import { demoPath } from "../demo-paths";
import { Action, Eyebrow } from "../components/ui";

export default function NotFound() {
  return <section className="section wrap not-found"><Eyebrow>Page not found</Eyebrow><h1>This address is unavailable.</h1><Action href={demoPath("/collection")}>Back to the collection</Action></section>;
}
