import type { Metadata } from "next";
import Link from "next/link";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import { Scene } from "@/components/Scene";
import { TrackedLink } from "@/components/TrackedLink";
import { Words } from "@/components/Words";
import { IMAGES } from "@/lib/images";
import { pageOpenGraph } from "@/lib/site";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: "RayneOps | UAE Real Estate Research Initiative" },
  description:
    "An independent research initiative exploring how intelligent technology can transform UAE real estate businesses. Help shape what comes next.",
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph("/"),
};

const shifts = [
  ["Every channel at once", "Calls, messages, portals, websites and social feeds can all carry the same opportunity."],
  ["A client base without borders", "Buyers, tenants and investors bring different languages, time zones and expectations."],
  ["Attention is the constraint", "Time spent re-typing, chasing and scheduling is time not spent advising."],
];

const questions = [
  ["Scattered enquiries", "Do conversations spread across too many channels to track cleanly?"],
  ["Response speed", "What happens to enquiries that arrive late at night or in another language?"],
  ["Telling intent apart", "How do teams separate serious buyers and tenants from casual browsing?"],
  ["Follow-up that slips", "Where do promising conversations quietly go cold, and why?"],
  ["Administrative weight", "How much selling time goes to listings, paperwork and reporting?"],
  ["Disconnected tools", "Do CRMs, portals, spreadsheets and chat work together, or merely side by side?"],
];

const steps = [
  ["Share", "About five minutes", "Complete the research questionnaire. It asks how your agency handles enquiries, leads and admin today."],
  ["Talk", "Optional", "Leave an email if you are happy to be contacted with questions or a summary of what we learn."],
  ["Partner", "By application", "Agencies who want to go further can apply to the founding beta. Participation is subject to selection."],
];

