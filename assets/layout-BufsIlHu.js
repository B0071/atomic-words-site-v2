(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function r(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(t){if(t.ep)return;t.ep=!0;const o=r(t);fetch(t.href,o)}})();const u="https://t.me/atomic_words_bot",c="https://t.me/atomic_words_bot?startapp",l="https://t.me/atomicwordstips",f="https://b0071.github.io/atomic-words-site/",i="/atomic-words-site-v2/",g=document.body.dataset.page,v=[["home","Home",i],["features","Features",`${i}features/`],["download","Download",`${i}download/`]],m=`<img src="${i}logo.svg" alt="" width="34" height="18">`;function w(){const e=v.map(([n,r,s])=>`<a href="${s}"${n===g?' aria-current="page"':""}>${r}</a>`).join("");return`
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="${i}" aria-label="Atomic Words home">${m}<span>Atomic Words</span></a>
      <nav class="header-nav" aria-label="Main">${e}<a href="${l}" target="_blank" rel="noopener">Tips</a></nav>
      <div class="header-actions">
        <a class="btn btn-ghost hide-sm" href="${c}" target="_blank" rel="noopener">Open the Mini App</a>
        <a class="btn btn-primary" href="${u}" target="_blank" rel="noopener">Start free</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="phone-menu" aria-label="Menu">
          <span></span><span></span>
        </button>
      </div>
    </div>
    <nav class="phone-menu" id="phone-menu" aria-label="Main" hidden>
      ${e}
      <a href="${l}" target="_blank" rel="noopener">Tips channel</a>
      <a class="btn btn-ghost" href="${c}" target="_blank" rel="noopener">Open the Mini App</a>
    </nav>
  </header>`}function y(){const e=(n,r)=>`<div><h4>${n}</h4>${r.map(([s,t,o])=>`<a href="${t}"${o?' target="_blank" rel="noopener"':""}>${s}</a>`).join("")}</div>`;return`
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${i}">${m}<span>Atomic Words</span></a>
        <p>Words you keep, one brick at a time. Lives in Telegram, on every screen you use.</p>
      </div>
      ${e("Product",[["Features",`${i}features/`],["Download",`${i}download/`],["Current site",f,!0]])}
      ${e("Open",[["Telegram bot",u,!0],["Mini App",c,!0]])}
      ${e("Learn",[["Tips channel",l,!0],["Tips on the web",`${f}tips/`,!0]])}
    </div>
    <div class="wrap footer-base">
      <span>© ${new Date().getFullYear()} Atomic Words</span>
      <span>Prototype v2 · screens are from the real Mini App with sample words</span>
    </div>
  </footer>`}document.querySelector("[data-header]")?.insertAdjacentHTML("afterbegin",w());document.querySelector("[data-footer]")?.insertAdjacentHTML("afterbegin",y());for(const e of document.querySelectorAll("[data-link]"))e.href={bot:u,app:c,channel:l}[e.dataset.link],e.target="_blank",e.rel="noopener";const $=document.querySelector(".site-header"),b=()=>$?.classList.toggle("is-scrolled",window.scrollY>8);b();window.addEventListener("scroll",b,{passive:!0});const d=document.querySelector(".menu-btn"),A=document.getElementById("phone-menu");d?.addEventListener("click",()=>{const e=d.getAttribute("aria-expanded")!=="true";d.setAttribute("aria-expanded",String(e)),A.hidden=!e});const L=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=document.querySelectorAll(".reveal");if(L||!("IntersectionObserver"in window))for(const e of h)e.classList.add("is-in");else{const e=new IntersectionObserver(n=>{for(const r of n)r.isIntersecting&&(r.target.classList.add("is-in"),e.unobserve(r.target))},{rootMargin:"0px 0px -8% 0px",threshold:.12});for(const n of h)e.observe(n)}for(const e of document.querySelectorAll("[data-tabs]")){const n=e.querySelectorAll("[role=tab]"),r=e.querySelectorAll("[data-shot]"),s=e.querySelectorAll("[data-caption]"),t=o=>{for(const a of n)a.setAttribute("aria-selected",String(a.dataset.tab===o));for(const a of r)a.classList.toggle("is-on",a.dataset.shot===o);for(const a of s)a.hidden=a.dataset.caption!==o};for(const o of n)o.addEventListener("click",()=>t(o.dataset.tab))}const p=document.querySelectorAll(".subnav a");if(p.length&&"IntersectionObserver"in window){const e=new Map([...p].map(r=>[r.getAttribute("href").slice(1),r])),n=new IntersectionObserver(r=>{for(const s of r)if(s.isIntersecting)for(const t of p)t.classList.toggle("is-active",t===e.get(s.target.id))},{rootMargin:"-45% 0px -50% 0px"});for(const r of e.keys()){const s=document.getElementById(r);s&&n.observe(s)}}
