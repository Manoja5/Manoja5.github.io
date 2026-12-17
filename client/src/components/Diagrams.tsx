export function SystemQuestionsdiagram() {
  return (
    <div className="relative w-full max-w-xl mx-auto aspect-square">
      <svg viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Cross lines */}
        <line x1="240" y1="40" x2="240" y2="440" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="40" y1="240" x2="440" y2="240" stroke="#E2E8F0" strokeWidth="1" />

        {/* Center circle */}
        <circle cx="240" cy="240" r="62" fill="#E8F3EC" stroke="#A8D5B5" strokeWidth="1" />
        <text x="240" y="233" textAnchor="middle" fontSize="9" fill="#94A3B8" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">CORE</text>
        <text x="240" y="246" textAnchor="middle" fontSize="9" fill="#94A3B8" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">QUESTION</text>

        {/* Top-left quadrant */}
        <text x="130" y="125" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">What are the</text>
        <text x="130" y="143" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">inputs?</text>
        <text x="130" y="164" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">Data, decisions,</text>
        <text x="130" y="179" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">constraints</text>

        {/* Top-right quadrant */}
        <text x="355" y="125" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">What rules</text>
        <text x="355" y="143" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">govern it?</text>
        <text x="355" y="164" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">Logic, validation,</text>
        <text x="355" y="179" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">edge cases</text>

        {/* Bottom-left quadrant */}
        <text x="130" y="315" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">Where do</text>
        <text x="130" y="333" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">exceptions</text>
        <text x="130" y="351" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">happen?</text>
        <text x="130" y="372" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">Failures, overrides,</text>
        <text x="130" y="387" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">gaps</text>

        {/* Bottom-right quadrant */}
        <text x="355" y="315" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">What outcomes</text>
        <text x="355" y="333" textAnchor="middle" fontSize="13" fontWeight="500" fill="#111827" fontFamily="DM Sans, sans-serif">are needed?</text>
        <text x="355" y="354" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">User goals,</text>
        <text x="355" y="369" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans, sans-serif">system success</text>
      </svg>
    </div>
  );
}

export function SystemResponsibilityDiagram() {
  return (
    <div className="w-full max-w-xs">
      <div className="text-xs font-semibold tracking-widest text-[#94A3B8] mb-4 uppercase">System responsibility model</div>
      <div className="space-y-1">
        <div className="flex items-center gap-3 bg-[#111827] border border-[#111827] rounded-md px-4 py-3">
          <div className="w-2 h-2 rounded-full bg-white" />
          <span className="text-sm font-medium text-white">Frontend</span>
          <span className="ml-auto text-xs text-white/60">Guides decisions</span>
        </div>
        <div className="flex items-center gap-3 bg-[#F6F7F9] border border-black/[0.06] rounded-md px-4 py-3 mx-3">
          <div className="w-2 h-2 rounded-full bg-[#475569]" />
          <span className="text-sm font-medium text-[#111827]">Backend</span>
          <span className="ml-auto text-xs text-[#475569]">Enforces rules</span>
        </div>
        <div className="flex items-center gap-3 bg-[#F6F7F9] border border-black/[0.06] rounded-md px-4 py-3 mx-6">
          <div className="w-2 h-2 rounded-full bg-[#94A3B8]" />
          <span className="text-sm font-medium text-[#111827]">Infrastructure</span>
          <span className="ml-auto text-xs text-[#475569]">Provides governance</span>
        </div>
      </div>
      <p className="mt-5 text-xs text-[#475569] border-t border-black/[0.06] pt-4">
        Users should not act as system calculators
      </p>
    </div>
  );
}

export function WhatIBuildDiagram() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square">
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Cross dividers */}
        <line x1="200" y1="0" x2="200" y2="400" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="#E2E8F0" strokeWidth="1" />

        {/* Center oval */}
        <ellipse cx="200" cy="200" rx="62" ry="38" fill="#EDE6F8" stroke="#C4B5E8" strokeWidth="1" />
        <text x="200" y="196" textAnchor="middle" fontSize="11" fill="#7A60BA" fontFamily="DM Sans, sans-serif">I build</text>
        <text x="200" y="212" textAnchor="middle" fontSize="11" fontWeight="600" fill="#080123" fontFamily="DM Sans, sans-serif">structure</text>

        {/* Top-left */}
        <text x="100" y="95" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">Scalable design</text>
        <text x="100" y="113" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">practices</text>

        {/* Top-right */}
        <text x="300" y="88" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">Cross-functional</text>
        <text x="300" y="106" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">decision</text>
        <text x="300" y="124" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">frameworks</text>

        {/* Bottom-left */}
        <text x="100" y="288" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">Strong design</text>
        <text x="100" y="306" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">teams</text>

        {/* Bottom-right */}
        <text x="300" y="295" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">Product systems</text>
        <text x="300" y="313" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A1A2E" fontFamily="DM Sans, sans-serif">that reduce chaos</text>
      </svg>
    </div>
  );
}

export function BeforeAfterDiagram() {
  return (
    <div className="w-full grid grid-cols-2 gap-6">
      <div className="bg-[#FEF9F0] border border-[#FDE68A]/40 rounded-lg p-6">
        <div className="text-xs font-semibold tracking-widest text-[#92400E]/60 mb-4 uppercase">Before</div>
        <div className="text-sm font-medium text-[#92400E] mb-1">Reactive design work</div>
        <div className="mt-4 space-y-2">
          {[
            "UX brought into projects late",
            "Work focused mostly on screens",
            "System logic remained unclear",
            "Decisions made without shared context",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-[#D97706] mt-2 shrink-0" />
              <span className="text-xs text-[#78350F]">{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#F0FDF4] border border-[#86EFAC]/40 rounded-lg p-6">
        <div className="text-xs font-semibold tracking-widest text-[#166534]/60 mb-4 uppercase">After</div>
        <div className="text-sm font-medium text-[#15803D] mb-1">Predictable development</div>
        <div className="mt-4 space-y-2">
          {[
            "Early problem framing",
            "Structured collaboration rituals",
            "System-focused thinking",
            "Shared decision documentation",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-[#22C55E] mt-2 shrink-0" />
              <span className="text-xs text-[#14532D]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LayeredArchitectureDiagram() {
  return <SystemResponsibilityDiagram />;
}
