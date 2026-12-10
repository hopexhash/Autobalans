"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { appointmentHref } from "@/content/site";

type Mode = "spoor" | "camber";

const EXAGGERATE = 6; // angles are drawn ×6 so small deviations are visible
const TOLERANCE = 0.25; // illustrative only – real specs differ per vehicle

const modes: Record<
  Mode,
  { title: string; view: string; explain: string; plus: string; minus: string }
> = {
  spoor: {
    title: "Spoor",
    view: "Bovenaanzicht vooras",
    explain:
      "Spoor is de hoek waarin de wielen ten opzichte van elkaar naar binnen of naar buiten wijzen, gezien van bovenaf.",
    plus: "Toespoor: de voorkanten van de wielen wijzen naar elkaar toe. Te veel toespoor geeft extra slijtage aan de buitenzijde van de band.",
    minus:
      "Uitspoor: de voorkanten wijzen van elkaar af. Te veel uitspoor geeft extra slijtage aan de binnenzijde en een onrustiger rechtuitstabiliteit.",
  },
  camber: {
    title: "Camber",
    view: "Vooraanzicht vooras",
    explain:
      "Camber is de kanteling van het wiel ten opzichte van de verticaal, gezien van voren.",
    plus: "Positieve camber: de bovenkant van het wiel kantelt naar buiten. Te veel positieve camber geeft extra slijtage aan de buitenschouder.",
    minus:
      "Negatieve camber: de bovenkant kantelt naar binnen. Te veel negatieve camber geeft extra slijtage aan de binnenschouder.",
  },
};

