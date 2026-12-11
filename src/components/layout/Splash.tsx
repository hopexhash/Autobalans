import { LogoMark } from "./Logo";

/**
 * Opening screen with the Autobalans name, shown once per browser session.
 * Pure CSS (no JS needed to show or hide it), so it never blocks the page:
 * it plays for about 1.5 s and then fades away. The inline script hides it
 * straight away for visitors who already saw it in this session.
 */
const seenScript = `try{if(sessionStorage.getItem("ab-splash")){document.documentElement.dataset.splash="seen"}else{sessionStorage.setItem("ab-splash","1")}}catch(e){}`;

export function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      <div aria-hidden="true" className="splash theme-dark fixed inset-0 z-[90] grid place-items-center bg-ink">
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
    </>
  );
}
