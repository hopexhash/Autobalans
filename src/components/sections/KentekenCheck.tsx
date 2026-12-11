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

/** Fields used from RDW "Gekentekende voertuigen". All values arrive as strings. */
type Vehicle = { kenteken: string } & Partial<
  Record<
    | "merk"
    | "handelsbenaming"
    | "voertuigsoort"
    | "inrichting"
    | "eerste_kleur"
    | "tweede_kleur"
    | "datum_eerste_toelating"
    | "datum_eerste_tenaamstelling_in_nederland"
    | "vervaldatum_apk"
    | "catalogusprijs"
    | "aantal_deuren"
    | "aantal_zitplaatsen"
    | "aantal_cilinders"
    | "cilinderinhoud"
    | "massa_ledig_voertuig"
    | "massa_rijklaar"
    | "toegestane_maximum_massa_voertuig"
    | "maximum_massa_trekken_ongeremd"
    | "maximum_trekken_massa_geremd"
    | "lengte"
    | "breedte"
    | "hoogte_voertuig"
    | "wielbasis"
    | "europese_voertuigcategorie"
    | "zuinigheidsclassificatie"
    | "tellerstandoordeel"
    | "jaar_laatste_registratie_tellerstand"
    | "wam_verzekerd"
    | "openstaande_terugroepactie_indicator"
    | "export_indicator"
    | "taxi_indicator",
    string
  >
>;
/** Fields used from RDW "Brandstof" (one row per fuel; hybrids have two). */
type Fuel = Partial<
  Record<
    | "brandstof_omschrijving"
    | "nettomaximumvermogen"
    | "netto_max_vermogen_elektrisch"
    | "nominaal_continu_maximumvermogen"
    | "brandstofverbruik_gecombineerd"
    | "co2_uitstoot_gecombineerd"
    | "emissiecode_omschrijving"
    | "elektrisch_verbruik_enkel_elektrisch_wltp"
    | "actie_radius_enkel_elektrisch_wltp",
    string
  >
>;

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

