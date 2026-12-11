/*
 * Scroll reveals without React: a few lines of plain JavaScript, inlined in
 * the page so they run before (and independently of) hydration.
 * - `revealFlag` (in <head>) marks the document as scripted; only then does the
 *   CSS hide content that is waiting to be revealed, so the site stays fully
 *   readable without JavaScript.
 * - `revealObserver` (end of <body>) marks `[data-reveal]` elements `data-in`
 *   once they scroll into view, including elements added later by client-side
 *   navigation.
 */

// Also stores the screen height once as --screen-h. Full-height sections use it
// instead of svh/lvh, which mobile browsers change while their address bar
// slides in and out; that made the hero photo rescale (jitter) while scrolling.
// It is only updated when the width changes (rotation, window resize).
const revealFlag = `(function(){var r=document.documentElement,w=0;r.setAttribute("data-js","");
function s(){if(innerWidth!==w){w=innerWidth;r.style.setProperty("--screen-h",innerHeight+"px")}}
s();addEventListener("resize",s)})()`;

const revealObserver = `(function(){
var d=document,r=d.documentElement;
if(!("IntersectionObserver" in window)){r.removeAttribute("data-js");return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute("data-in","");io.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});
var q=0;function scan(){q=0;d.querySelectorAll("[data-reveal]:not([data-in]):not([data-rv])").forEach(function(el){el.setAttribute("data-rv","");io.observe(el)})}
scan();new MutationObserver(function(){if(!q)q=requestAnimationFrame(scan)}).observe(d.body,{childList:true,subtree:true});
})()`;

export function RevealFlag() {
  return <script dangerouslySetInnerHTML={{ __html: revealFlag }} />;
}

export function RevealObserver() {
  return <script dangerouslySetInnerHTML={{ __html: revealObserver }} />;
}