export default function Home() {
  return (
    <>
      {/* Scene 1 · Opening */}
      <Scene as="section" mode="cover" className="s-open" id="home">
        <div className="s-open-media">
          <ParallaxImage src={IMAGES.duskSkyline} alt="Dubai skyline and Sheikh Zayed Road at dusk" priority speed={0.04} position="60% 40%" />
        </div>
        <div className="s-open-shade" />
        <div className="s-open-content">
          <p className="eyebrow intro-1"><span className="eyebrow-line" />An independent research initiative · UAE</p>
          <h1>
            <span className="line"><span>Real estate.</span></span>
            <span className="line accent"><span>Reimagined.</span></span>
          </h1>
          <div className="s-open-foot">
            <p>We are exploring how intelligent technology can transform the way real estate businesses work, serve and grow.</p>
            <div className="s-open-actions">
              <TrackedLink href="/research" className="button-primary" cta="research" location="hero">
                Be part of the research <span aria-hidden>↗</span>
              </TrackedLink>
              <a href="#initiative" className="button-text">Understand the initiative <span aria-hidden>↓</span></a>
            </div>
          </div>
        </div>
        <div className="s-open-rail">
          <span>25.20° N · 55.27° E</span>
          <span className="hide-sm">Dubai · United Arab Emirates</span>
          <a href="#vision">Scroll <span aria-hidden>↓</span></a>
        </div>
      </Scene>

      <div className="film">
        {/* Scene 2 · The opportunity */}
        <section className="s-shift" id="vision">
          <p className="chapter"><span>01</span> The opportunity</p>
          <Scene as="h2" mode="enter" className="s-shift-statement">
            <Words
              text="The future of real estate is not only about properties. It is about every conversation around them."
              accent={["every", "conversation"]}
            />
          </Scene>

          <div className="s-shift-compose">
            <Reveal className="wipe s-shift-tall">
              <figure>
                <ParallaxImage src={IMAGES.burj} alt="Burj Khalifa framed by palm fronds" speed={0.07} sizes="(max-width: 960px) 80vw, 40vw" />
              </figure>
            </Reveal>
            <Scene className="s-shift-inset">
              <figure>
                <ParallaxImage src={IMAGES.nightRoad} alt="Sheikh Zayed Road lit at night" speed={0.12} sizes="(max-width: 960px) 45vw, 20vw" />
              </figure>
            </Scene>
            <ol className="s-shift-list">
              {shifts.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 90}>
                  <span className="num">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Scene 3 · The research */}
        <section className="s-research" id="initiative">
          <div className="s-research-media">
            <div className="s-research-frame">
              <ParallaxImage src={IMAGES.museum} alt="The Museum of the Future beside Sheikh Zayed Road" speed={0} position="30% center" sizes="(max-width: 960px) 100vw, 46vw" />
              <p className="caption">Dubai · Sheikh Zayed Road</p>
            </div>
          </div>
          <div className="s-research-copy">
            <Reveal as="header">
              <p className="chapter light"><span>02</span> The research</p>
              <h2 className="display">Before we build the future, we <em>must understand</em> the present.</h2>
            </Reveal>

            <Reveal className="s-block">
              <h3>Why it exists</h3>
              <p>
                Software is often designed a long way from the desk where it is used. This initiative starts the other way
                round: by listening to the people who run agencies, and only then deciding what is worth building.
              </p>
            </Reveal>

            <div className="s-block">
              <h3>What we are investigating</h3>
              <ol className="questions">
                {questions.map(([t, q], i) => (
                  <Reveal as="li" key={t} delay={i * 40}>
                    <span>0{i + 1}</span>
                    <div>
                      <strong>{t}</strong>
                      <p>{q}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <p className="fine">These are questions we want to test, not findings we are claiming.</p>
            </div>

            <Reveal className="s-block">
              <h3>Why UAE agencies</h3>
              <p>
                The work here is international, multilingual and fast. Those of us outside it cannot guess at its details.
                The perspective of people inside UAE agencies is the part no amount of desk research can replace.
              </p>
            </Reveal>

            <Reveal className="s-block">
              <h3>What taking part involves</h3>
              <p>
                A short questionnaire in six steps. Only basic agency details are required, contact details are optional,
                and nothing is sold to you.
              </p>
              <TrackedLink href="/research" className="button-primary" cta="research" location="research-scene">
                Contribute to the research <span aria-hidden>↗</span>
              </TrackedLink>
            </Reveal>
          </div>
        </section>

        {/* Scene 4 · The platform vision */}
        <section className="s-platform" id="platform">
          <header className="s-platform-head">
            <p className="chapter"><span>03</span> The platform vision</p>
            <Reveal as="h2" className="display">Less repetition. <em>More possibility.</em></Reveal>
            <Reveal as="p" className="lede">
              One connected platform is the long-term ambition. Three capability areas are being researched. None of them
              is built or available today.
            </Reveal>
          </header>

          <div className="chapters">
            <Scene as="article" className="cap cap-reception">
              <ParallaxImage src={IMAGES.nightRoad} alt="" speed={0.06} position="center 70%" />
              <div className="cap-shade" />
              <div className="cap-copy">
                <p className="tag">Planned · under research</p>
                <h3>AI <em>Receptionist</em></h3>
                <p>Enquiry handling and communication: how an incoming question might be acknowledged, understood and passed to the right person, at any hour.</p>
              </div>
              <ul className="cap-channels" aria-label="Enquiry channels being studied">
                {["Phone", "WhatsApp", "Portals", "Website", "Social"].map((c) => <li key={c}>{c}</li>)}
              </ul>
              <span className="cap-num" aria-hidden>I</span>
            </Scene>

            <Scene as="article" className="cap cap-sales">
              <div className="cap-figure">
                <ParallaxImage src={IMAGES.glass} alt="Glass towers seen from street level" speed={0.08} sizes="(max-width: 960px) 100vw, 42vw" />
              </div>
              <div className="cap-copy">
                <p className="tag">Planned · under research</p>
                <h3>AI Sales <em>Assistant</em></h3>
                <p>Lead qualification and follow-up: how an agent might see who needs attention next, and keep promising conversations from going quiet.</p>
                <Scene mode="enter" className="journey">
                  <ol aria-label="Lead journey being studied">
                    {["Enquiry", "Qualification", "Follow-up", "Viewing"].map((s) => <li key={s}>{s}</li>)}
                  </ol>
                </Scene>
              </div>
              <span className="cap-num" aria-hidden>II</span>
            </Scene>

            <Scene as="article" className="cap cap-ops">
              <div className="cap-band">
                <ParallaxImage src={IMAGES.coast} alt="Aerial view of the Dubai coastline" speed={0.1} position="center 58%" />
              </div>
              <div className="cap-copy">
                <p className="tag">Planned · under research</p>
                <h3>AI Operations <em>Assistant</em></h3>
                <p>Administrative workflows and property operations: the coordination that happens behind every listing and tenancy.</p>
              </div>
              <dl className="ledger">
                {[["Listings", "Creating and keeping them current"], ["Viewings", "Finding times that work"], ["Documents", "Collecting and tracking them"], ["Reporting", "Seeing where work stands"]].map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <span className="cap-num" aria-hidden>III</span>
            </Scene>
          </div>
        </section>

        {/* Scene 5 · The process */}
        <section className="s-process" id="method">
          <p className="chapter"><span>04</span> How to take part</p>
          <Reveal as="h2" className="display">Three steps. <em>Stop at any one.</em></Reveal>
          <Scene mode="enter" className="steps">
            <ol>
              {steps.map(([t, meta, d], i) => (
                <Reveal as="li" key={t} delay={i * 110}>
                  <span className="step-num" aria-hidden>{i + 1}</span>
                  <h3>{t}</h3>
                  <span className="step-meta">{meta}</span>
                  <p>{d}</p>
                </Reveal>
              ))}
            </ol>
          </Scene>
        </section>

        {/* Scene 6 · Founder */}
        <section className="s-founder" id="founder">
          <p className="chapter light"><span>05</span> The person behind it</p>
          <Reveal as="blockquote">
            &ldquo;The most useful solutions begin with understanding the people who will use them.&rdquo;
          </Reveal>
          <div className="s-founder-grid">
            <Reveal className="wipe s-founder-image">
              <figure>
                <ParallaxImage src={IMAGES.towers} alt="Towers against an overcast sky" speed={0.07} sizes="(max-width: 960px) 100vw, 45vw" />
              </figure>
            </Reveal>
            <Reveal className="s-founder-copy">
              <h2>Usman, founder of RayneOps</h2>
              <p>I am a Mechatronics Engineering student in Nigeria, interested in building practical technology.</p>
              <p>
                I do not run an agency and I am not based in the UAE. That is exactly why this begins with research: I
                would rather learn from the people doing the work than assume I already understand it.
              </p>
              <TrackedLink href="/about" className="line-link" cta="founder-story" location="home-founder">
                Read the founder story <span aria-hidden>↗</span>
              </TrackedLink>
            </Reveal>
          </div>
        </section>

        {/* Scene 7 · Final invitation */}
        <Scene as="section" mode="enter" className="s-invite">
          <ParallaxImage src={IMAGES.duskSkyline} alt="" speed={0.14} position="center 30%" />
          <div className="s-invite-shade" />
          <div className="s-invite-content">
            <p className="eyebrow"><span className="eyebrow-line" />The next chapter starts here</p>
            <h2>Let&rsquo;s shape <em>what comes next.</em></h2>
            <div className="doors">
              <TrackedLink href="/research" className="door" cta="research" location="closing">
                <small>Five minutes</small>
                <strong>Take part in the research</strong>
                <span aria-hidden>↗</span>
              </TrackedLink>
              <TrackedLink href="/beta" className="door" cta="beta" location="closing">
                <small>By application</small>
                <strong>Apply to the founding beta</strong>
                <span aria-hidden>↗</span>
              </TrackedLink>
            </div>
            <p className="s-invite-note">
              Have a question first? <Link href="/guide">Ask the website guide</Link>.
            </p>
          </div>
        </Scene>
      </div>
    </>
  );
}
