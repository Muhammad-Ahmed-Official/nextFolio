"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A looping "film" of the two agents at work. One clock drives every frame:
 * each element's position is a function of the time inside the current scene.
 */

const SCENE = 12; // seconds per agent

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Eased progress from 0 to 1 while the clock goes from a to b. */
const span = (t: number, a: number, b: number) => {
  const p = clamp((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const typed = (text: string, p: number) => text.slice(0, Math.round(text.length * p));

const scenes = [
  {
    name: "Counsel",
    steps: [[0, "Reading the question"], [2.6, "Choosing where to search"], [4, "Searching documents and statutes"], [7.4, "Checking the sources"], [9, "Answer ready, with its excerpt"]],
  },
  {
    name: "Cadence",
    steps: [[0, "Listening to the prompt"], [2.6, "Finding leads"], [4, "Verifying contacts"], [6.8, "Emailing and calling"], [9, "Meeting booked"]],
  },
] as const;

const card = { fill: "var(--bg)", stroke: "var(--line)", strokeWidth: 1.5 };
const hot = { fill: "var(--bg)", stroke: "var(--accent)", strokeWidth: 1.5 };

function Label({ x, y, children, size = 13, muted = false, accent = false, anchor = "middle" }: {
  x: number; y: number; children: React.ReactNode; size?: number; muted?: boolean; accent?: boolean; anchor?: "start" | "middle";
}) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fill={accent ? "var(--accent)" : muted ? "var(--muted)" : "var(--ink)"}>
      {children}
    </text>
  );
}

/** The agent: its eyes look at whatever it is working on. */
function Agent({ time, look, busy }: { time: number; look: [number, number]; busy: number }) {
  const bob = Math.sin(time * 2.2) * 3;
  const blink = time % 3.4 > 3.25 ? 0.15 : 1;
  const [lx, ly] = look;
  return (
    <g transform={`translate(200 ${152 + bob})`}>
      <circle r={58} fill="var(--accent)" opacity={0.07 + busy * 0.08} />
      <circle r={50} fill="none" stroke="var(--accent)" strokeWidth={2} strokeDasharray="18 60" opacity={busy} transform={`rotate(${time * 140})`} />
      <line x1={0} y1={-30} x2={0} y2={-42} stroke="var(--ink)" strokeWidth={2.5} />
      <circle cx={0} cy={-45} r={4 + busy * Math.abs(Math.sin(time * 6)) * 2} fill="var(--accent)" />
      <rect x={-42} y={-30} width={84} height={62} rx={24} fill="var(--ink)" />
      <rect x={-32} y={-18} width={64} height={34} rx={15} fill="var(--surface)" />
      {[-13, 13].map((x) => (
        <ellipse key={x} cx={x + lx * 6} cy={-1 + ly * 5} rx={5.5} ry={7 * blink} fill="var(--accent)" />
      ))}
      <rect x={-50} y={-8} width={6} height={18} rx={3} fill="var(--ink)" />
      <rect x={44} y={-8} width={6} height={18} rx={3} fill="var(--ink)" />
    </g>
  );
}

/** A dotted link with packets running along it. */
function Beam({ to, time, opacity, back = false }: { to: [number, number]; time: number; opacity: number; back?: boolean }) {
  const from = [200, 190];
  return (
    <g opacity={opacity}>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="2 6" />
      {[0, 0.5].map((offset) => {
        const p = (time * 0.9 + offset) % 1;
        const q = back ? 1 - p : p;
        return <circle key={offset} cx={mix(from[0], to[0], q)} cy={mix(from[1], to[1], q)} r={3.5} fill="var(--accent)" />;
      })}
    </g>
  );
}

function CounselScene({ t, time }: { t: number; time: number }) {
  const searching = span(t, 3.6, 4.4) * (1 - span(t, 8.6, 9.2));
  const scan = (t * 0.8) % 1;
  const reject = span(t, 7.4, 8.6);
  const answer = span(t, 9, 9.8);
  const toAgent = span(t, 2.2, 3);
  const look: [number, number] = t < 3 ? [0, -1] : t < 5.6 ? [-1, 0.8] : t < 9 ? [1, 0.8] : [0, 1];

  return (
    <g>
      {/* the question types in, then the agent takes it */}
      <g transform={`translate(200 ${mix(46, 130, toAgent)}) scale(${mix(1, 0.15, toAgent)})`} opacity={1 - span(t, 2.7, 3)}>
        <rect x={-164} y={-26} width={328} height={52} rx={16} {...card} />
        <Label x={0} y={5} size={14}>{typed("Can the tenant end the lease early?", span(t, 0.2, 2))}</Label>
      </g>

      <Beam to={[96, 238]} time={time} opacity={searching} back={t > 6} />
      <Beam to={[304, 238]} time={time} opacity={searching} back={t > 6} />

      {[["Case documents", 96], ["Statute law", 304]].map(([title, x], side) => (
        <g key={title} opacity={span(t, 3.4 + side * 0.3, 4.2 + side * 0.3)} transform={`translate(${x} 240)`}>
          <rect x={-72} y={0} width={144} height={108} rx={14} {...card} />
          <Label x={0} y={22} size={12}>{title}</Label>
          {[0, 1, 2, 3, 4].map((i) => {
            const found = i === (side ? 3 : 1) && t > 5.8 + side * 0.6;
            return <rect key={i} x={-54} y={36 + i * 13} width={[108, 92, 104, 80, 96][i]} height={6} rx={3} fill={found ? "var(--accent)" : "var(--line)"} />;
          })}
          {t > 4 && t < 7 && <rect x={-62} y={32 + scan * 66} width={124} height={2} fill="var(--accent)" opacity={0.8} />}
        </g>
      ))}

      {/* an off-topic result is thrown out */}
      {t > 7.2 && t < 9 && (
        <g transform={`translate(${304 + reject * 30} ${366 + reject * 46}) rotate(${reject * 22})`} opacity={1 - span(t, 8.2, 9)}>
          <rect x={-58} y={-14} width={116} height={28} rx={8} {...card} />
          <Label x={0} y={4} size={11} muted>✕ off-topic statute</Label>
        </g>
      )}

      <g opacity={answer} transform={`translate(0 ${(1 - answer) * 24 - 22})`}>
        <rect x={24} y={386} width={352} height={88} rx={16} {...hot} />
        <Label x={44} y={410} size={13} anchor="start">Answer</Label>
        {[0, 1].map((i) => (
          <rect key={i} x={44} y={420 + i * 13} width={[300, 230][i] * span(t, 9.5 + i * 0.4, 10.5 + i * 0.4)} height={6} rx={3} fill="var(--line)" />
        ))}
        <g opacity={span(t, 10.6, 11.1)}>
          <Label x={44} y={462} size={11} accent anchor="start">▍Cited: contract clause and official statute</Label>
        </g>
      </g>
    </g>
  );
}

function CadenceScene({ t, time }: { t: number; time: number }) {
  const toAgent = span(t, 2.2, 3);
  const leadsOut = span(t, 6.6, 7.2);
  const reach = span(t, 6.8, 7.4) * (1 - span(t, 8.8, 9.3));
  const booked = span(t, 9, 9.8);
  const look: [number, number] = t < 3 ? [0, -1] : t < 6.8 ? [Math.sin(t * 2.5), 0.8] : t < 9 ? [Math.sin(t * 3), 0.6] : [0, 1];

  return (
    <g>
      {/* a spoken prompt becomes text */}
      <g transform={`translate(200 ${mix(46, 130, toAgent)}) scale(${mix(1, 0.15, toAgent)})`} opacity={1 - span(t, 2.7, 3)}>
        <rect x={-164} y={-34} width={328} height={68} rx={16} {...card} />
        {Array.from({ length: 29 }, (_, i) => {
          const h = 4 + Math.abs(Math.sin(time * 7 + i * 0.9) * Math.sin(i * 0.37)) * 20 * (1 - span(t, 1.8, 2.2));
          return <rect key={i} x={-116 + i * 8} y={-14 - h / 2} width={3.5} height={h} rx={1.75} fill="var(--accent)" />;
        })}
        <Label x={0} y={22} size={13}>{typed("“Find clinic owners in Karachi”", span(t, 0.4, 2))}</Label>
      </g>

      {/* leads appear, get checked, and the one without contact details drops */}
      {[72, 200, 328].map((x, i) => {
        const appear = span(t, 3.4 + i * 0.35, 4 + i * 0.35);
        const checked = t > 4.8 + i * 0.5;
        const bad = i === 1;
        const drop = bad ? span(t, 6, 6.8) : 0;
        return (
          <g key={x} opacity={appear * (1 - drop) * (1 - leadsOut)} transform={`translate(${x} ${240 + (1 - appear) * 20 + drop * 60})`}>
            <rect x={-56} y={0} width={112} height={96} rx={14} {...(checked && !bad ? hot : card)} />
            <circle cx={0} cy={26} r={12} fill="var(--line)" />
            <rect x={-32} y={46} width={64} height={6} rx={3} fill="var(--line)" />
            <Label x={0} y={78} size={11} muted={bad || !checked} accent={checked && !bad}>
              {!checked ? "Checking…" : bad ? "✕ No contact" : "✓ Verified"}
            </Label>
          </g>
        );
      })}

      <Beam to={[104, 270]} time={time} opacity={reach} />
      <Beam to={[296, 270]} time={time} opacity={reach} />
      <g opacity={reach}>
        <g transform="translate(104 298)">
          <circle r={34} {...card} />
          <path d="M-17 -11h34v22h-34zM-17 -11l17 13l17 -13" fill="none" stroke="var(--ink)" strokeWidth={2} />
          <Label x={0} y={56} size={12}>Email sent</Label>
        </g>
        <g transform="translate(296 298)">
          {[0, 1, 2].map((i) => {
            const p = (time * 0.8 + i / 3) % 1;
            return <circle key={i} r={34 + p * 22} fill="none" stroke="var(--accent)" strokeWidth={1.5} opacity={1 - p} />;
          })}
          <circle r={34} {...hot} />
          <path d="M-11 -14c-6 3 -4 13 3 21s17 12 21 5l-8 -7l-5 4c-4 -2 -8 -6 -10 -10l5 -4z" fill="var(--accent)" />
          <Label x={0} y={72} size={12}>Calling…</Label>
        </g>
      </g>

      <g opacity={booked} transform={`translate(0 ${(1 - booked) * 24 - 22})`}>
        <rect x={60} y={250} width={280} height={186} rx={18} {...card} />
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
          <Label key={day} x={96 + i * 52} y={276} size={11} muted>{day}</Label>
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x={74 + (i % 5) * 52} y={288 + Math.floor(i / 5) * 36} width={44} height={28} rx={7} fill="var(--line)" opacity={0.55} />
        ))}
        <g transform={`translate(200 338) scale(${span(t, 9.9, 10.4)})`}>
          <rect x={-22} y={-14} width={44} height={28} rx={7} fill="var(--accent)" />
          <path d="M-8 0l6 6l11 -12" fill="none" stroke="var(--on-accent)" strokeWidth={3} strokeLinecap="round" />
        </g>
        <g opacity={span(t, 10.4, 10.9)}>
          <Label x={200} y={418} size={13} accent>Meeting on Google Calendar</Label>
        </g>
      </g>
    </g>
  );
}

