import { RouteChooser } from "@/components/ui/RouteChooser";
import Link from "next/link";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";
import { Placeholder } from "@/components/ui/Placeholder";
import { business, fullAddress, navigation, services } from "@/content/site";

export function Footer() {
  return (
    <footer className="theme-dark relative overflow-hidden border-t border-white/[0.06] bg-night">
      <div className="container-wide grid gap-14 pt-20 pb-12 md:grid-cols-2 md:pt-28 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <Link href="/">
            <Logo />
          </Link>
          <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-mist">{business.description}</p>
        </div>

        <nav aria-label="Footer navigatie" className="xl:col-span-2">
          <h2 className="eyebrow mb-6 text-white">Navigatie</h2>
          <ul className="space-y-3 text-[0.95rem] text-silver">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-red">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Diensten" className="xl:col-span-3">
          <h2 className="eyebrow mb-6 text-white">Diensten</h2>
          <ul className="space-y-3 text-[0.95rem] text-silver">
            {services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-red">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="xl:col-span-3">
          <h2 className="eyebrow mb-6 text-white">Contact</h2>
          <address className="space-y-3 text-[0.95rem] not-italic text-silver">
            <div>{fullAddress ? <RouteChooser className="hover:text-white" /> : <Placeholder>Adres volgt</Placeholder>}</div>
            <p>
              {business.phoneE164 ? (
                <a href={`tel:${business.phoneE164}`} className="hover:text-red">
                  {business.phone}
                </a>
              ) : (
                <Placeholder>Telefoonnummer volgt</Placeholder>
              )}
            </p>
          </address>
          {business.social.length > 0 && (
            <ul className="mt-6 flex gap-5">
              {business.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="eyebrow text-silver hover:text-red">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="container-wide select-none">
        <div
          data-text="Autobalans"
          className="font-display text-outline translate-y-[18%] text-center text-[10.4vw] leading-none text-white/[0.07] before:content-[attr(data-text)] 3xl:text-[min(10.4vw,16rem)]"
        />
      </div>

      <div className="relative border-t border-white/[0.06] bg-night">
        <div className="container-wide flex flex-col gap-4 py-6 font-mono text-[0.68rem] tracking-[0.16em] text-mist uppercase md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {business.legalName ?? business.name}
            {business.kvk && <> · KvK {business.kvk}</>}
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">
              Gebouwd door{" "}
              <a href="https://wearehopi.nl" target="_blank" rel="noopener" className="text-silver underline decoration-1 underline-offset-4 hover:text-white">
                wearehopi.nl
              </a>
            </span>
          </p>
          <div className="flex gap-6">
            <Link href="/privacyverklaring" className="hover:text-white">
              Privacyverklaring
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
