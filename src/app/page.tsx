import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, CircuitBoard, MapPin, Sparkles, Waypoints } from "lucide-react";
import ChapterRail from "@/components/ChapterRail";
import CinematicHero from "@/components/CinematicHero";
import MobileNavigation from "@/components/MobileNavigation";
import Reveal from "@/components/Reveal";
import PortfolioSearch, { SearchTrigger } from "@/components/PortfolioSearch";
import { CountUp, SpotlightCard } from "@/components/StoryMotion";
import { leadership, projects, skills } from "@/lib/content";
import { site } from "@/lib/site";

const NeuralCanvas = dynamic(() => import("@/components/NeuralCanvas"));
const AgentTerminal = dynamic(() => import("@/components/AgentTerminal"));
const WorkflowVisualizer = dynamic(() => import("@/components/WorkflowVisualizer"));
const navLinks = [["#work", "Work"], ["#lab", "Lab"], ["#skills", "Skills"], ["#leadership", "Leadership"]] as const;

function Header() {
  return (
    <header className="topbar">
      <div className="wrap topbar-content">
        <a className="wordmark" href="#top" aria-label="Karishma S M home"><span aria-hidden="true">K<span>.</span></span><span className="wordmark-name">Karishma S M</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions"><SearchTrigger /><a className="nav-contact" href="#contact" aria-label="Connect"><span>Connect</span><ArrowUpRight size={15} aria-hidden="true" /></a><MobileNavigation links={[...navLinks, ["#contact", "Connect"]]} /></div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <CinematicHero
      backdrop={<NeuralCanvas />}
      copy={<>
          <p className="film-slate"><span>01 / PROLOGUE</span><span aria-hidden="true">●</span> ENGINEERING PORTFOLIO</p>
          <p className="eyebrow hero-eyebrow"><span className="signal" /> Associate Software Engineer · AI CoE</p>
          <h1 id="hero-title" aria-label="I’m Karishma. I build reliable AI."><span className="opening-line opening-name" aria-hidden="true">I’m Karishma.</span><br /><span className="opening-line opening-build" aria-hidden="true">I build</span>{" "}<span className="opening-line opening-ai" aria-hidden="true">reliable AI.</span></h1>
          <p className="hero-intro">I build AI applications, agentic workflows, and the backend APIs they depend on. I care just as much about how teams test, review, and ship them.</p>
          <div className="hero-actions">
            <a className="button primary" href="#lab"><Sparkles size={17} aria-hidden="true" /> Try AI Agent <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button secondary" href={site.resume} download><ArrowDownToLine size={17} aria-hidden="true" /> Download Resume</a>
          </div>
          <SearchTrigger hero />
          <div className="hero-meta"><span><MapPin size={14} aria-hidden="true" /> Bengaluru, India</span><span>Finastra · Since June 2025</span><a href={site.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Karishma S M on LinkedIn">Karishma S M <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      </>}
      portrait={<figure className="hero-figure">
          <div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
          <span className="orbit-node" aria-hidden="true"><CircuitBoard size={21} /></span>
          <span className="orbit-node orbit-node-alt" aria-hidden="true"><Braces size={21} /></span>
          <div className="portrait-frame">
            <div className="portrait-inner"><Image src="/profile.jpg" alt="Karishma S M" fill preload sizes="(max-width: 600px) 230px, (max-width: 850px) 280px, 310px" /></div>
          </div>
          <span className="portrait-coordinate" aria-hidden="true">FRAME 01&nbsp; / &nbsp;BLR</span>
          <figcaption><span className="signal" /> AI SYSTEMS ENGINEER</figcaption>
        </figure>}
      outro={<div className="wrap film-outro"><span aria-hidden="true">KS / PORTFOLIO</span><a className="scroll-link" href="#impact"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a><span aria-hidden="true">01 — 06</span></div>}
    />
  );
}

const metrics = [
  ["60%", "Lower LLM token usage"],
  ["40%", "Query latency improvement"],
  ["Full SDLC", "AI-assisted story delivery"],
  ["Top 3", "ESG hackathon finalist"],
];

function Impact() {
  return (
    <section className="wrap impact scene" id="impact" data-scene="02" tabIndex={-1} aria-label="Impact at a glance">
      <div className="scene-divider"><span>02 / IMPACT</span><span>MEASURE WHAT CHANGED</span></div>
      <dl className="metrics glass">{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value.endsWith("%") ? <CountUp value={Number.parseInt(value, 10)} /> : value}</dd></div>)}</dl>
      <p className="impact-note">Token and latency figures reflect team outcomes on the enterprise analytics platform.</p>
    </section>
  );
}

