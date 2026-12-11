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

const revealFlag = `document.documentElement.setAttribute("data-js","")`;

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
