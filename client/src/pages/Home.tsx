import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, X, Lock } from "lucide-react";
import { NavBar } from "@/components/NavBar";
import { SystemQuestionsdiagram, SystemResponsibilityDiagram, WhatIBuildDiagram, BeforeAfterDiagram } from "@/components/Diagrams";
import profilePhoto from "@assets/Image_(Manoja_Viswamitra)_1773419425969.jpg";
import { SiFigma, SiMiro, SiReplit, SiClaude, SiNotion, SiOpenai, SiJira } from "react-icons/si";

const CASE_STUDY_PASSWORD = "@LetMeReadTheCaseStudy$";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-medium tracking-[0.12em] uppercase mb-8" style={{ color: "#9B8EA0" }}>
      {children}
    </div>
  );
}

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  };
}

export default function Home() {
  const [modal, setModal] = useState<{ open: boolean; link: string }>({ open: false, link: "" });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function openModal(link: string) {
    setModal({ open: true, link });
    setPwInput("");
    setPwError(false);
    setTimeout(() => inputRef.current?.focus(), 80);
  }

  function closeModal() {
    setModal({ open: false, link: "" });
    setPwInput("");
    setPwError(false);
  }

  function submitPassword() {
    if (pwInput === CASE_STUDY_PASSWORD) {
      window.open(modal.link, "_blank", "noopener,noreferrer");
      closeModal();
    } else {
      setPwError(true);
      setPwInput("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1A1A2E]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <NavBar />
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 overflow-hidden bg-white">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.028) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="grid lg:grid-cols-[1fr_340px] gap-16 items-center">
            <div>
              <motion.div {...fadeUp(0)}>
                <p className="text-sm text-[#475569] mb-6 tracking-wide">Practice Lead · Product Owner · Systems Thinker</p>
              </motion.div>

              <motion.h1
                {...fadeUp(0.06)}
                className="text-[clamp(3.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-[#111827] mb-10"
              >
                Manoja
                <br />
                Cherukupalli
              </motion.h1>

              <motion.div {...fadeUp(0.12)} className="max-w-2xl space-y-4 mb-10">
                <p className="text-lg text-[#111827] leading-relaxed">I work on complex enterprise products where the real challenge isn't designing screens, it's bringing clarity to systems, decisions, and teams.</p>
                <p className="text-base text-[#475569] leading-relaxed">My work focuses on building scalable design capability, improving cross functional alignment, and helping organisations handle complexity with structure instead of chaos.</p>
              </motion.div>

              <motion.div {...fadeUp(0.18)} className="flex flex-wrap gap-3">
                <a
                  href="#team"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-md transition-colors"
                  style={{ backgroundColor: "#080123" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1a0a42")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#080123")}
                >
                  Design Leadership
                </a>
                <a
                  href="https://www.linkedin.com/in/manoja-cherukupalli-hfi-cua-1648a255"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-transparent border rounded-md transition-colors"
                  style={{ color: "#080123", borderColor: "rgba(8,1,35,0.25)" }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = "rgba(8,1,35,0.04)"; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; }}
                >
                  LinkedIn
                </a>
              </motion.div>
            </div>

            {/* Profile image + badge column */}
            <motion.div {...fadeUp(0.2)} className="flex flex-col items-center lg:items-end gap-5">
              {/* Profile photo */}
              <div className="w-[260px] h-[320px] rounded-2xl overflow-hidden">
                <img
                  src={profilePhoto}
                  alt="Manoja Cherukupalli"
                  className="w-full h-full object-cover object-top"
                />
              </div>

            </motion.div>
          </div>

          <motion.div {...fadeUp(0.32)} className="mt-20 flex items-center gap-2 text-[#94A3B8] text-xs tracking-widest uppercase">
            <ArrowDown size={14} />
            <span>Scroll to explore</span>
          </motion.div>
        </div>
      </section>
      {/* ─── TECH STACK MARQUEE ──────────────────────────── */}
      <section className="py-10 bg-white border-t border-black/[0.06] overflow-hidden">
        <p className="text-center text-xs font-medium tracking-[0.12em] uppercase mb-8" style={{ color: "#9B8EA0" }}>
          Tools I work with
        </p>
        <div className="relative">
          {/* fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10" style={{ background: "linear-gradient(to right, white, transparent)" }} />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10" style={{ background: "linear-gradient(to left, white, transparent)" }} />
          <div className="flex animate-marquee gap-6 w-max">
            {[
              { icon: <SiFigma size={20} color="#F24E1E" />, name: "Figma" },
              { icon: <SiMiro size={20} color="#FFD02F" />, name: "Miro" },
              { icon: <img src="/icons/azure-devops.svg" alt="Azure DevOps" className="w-5 h-5 object-contain" />, name: "Azure DevOps" },
              { icon: <SiReplit size={20} color="#F26207" />, name: "Replit" },
              { icon: <SiFigma size={20} color="#A259FF" />, name: "Figma Make" },
              { icon: <img src="/icons/notebooklm.png" alt="NotebookLM" className="w-5 h-5 object-contain" />, name: "NotebookLM" },
              { icon: <SiClaude size={20} color="#CC785C" />, name: "Claude" },
              { icon: <SiNotion size={20} color="#000000" />, name: "Notion" },
              { icon: <SiOpenai size={20} color="#10A37F" />, name: "ChatGPT" },
              { icon: <SiJira size={20} color="#0052CC" />, name: "Jira" },
              { icon: <img src="/icons/readdy.png" alt="Readdy" className="w-5 h-5 object-contain" />, name: "Readdy" },
              { icon: <SiFigma size={20} color="#F24E1E" />, name: "Figma" },
              { icon: <SiMiro size={20} color="#FFD02F" />, name: "Miro" },
              { icon: <img src="/icons/azure-devops.svg" alt="Azure DevOps" className="w-5 h-5 object-contain" />, name: "Azure DevOps" },
              { icon: <SiReplit size={20} color="#F26207" />, name: "Replit" },
              { icon: <SiFigma size={20} color="#A259FF" />, name: "Figma Make" },
              { icon: <img src="/icons/notebooklm.png" alt="NotebookLM" className="w-5 h-5 object-contain" />, name: "NotebookLM" },
              { icon: <SiClaude size={20} color="#CC785C" />, name: "Claude" },
              { icon: <SiNotion size={20} color="#000000" />, name: "Notion" },
              { icon: <SiOpenai size={20} color="#10A37F" />, name: "ChatGPT" },
              { icon: <SiJira size={20} color="#0052CC" />, name: "Jira" },
              { icon: <img src="/icons/readdy.png" alt="Readdy" className="w-5 h-5 object-contain" />, name: "Readdy" },
            ].map((tool, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-black/[0.08] bg-[#FAF9F7] shrink-0"
              >
                <span className="flex items-center justify-center w-5 h-5">{tool.icon}</span>
                <span className="text-sm font-medium text-[#1A1A2E] whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ─── IMPACT ──────────────────────────────────────── */}
      <section id="impact" className="py-24 md:py-36 bg-[#FAF9F7]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>Impact snapshot</SectionLabel>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-16 max-w-xl text-[#1A1A2E]">
            Results that came from replacing chaos with structure
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { value: "86,000+", unit: "rows", desc: "Spreadsheet rows eliminated by migrating operations into scalable systems", bg: "#E8F3EC", numColor: "#4E8C63" },
              { value: "40%", unit: "", desc: "Reduction in rework cycles across cross-functional product teams", bg: "#E6EBF8", numColor: "#5260A8" },
              { value: "60%", unit: "", desc: "Faster cross-functional alignment after introducing shared decision structures", bg: "#EDE6F8", numColor: "#7A60BA" },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-8" style={{ backgroundColor: s.bg }}>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-[2.75rem] font-bold tracking-tight" style={{ color: s.numColor }}>{s.value}</span>
                  {s.unit && <span className="text-sm font-medium" style={{ color: s.numColor }}>{s.unit}</span>}
                </div>
                <p className="text-sm text-[#4A5568] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { value: "50+", unit: "engineers", desc: "Alignment achieved across engineering through shared design infrastructure", bg: "#F8EAEA", numColor: "#A85858" },
              { value: "65+", unit: "designers", desc: "Mentored and coached across direct reports, cohorts, and external programs", bg: "#F5EEE0", numColor: "#9A7840" },
              { value: "20+", unit: "person org", desc: "Design organisation with standards and governance shaped and maintained", bg: "#E6F2E8", numColor: "#4A8A58" },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-8" style={{ backgroundColor: s.bg }}>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-[2.75rem] font-bold tracking-tight" style={{ color: s.numColor }}>{s.value}</span>
                  <span className="text-sm font-medium" style={{ color: s.numColor }}>{s.unit}</span>
                </div>
                <p className="text-sm text-[#4A5568] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* ─── PROBLEMS I SOLVE ─────────────────────────── */}
      <section id="problems" className="py-24 md:py-36 bg-white border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>The problems I solve</SectionLabel>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-10 mb-20">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Problems I work on rarely start as design problems
            </h2>
            <div className="flex flex-col justify-center">
              <p className="text-base text-[#475569] leading-relaxed">
                My role is to turn ambiguity into clear systems and decisions. The real challenge is always upstream of the screen.
              </p>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06]">
            {[
              {
                num: "01",
                title: "Enterprise workflows managed in spreadsheets",
                desc: "Operations living in spreadsheets are a signal of missing system design. I map what the workflow actually needs and build or shape products that replace fragile workarounds with scalable structure.",
                tag: "Systemisation",
                tagBg: "#E8F3EC", tagColor: "#4A7A5A",
              },
              {
                num: "02",
                title: "Conflicting rules across teams",
                desc: "When different teams operate on different assumptions, design becomes a conflict surface. I surface hidden rule conflicts early and build shared decision documentation that prevents repeated misalignment.",
                tag: "Alignment",
                tagBg: "#E6EBF8", tagColor: "#4A5E9A",
              },
              {
                num: "03",
                title: "Requirements discovered too late in development",
                desc: "Late discovery is a process problem, not a communication problem. I introduce early problem framing and structured collaboration rituals so teams surface requirements before they become rework.",
                tag: "Process design",
                tagBg: "#EDE6F8", tagColor: "#6A56A8",
              },
              {
                num: "04",
                title: "UX treated as screen production instead of product thinking",
                desc: "When UX is brought in to execute wireframes rather than define problems, quality suffers. I reposition design as upstream thinking, shaping what gets built, not just how it looks.",
                tag: "Design positioning",
                tagBg: "#F8EAEA", tagColor: "#985858",
              },
              {
                num: "05",
                title: "Teams working in silos leading to repeated rework",
                desc: "Silos create invisible dependencies. I establish shared infrastructure — master prototypes, documentation systems, governance practices — so teams can move fast without stepping on each other.",
                tag: "Collaboration",
                tagBg: "#F5EEE0", tagColor: "#886040",
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.04 * i)}
                className="grid lg:grid-cols-[64px_1fr_280px_160px] gap-6 py-8 items-start"
              >
                <span className="text-sm font-medium text-[#94A3B8] mt-0.5">{p.num}</span>
                <h3 className="text-base font-semibold text-[#1A1A2E] leading-snug">{p.title}</h3>
                <p className="text-sm text-[#5A6678] leading-relaxed">{p.desc}</p>
                <div className="flex lg:justify-end">
                  <span
                    className="inline-block text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: p.tagBg, color: p.tagColor }}
                  >
                    {p.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* ─── GROWING DESIGNERS ─────────────────────── */}
      <section id="team" className="py-24 md:py-36 bg-white border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Header: heading left, description + stats right */}
          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-12 mb-16">
            <div>
              <SectionLabel>Growing designers</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Alongside product work, I focused heavily on mentorship
              </h2>
            </div>
            <div className="flex flex-col justify-center gap-8">
              <p className="text-sm text-[#475569] leading-relaxed">
                Over the past six years my work expanded from individual design contributions to leading teams and shaping how organisations approach product decisions.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { value: "12",  color: "#6B7FC4", label: "direct reports developed across hiring, performance, and promotions" },
                  { value: "40+", color: "#6B9E7E", label: "designers mentored across the wider organisation" },
                  { value: "50",  color: "#9B8DC4", label: "person UX training cohort led" },
                  { value: "15",  color: "#C48B6B", label: "external designers coached outside the organization" },
                ].map((s, i) => (
                  <div key={i} className="flex items-baseline gap-4">
                    <span className="text-2xl font-bold shrink-0 w-12" style={{ color: s.color }}>{s.value}</span>
                    <p className="text-sm text-[#5A6678] leading-relaxed">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {[
              {
                accent: "#7B8FD4",
                bg: "#EDF0FA",
                heading: "Direct team leadership",
                body: <><strong>12 direct reports</strong> managed across hiring, performance reviews, and promotions. Two enterprise products <strong>owned as Product Owner</strong>, each with <strong>20 person</strong> cross-functional teams.</>,
              },
              {
                accent: "#5A8A6A",
                bg: "#EBF4EE",
                heading: "Organisational influence",
                body: <>Design standards and governance shaped across a <strong>20+ designer organisation</strong>. Client-facing leadership on <strong>25 person</strong> delivery programs.</>,
              },
              {
                accent: "#8B72C4",
                bg: "#EEE9F8",
                heading: "Mentorship programs",
                body: <><strong>40+ designers</strong> mentored through structured sessions. Led a <strong>50 person</strong> UX training cohort. Coached <strong>15 external designers</strong> outside formal reporting lines.</>,
              },
              {
                accent: "#C47B6B",
                bg: "#FAF0EC",
                heading: "Growing judgment, not just output",
                body: <>My focus is not on reviewing deliverables, it's on developing the thinking that produces good deliverables. I coach for judgment, not compliance.</>,
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.06 * i)}
                className="rounded-2xl p-6 flex flex-col gap-4"
                style={{ backgroundColor: card.bg }}
              >
                <div className="w-6 h-0.5 rounded-full" style={{ backgroundColor: card.accent }} />
                <div>
                  <p className="text-sm font-semibold text-[#1A1A2E] mb-3 leading-snug">{card.heading}</p>
                  <p className="text-sm text-[#475569] leading-relaxed">{card.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <div className="rounded-2xl px-10 py-8 border-l-4 bg-[#FAF9F7]" style={{ borderColor: "#080123" }}>
            <p className="text-xl md:text-2xl text-[#1A1A2E] mb-3 leading-snug"
              style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic" }}>
              "My focus is to grow judgment, not just output."
            </p>
            <span className="text-sm text-[#94A3B8]">— Manoja Cherukupalli</span>
          </div>

        </motion.div>
      </section>
      {/* ─── SHIFTING UX ──────────────────────────────── */}
      <section id="systems" className="py-24 md:py-36 bg-white border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>Shifting UX from screens to systems</SectionLabel>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-12 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              From reactive design work to predictable product development
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed lg:pt-3">
              When I joined the organisation, UX was often brought into projects late. Work focused mostly on screens while system logic remained unclear. Over time we introduced structures that changed how teams worked together.
            </p>
          </div>

          <div className="mb-8">
            <div className="inline-block text-xs font-semibold tracking-widest text-[#94A3B8] uppercase mb-6">Structured shift</div>
          </div>
          <BeforeAfterDiagram />

          <div className="mt-16 grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-sm font-semibold text-[#111827] uppercase tracking-wide mb-6">The starting point</p>
              <div className="space-y-3">
                {[
                  "UX brought into projects late",
                  "Work focused mostly on screens",
                  "System logic remained unclear",
                  "Decisions made without shared context",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                    <span className="text-sm text-[#475569]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111827] uppercase tracking-wide mb-6">What we introduced</p>
              <div className="space-y-5">
                {[
                  { title: "Early problem framing", desc: "Teams defined what to build before how to build it" },
                  { title: "Structured collaboration rituals", desc: "Regular cross-functional touchpoints with clear agendas" },
                  { title: "System-focused thinking", desc: "Design explored rules, exceptions, and data before UI" },
                  { title: "Shared decision documentation", desc: "Single source of truth for requirements and rationale" },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-sm font-medium text-[#111827]">{item.title}</p>
                    <p className="text-sm text-[#475569] mt-0.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      {/* ─── DESIGN INFRASTRUCTURE ──────────────────── */}
      <section className="py-24 md:py-36 bg-[#F6F7F9] border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>Design infrastructure</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-16 max-w-xl">
            Systems introduced to help teams make better decisions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Master Prototype",
                desc: "A shared prototype used by UX, engineering, QA, and business teams as a single reference point throughout development.",
              },
              {
                title: "Documentation System",
                desc: "Single source of requirements paired with structured impact analysis sessions so changes were understood before they happened.",
              },
              {
                title: "Governance Practices",
                desc: "Clear ownership, decision traceability, and design standards applied consistently across teams of 20+ designers.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.08 * i)}
                className="rounded-lg p-8"
              style={{ backgroundColor: i === 0 ? "#E8F3EC" : i === 1 ? "#E6EBF8" : "#EDE6F8" }}
              >
                <div className="w-8 h-8 rounded border flex items-center justify-center mb-6"
                  style={{ borderColor: i === 0 ? "#A8D5B5" : i === 1 ? "#A8B8E8" : "#C4B5E8", color: i === 0 ? "#4A7A5A" : i === 1 ? "#4A5E9A" : "#6A56A8" }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-[#111827] mb-3">{card.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* ─── SELECTED WORK ──────────────────────────── */}
      <section id="work" className="py-24 md:py-36 bg-white border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>Selected work</SectionLabel>
          <div className="flex flex-wrap items-end gap-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">Case studies</h2>
            <div className="flex items-center gap-2 pb-1">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ color: "#5260A8", backgroundColor: "#E6EBF8" }}>Design Leadership</span>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ color: "#4A8A58", backgroundColor: "#E6F2E8" }}>Product Ownership</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-black/[0.06] border border-black/[0.06] rounded-lg overflow-hidden">
            {[
              { title: "Master Prototype – Single Source of Truth for Enterprise Design", desc: "Centralising 30+ prototypes into a structured system to improve developer handoff, reduce confusion, and accelerate product delivery.", link: "https://www.canva.com/design/DAHDnwAevqI/6HlLYAXfjyHGJ0EswOph_g/view?utm_content=DAHDnwAevqI&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6f4890074c" },
              { title: "Building UX Maturity from Scratch", desc: "Establishing design processes, governance, and collaboration frameworks in an engineering driven organization with no prior design practice.", link: "https://www.canva.com/design/DAHDtkDaa1c/wyo2hLogTbspItj7_OXjsQ/view?utm_content=DAHDtkDaa1c&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hcf50cfa30c" },
              { title: "Work Week Templates – Eliminating Repetitive Job Configuration", desc: "Designing a customer-level configuration system to automate work week setups across hundreds of jobs.", link: "https://www.canva.com/design/DAHDnn0Re20/wPNuauQUjHEyjXYPtBmQdw/view?utm_content=DAHDnn0Re20&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h0c1447b69e" },
              { title: "Tiempo Platform Case Study (Phase I through Phase VII)", desc: "Leading UX and product strategy across seven phases to modernize a complex workforce management system.", link: "https://www.canva.com/design/DAHDvSjiOSY/5ltwccx52dwmDplJs6mV2w/view?utm_content=DAHDvSjiOSY&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h26dc5cc006" },
              { title: "Eliminating Payroll Risk Through Prevailing Wage Governance", desc: "Built validation systems, expiry controls, and decision safeguards to ensure accurate pay and audit readiness.", link: "https://www.canva.com/design/DAHE1bsiQiQ/qE18si3_alBWX8s4O7ss3Q/view?utm_content=DAHE1bsiQiQ&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc113beaf7b" },
              { title: "Simplifying Complexity at Scale", desc: "A product-led approach to managing complexity, scaling workflows, and improving decision quality across enterprise platforms.", link: "https://www.canva.com/design/DAHE9q5tFAc/xwEiMsRVBxtq1bdPTlOD1Q/view?utm_content=DAHE9q5tFAc&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h68f920f5e5" },
              { title: "App Strategy and Suitability – Schuler Haas", desc: "Evaluating procurement applications to find if they can solve operational problems and proposing the most viable product to the client.", link: "https://www.canva.com/design/DAF9JczCt18/lAb20pqfrM_4YkdUUOWYpw/view?utm_content=DAF9JczCt18&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h0240e68902" },
              { title: "Designing a Safe Overnight Shift System", desc: "Solving cross day timesheet complexity while protecting payroll and billing calculations.", link: "https://www.canva.com/design/DAHDtoE60GY/xKm6x7Gjr1SwEaUWZriDew/view?utm_content=DAHDtoE60GY&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h751d541c19" },
            ].map(({ title, desc, link }, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.04 * (i % 4))}
                className="group bg-white hover:bg-[#FAF9F7] transition-colors p-8 flex flex-col justify-between min-h-[180px]"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#111827] mb-3 leading-snug">{title}</h3>
                  <p className="text-sm text-[#94A3B8]">{desc}</p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  {i < 2 ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                      style={{ color: "#080123" }}
                    >
                      Read more <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <button
                      onClick={() => openModal(link)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                      style={{ color: "#080123" }}
                    >
                      Read more <ArrowUpRight size={12} />
                    </button>
                  )}
                  {i >= 2 && (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ backgroundColor: "#FAF9F7", border: "1px solid rgba(8,1,35,0.08)" }}>
                      <Lock size={9} style={{ color: "#9B8EA0" }} />
                      <span className="text-xs" style={{ color: "#9B8EA0" }}>Protected</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>


        </motion.div>
      </section>
      {/* ─── HOW I THINK ─────────────────────────────── */}
      <section id="approach" className="py-24 md:py-36 bg-[#FAF9F7] border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>How I think</SectionLabel>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-16 items-start">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-12">
                Approaching complex enterprise systems
              </h2>
              <SystemQuestionsdiagram />
            </div>

            <div className="lg:pt-6">
              <p className="text-base font-medium text-[#111827] mb-8">
                I ask system questions before design questions
              </p>
              <p className="text-sm text-[#475569] leading-relaxed mb-8">
                When working on enterprise products, the first step is understanding what the system actually needs to do — not what screens it needs to show.
              </p>
              <div className="space-y-4 mb-12">
                {[
                  "What are the inputs?",
                  "What rules govern the system?",
                  "Where do exceptions happen?",
                  "What outcomes should the system produce?",
                ].map((q, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xs font-semibold text-[#94A3B8] mt-0.5 w-5 shrink-0">0{i + 1}</span>
                    <span className="text-sm text-[#111827]">{q}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/[0.06] pt-8">
                <p className="text-sm font-semibold text-[#111827] mb-6">Handling enterprise complexity</p>
                <p className="text-sm text-[#475569] leading-relaxed mb-8">
                  A principle I apply when designing enterprise systems: users should not act as system calculators.
                </p>
                <SystemResponsibilityDiagram />
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      {/* ─── LEADERSHIP MOMENTS ─────────────────────── */}
      <section className="py-24 md:py-36 bg-[#FAF9F7] border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>Leadership moments</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-16 max-w-2xl">
            Some of my most important lessons came from difficult situations
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                accent: "#7B8FD4",
                insightBg: "#EDF0FA",
                heading: "Steering a UAT discussion back on track",
                body: "A UAT session was heading into a direction that risked undermining trust with engineering. I stepped in to redirect the conversation keeping the focus on shared goals without assigning blame. The session ended productively and the relationship with engineering remained intact.",
                insight: "Leadership is knowing when to change the frame of a conversation, not just its content.",
              },
              {
                accent: "#5A8A6A",
                insightBg: "#EBF4EE",
                heading: "Turning a missed assumption into a safeguard",
                body: "A missed assumption in a product decision revealed a gap that could have repeated itself. Instead of treating it as an isolated mistake, I used it as a reason to introduce a structured review process that the entire organization adopted. The problem never recurred.",
                insight: "Mistakes have the most value when they become the reason a system improves.",
              },
              {
                accent: "#8B72C4",
                insightBg: "#EEE9F8",
                heading: "Coaching designers through complex edge cases",
                body: "Complex enterprise edge cases often cause designers to default to 'we need more requirements.' I used these moments to coach a different approach: map the system first, then identify where the design needed to guide the user rather than ask them to figure it out.",
                insight: "Edge cases are design opportunities. They reveal where the system is placing unfair burden on the user.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.08 * i)}
                className="bg-white rounded-2xl p-7 flex flex-col border border-black/[0.05]"
              >
                {/* accent line */}
                <div className="w-7 h-0.5 rounded-full mb-6" style={{ backgroundColor: card.accent }} />
                {/* title + body */}
                <div className="flex-1 mb-6">
                  <h3 className="text-base font-semibold text-[#111827] mb-4 leading-snug">{card.heading}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{card.body}</p>
                </div>
                {/* insight box */}
                <div className="rounded-xl px-4 py-4 flex gap-3 items-start" style={{ backgroundColor: card.insightBg }}>
                  <span className="text-base shrink-0 mt-0.5" style={{ color: card.accent }}>ⓘ</span>
                  <p className="text-sm italic font-medium leading-relaxed" style={{ color: card.accent }}>
                    {card.insight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quote bar */}
          <div className="rounded-2xl px-10 py-8 border-l-4 bg-[#FAF9F7]" style={{ borderColor: "#080123" }}>
            <p className="text-xl md:text-2xl text-[#1A1A2E] mb-3 leading-snug"
              style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic" }}>
              "Leadership is not about avoiding mistakes — it's about building systems that prevent them from repeating."
            </p>
            <span className="text-sm text-[#94A3B8]">— Manoja Cherukupalli</span>
          </div>
        </motion.div>
      </section>
      {/* ─── WHAT I BUILD ───────────────────────────── */}
      <section className="py-24 md:py-36 bg-[#FAF9F7] border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>What I build</SectionLabel>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-6 mb-12 items-end">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Helping organisations handle complexity with structure
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              The four things I consistently build. Across every role, these are the durable outputs I leave behind — not just deliverables, but infrastructure that keeps working.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-16 items-start">
            <WhatIBuildDiagram />

            <div>
              <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-widest mb-8">What I focus on</p>
              <div className="space-y-6">
                {[
                  "My work focuses on helping organisations handle complexity with structure.",
                  "Scalable design practices that teams can apply independently.",
                  "Cross-functional decision frameworks that reduce repeated misalignment.",
                  "Strong design teams with judgment, not just craft.",
                  "Product systems that improve clarity and reduce chaos.",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 pb-6 border-b border-black/[0.06] last:border-0">
                    <span className="text-xs font-semibold text-[#94A3B8] mt-0.5 shrink-0 w-5">0{i + 1}</span>
                    <p className="text-sm text-[#111827] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      {/* ─── ABOUT ME ───────────────────────────────── */}
      <section id="about" className="py-24 md:py-36 bg-white border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>About me</SectionLabel>

          {/* Hero card — full width */}
          <div className="rounded-3xl mb-8 px-10 py-12 md:py-16 flex flex-col md:flex-row items-center gap-10 overflow-hidden relative"
            style={{ background: "linear-gradient(135deg, rgba(238,233,248,0.55) 0%, rgba(230,235,248,0.35) 50%, rgba(250,249,247,0.6) 100%)" }}>
            <div className="flex-1">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-4 text-[#1A1A2E]">
                About Me
              </h2>
              <p className="text-lg md:text-xl text-[#5260A8] font-medium italic"
                style={{ fontFamily: "'DM Serif Display', serif" }}>
                Systems thinker. Design leader. Lifelong learner.
              </p>
            </div>
            <div className="flex-1 text-[#475569] text-sm md:text-base leading-relaxed max-w-md">
              I build things with intention, whether that's a design system, a team, or a life. My path hasn't been linear, and that's exactly what gives me perspective others don't have.
            </div>
            {/* decorative blobs using site accent colors */}
            <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full opacity-20" style={{ background: "#7A60BA" }} />
            <div className="absolute -bottom-8 right-24 w-32 h-32 rounded-full opacity-15" style={{ background: "#9A7840" }} />
          </div>

          {/* Masonry grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">

            {/* Origin Story — sticky note */}
            <motion.div {...fadeUp(0.04)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) rotate(-1deg)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.10)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "rotate(-1.5deg)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)"; }}>
              <div className="rounded-2xl p-7 relative overflow-hidden"
                style={{ backgroundColor: "#F5EEE0", transform: "rotate(-1.5deg)", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-3 rounded-b-sm opacity-40" style={{ backgroundColor: "#9A7840" }} />
                <p className="text-sm font-semibold mb-4 tracking-wide uppercase" style={{ color: "#9A7840" }}>Where it started</p>
                <p className="text-sm leading-relaxed" style={{ color: "#6B5430" }}>
                  I started as a .NET developer and stepped away to focus on family. That pause taught me patience and resilience. When I decided to restart, I built my own path, learning design from scratch through blogs, grit, and staying close to people doing meaningful work.
                </p>
              </div>
            </motion.div>

            {/* Systems Thinking */}
            <motion.div {...fadeUp(0.06)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(8,1,35,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div className="rounded-2xl p-7 border border-black/[0.06]" style={{ backgroundColor: "#EDE6F8" }}>
                <div className="w-8 h-8 rounded-full mb-5 flex items-center justify-center text-base" style={{ backgroundColor: "#EEE9F8" }}>◉</div>
                <p className="text-sm font-semibold mb-3" style={{ color: "#7A60BA" }}>How I see the world</p>
                <p className="text-sm leading-relaxed" style={{ color: "#5A4A8A" }}>
                  I naturally think in systems. Whether solving problems or planning a day, my mind simplifies and connects dots. Sometimes helpful. Sometimes I just overthink lunch plans. 🙂
                </p>
              </div>
            </motion.div>

            {/* Journey Timeline */}
            <motion.div {...fadeUp(0.08)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}>
              <div className="rounded-2xl p-7 bg-[#FAF9F7] border border-black/[0.07]">
                <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-widest mb-6">The non-linear path</p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: ".NET Developer",        color: "#4E8C63" },
                    { label: "Family Focus",           color: "#C47B6B" },
                    { label: "Self-Taught Designer",   color: "#8B72C4" },
                    { label: "Freelancer",             color: "#9A7840" },
                    { label: "Design Leader",          color: "#080123" },
                    { label: "MBA Student",            color: "#5260A8" },
                    { label: "Design Practice Owner",  color: "#4A8A58" },
                  ].map((step, i, arr) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: step.color }} />
                        {i < arr.length - 1 && <div className="w-px h-3 bg-black/10 mt-0.5" />}
                      </div>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: step.color + "18", color: step.color }}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Values — polaroid */}
            <motion.div {...fadeUp(0.1)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) rotate(1deg)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "rotate(1.5deg)"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.08)"; }}>
              <div className="rounded-sm p-6 pb-10 bg-white"
                style={{ transform: "rotate(1.5deg)", boxShadow: "0 6px 16px rgba(0,0,0,0.08)" }}>
                <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-widest mb-5">What I value now</p>
                <div className="space-y-3">
                  {["Clarity over noise", "Consistency over intensity", "Depth over speed"].map((v, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-base">{"✦✧✦"[i]}</span>
                      <span className="text-sm font-medium text-[#1A1A2E]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Grounding Rituals */}
            <motion.div {...fadeUp(0.12)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}>
              <div className="rounded-2xl p-7 border border-black/[0.06] relative overflow-hidden" style={{ backgroundColor: "#FAF0EC" }}>
                <div className="absolute -bottom-4 -right-4 text-7xl opacity-10 select-none">🪷</div>
                <p className="text-sm font-semibold mb-3" style={{ color: "#C47B6B" }}>How I slow down</p>
                <p className="text-sm leading-relaxed" style={{ color: "#8A5A4A" }}>
                  You'll find me listening to podcasts on spirituality and mythology, or spending quiet time with chants and spiritual talks. That's my reset.
                </p>
              </div>
            </motion.div>

            {/* Resilience */}
            <motion.div {...fadeUp(0.14)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) rotate(1deg)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.10)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "rotate(1.2deg)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)"; }}>
              <div className="rounded-2xl p-7 border border-black/[0.06]" style={{ backgroundColor: "#E6F2E8", transform: "rotate(1.2deg)", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>
                <div className="text-2xl mb-4">⛰</div>
                <p className="text-sm font-semibold mb-3" style={{ color: "#4A8A58" }}>The comeback story</p>
                <p className="text-sm leading-relaxed" style={{ color: "#3A6A44" }}>
                  There were pauses, including months when I was physically unwell and had to step away completely. Each time, I found my way back with more clarity and strength.
                </p>
              </div>
            </motion.div>

            {/* Achievement */}
            <motion.div {...fadeUp(0.16)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) rotate(-0.8deg)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(154,120,64,0.18)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "rotate(-1.8deg)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)"; }}>
              <div className="rounded-2xl p-7 border border-black/[0.06]" style={{ backgroundColor: "#F5EEE0", transform: "rotate(-1.8deg)", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>
                <div className="text-2xl mb-4">🏡</div>
                <p className="text-sm font-semibold mb-3" style={{ color: "#9A7840" }}>Built from home</p>
                <p className="text-sm leading-relaxed" style={{ color: "#6B5430" }}>
                  What started as small projects grew into a six-figure career and my own design practice, all from home, while raising my family.
                </p>
              </div>
            </motion.div>

            {/* MBA sticky */}
            <motion.div {...fadeUp(0.18)} className="break-inside-avoid"
              style={{ transition: "transform 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) rotate(-0.5deg)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "rotate(-1deg)"; }}>
              <div className="rounded-2xl p-6 border border-black/[0.06]"
                style={{ backgroundColor: "#E6EBF8", transform: "rotate(-1deg)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#5260A8" }} />
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#5260A8" }}>Currently</p>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#1A1A2E" }}>
                  Pursuing a Global MBA to better understand the business and strategy behind the decisions I make as a design leader.
                </p>
              </div>
            </motion.div>

          </div>

          {/* Pull quote — full width at bottom */}
          <motion.div {...fadeUp(0.2)} className="mt-8 rounded-2xl px-10 py-8 border-l-4 bg-[#FAF9F7]" style={{ borderColor: "#080123" }}>
            <p className="text-xl md:text-2xl text-[#1A1A2E] mb-3 leading-snug"
              style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic" }}>
              "I believe in building things (systems, teams, or a life) in a way that is steady, intentional, and meaningful."
            </p>
            <span className="text-sm text-[#94A3B8]">— My philosophy</span>
          </motion.div>

        </motion.div>
      </section>
      {/* ─── TESTIMONIALS ───────────────────────────── */}
      <section id="testimonials" className="py-24 md:py-36 bg-[#FAF9F7] border-t border-black/[0.06]">
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>What people say</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1A1A2E] mb-4 max-w-xl leading-tight">
            Colleagues, clients &amp; collaborators
          </h2>
          <p className="text-[#5A6678] text-base mb-14 max-w-lg">
            A few words from the people I've built products, teams, and systems with.
          </p>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              {
                quote: "Manoja's talent in atomic design systems and her standard of presentation are outstanding. She designs cohesive, intuitive interfaces that seamlessly bridge complexity and clarity.",
                name: "Sam Cranwell",
                title: "Head of Design · Creative Direction · Scaling SaaS",
                rel: "Peer",
                relColor: "bg-blue-50 text-blue-700",
              },
              {
                quote: "Manoja led all UI design aspects of our next-gen telecom platform, working across timezones to ensure every requirement was captured correctly. The end result leaped ahead of the earlier version.",
                name: "Bahman Khamneian",
                title: "Product Development / TPM / Solutions Architect",
                rel: "Client",
                relColor: "bg-amber-50 text-amber-700",
              },
              {
                quote: "Manoja delivered creative, intuitive UX solutions and led a team of 10 developers with ease. A rare combination of design craft and people leadership.",
                name: "Vikas Kapdoskar",
                title: "CTO & Co-Founder · Tulapi.ai",
                rel: "Direct manager",
                relColor: "bg-purple-50 text-purple-700",
              },
              {
                quote: "Manoja established consistent design workflows and reusable components that reduced complexity org-wide. She led our design system from zero to adoption, end to end.",
                name: "Murray Foxcroft",
                title: "CTO · Digital, Data & AI",
                rel: "Senior colleague",
                relColor: "bg-teal-50 text-teal-700",
              },
              {
                quote: "Manoja blends creativity with technical acumen in a way few designers can. Her journey from self-taught to inspiring design leader is evident in every project she touches.",
                name: "Karthik Rahul Namani",
                title: "UX Manager · Enterprise Product & Experience Strategy",
                rel: "Peer",
                relColor: "bg-blue-50 text-blue-700",
              },
              {
                quote: "As my manager, Manoja set a high bar. Meticulous, dedicated, and consistently going above and beyond. Her ability to handle multiple priorities while maintaining quality is genuinely rare.",
                name: "Alok Singh",
                title: "Principal Designer · MOURI Tech",
                rel: "Direct report",
                relColor: "bg-rose-50 text-rose-700",
              },
              {
                quote: "Manoja is exceptional at leadership and people management. She creates a safe, supportive environment and is always present when you need her most.",
                name: "Apurwa",
                title: "Senior Software Engineer · MouriTech",
                rel: "Direct report",
                relColor: "bg-rose-50 text-rose-700",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="break-inside-avoid bg-white rounded-2xl border border-black/[0.07] p-7 flex flex-col gap-5"
              >
                {/* quote mark */}
                <span className="text-4xl leading-none font-serif text-[#E8E0F0] select-none">"</span>
                <p className="text-[#1A1A2E] text-[15px] leading-relaxed -mt-3">{t.quote}</p>
                <div className="border-t border-black/[0.06] pt-4 flex flex-col gap-1">
                  <span className="font-semibold text-sm text-[#1A1A2E]">{t.name}</span>
                  <span className="text-xs text-[#5A6678] leading-snug">{t.title}</span>
                  <span className={`mt-2 self-start text-[11px] font-medium px-2.5 py-0.5 rounded-full ${t.relColor}`}>
                    {t.rel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* ─── CONTACT + FOOTER ───────────────────────── */}
      <section id="contact" style={{ backgroundColor: "#080123" }}>
        <motion.div {...fadeUp()} className="max-w-7xl mx-auto px-6 md:px-12 pt-24 md:pt-36 pb-16">

          {/* Section label */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-px" style={{ backgroundColor: "#475569" }} />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase" style={{ color: "#64748B" }}>Let's talk</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-x-20 gap-y-16 items-start">
            {/* Left */}
            <div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8 text-white">
                This is me. Let's talk if you're building something interesting.
              </h2>
              <p className="text-sm leading-relaxed mb-10" style={{ color: "#94A3B8" }}>
                Always open to conversations about interesting problems, thoughtful products, and the people building them.
              </p>
              <a
                href="https://www.linkedin.com/in/manoja-cherukupalli-hfi-cua-1648a255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-7 py-3 text-sm font-medium text-white rounded-full border transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.25)" }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                LinkedIn
              </a>
            </div>

            {/* Right — info table */}
            <div className="divide-y divide-white/[0.08]">
              {[
                { label: "Name",           value: "Manoja Cherukupalli" },
                { label: "Focus",          value: "Design Practice Lead · Product Owner · Systems Thinker" },
                { label: "Preferred roles",value: "Design Leadership" },
                { label: "Experience",     value: "Enterprise products · Cross functional leadership" },
                { label: "Team scope",     value: "12 direct reports · 20+ designer organisations." },
                { label: "Email",          value: "manoja.cherukupalli@gmail.com" },
              ].map((row, i) => (
                <div key={i} className="flex flex-col sm:grid sm:grid-cols-[160px_1fr] py-4 gap-1 sm:gap-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#64748B" }}>{row.label}</span>
                  <span className="text-sm text-white leading-relaxed">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 border-t flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs text-center sm:text-left" style={{ color: "#475569" }}>Manoja Cherukupalli — Design &amp; Product Leadership Portfolio</p>
          <p className="text-xs text-center sm:text-right" style={{ color: "#475569" }}>Designed with care, not a template.</p>
        </div>
      </section>

      {/* ─── PASSWORD MODAL ──────────────────────────── */}
      <AnimatePresence>
        {modal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ backgroundColor: "rgba(8,1,35,0.45)" }}
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-sm bg-white rounded-2xl p-8 relative"
              style={{ boxShadow: "0 24px 64px rgba(8,1,35,0.18)" }}
              onClick={e => e.stopPropagation()}
            >
              {/* Dismiss */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors"
                style={{ color: "#94A3B8" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#F1F5F9")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
                aria-label="Close"
              >
                <X size={16} />
              </button>

              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#9B8EA0" }}>Case study access</p>
              <p className="text-base font-semibold text-[#1A1A2E] mb-1">Password required</p>
              <p className="text-sm mb-6" style={{ color: "#5A6678" }}>Enter the password to read this case study.</p>

              <input
                ref={inputRef}
                type="password"
                value={pwInput}
                onChange={e => { setPwInput(e.target.value); setPwError(false); }}
                onKeyDown={e => e.key === "Enter" && submitPassword()}
                placeholder="Password"
                className="w-full px-4 py-3 text-sm rounded-xl border outline-none transition-colors mb-2"
                style={{
                  borderColor: pwError ? "#C47B6B" : "rgba(8,1,35,0.15)",
                  backgroundColor: "#FAF9F7",
                  color: "#1A1A2E",
                }}
                onFocus={e => { if (!pwError) e.currentTarget.style.borderColor = "#080123"; }}
                onBlur={e => { if (!pwError) e.currentTarget.style.borderColor = "rgba(8,1,35,0.15)"; }}
              />

              {pwError && (
                <p className="text-xs mb-4" style={{ color: "#C47B6B" }}>Incorrect password. Please try again.</p>
              )}
              {!pwError && <div className="mb-4" />}

              <button
                onClick={submitPassword}
                className="w-full py-3 text-sm font-medium text-white rounded-xl transition-colors"
                style={{ backgroundColor: "#080123" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1a0a42")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#080123")}
              >
                View case study
              </button>

              <button
                onClick={closeModal}
                className="w-full mt-3 py-2 text-sm transition-colors"
                style={{ color: "#94A3B8" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#5A6678")}
                onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}
              >
                Skip for now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