export default function AgentFilm({ agent }: { agent: "counsel" | "cadence" }) {
  const index = agent === "counsel" ? 0 : 1;
  const ref = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [still, setStill] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Reduced motion: rest on a finished frame.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setTime(SCENE - 0.5);
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (still || !visible) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // Long gaps (a hidden tab) are capped so the story does not jump ahead.
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
      last = now;
      setTime((v) => v + dt);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [still, visible]);

  const t = time % SCENE;
  const scene = scenes[index];
  const step = [...scene.steps].reverse().find(([at]) => t >= at)![1];
  const busy = span(t, 2.8, 3.2) * (1 - span(t, 8.8, 9.2));
  const fade = span(t, 0, 0.35) * (1 - span(t, SCENE - 0.35, SCENE));
  const Scene = index === 0 ? CounselScene : CadenceScene;
  const lookAt: [number, number] =
    t < 3 ? [0, -1] : index === 0 ? (t < 5.6 ? [-1, 0.8] : t < 9 ? [1, 0.8] : [0, 1]) : t < 9 ? [Math.sin(t * 2.5), 0.8] : [0, 1];

  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-line bg-surface">
      <svg
        viewBox="0 8 400 448"
        className="block h-auto w-full font-sans"
        role="img"
        aria-label={
          index === 0
            ? "Animation of the Counsel agent searching case documents and statute law, then answering with a cited excerpt"
            : "Animation of the Cadence agent verifying leads, emailing and calling them, then booking a meeting"
        }
      >
        <g opacity={fade}>
          <Agent time={time} look={lookAt} busy={busy} />
          <Scene t={t} time={time} />
        </g>
      </svg>

      <div className="border-t border-line px-4 py-3">
        <p className="truncate font-mono text-xs">{step}</p>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
          <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${t / SCENE})` }} />
        </div>
      </div>
    </div>
  );
}