function SectionHeading({ index, label, title, description }: { index: string; label: string; title: string; description: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow scene-kicker"><span>{index} /</span> {label}</p>
      <h2 aria-label={title}>{title.split(" ").map((word, i) => <span key={`${word}-${i}`} className="kinetic-mask" aria-hidden="true"><span style={{ transitionDelay: `${i * 46}ms` }}>{word}</span>{" "}</span>)}</h2>
      <p>{description}</p>
    </div>
  );
}

function Lab() {
  return (
    <section id="lab" className="wrap section scene" data-scene="03">
      <Reveal><SectionHeading index="03" label="Interactive lab" title="Ask Karishma’s AI Agent" description="Ask about my projects, skills, or experience. The browser-only agent cites my public portfolio and tells you when it can’t verify an answer." /></Reveal>
      <AgentTerminal />
      <div className="workflow-intro"><Waypoints size={28} aria-hidden="true" /><div><h3>Inside an agentic workflow</h3><p>Step through a synthetic policy review, from user intent to a structured result.</p></div></div>
      <WorkflowVisualizer />
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="wrap section scene" data-scene="04">
      <Reveal><SectionHeading index="04" label="Selected work" title="From policy to production." description="Three enterprise AI projects, described at a public-safe level with my role made explicit." /></Reveal>
      <div className="projects">
        {projects.map((project, index) => (
          <SpotlightCard className="project glass" id={project.id} key={project.title}>
            <div className="project-index"><span>0{index + 1}</span><span className="project-type">{project.type}</span></div>
            <h3>{project.title}</h3><p>{project.summary}</p>
            <p className="project-role">{project.role}</p>
            <ul className="project-points">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <ul className="tags" aria-label="Tools used">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap section scene" data-scene="05">
      <Reveal><SectionHeading index="05" label="Technical skills" title="The engineering toolkit." description="The tools I’ve applied in development and QA, with areas of exposure labeled separately." /></Reveal>
      <div className="skills">{skills.map(({ title, items }, index) => <SpotlightCard className="skill glass" id={`skill-${index + 1}`} key={title}><span className="mono-label">{`0${index + 1} //`}</span><h3>{title}</h3><ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul></SpotlightCard>)}</div>
    </section>
  );
}

function Leadership() {
  return (
    <section id="leadership" className="wrap section scene" data-scene="06">
      <Reveal><SectionHeading index="06" label="Leadership & recognition" title="How I help teams ship." description="I share what I learn through demos, review feedback, and documentation teammates can reuse." /></Reveal>
      <div className="leadership">{leadership.map(({ title, body }, index) => <SpotlightCard className="recognition glass" id={`leadership-${index + 1}`} key={title}><Sparkles size={18} aria-hidden="true" /><div><h3>{title}</h3><p>{body}</p></div></SpotlightCard>)}</div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap section contact">
      <div className="contact-box glass">
        <Reveal><SectionHeading index="EPILOGUE" label="Connect" title="Let’s talk engineering." description="I’m excited about software engineering roles where AI, backend systems, and product development meet." /></Reveal>
        <div className="hero-actions"><a className="button primary" href={site.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Karishma S M on LinkedIn">Karishma S M <ArrowUpRight size={16} aria-hidden="true" /></a><a className="button secondary" href={site.resume} download><ArrowDownToLine size={16} aria-hidden="true" /> Resume</a></div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PortfolioSearch>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" />
      <Header />
      <ChapterRail />
      <main id="main"><Hero /><Impact /><Lab /><Work /><Skills /><Leadership /><Contact /></main>
      <footer className="wrap footer"><span>Karishma S M · Bengaluru, India</span><a href="#top">Back to top ↑</a></footer>
    </PortfolioSearch>
  );
}