/** Tyre footprint showing where wear concentrates (inner = towards the car). */
function WearStrip({ mode, value }: { mode: Mode; value: number }) {
  const intensity = Math.min(1, Math.max(0, (Math.abs(value) - TOLERANCE) / 2.2));
  // For the LEFT wheel the outer shoulder is on the left of the strip.
  // spoor:  toe-in (+) → outer shoulder; toe-out (−) → inner shoulder
  // camber: positive (+) → outer shoulder; negative (−) → inner shoulder
  const side = value > 0 ? "outer" : "inner";
  return (
    <div className="relative">
      <div className="flex justify-between font-mono text-[0.6rem] tracking-[0.2em] text-mist uppercase">
        <span>Buiten</span>
        <span>Slijtagebeeld band</span>
        <span>Binnen</span>
      </div>
      <div className="relative mt-2 h-16 overflow-hidden bg-[#141518]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_18%,#050506_18%_21%)]" />
        <motion.div
          className="absolute inset-y-0 w-[38%]"
          style={{
            left: side === "outer" ? 0 : "auto",
            right: side === "inner" ? 0 : "auto",
            background: `linear-gradient(${side === "outer" ? "90deg" : "270deg"}, rgb(255 31 46 / 0.85), transparent)`,
          }}
          animate={{ opacity: intensity }}
          transition={{ duration: 0.3 }}
        />
        {mode === "spoor" && (
          <motion.div
            className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_8px,rgb(255_255_255/0.22)_8px_10px)]"
            animate={{ opacity: intensity * 0.8 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </div>
      {mode === "spoor" && (
        <p className="mt-2 text-xs text-mist">Bij afwijkend spoor ontstaat vaak ook een ‘veervormig’ (zaagtand) slijtagepatroon.</p>
      )}
    </div>
  );
}

function SpoorDiagram({ value }: { value: number }) {
  const a = value * EXAGGERATE;
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true" fill="none">
      <path d="M300 20V400" stroke="#ff1f2e" strokeDasharray="8 8" />
      <text x="300" y="16" textAnchor="middle" fill="#8c929b" fontSize="12" fontFamily="var(--font-mono)" letterSpacing="2">
        RIJRICHTING ↑
      </text>
      {/* axle and body outline */}
      <path d="M150 230H450" stroke="#2a2e35" strokeWidth="6" />
      <path d="M200 60 C200 40 400 40 400 60 L410 400 M190 400 L200 60" stroke="#2a2e35" strokeWidth="2" />
      {[
        { x: 140, rot: a },
        { x: 460, rot: -a },
      ].map((w, i) => (
        <g key={i} transform={`translate(${w.x} 230)`}>
          <path d="M0 -150V150" stroke="#c9cdd3" strokeOpacity=".25" strokeDasharray="4 6" />
          <motion.g animate={{ rotate: w.rot }} transition={{ type: "spring", stiffness: 120, damping: 16 }}>
            <rect x="-30" y="-80" width="60" height="160" rx="12" fill="#0b0c0f" stroke="#c9cdd3" strokeWidth="2" />
            {Array.from({ length: 10 }, (_, j) => (
              <path key={j} d={`M-22 ${-66 + j * 14.5}h44`} stroke="#2a2e35" strokeWidth="4" />
            ))}
            <path d="M0 -130V130" stroke="#ff1f2e" strokeWidth="2" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

function CamberDiagram({ value }: { value: number }) {
  const a = value * EXAGGERATE;
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true" fill="none">
      {/* road */}
      <path d="M20 370H580" stroke="#c9cdd3" strokeOpacity=".4" strokeWidth="2" />
      <path d="M150 220H450" stroke="#2a2e35" strokeWidth="6" />
      <path d="M210 120 L390 120 L430 220 L170 220Z" stroke="#2a2e35" strokeWidth="2" />
      {[
        // left wheel (viewed from the front): positive camber → top tilts outward (to the left = negative rotation)
        { x: 140, rot: -a },
        { x: 460, rot: a },
      ].map((w, i) => (
        <g key={i} transform={`translate(${w.x} 370)`}>
          <path d="M0 0V-300" stroke="#c9cdd3" strokeOpacity=".25" strokeDasharray="4 6" />
          <motion.g
            animate={{ rotate: w.rot }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            style={{ originX: "50%", originY: "100%" }}
          >
            <rect x="-34" y="-300" width="68" height="300" rx="14" fill="#0b0c0f" stroke="#c9cdd3" strokeWidth="2" />
            <rect x="-34" y="-215" width="68" height="130" fill="#1d2025" />
            <path d="M0 -320V0" stroke="#ff1f2e" strokeWidth="2" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

function formatDeg(v: number) {
  const sign = v > 0.0001 ? "+" : v < -0.0001 ? "−" : "";
  const abs = Math.abs(v);
  const d = Math.floor(abs);
  const m = Math.round((abs - d) * 60);
  return `${sign}${d}°${String(m).padStart(2, "0")}′`;
}

const symptoms = [
  { title: "Auto trekt naar links of rechts", icon: "M4 12h12m-4-4 4 4-4 4M20 5v14" },
  { title: "Stuur staat niet recht", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-8 9h5l3 3 3-3h5" },
  { title: "Ongelijkmatige bandenslijtage", icon: "M6 3h12v18H6zM9 3v18M12 7l3 2-3 2 3 2-3 2" },
  { title: "Minder stabiele wegligging", icon: "M3 17c3-6 6 2 9-4s6 2 9-4" },
];

export function AlignmentLab({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  const [mode, setMode] = useState<Mode>("spoor");
  const [values, setValues] = useState<Record<Mode, number>>({ spoor: 1.2, camber: -1.4 });
  const value = values[mode];
  const ok = Math.abs(value) <= TOLERANCE;
  const sliderId = useId();
  const info = modes[mode];

  return (
    <section id="symptomen" aria-labelledby="alignment-title" className="relative overflow-hidden bg-night py-28 md:py-36 3xl:py-44">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-8">
              Uitlijnen
            </Eyebrow>
            <RevealLines
              as={headingLevel}
              id="alignment-title"
              className="font-display text-h2"
              lines={[
                "Waar elke",
                <>
                  graad <span className="text-red">telt.</span>
                </>,
              ]}
            />
          </div>
          <FadeIn className="self-end lg:col-span-5">
            <p className="text-lead text-silver">
              Wieluitlijning gaat over hoeken van soms maar een fractie van een graad. Kleine afwijkingen ontstaan
              ongemerkt – door een stoeprand, een flinke kuil of werk aan de ophanging – en hebben invloed op
              stabiliteit, comfort en bandenslijtage.
            </p>
          </FadeIn>
        </div>

        {/* Symptoms */}
        <ul className="mt-16 grid border-t border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {symptoms.map((s, i) => (
            <FadeIn
              as="li"
              key={s.title}
              delay={i * 0.08}
              className="group relative flex items-start gap-5 border-b border-white/10 py-8 pr-6 sm:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0 xl:not-first:pl-8 sm:[&:nth-child(even)]:pl-8"
            >
              <span className="font-mono text-xs text-red">0{i + 1}</span>
              <div>
                <svg viewBox="0 0 24 24" className="mb-5 h-7 w-7 text-silver transition-colors group-hover:text-red" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
                <h3 className="text-lg leading-snug font-semibold text-white">{s.title}</h3>
              </div>
              <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
            </FadeIn>
          ))}
        </ul>

        {/* Simulator */}
        <FadeIn className="mt-20 grid overflow-hidden bg-graphite ring-1 ring-white/[0.06] lg:grid-cols-12">
          <div className="relative border-b border-white/[0.06] p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div role="tablist" aria-label="Kies uitlijnhoek" className="inline-flex bg-ink p-1">
                {(Object.keys(modes) as Mode[]).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    type="button"
                    aria-selected={mode === m}
                    aria-controls="alignment-panel"
                    onClick={() => setMode(m)}
                    className={cn(
                      "min-h-11 px-5 font-mono text-[0.7rem] tracking-[0.18em] uppercase transition-colors",
                      mode === m ? "bg-red text-white" : "text-silver hover:text-white",
                    )}
                  >
                    {modes[m].title}
                  </button>
                ))}
              </div>
              <span className="eyebrow text-mist">{info.view}</span>
            </div>
            <div id="alignment-panel" role="tabpanel" className="mt-6 aspect-[600/420] w-full">
              {mode === "spoor" ? <SpoorDiagram value={value} /> : <CamberDiagram value={value} />}
            </div>
            <p className="mt-2 font-mono text-[0.62rem] tracking-wider text-mist">
              Illustratieve simulatie · hoeken ×{EXAGGERATE} vergroot weergegeven
            </p>
          </div>

          <div className="flex flex-col gap-8 p-6 sm:p-10 lg:col-span-5">
            <div>
              <h3 className="font-display-narrow text-2xl text-white">{info.title}</h3>
              <p className="mt-3 leading-relaxed text-silver">{info.explain}</p>
            </div>

            <div>
              <div className="flex items-end justify-between">
                <label htmlFor={sliderId} className="eyebrow text-mist">
                  Afwijking
                </label>
                <output htmlFor={sliderId} className="font-mono text-4xl tabular-nums text-white">
                  {formatDeg(value)}
                </output>
              </div>
              <input
                id={sliderId}
                type="range"
                min={-3}
                max={3}
                step={0.05}
                value={value}
                onChange={(e) => setValues((v) => ({ ...v, [mode]: Number(e.target.value) }))}
                aria-valuetext={formatDeg(value)}
                className="mt-4 h-11 w-full cursor-pointer accent-red"
              />
              <div className="flex justify-between font-mono text-[0.6rem] tracking-widest text-mist uppercase">
                <span>{mode === "spoor" ? "Uitspoor" : "Negatief"}</span>
                <span>0°</span>
                <span>{mode === "spoor" ? "Toespoor" : "Positief"}</span>
              </div>
            </div>

            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 font-mono text-xs tracking-[0.16em] uppercase transition-colors",
                ok ? "bg-white text-ink" : "bg-red/15 text-red",
              )}
              aria-live="polite"
            >
              <span className={cn("h-2 w-2 rounded-full", ok ? "bg-ink" : "bg-red")} aria-hidden="true" />
              {ok ? "Binnen tolerantie – wielen staan recht" : "Afwijking – uitlijning aanbevolen"}
            </div>

            <p className="text-sm leading-relaxed text-silver">{ok
                ? "De wielen staan binnen de tolerantie: het slijtagebeeld is gelijkmatig en de auto loopt rechtuit."
                : value > 0
                  ? info.plus
                  : info.minus}</p>

            <WearStrip mode={mode} value={value} />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="ghost"
                icon="none"
                onClick={() => setValues((v) => ({ ...v, [mode]: 0 }))}
                still
              >
                Uitlijnen naar 0°
              </Button>
              <Button href={appointmentHref} icon="phone">
                Bel voor een afspraak
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-mist">
              Fabriekswaarden en toleranties verschillen per auto. Bij een uitlijning worden de hoeken gemeten en
              afgesteld volgens de specificaties van uw voertuig.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
