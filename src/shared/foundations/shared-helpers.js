  /* shared-helpers.js
     Small tools and shared names used by the files that follow. Loaded first. */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // tells the head switch that the script arrived; if it came late, the page gets its movements back
  window.siteReady = true; document.documentElement.classList.add('js');

  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const header = $('header'), navBox = $('header nav'), links = $$('header nav a'), burger = $('.burger');

  // phone browser bars come and go while scrolling: sizes use the smallest height seen, so nothing jumps
  const touch = matchMedia('(pointer: coarse)').matches;
  let low = { w: 0, h: 0 };
  const viewH = () => { if (!touch || innerWidth !== low.w) low = { w: innerWidth, h: innerHeight }; else if (innerHeight > low.h - 250) low.h = Math.min(low.h, innerHeight); return low.h; };  // bigger drops are the keyboard

  // each page type adds its own work to these
  const onLayout = [], onScroll = [];
