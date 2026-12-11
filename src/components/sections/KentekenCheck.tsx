"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { appointmentHref, business } from "@/content/site";

/*
 * Kenteken-check: looks a Dutch registration up in the public RDW open data
 * (opendata.rdw.nl, no key needed) straight from the browser and shows the
 * car. Tyre sizes and prices are not in that data, so the visitor is asked to
 * call for advice and a price instead of being shown anything made up.
 */

const RDW = "https://opendata.rdw.nl/resource";
const VEHICLES = `${RDW}/m9d7-ebf2.json`; // Gekentekende voertuigen
const FUEL = `${RDW}/8ys7-d773.json`; // Brandstof

type Vehicle = {
  kenteken: string;
  merk?: string;
  handelsbenaming?: string;
  voertuigsoort?: string;
  inrichting?: string;
  eerste_kleur?: string;
  datum_eerste_toelating?: string;
  vervaldatum_apk?: string;
  aantal_deuren?: string;
  aantal_zitplaatsen?: string;
};
type Fuel = { brandstof_omschrijving?: string; nettomaximumvermogen?: string };

type Result = { vehicle: Vehicle; fuel: Fuel[] };
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "invalid" }
  | { status: "notfound"; plate: string }
  | { status: "error" }
  | { status: "done"; result: Result };

