import { motion } from 'framer-motion';

interface MockupProps {
  projectId: string;
}

export function ProjectMockup({ projectId }: MockupProps) {
  switch (projectId) {
    case 'devsphere':
      return <DevSphereMockup />;
    case 'seatflow':
      return <SeatFlowMockup />;
    case 'netguard':
      return <NetGuardMockup />;
    case 'civicos':
      return <CivicOSMockup />;
    case 'moonknight':
      return <MoonKnightMockup />;
    default:
      return null;
  }
}

function DevSphereMockup() {
  return (
    <div className="relative w-full h-[145px] flex items-center justify-center">
      {/* Main Laptop */}
      <motion.div
        whileHover={{ y: -4, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="relative w-[88%] max-w-[168px]"
      >
        <div className="rounded-t-lg bg-[#161922] p-[4px] shadow-[0_14px_28px_rgba(0,0,0,0.28)] border border-white/15">
          <div className="rounded-[5px] bg-[#F8FAFC] overflow-hidden p-2 text-left">
            {/* Top window bar */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-1 mb-1.5">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[6px] font-semibold text-slate-400">devsphere.io</span>
            </div>
            {/* Workspace split */}
            <div className="grid grid-cols-3 gap-1">
              <div className="col-span-2 bg-white rounded border border-slate-200 p-1.5 shadow-2xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[6px] font-bold text-slate-800">main / api-sync</span>
                  <span className="px-1 py-[1px] rounded bg-blue-100 text-blue-700 text-[5px] font-bold">
                    LIVE
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-slate-100" />
                  <div className="h-1.5 w-4/5 rounded bg-blue-100" />
                  <div className="h-1.5 w-3/5 rounded bg-slate-100" />
                </div>
              </div>
              <div className="bg-slate-900 rounded p-1 text-white">
                <div className="text-[5px] text-blue-300 font-bold mb-1">TASKS</div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded bg-slate-700" />
                  <div className="h-1.5 rounded bg-blue-500/80" />
                  <div className="h-1.5 rounded bg-slate-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Laptop base */}
        <div className="mx-auto w-[108%] -ml-[4%] h-2 bg-gradient-to-b from-slate-200 to-slate-400 rounded-b-md shadow-md" />
      </motion.div>

      {/* Floating collab card */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-2, 2, -2] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        className="absolute -left-1 bottom-3 bg-white rounded-md p-1.5 shadow-lg border border-slate-200/80 w-[72px] text-left"
      >
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[6px] font-bold text-slate-800">3 active</span>
        </div>
        <div className="mt-1 h-1 w-full bg-slate-100 rounded" />
        <div className="mt-0.5 h-1 w-2/3 bg-blue-500/70 rounded" />
      </motion.div>
    </div>
  );
}

function SeatFlowMockup() {
  const seats = [
    1, 1, 2, 1, 0, 1,
    1, 2, 2, 1, 1, 0,
    0, 1, 1, 1, 2, 1,
    1, 1, 0, 1, 1, 1,
  ];
  return (
    <div className="relative w-full h-[145px] flex items-center justify-center">
      {/* Tablet */}
      <div className="w-[108px] h-[126px] rounded-xl bg-[#1C1B19] p-[4px] shadow-[0_14px_26px_rgba(0,0,0,0.22)] -translate-x-3">
        <div className="w-full h-full rounded-[8px] bg-[#FAF8F5] p-2 flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[6.5px] font-extrabold text-slate-900">STAGE HALL A</span>
              <span className="text-[5px] font-semibold text-blue-600">24 SEATS</span>
            </div>
            <div className="h-2 w-full rounded bg-slate-200/80 mb-2 flex items-center justify-center">
              <span className="text-[4.5px] font-bold tracking-widest text-slate-500">SCREEN</span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {seats.map((state, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 rounded-[2px] ${
                    state === 2
                      ? 'bg-[#2E63EB]'
                      : state === 0
                        ? 'bg-slate-300'
                        : 'bg-white border border-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-slate-200">
            <span className="text-[5.5px] font-semibold text-slate-600">Row B • 4-5</span>
            <span className="px-1.5 py-[2px] rounded bg-[#141414] text-white text-[5px] font-bold">
              LOCK
            </span>
          </div>
        </div>
      </div>

      {/* Overlapping Mobile */}
      <div className="absolute right-1 bottom-2 w-[54px] h-[94px] rounded-[10px] bg-[#141414] p-[3px] shadow-xl">
        <div className="w-full h-full rounded-[7px] bg-white p-1.5 flex flex-col justify-between text-left">
          <div>
            <div className="w-5 h-1 rounded-full bg-slate-200 mx-auto mb-1.5" />
            <div className="text-[5.5px] font-extrabold text-slate-900">Seat B4</div>
            <div className="text-[4.5px] text-slate-500">Confirmed</div>
            <div className="mt-1.5 grid grid-cols-3 gap-0.5">
              <span className="h-2 rounded-[1px] bg-blue-600" />
              <span className="h-2 rounded-[1px] bg-blue-600" />
              <span className="h-2 rounded-[1px] bg-slate-200" />
            </div>
          </div>
          <div className="h-2.5 rounded bg-blue-600 flex items-center justify-center">
            <span className="text-[4.5px] font-bold text-white">TICKET</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NetGuardMockup() {
  return (
    <div className="relative w-full h-[145px] flex items-center justify-center">
      {/* Dark Tablet Dashboard */}
      <div className="w-[126px] h-[96px] rounded-lg bg-[#0D1117] p-[4px] shadow-[0_14px_28px_rgba(0,0,0,0.3)] border border-white/10 -translate-x-2 -translate-y-1">
        <div className="w-full h-full rounded-[5px] bg-[#111827] p-2 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between">
            <span className="text-[6px] font-bold text-emerald-400">NETGUARD // LIVE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          {/* Mini SVG traffic chart */}
          <svg viewBox="0 0 100 34" className="w-full h-9 overflow-visible">
            <defs>
              <linearGradient id="ngGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 28 L14 22 L28 24 L42 10 L56 16 L70 6 L84 14 L100 8 L100 34 L0 34 Z"
              fill="url(#ngGrad)"
            />
            <path
              d="M0 28 L14 22 L28 24 L42 10 L56 16 L70 6 L84 14 L100 8"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <div className="grid grid-cols-2 gap-1">
            <div className="bg-slate-800/90 rounded px-1 py-0.5">
              <div className="text-[4.5px] text-slate-400">PACKETS</div>
              <div className="text-[6px] font-bold text-white">14.2k/s</div>
            </div>
            <div className="bg-slate-800/90 rounded px-1 py-0.5">
              <div className="text-[4.5px] text-slate-400">THREATS</div>
              <div className="text-[6px] font-bold text-emerald-400">0 BLOCKED</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Mobile Monitor */}
      <div className="absolute right-0 bottom-2 w-[52px] h-[88px] rounded-[10px] bg-[#0B0F17] p-[3px] shadow-xl border border-white/15">
        <div className="w-full h-full rounded-[7px] bg-[#141C2B] p-1.5 flex flex-col justify-between text-left">
          <div>
            <div className="text-[5px] font-bold text-emerald-400">SHIELD ON</div>
            <div className="mt-1 h-1.5 w-full rounded bg-slate-700 overflow-hidden">
              <div className="h-full w-4/5 bg-emerald-400 rounded" />
            </div>
            <div className="mt-1 text-[4.5px] text-slate-300">12ms ping</div>
          </div>
          <div className="space-y-1">
            <div className="h-2 rounded bg-slate-800 border-l-2 border-emerald-400" />
            <div className="h-2 rounded bg-slate-800 border-l-2 border-amber-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CivicOSMockup() {
  return (
    <div className="relative w-full h-[145px] flex items-center justify-center">
      {/* Smart City Map Tablet */}
      <div className="w-[106px] h-[124px] rounded-xl bg-[#18181B] p-[4px] shadow-[0_14px_28px_rgba(0,0,0,0.26)] -translate-x-3">
        <div className="w-full h-full rounded-[8px] bg-[#F3F4F6] overflow-hidden relative p-1.5 flex flex-col justify-between text-left">
          {/* City grid background */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-90">
            <rect width="100" height="100" fill="#EFF3F8" />
            <path d="M0 25 H100 M0 55 H100 M0 80 H100 M25 0 V100 M60 0 V100 M85 0 V100" stroke="#D7DFE9" strokeWidth="2.5" />
            {/* Emergency route */}
            <path
              d="M18 76 L42 54 L60 54 L78 24"
              fill="none"
              stroke="#EA4E45"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 76 L26 28 L60 28"
              fill="none"
              stroke="#2E63EB"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <circle cx="18" cy="76" r="4.5" fill="#2E63EB" />
            <circle cx="78" cy="24" r="5" fill="#EA4E45" />
            <circle cx="42" cy="54" r="3" fill="#10B981" />
          </svg>
          <div className="relative z-10 flex items-center justify-between bg-white/95 rounded px-1.5 py-0.5 shadow-2xs">
            <span className="text-[5.5px] font-extrabold text-slate-900">CIVICOS AI</span>
            <span className="text-[4.5px] font-bold text-rose-600">ROUTE #1</span>
          </div>
          <div className="relative z-10 bg-white/95 rounded p-1 shadow-2xs">
            <div className="text-[5px] font-bold text-slate-800">ETA: 4m 12s</div>
            <div className="text-[4.5px] text-slate-500">Traffic + Hospital Sync</div>
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Agent Card */}
      <div className="absolute right-0 bottom-2 w-[54px] h-[94px] rounded-[10px] bg-[#141414] p-[3px] shadow-xl">
        <div className="w-full h-full rounded-[7px] bg-white p-1.5 flex flex-col justify-between text-left">
          <div>
            <div className="text-[5px] font-extrabold text-rose-600">DISPATCH</div>
            <div className="mt-1 space-y-1">
              <div className="rounded bg-slate-100 p-1">
                <div className="text-[4.5px] font-bold text-slate-800">Traffic</div>
                <div className="text-[4px] text-emerald-600">Cleared</div>
              </div>
              <div className="rounded bg-slate-100 p-1">
                <div className="text-[4.5px] font-bold text-slate-800">ER Beds</div>
                <div className="text-[4px] text-blue-600">6 Open</div>
              </div>
            </div>
          </div>
          <div className="h-2.5 rounded bg-[#EA4E45] flex items-center justify-center">
            <span className="text-[4.5px] font-bold text-white">ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoonKnightMockup() {
  return (
    <div className="relative w-full h-[145px] flex items-center justify-center">
      {/* Left tall dark phone */}
      <div className="w-[58px] h-[112px] rounded-[11px] bg-[#0B0D14] p-[3px] shadow-[0_14px_26px_rgba(0,0,0,0.34)] border border-white/15 -translate-x-4 -translate-y-2">
        <div className="w-full h-full rounded-[8px] bg-gradient-to-b from-[#131829] to-[#0D101B] p-1.5 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between">
            <span className="text-[5px] font-bold text-indigo-300">MOONKNIGHT</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          </div>
          {/* Glowing Lunar Orb */}
          <div className="mx-auto my-1 w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-400 to-sky-300 flex items-center justify-center shadow-[0_0_12px_rgba(129,140,248,0.6)]">
            <div className="w-4 h-4 rounded-full bg-[#131829]/80 translate-x-1" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-indigo-500/30" />
            <div className="h-1.5 w-4/5 rounded bg-slate-700" />
            <div className="h-2 w-full rounded bg-indigo-500/80" />
          </div>
        </div>
      </div>

      {/* Right tilted dark phone */}
      <div className="w-[56px] h-[102px] rounded-[11px] bg-[#0B0D14] p-[3px] shadow-xl border border-white/15 translate-x-4 translate-y-3 rotate-[8deg]">
        <div className="w-full h-full rounded-[8px] bg-[#111524] p-1.5 flex flex-col justify-between text-left">
          <div>
            <div className="text-[5px] font-bold text-white">AI CORE</div>
            <div className="text-[4px] text-indigo-300">Context Ready</div>
          </div>
          <div className="w-7 h-7 mx-auto rounded-full border-2 border-indigo-400/70 flex items-center justify-center">
            <span className="text-[6px] font-bold text-indigo-200">98%</span>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 rounded bg-slate-700" />
            <div className="h-1.5 w-3/4 rounded bg-indigo-400/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
