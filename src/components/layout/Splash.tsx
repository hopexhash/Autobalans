import { LogoMark } from "./Logo";

/**
 * Opening screen with the Autobalans name, shown on every full page load
 * (including a reload). Pure CSS, so it never blocks the page: it plays for
 * about 1.5 s and then fades away. Client-side navigation does not replay it.
 */
export function Splash() {
  return (
    <div
      aria-hidden="true"
      className="splash theme-dark fixed inset-0 z-[90] grid place-items-center bg-ink"
    >
      <div className="flex flex-col items-center">
        <div className="splash-logo flex items-center gap-4 text-white sm:gap-5">
          <LogoMark className="splash-mark h-12 w-12 sm:h-16 sm:w-16" />
          <span className="font-display text-[clamp(2.2rem,9vw,4.5rem)] leading-none tracking-[0.04em]">
            Auto<span className="text-red">balans</span>
          </span>
        </div>
        <span className="splash-line mt-6 block h-[3px] w-full bg-red" />
      </div>
    </div>
  );
}
