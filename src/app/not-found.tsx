import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[100svh] items-center bg-ink pt-[var(--header-h)]">
      <div className="container-wide">
        <p className="eyebrow text-red">Fout 404</p>
        <h1 className="mt-6 font-display text-mega">
          Van de baan<span className="text-red">.</span>
        </h1>
        <p className="text-lead mt-8 max-w-xl text-silver">
          Deze pagina bestaat niet (meer). Geen zorgen – wij brengen u weer op het juiste spoor.
        </p>
        <div className="mt-10 flex w-fit flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href="/">Naar de homepage</Button>
          <Button href="/contact" variant="ghost">
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}