/** Brand names: short ones stay uppercase (BMW, KIA, MG); others "Mercedes-Benz", "Land Rover" */
function brand(value?: string) {
  if (!value) return null;
  if (value.length <= 3) return value.toUpperCase();
  return value.toLowerCase().replace(/(^|[\s-])\p{L}/gu, (m) => m.toUpperCase());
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
      {/* Desktop: the plate sits level with the headline block; once a car is
          shown, both columns align to the top so the result reads downwards. */}
      <div
        className={`container-wide grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 ${
          state.status === "done" ? "lg:items-start" : "lg:items-center"
        }`}
      >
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
          <form onSubmit={onSubmit} noValidate className="mx-auto flex max-w-[20rem] flex-col gap-3 sm:max-w-xl sm:flex-row lg:mx-0 lg:max-w-[46rem] lg:flex-col lg:gap-5">
            <label htmlFor={inputId} className="sr-only">
              Kenteken
            </label>
            <div className="flex h-14 min-w-0 shrink-0 overflow-hidden rounded-md border-[3px] border-[#0b0c0f] bg-[#e4b53f] focus-within:ring-2 focus-within:ring-[#0b0c0f]/30 focus-within:ring-offset-2 sm:h-16 sm:flex-1 lg:h-28 lg:flex-none lg:rounded-lg lg:border-4 xl:h-32">
              {/* EU band, as on a Dutch number plate */}
              <span aria-hidden="true" className="flex w-10 shrink-0 flex-col items-center justify-between bg-[#334a98] pt-1.5 pb-1 sm:w-12 lg:w-16 lg:pt-2.5 lg:pb-2 xl:w-20">
                <svg viewBox="0 0 20 16" className="w-7 sm:w-8 lg:w-11 xl:w-13" fill="#f1c232">
                  <path d="M10.00 0.80l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M13.10 1.63l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M15.37 3.90l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M16.20 7.00l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M15.37 10.10l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M13.10 12.37l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M10.00 13.20l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M6.90 12.37l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M4.63 10.10l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M3.80 7.00l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M4.63 3.90l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" /><path d="M6.90 1.63l.29.9h.95l-.77.56.3.9-.77-.56-.77.56.3-.9-.77-.56h.95z" />
                </svg>
                <span className="font-sans text-[0.95rem] leading-none font-medium text-snow sm:text-[1.1rem] lg:text-[1.6rem] xl:text-[1.9rem]">NL</span>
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
                className="w-full min-w-0 flex-1 bg-transparent px-4 text-center font-display text-2xl tracking-[0.12em] text-[#0b0c0f] uppercase placeholder:text-[#0b0c0f]/30 focus:outline-none sm:text-3xl lg:text-6xl xl:text-7xl"
              />
            </div>
            <Button type="submit" icon="arrow" disabled={state.status === "loading"} className="h-14 sm:h-16 lg:h-20 lg:w-80 lg:self-start">
              {state.status === "loading" ? "Zoeken…" : "Zoek mijn auto"}
            </Button>
          </form>

          <div id={statusId} aria-live="polite" className="mt-6 empty:hidden">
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

const nl = new Intl.NumberFormat("nl-NL");
const longDate = (d: Date) => d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
const shortDate = (d: Date) => d.toLocaleDateString("nl-NL", { day: "2-digit", month: "2-digit", year: "numeric" });
const monthYear = (d: Date) => d.toLocaleDateString("nl-NL", { month: "long", year: "numeric" });

/** A positive number from an RDW string field, or null */
function num(value?: string) {
  const n = Number(value);
  return value != null && value !== "" && Number.isFinite(n) && n > 0 ? n : null;
}
const unit = (value: string | undefined, suffix: string) => {
  const n = num(value);
  return n ? `${nl.format(Math.round(n))} ${suffix}` : null;
};
const power = (kw: number | null) => (kw ? `${Math.round(kw)} kW / ${Math.round(kw * 1.36)} pk` : null);
const yesNo = (value?: string) => (value === "Ja" ? "Ja" : value === "Nee" ? "Nee" : null);
/** RDW uses placeholders like "Niet geregistreerd" / "N.v.t." for empty values */
function clean(value?: string) {
  if (!value || /^(niet geregistreerd|n\.v\.t\.?|onbekend)$/i.test(value.trim())) return undefined;
  return value;
}

const euro = (value?: string) => (!value ? null : /^\d$/.test(value) ? `Euro ${value}` : value);

type Row = [label: string, value: string | null];

function VehicleCard({ result }: { result: Result }) {
  const { vehicle: v, fuel } = result;
  const name = [brand(v.merk), v.handelsbenaming].filter(Boolean).join(" ");
  const firstAdmission = rdwDate(v.datum_eerste_toelating);
  const firstInNl = rdwDate(v.datum_eerste_tenaamstelling_in_nederland);
  const apk = rdwDate(v.vervaldatum_apk);
  // Imported when it was registered abroad first (more than a month before its first Dutch registration)
  const imported = firstAdmission && firstInNl ? firstInNl.getTime() - firstAdmission.getTime() > 31 * 864e5 : null;
  const price = num(v.catalogusprijs);

  const fuels = [...new Set(fuel.map((f) => title(f.brandstof_omschrijving)).filter(Boolean))].join(" / ");
  const combustion = fuel.find((f) => !/elektriciteit/i.test(f.brandstof_omschrijving ?? ""));
  const electric = fuel.find((f) => /elektriciteit/i.test(f.brandstof_omschrijving ?? ""));
  const engineKw = num(combustion?.nettomaximumvermogen) ?? num(electric?.nettomaximumvermogen);
  const electricKw = electric
    ? num(electric.netto_max_vermogen_elektrisch) ?? num(electric.nominaal_continu_maximumvermogen)
    : null;
  const pick = (key: keyof Fuel) => fuel.map((f) => f[key]).find((x) => num(x) || (x && !/^\d/.test(x)));

  const colour = [title(clean(v.eerste_kleur)), title(clean(v.tweede_kleur))].filter(Boolean).join(" / ");
  const kw = engineKw ?? electricKw;

  const summary = [
    price ? (
      <>
        Dit voertuig had een nieuwprijs van <strong className="text-white">€&nbsp;{nl.format(price)}</strong>
      </>
    ) : null,
    firstInNl ? (
      imported ? (
        <>
          is in {monthYear(firstInNl)} <strong className="text-white">geïmporteerd</strong> naar Nederland
        </>
      ) : (
        <>is in {monthYear(firstInNl)} nieuw in Nederland op kenteken gezet</>
      )
    ) : null,
  ].filter(Boolean);

  const groups: Array<[string, Row[]]> = [
    [
      "Algemene informatie",
      [
        ["Merk", brand(v.merk)],
        ["Type", v.handelsbenaming ?? null],
        ["Soort", title(v.voertuigsoort)],
        ["Carrosserie", title(v.inrichting)],
        ["Kleur", colour || null],
        ["Bouwjaar", firstAdmission ? shortDate(firstAdmission) : null],
        ["Eerste toelating NL", firstInNl ? shortDate(firstInNl) : null],
        ["Importauto", imported == null ? null : imported ? "Ja" : "Nee"],
        ["Nieuwprijs", price ? `€\u00a0${nl.format(price)}` : null],
        ["Deuren", num(v.aantal_deuren) ? String(num(v.aantal_deuren)) : null],
        ["Zitplaatsen", num(v.aantal_zitplaatsen) ? String(num(v.aantal_zitplaatsen)) : null],
      ],
    ],
    [
      "Motor & verbruik",
      [
        ["Brandstof", fuels || null],
        ["Vermogen", power(engineKw)],
        ["Vermogen elektromotor", combustion && electric ? power(electricKw) : null],
        ["Cilinders", num(v.aantal_cilinders) ? String(num(v.aantal_cilinders)) : null],
        ["Cilinderinhoud", unit(v.cilinderinhoud, "cc")],
        ["Verbruik (gecombineerd)", num(pick("brandstofverbruik_gecombineerd")) ? `${String(num(pick("brandstofverbruik_gecombineerd"))).replace(".", ",")} l/100 km` : null],
        ["CO₂-uitstoot", unit(pick("co2_uitstoot_gecombineerd"), "g/km")],
        ["Elektrische actieradius", unit(pick("actie_radius_enkel_elektrisch_wltp"), "km")],
        ["Emissieklasse", euro(pick("emissiecode_omschrijving"))],
        ["Energielabel", clean(v.zuinigheidsclassificatie) ?? null],
      ],
    ],
    [
      "Gewicht & afmetingen",
      [
        ["Leeg gewicht", unit(v.massa_ledig_voertuig, "kg")],
        ["Rijklaar gewicht", unit(v.massa_rijklaar, "kg")],
        ["Max. toegestaan gewicht", unit(v.toegestane_maximum_massa_voertuig, "kg")],
        ["Trekgewicht geremd", unit(v.maximum_trekken_massa_geremd, "kg")],
        ["Trekgewicht ongeremd", unit(v.maximum_massa_trekken_ongeremd, "kg")],
        ["Lengte", unit(v.lengte, "cm")],
        ["Breedte", unit(v.breedte, "cm")],
        ["Hoogte", unit(v.hoogte_voertuig, "cm")],
        ["Wielbasis", unit(v.wielbasis, "cm")],
      ],
    ],
    [
      "Status",
      [
        ["APK geldig tot", apk ? longDate(apk) : null],
        ["Verzekerd (WAM)", yesNo(v.wam_verzekerd)],
        ["Openstaande terugroepactie", yesNo(v.openstaande_terugroepactie_indicator)],
        [
          "Kilometerstand",
          clean(v.tellerstandoordeel)
            ? `${clean(v.tellerstandoordeel)}${num(v.jaar_laatste_registratie_tellerstand) ? ` (laatst geregistreerd ${v.jaar_laatste_registratie_tellerstand})` : ""}`
            : null,
        ],
        ["Taxi", yesNo(v.taxi_indicator) === "Ja" ? "Ja" : null],
        ["Geëxporteerd", yesNo(v.export_indicator) === "Ja" ? "Ja" : null],
      ],
    ],
  ];

  return (
    <div className="rounded-2xl bg-night p-6 ring-1 ring-white/10 md:p-8">
      <p className="eyebrow text-mist">{formatPlate(normalise(v.kenteken))}</p>
      <p className="mt-3 font-display text-[clamp(1.6rem,4vw,2.4rem)] leading-tight text-white">{name || "Onbekend model"}</p>
      {(summary.length > 0 || kw) && (
        <p className="mt-4 max-w-2xl text-silver">
          {summary.length === 2 ? (
            <>
              {summary[0]} en {summary[1]}.
            </>
          ) : summary.length === 1 ? (
            <>
              {price ? summary[0] : <>Deze auto {summary[0]}</>}.
            </>
          ) : null}
          {kw ? (
            <>
              {" "}
              Het maximale vermogen is <strong className="text-white">{Math.round(kw * 1.36)} pk</strong>.
            </>
          ) : null}
        </p>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10">
        {groups.map(([heading, rows]) => {
          const shown = rows.filter((row): row is [string, string] => Boolean(row[1]));
          if (!shown.length) return null;
          return (
            <section key={heading}>
              <h3 className="eyebrow border-b border-white/15 pb-3 text-white">{heading}</h3>
              <dl>
                {shown.map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4 border-b border-white/10 py-3 text-[0.95rem]">
                    <dt className="text-mist">{label}</dt>
                    <dd className="text-white">{val}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
      </div>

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
      <p className="mt-6 text-xs text-mist">Voertuiggegevens: RDW Open Data. Aan deze gegevens kunnen geen rechten worden ontleend.</p>
    </div>
  );
}