/** "ab-123-c" → "AB123C" */
function normalise(input: string) {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** "AB123C" → "AB-123-C", "AB1234" → "AB-12-34" (groups split where letters and digits meet) */
export function formatPlate(plate: string) {
  const runs = plate.match(/[A-Z]+|[0-9]+/g) ?? [plate];
  if (runs.length === 2) {
    const i = runs[0].length === 4 ? 0 : 1;
    runs.splice(i, 1, runs[i].slice(0, 2), runs[i].slice(2));
  }
  return runs.join("-");
}

/** RDW dates are "YYYYMMDD" */
function rdwDate(value?: string) {
  if (!value || !/^\d{8}$/.test(value)) return null;
  return new Date(Number(value.slice(0, 4)), Number(value.slice(4, 6)) - 1, Number(value.slice(6, 8)));
}

function title(value?: string) {
  if (!value) return null;
  const v = value.toLowerCase();
  return v.charAt(0).toUpperCase() + v.slice(1);
}

async function lookup(plate: string): Promise<Result | null> {
  const q = `?kenteken=${encodeURIComponent(plate)}`;
  const [vRes, fRes] = await Promise.all([fetch(VEHICLES + q), fetch(FUEL + q)]);
  if (!vRes.ok) throw new Error(`RDW ${vRes.status}`);
  const vehicles: Vehicle[] = await vRes.json();
  if (!vehicles.length) return null;
  const fuel: Fuel[] = fRes.ok ? await fRes.json() : [];
  return { vehicle: vehicles[0], fuel };
}

export function KentekenCheck() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const inputId = useId();
  const statusId = useId();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const plate = normalise(value);
    if (plate.length !== 6) {
      setState({ status: "invalid" });
      return;
    }
    setState({ status: "loading" });
    try {
      const result = await lookup(plate);
      setState(result ? { status: "done", result } : { status: "notfound", plate });
    } catch {
      setState({ status: "error" });
    }
  }

  return (
    <section id="kenteken" aria-labelledby="kenteken-title" className="bg-ink py-16 md:py-24">
      <div className="container-wide grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <Eyebrow>Kenteken-check</Eyebrow>
          <RevealLines
            as="h2"
            id="kenteken-title"
            className="mt-6 font-display text-h2 text-white"
            lines={["Welke auto", "rijdt u?"]}
          />
          <FadeIn delay={0.1}>
            <p className="text-lead mt-6 max-w-md text-silver">
              Vul uw kenteken in en zie direct welke auto bij ons langskomt. Daarna adviseren wij u graag over de
              banden die passen.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} className="min-w-0 lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor={inputId} className="sr-only">
              Kenteken
            </label>
            <div className="flex h-16 min-w-0 flex-1 overflow-hidden rounded-xl ring-2 ring-white ring-inset">
              <span
                aria-hidden="true"
                className="grid w-12 shrink-0 place-items-center bg-red font-sans text-sm font-semibold text-on-red"
              >
                NL
              </span>
              <input
                id={inputId}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="AB-123-C"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={10}
                size={1}
                aria-describedby={statusId}
                aria-invalid={state.status === "invalid" || undefined}
                className="w-full min-w-0 flex-1 bg-transparent px-4 font-display text-2xl tracking-[0.12em] text-white uppercase placeholder:text-mist/60 focus:outline-none sm:text-3xl"
              />
            </div>
            <Button type="submit" icon="arrow" disabled={state.status === "loading"} className="sm:h-16">
              {state.status === "loading" ? "Zoeken…" : "Zoek mijn auto"}
            </Button>
          </form>

          <div id={statusId} aria-live="polite" className="mt-6">
            {state.status === "invalid" && (
              <p className="text-silver">Vul een geldig Nederlands kenteken in, bijvoorbeeld AB-123-C.</p>
            )}
            {state.status === "notfound" && (
              <p className="text-silver">
                Geen auto gevonden met kenteken <strong className="text-white">{formatPlate(state.plate)}</strong>.
                Controleer het kenteken en probeer het opnieuw.
              </p>
            )}
            {state.status === "error" && (
              <p className="text-silver">
                Het kenteken kon nu niet worden opgezocht. Probeer het later opnieuw, of bel ons
                {business.phone ? ` op ${business.phone}` : ""}.
              </p>
            )}
            {state.status === "done" && <VehicleCard result={state.result} />}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function VehicleCard({ result }: { result: Result }) {
  const { vehicle, fuel } = result;
  const firstAdmission = rdwDate(vehicle.datum_eerste_toelating);
  const apk = rdwDate(vehicle.vervaldatum_apk);
  const fuels = [...new Set(fuel.map((f) => title(f.brandstof_omschrijving)).filter(Boolean))].join(" / ");
  const kw = fuel.map((f) => Number(f.nettomaximumvermogen)).find((n) => Number.isFinite(n) && n > 0);
  const name = [title(vehicle.merk), vehicle.handelsbenaming].filter(Boolean).join(" ");

  const rows: Array<[string, string | null]> = [
    ["Bouwjaar", firstAdmission ? String(firstAdmission.getFullYear()) : null],
    ["Brandstof", fuels || null],
    ["Vermogen", kw ? `${Math.round(kw * 1.36)} pk (${Math.round(kw)} kW)` : null],
    ["Carrosserie", title(vehicle.inrichting)],
    ["Kleur", title(vehicle.eerste_kleur)],
    ["APK geldig tot", apk ? apk.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }) : null],
  ];

  return (
    <div className="rounded-2xl bg-night p-6 ring-1 ring-white/10 md:p-8">
      <p className="eyebrow text-mist">{formatPlate(normalise(vehicle.kenteken))}</p>
      <p className="mt-3 font-display text-[clamp(1.6rem,4vw,2.4rem)] leading-tight text-white">{name || "Onbekend model"}</p>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        {rows
          .filter((row): row is [string, string] => Boolean(row[1]))
          .map(([label, val]) => (
            <div key={label}>
              <dt className="eyebrow text-mist">{label}</dt>
              <dd className="mt-1 text-white">{val}</dd>
            </div>
          ))}
      </dl>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="max-w-xl text-silver">
          Welke banden passen op uw {name || "auto"}? Bel ons met uw kenteken: wij zoeken de juiste bandenmaat
          voor u op en geven u direct een prijs.
        </p>
        <div className="mt-5">
          <Button href={appointmentHref} icon="phone">
            Bel voor bandenadvies
          </Button>
        </div>
      </div>
      <p className="mt-6 text-xs text-mist">Voertuiggegevens: RDW Open Data.</p>
    </div>
  );
}
